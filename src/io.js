(() => {
  'use strict';

  const table = new Uint32Array(256);
  for (let n = 0; n < table.length; n++) {
    let c = n;
    for (let i = 0; i < 8; i++) c = (c >>> 1) ^ ((c & 1) ? 0xedb88320 : 0);
    table[n] = c;
  }

  // 逐块计算，避免同时把全部资源复制到内存。
  async function crc32(blob) {
    let c = 0xffffffff;
    for (let p = 0; p < blob.size; p += 1048576) {
      const chunk = new Uint8Array(await blob.slice(p, p + 1048576).arrayBuffer());
      for (const b of chunk) c = table[(c ^ b) & 255] ^ (c >>> 8);
    }
    return (c ^ 0xffffffff) >>> 0;
  }

  function record(size) {
    const view = new DataView(new ArrayBuffer(size));
    return {
      bytes: view.buffer,
      u16: (pos, value) => view.setUint16(pos, value, true),
      u32: (pos, value) => view.setUint32(pos, value, true)
    };
  }

  async function zip(entries) {
    if (entries.length >= 65535) throw new Error('文件数量超出普通 ZIP 的范围');
    const encoder = new TextEncoder();
    const body = [], directory = [], seen = new Set();
    let offset = 0, dirSize = 0;
    for (const {path, blob} of entries) {
      const name = path.replaceAll('\\', '/');
      const utf8 = encoder.encode(name);
      if (utf8.length > 65535 || /[:\x00]/.test(name) ||
          name.split('/').some(p => !p || p === '.' || p === '..')) {
        throw new Error('无效的压缩包路径 ' + path);
      }
      if (seen.has(name)) throw new Error('压缩包内路径重复 ' + name);
      seen.add(name);
      const next = offset + 30 + utf8.length + blob.size;
      dirSize += 46 + utf8.length;
      if (next + dirSize + 22 >= 0xffffffff) throw new Error('文件总量超出普通 ZIP 的范围');

      const modified = new Date(blob.lastModified ?? Date.now());
      const year = Math.min(2107, Math.max(1980, modified.getFullYear()));
      const date = ((year - 1980) << 9) | ((modified.getMonth() + 1) << 5) | modified.getDate();
      const time = (modified.getHours() << 11) | (modified.getMinutes() << 5) | (modified.getSeconds() >> 1);
      const local = record(30);
      local.u32(0, 0x04034b50);
      local.u16(4, 20);
      local.u16(6, 0x0800); // UTF-8 文件名，压缩方式为 0，保留原始字节。
      local.u16(10, time);
      local.u16(12, date);
      local.u32(14, await crc32(blob));
      local.u32(18, blob.size);
      local.u32(22, blob.size);
      local.u16(26, utf8.length);
      body.push(local.bytes, utf8, blob);

      const central = record(46);
      central.u32(0, 0x02014b50);
      central.u16(4, 20);
      new Uint8Array(central.bytes, 6, 26).set(new Uint8Array(local.bytes, 4));
      central.u32(42, offset);
      directory.push(central.bytes, utf8);
      offset = next;
    }
    const end = record(22);
    end.u32(0, 0x06054b50);
    end.u16(8, entries.length);
    end.u16(10, entries.length);
    end.u32(12, dirSize);
    end.u32(16, offset);
    return new Blob([...body, ...directory, end.bytes], {type: 'application/zip'});
  }

  async function visit(entry, prefix, output) {
    const path = prefix + entry.name;
    if (entry.isFile) {
      const file = await new Promise((resolve, reject) => entry.file(resolve, reject));
      output.push({file, path});
    } else if (entry.isDirectory) {
      const reader = entry.createReader();
      // 浏览器可能一次只返回目录中的一部分文件。
      for (;;) {
        const batch = await new Promise((resolve, reject) => reader.readEntries(resolve, reject));
        if (!batch.length) break;
        for (const child of batch) await visit(child, path + '/', output);
      }
    }
  }

  async function drop(dataTransfer) {
    // drop 事件返回后，浏览器可能回收 DataTransfer 的读取权限。
    // 第一次 await 前必须保存全部文件和目录入口。
    const roots = [];
    for (const item of Array.from(dataTransfer.items || [])) {
      if (item.kind !== 'file') continue;
      let entry;
      try {
        entry = (item.getAsEntry || item.webkitGetAsEntry)?.call(item);
      } catch { /* 当前浏览器仅提供普通 File */ }
      if (entry) roots.push({entry});
      else {
        const file = item.getAsFile?.();
        if (file) roots.push({file});
      }
    }
    if (!roots.length) {
      for (const file of Array.from(dataTransfer.files || [])) roots.push({file});
    }
    const output = [];
    for (const {entry, file} of roots) {
      if (entry) await visit(entry, '', output);
      else output.push({file, path: file.webkitRelativePath || file.name});
    }
    return output;
  }

  window.Pack = {zip, drop};
})();
