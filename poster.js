// 姓氏名片海报：在浏览器里用 canvas 画出来，再转成图片，微信里可以长按保存。
// 全部在用户手机上完成，不上传任何信息。

const POSTER_W = 900;
const POSTER_H = 1600;
const POSTER_FONT = '"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", serif';
const POSTER_COLORS = { paper: "#f5eedf", red: "#a6271b", gold: "#b08a4a", ink: "#2a1f17", muted: "#7d6b56", line: "#dcc9a6" };

function loadImage(src) {
  return new Promise((resolve) => {
    if (!src) return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// 这些标点不能出现在行首，遇到时留在上一行末尾（允许稍微超出一点）
const NO_LINE_START = "，。、；：？！”’）》」』…";

// 按宽度把中文逐字折行，超过 maxLines 时末尾加省略号
function wrapLines(ctx, text, maxWidth, maxLines) {
  const lines = [];
  let line = "";
  for (const ch of text) {
    if (ctx.measureText(line + ch).width > maxWidth && line && !NO_LINE_START.includes(ch)) {
      lines.push(line);
      line = ch;
    } else {
      line += ch;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (last && ctx.measureText(last + "…").width > maxWidth) last = last.slice(0, -1);
    kept[maxLines - 1] = last + "…";
    return kept;
  }
  return lines;
}

function spaced(ctx, text, x, y, spacing) {
  // canvas 没有通用的字间距属性，逐字绘制（居中对齐时以整体宽度为准）
  const chars = [...text];
  const widths = chars.map((c) => ctx.measureText(c).width);
  const total = widths.reduce((a, b) => a + b, 0) + spacing * (chars.length - 1);
  let cx = ctx.textAlign === "center" ? x - total / 2 : x;
  const align = ctx.textAlign;
  ctx.textAlign = "left";
  chars.forEach((c, i) => {
    ctx.fillText(c, cx, y);
    cx += widths[i] + spacing;
  });
  ctx.textAlign = align;
}

function drawSeal(ctx, x, y, size, text) {
  ctx.save();
  ctx.translate(x + size / 2, y + size / 2);
  ctx.rotate(-0.12);
  ctx.fillStyle = POSTER_COLORS.red;
  ctx.globalAlpha = 0.92;
  ctx.fillRect(-size / 2, -size / 2, size, size);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = POSTER_COLORS.paper;
  ctx.lineWidth = 3;
  ctx.strokeRect(-size / 2 + 8, -size / 2 + 8, size - 16, size - 16);
  ctx.fillStyle = POSTER_COLORS.paper;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `bold ${size * 0.32}px ${POSTER_FONT}`;
  const [a, b] = [...text];
  ctx.fillText(a, 0, -size * 0.18);
  ctx.fillText(b, 0, size * 0.2);
  ctx.restore();
}

function drawQrPlaceholder(ctx, x, y, size) {
  ctx.save();
  ctx.strokeStyle = POSTER_COLORS.gold;
  ctx.setLineDash([10, 8]);
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, size, size);
  ctx.setLineDash([]);
  ctx.fillStyle = POSTER_COLORS.muted;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `26px ${POSTER_FONT}`;
  ctx.fillText("服务号二维码", x + size / 2, y + size / 2 - 18);
  ctx.fillText("（待替换）", x + size / 2, y + size / 2 + 20);
  ctx.restore();
}

function drawPosterCanvas(s, config, qrImg) {
  const canvas = document.createElement("canvas");
  canvas.width = POSTER_W;
  canvas.height = POSTER_H;
  const ctx = canvas.getContext("2d");
  const C = POSTER_COLORS;
  const left = 110;
  const right = POSTER_W - 110;

  // 底色与双线边框
  ctx.fillStyle = C.paper;
  ctx.fillRect(0, 0, POSTER_W, POSTER_H);
  ctx.strokeStyle = C.red;
  ctx.lineWidth = 6;
  ctx.strokeRect(36, 36, POSTER_W - 72, POSTER_H - 72);
  ctx.strokeStyle = C.gold;
  ctx.lineWidth = 2;
  ctx.strokeRect(54, 54, POSTER_W - 108, POSTER_H - 108);

  ctx.textBaseline = "alphabetic";
  ctx.textAlign = "center";

  // 品牌
  ctx.fillStyle = C.gold;
  ctx.font = `30px ${POSTER_FONT}`;
  spaced(ctx, `${config.brand} · 姓氏溯源`, POSTER_W / 2, 140, 6);

  // 大字姓氏 + 印章
  const compound = s.name.length > 1;
  ctx.fillStyle = C.red;
  ctx.font = `bold ${compound ? 210 : 300}px ${POSTER_FONT}`;
  ctx.fillText(s.name, POSTER_W / 2, compound ? 440 : 470);
  const nameW = ctx.measureText(s.name).width;
  drawSeal(ctx, Math.min(POSTER_W / 2 + nameW / 2 - 10, right - 110), 380, 110, "寻根");

  // 主题句
  ctx.fillStyle = C.ink;
  ctx.font = `bold 46px ${POSTER_FONT}`;
  spaced(ctx, `天下${s.name}氏 · 望出${s.junwang.slice(0, 2).join("、")}`, POSTER_W / 2, 600, 4);

  ctx.strokeStyle = C.line;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(left, 650);
  ctx.lineTo(right, 650);
  ctx.stroke();

  // 资料行
  const rows = [
    ["源　出", s.source],
    ["堂　号", s.tanghao.join("、")],
    ["先　贤", s.famous.slice(0, 3).map((p) => p.name).join("、")],
  ];
  let y = 730;
  ctx.textAlign = "left";
  rows.forEach(([label, value]) => {
    ctx.fillStyle = C.red;
    ctx.font = `bold 34px ${POSTER_FONT}`;
    ctx.fillText(label, left, y);
    ctx.fillStyle = C.ink;
    ctx.font = `34px ${POSTER_FONT}`;
    const lines = wrapLines(ctx, value, right - left - 150, 2);
    lines.forEach((ln, i) => ctx.fillText(ln, left + 150, y + i * 48));
    y += 48 * lines.length + 30;
  });

  // 起源一段话
  y += 10;
  ctx.fillStyle = C.muted;
  ctx.font = `30px ${POSTER_FONT}`;
  wrapLines(ctx, s.origins[0], right - left, 3).forEach((ln) => {
    ctx.fillText(ln, left, y);
    y += 46;
  });

  // 底部：二维码与引导语
  const qrSize = 215; // 43 像素的 5 倍，微信建议按 43 的整数倍缩放
  const qrY = POSTER_H - 110 - qrSize;

  // 互动语：放在起源段落与底部之间的空白处，引人去查自己的姓
  const hookY = Math.max(y + 60, qrY - 110);
  ctx.textAlign = "center";
  ctx.fillStyle = C.red;
  ctx.font = `bold 40px ${POSTER_FONT}`;
  spaced(ctx, `我是${s.name}氏后人，你呢？`, POSTER_W / 2, hookY, 4);
  ctx.textAlign = "left";
  ctx.strokeStyle = C.line;
  ctx.beginPath();
  ctx.moveTo(left, qrY - 40);
  ctx.lineTo(right, qrY - 40);
  ctx.stroke();

  if (qrImg) {
    ctx.fillStyle = "#fff";
    ctx.fillRect(left - 6, qrY - 6, qrSize + 12, qrSize + 12);
    ctx.drawImage(qrImg, left, qrY, qrSize, qrSize);
  } else {
    drawQrPlaceholder(ctx, left, qrY, qrSize);
  }

  const tx = left + qrSize + 40;
  ctx.textAlign = "left";
  ctx.fillStyle = C.ink;
  ctx.font = `bold 38px ${POSTER_FONT}`;
  ctx.fillText(config.qrTip[0], tx, qrY + 70);
  ctx.fillStyle = C.muted;
  ctx.font = `32px ${POSTER_FONT}`;
  ctx.fillText(config.qrTip[1], tx, qrY + 125);
  ctx.fillStyle = C.gold;
  ctx.font = `28px ${POSTER_FONT}`;
  ctx.fillText(`—— ${config.brand}`, tx, qrY + 185);

  return canvas;
}

// 返回 { url, qrMissing, qrBlocked }。
// 用 file:// 直接打开页面时，浏览器不允许把本地二维码图片导出，这时改用占位框。
async function makePoster(s, config) {
  const qrImg = await loadImage(config.qrImage);
  try {
    const url = drawPosterCanvas(s, config, qrImg).toDataURL("image/png");
    return { url, qrMissing: !qrImg, qrBlocked: false };
  } catch (e) {
    const url = drawPosterCanvas(s, config, null).toDataURL("image/png");
    return { url, qrMissing: true, qrBlocked: true };
  }
}
