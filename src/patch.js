(() => {
  'use strict';

  function context(canvas, w, h) {
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('当前浏览器无法创建绘图画布');
    return ctx;
  }

  function read(img) {
    const W = img.naturalWidth, H = img.naturalHeight;
    if (!(W >= 3 && H >= 3)) throw new Error('请载入带有一像素标记边的点九原图');
    const w = W - 2, h = H - 2;
    const ctx = context(document.createElement('canvas'), W, H);
    let rgba;
    try {
      ctx.drawImage(img, 0, 0);
      rgba = ctx.getImageData(0, 0, W, H).data;
    } catch {
      throw new Error('无法读取图片像素，请选择本地 PNG 文件');
    }

    for (const i of [0, W - 1, (H - 1) * W, W * H - 1]) {
      if (rgba[4*i+3] !== 0) throw new Error('点九标记边的四个角应透明，请检查原图边线');
    }
    // 沿边扫描，跳过四角。黑色像素的连续区间用图心坐标 [始, 终) 表示。
    function edge(name, first, step, length) {
      const runs = [];
      let black = false;
      for (let i = 0; i < length; i++) {
        const j = 4 * (first + i * step), a = rgba[j + 3];
        if (a !== 0 && (a !== 255 || rgba[j] || rgba[j + 1] || rgba[j + 2])) {
          throw new Error(name + '第 ' + (i + 1) + ' 个像素有误，标记边只能使用不透明纯黑或全透明像素');
        }
        if (black !== (a === 255)) {
          runs.push(i);
          black = !black;
        }
      }
      if (black) runs.push(length);
      return runs;
    }
    const x = edge('上边', 1, 1, w);
    const y = edge('左边', W, W, h);
    const bottom = edge('下边', W * (H - 1) + 1, 1, w);
    const right = edge('右边', 2 * W - 1, W, h);
    if (!x.length || !y.length) throw new Error('上边和左边都需要至少一段黑色拉伸标记');
    if (bottom.length > 2 || right.length > 2) throw new Error('下边和右边的内容标记各自只能有一段连续黑线');
    // 无内容标记时，按该轴的第一段至最后一段拉伸标记推算内边距。
    const px = bottom.length ? bottom : x, py = right.length ? right : y;
    return {w, h, x, y, pad: [px[0], w - px[px.length - 1], py[0], h - py[py.length - 1]], border: 1};
  }

  function regions(length, runs, target) {
    if (!Array.isArray(runs) || !runs.length || runs.length % 2 ||
        runs.some((v, i) => !Number.isInteger(v) || v < 0 || v > length || (i && v <= runs[i - 1]))) {
      throw new Error('点九拉伸区间有误，请重新读取图片');
    }
    let flexible = 0;
    for (let i = 0; i < runs.length; i += 2) flexible += runs[i + 1] - runs[i];
    const fixed = length - flexible, parts = [];
    let start = 0, dest = 0, used = 0;
    // 按累计长度取整，避免相邻块产生缝隙。尺寸过小时仅压缩固定区。
    for (let i = 0; i <= runs.length; i++) {
      const end = i === runs.length ? length : runs[i];
      if (i % 2) used += end - start;
      const next = target >= fixed
        ? end - used + Math.round(used * (target - fixed) / flexible)
        : Math.round((end - used) * target / fixed);
      if (next > dest) parts.push([start, end - start, dest, next - dest]);
      start = end;
      dest = next;
    }
    return parts;
  }

  function paint(canvas, img, meta, targetW, targetH) {
    const {w, h, x, y, border} = meta;
    if (![0, 1].includes(border) || img.naturalWidth !== w + 2 * border ||
        img.naturalHeight !== h + 2 * border) throw new Error('图片尺寸与点九标记不匹配');
    if (![targetW, targetH].every(n => Number.isInteger(n) && n > 0)) {
      throw new Error('目标宽高必须为正整数');
    }
    const cols = regions(w, x, targetW), rows = regions(h, y, targetH);
    const ctx = context(canvas, targetW, targetH);
    if (targetW === w && targetH === h) {
      ctx.drawImage(img, border, border, w, h, 0, 0, w, h);
      return canvas;
    }
    // 先按原尺寸分离各块，防止插值采到黑色标记边或相邻块的像素。
    const tile = document.createElement('canvas');
    for (const [sy, sh, dy, dh] of rows) {
      for (const [sx, sw, dx, dw] of cols) {
        if (sw === dw && sh === dh) {
          ctx.drawImage(img, sx + border, sy + border, sw, sh, dx, dy, dw, dh);
        } else {
          context(tile, sw, sh).drawImage(img, sx + border, sy + border, sw, sh, 0, 0, sw, sh);
          ctx.drawImage(tile, dx, dy, dw, dh);
        }
      }
    }
    return canvas;
  }

  window.Patch = {read, paint};
})();
