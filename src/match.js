(() => {
  'use strict';

  // 只做名称和目录匹配。名为 .9.png 的实际图像还要在读取时核对标记边。
  function splitName(name) {
    const ext = name.match(/(?:\.9\.png|\.[^.]+)$/i)?.[0] || '';
    return [name.slice(0, name.length - ext.length), ext.toLowerCase()];
  }

  function label(name) {
    // 表格中的斜杠和双引号在 Windows 文件名中可改用全角写法。
    return name.normalize('NFKC').toLowerCase().replace(/[“”]/g, '"')
      .replace(/按下态/g, '点击态').replace(/正常态|常态/g, '正常态')
      .replace(/[\s_-]+(正常态|点击态)$/u, '$1');
  }

  function plan(rows, entries, defaultNight = false) {
    const index = new Map(), folders = new Set();
    function add(key, row) {
      if (!index.has(key)) index.set(key, new Set());
      index.get(key).add(row);
    }
    for (const row of rows) {
      const [stem] = splitName(row.id);
      add(stem.toLowerCase(), row);
      for (const dir of row.dirs) folders.add(dir);
      if (!row.name) continue;
      const usage = label(row.name);
      add(usage, row);
      // 字母及九宫格的两态在表内共用名称，只有显式注明状态才能按用途分配。
      if (!/正常态|点击态/.test(usage)) {
        if (stem.endsWith('_normal')) add(usage + '正常态', row);
        if (stem.endsWith('_pressed')) add(usage + '点击态', row);
      }
    }

    const targets = new Map();
    const result = entries.map(({file, path}) => {
      path = path || file.webkitRelativePath || file.name;
      const skip = reason => ({file, path, id: '', dir: '', reason});
      const parts = path.split(/[\\/]/).filter(Boolean);
      const filename = parts.pop() || '';
      if (file.name && file.name !== filename) return skip('路径与文件名不一致');
      const [stem, ext] = splitName(filename);
      const choices = index.get(stem.toLowerCase()) || index.get(label(stem));
      if (!choices) return skip('未找到同名文件或用途');
      const matches = [...choices].filter(row => splitName(row.id)[1] === ext);
      if (!matches.length) {
        if (ext === '.png' && [...choices].some(row => row.id.endsWith('.9.png'))) {
          return skip('需要带标记边的 .9.png，不能用普通 PNG');
        }
        return skip('文件格式与物料表不符');
      }
      if (matches.length > 1) return skip('用途重名，请注明正常态或按下态');

      const {id, dirs} = matches[0];
      const folderNames = parts.map(p => p.toLowerCase());
      const resources = folderNames.filter(p => folders.has(p) ||
        /^(?:drawable|raw|color|values|mipmap|assets|layout|xml)(?:-|$)/.test(p));
      let dir;
      if (resources.length) {
        dir = resources[0];
        if (resources.length !== 1 || dir !== folderNames[folderNames.length - 1] ||
            !dirs.includes(dir)) return skip('所在目录与物料表不符');
      } else {
        const available = dirs.filter(d => d.split('-').includes('night') === defaultNight);
        if (!available.length) return skip('所选明暗模式没有对应目录');
        if (available.length > 1) return skip('有多个密度目录，请指定 xhdpi 或 xxhdpi');
        dir = available[0];
      }
      const target = dir + '/' + id;
      targets.set(target, (targets.get(target) || 0) + 1);
      return {file, path, id, dir, reason: ''};
    });
    // 同一目标的所有来源一并留给用户挑选，不按导入顺序覆盖。
    for (const item of result) {
      if (item.id && targets.get(item.dir + '/' + item.id) > 1) {
        item.reason = '同批有多个文件对应这一位置';
        item.id = item.dir = '';
      }
    }
    return result;
  }

  window.Match = {plan};
})();
