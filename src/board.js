(() => {
  'use strict';

  // 与 preview43.py 一致，在半像素位置向最近的偶数舍入。
  function pixel(n) {
    const floor = Math.floor(n);
    return n - floor === 0.5 ? floor + floor % 2 : Math.round(n);
  }

  function glyph(ctx, x, y, name) {
    ctx.save();
    ctx.translate(x, y);
    ctx.lineJoin = ctx.lineCap = 'round';
    function line(width, ...points) {
      ctx.beginPath();
      ctx.lineWidth = width;
      ctx.moveTo(...points[0]);
      for (const pt of points.slice(1)) ctx.lineTo(...pt);
      ctx.stroke();
    }
    function dot(x, y) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, 2 * Math.PI);
      ctx.fill();
    }
    switch (name) {
      case 'shfit': // 原始物料表的文件名使用 shfit
        line(5, [-13,24], [-13,1], [-28,1], [0,-28], [28,1], [13,1], [13,24], [-13,24]);
        break;
      case 'del':
        line(5, [-30,0], [-11,-19], [28,-19], [28,19], [-11,19], [-30,0]);
        line(5, [-2,-9], [16,9]);
        line(5, [16,-9], [-2,9]);
        break;
      case 'enter':
      case 't9_enter':
        line(6, [24,-20], [24,9], [-23,9]);
        line(6, [-8,-7], [-24,9], [-8,24]);
        break;
      case 'emoji':
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, 0, 26, 0, Math.PI * 2);
        ctx.stroke();
        dot(-10, -8);
        dot(10, -8);
        ctx.beginPath();
        ctx.arc(0, 0, 13, Math.PI / 9, 8 * Math.PI / 9);
        ctx.stroke();
        break;
      case 'hide':
        line(5, [-17,-8], [0,9], [17,-8]);
        break;
      case 'mic':
        ctx.beginPath();
        ctx.roundRect(-8, -22, 16, 26, 8);
        ctx.fill();
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(0, -3, 15, 0, Math.PI);
        ctx.stroke();
        line(4, [0,11], [0,17]);
        line(4, [-57,21], [-57,33], [57,33], [57,21]);
        break;
      case 'kbd':
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.roundRect(-30, -21, 60, 42, 8);
        ctx.stroke();
        for (const dx of [-16,-5,5,16]) dot(dx, -7);
        line(5, [-16,8], [16,8]);
        break;
    }
    ctx.restore();
  }

  function draw(canvas, get, nine, night, pressed) {
    canvas.width = 1080;
    canvas.height = 831;
    const ctx = canvas.getContext('2d');
    const hits = [], labels = [], cache = new Map();
    const state = pressed ? 'pressed' : 'normal';
    const bg = 'keyboard_background.png';
    ctx.fillStyle = night ? '#202630' : '#d5dbe3';
    ctx.fillRect(0, 0, 1080, 831);
    const image = get(bg);
    if (image) ctx.drawImage(image, 0, 0, 1080, 831);

    // 单次绘制内复用相同尺寸的通用键，替换图片后下次绘制重新读取。
    function tile(id, w, h) {
      const key = id + '/' + w + '/' + h;
      if (!cache.has(key)) {
        const img = get(id);
        let result = null;
        if (img) {
          try {
            result = document.createElement('canvas');
            window.Patch.paint(result, img, window.Patch.read(img), w, h);
          } catch {
            // 标记边损坏时仍可查看其余键位，错误信息由导入页呈现。
            result = null;
          }
        }
        cache.set(key, result);
      }
      return cache.get(key);
    }

    function put(id, cx, cy, w, h, backup) {
      const x = pixel(cx - w / 2), y = pixel(cy - h / 2);
      let pic = tile(id, w, h);
      if (!pic && backup && id !== backup) {
        pic = tile(backup, w, h);
        if (pic) id = backup;
      }
      if (pic) {
        ctx.drawImage(pic, x, y);
      } else {
        const down = pressed && id.startsWith('btn_keyboard_');
        const gap = down ? 9 : 4;
        ctx.fillStyle = night ? 'rgba(72,78,89,.88)' : 'rgba(247,248,250,.88)';
        ctx.beginPath();
        ctx.roundRect(x + gap, y + gap, w - 2 * gap, h - 2 * gap, 17);
        ctx.fill();
      }
      hits.push({x, y, w, h, id});
    }

    function text(x, y, word, size) {
      labels.push({x, y, word, size});
    }
    function icon(x, y, name) {
      labels.push({x, y, name});
    }
    function button(name, x, y, w, h, label = '', sub = '', size = 40) {
      const standard = name.startsWith('row') || name === 'comma' || name === 'period';
      const space = name === 'spacekey_normal';
      const base = space ? name : standard ? 'key_normal' : 'key_functional';
      const tag = /^(key_|row|spacekey_)/.test(name) ? name : name + '_key';
      const file = part => 'btn_keyboard_' + part + '_' + state + '.9.png';
      put(file(tag), x, y, w, h, file(base));
      if (space) icon(x, y - 3, 'mic');
      else if (label) text(x, y + (sub ? 5 : 0), label, size);
      else icon(x, y, name);
      if (sub) text(x, y - h / 2 + 26, sub, 21);
    }

    put('keyboard_suggestion_background.9.png', 540, 62, 1080, 112);
    icon(83, 64, 'kbd');
    icon(827, 64, 'emoji');
    icon(996, 64, 'hide');
    if (nine) {
      put('keyboard_t9_left_bg.9.png', 109, 396, 177, 491);
      [',','。','?','!'].forEach((s, i) => text(109, 209 + 121 * i, s, 44));
      ['分词','ABC','DEF','GHI','JKL','MNO','PQRS','TUV','WXYZ'].forEach((s, i) => {
        const r = Math.floor(i / 3), c = i % 3;
        button('row' + (r + 1) + '_column' + (c + 1) + '_key_t9',
          319 + 221 * c, 230 + 168 * r, 212, 160, s, String(i + 1), 41);
      });
      button('del', 970, 230, 183, 160);
      button('t9_clear', 970, 398, 183, 160, '清空');
      button('t9_enter', 970, 648, 184, 324);
      button('symbol', 109, 732, 181, 158, '符号');
      button('zh_en', 318, 732, 207, 158, '中/英');
      button('spacekey_normal', 540, 732, 212, 158, '', '0');
      button('123', 762, 732, 207, 158, '123');
    } else {
      const rows = [['QWERTYUIOP','1234567890'], ['ASDFGHJKL','~@#$%&*()'],
        ['ZXCVBNM', "'/-_:;" + String.fromCharCode(96)]];
      rows.forEach(([row, symbols], r) => {
        for (let c = 0; c < row.length; c++) {
          const x = pixel(540 + 104.4 * (c - (row.length - 1) / 2));
          button('row' + (r + 1) + '_column' + (c + 1) + '_key',
            x, 228 + 166 * r, 95, 139, row[c], symbols[c], 46);
        }
      });
      button('shfit', 83, 560, 136, 138);
      button('del', 997, 560, 136, 138);
      for (const [name, x, w, label, sub] of [
        ['symbol',97,151,'符号',''], ['zh_en',239,110,'中/英',''], ['comma',348,95,',','!'],
        ['spacekey_normal',540,277,'',''], ['period',732,95,'。','?'],
        ['123',841,111,'123',''], ['enter',983,151,'','']
      ]) button(name, x, 727, w, 138, label, sub, name === 'zh_en' ? 34 : 39);
    }

    // 按合成后的局部亮度选择模拟文字与图标颜色，避免透明按键在浅背景上看不清。
    const data = ctx.getImageData(0, 0, 1080, 831).data;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    for (const {x, y, name, word, size} of labels) {
      let light = 0;
      for (let j = pixel(y) - 9; j <= pixel(y) + 9; j += 3) {
        for (let i = pixel(x) - 18; i <= pixel(x) + 18; i += 3) {
          const n = 4 * (j * 1080 + i);
          light += 0.2126 * data[n] + 0.7152 * data[n + 1] + 0.0722 * data[n + 2];
        }
      }
      const darkInk = light / 91 > 131;
      ctx.fillStyle = ctx.strokeStyle = darkInk ? '#111924' : '#ffffff';
      ctx.shadowColor = darkInk ? 'rgba(255,255,255,.45)' : 'rgba(0,0,0,.45)';
      ctx.shadowBlur = 3;
      if (name) glyph(ctx, x, y, name);
      else {
        ctx.font = 'bold ' + size + 'px "Microsoft YaHei",sans-serif';
        const metrics = ctx.measureText(word);
        ctx.fillText(word, x, y + (metrics.actualBoundingBoxAscent - metrics.actualBoundingBoxDescent) / 2);
      }
    }
    // 从前向后查找，只有点到按键和栏位之外的区域才选中整张背景。
    hits.push({x: 0, y: 0, w: 1080, h: 831, id: bg});
    return hits;
  }

  window.Board = {draw};
})();
