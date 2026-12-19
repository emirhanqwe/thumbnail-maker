const $ = (id) => document.getElementById(id);
const icons = {
  reset: "M3 4v6h6 M3 10a9 9 0 1 1 2 8",
  moon: "M21 14A9 9 0 0 1 10 3a9 9 0 1 0 11 11Z",
  tune: "M3 7h3m4 0h11M3 17h11m4 0h3M6 7a2 2 0 1 0 4 0 2 2 0 1 0-4 0M14 17a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  eye: "M2 12Q12 -4 22 12Q12 28 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  expand: "M3 9V3h6M15 3h6v6M21 15v6h-6M9 21H3v-6",
  down: "M7 10l5 5 5-5",
  save: "M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5",
};
document
  .querySelectorAll("i")
  .forEach(
    (i) =>
      (i.outerHTML =
        '<svg viewBox="0 0 24 24"><path d="' +
        icons[i.dataset.i] +
        '"/></svg>'),
  );
let themeIndex = 4,
  productImage = null;
const defaults = ["#783CFF", "#26F4FF"];
defaults.forEach((v, i) => {
  const title = i ? "Yan renk" : "Ana renk";
  $("colors").insertAdjacentHTML(
    "beforeend",
    '<div><label for="c' +
      i +
      '">' +
      title +
      '</label><div class="color"><input type=color id=c' +
      i +
      ' value="' +
      v +
      '"><input aria-label="' +
      title +
      ' HEX" maxlength=7 id=h' +
      i +
      ' value="' +
      v +
      '"></div></div>',
  );
  const c = $("c" + i),
    h = $("h" + i);
  c.oninput = () => (h.value = c.value.toUpperCase());
  h.oninput = () => {
    if (/^#?[a-f0-9]{6}$/i.test(h.value))
      c.value = "#" + h.value.replace("#", "");
  };
  h.onblur = c.oninput;
});
const titles = [
  "Neon",
  "Dinamik",
  "Minimal",
  "Işıltı",
  "Kristal",
  "Yıldız",
  "Keskin",
];
const palettes = [
  defaults,
  defaults,
  defaults,
  ["#84E01A", "#8BDCB8"],
  ["#00FFD0", "#00ACAE"],
  ["#3BFFE4", "#009C96"],
  ["#B5D657", "#ABCEB2"],
];
const labels = [
  ["Başlık 1", "Başlık 2", "Alt yazı"],
  ["Ana başlık", "Vurgu", "Slogan"],
  ["Başlık", "Alt başlık", "Açıklama"],
  ["Ürün adı", "Paket", "Teslimat / Alt yazı"],
  ["Ürün adı", "Paket / Sürüm", "Süre / Alt yazı"],
  ["Ürün adı", "Rozet metni", "Süre / Alt yazı"],
  ["Başlık", "Vurgulu satır", "Alt başlık"],
];
const fields = [...document.querySelectorAll("#fields input")];
let customColors = false;

function selectTemplate(t) {
  themeIndex = t;
  if (!customColors)
    palettes[t].forEach((v, i) => {
      $("c" + i).value = $("h" + i).value = v;
    });
  fields.forEach((field, i) => {
    field.labels[0].textContent = labels[t][i];
  });
  $("mark").hidden = t !== 3 && t !== 4;
  render();
}
$("colors").addEventListener("input", () => (customColors = true));
const cards = [];
for (const i of [4, 3, 5, 6, 0, 1, 2]) {
  let name = titles[i];
  let b = document.createElement("button");
  b.innerHTML = '<canvas width="360" height="225"></canvas>' + name;
  b.onclick = () => selectTemplate(i);
  $("templates").append(b);
  cards[i] = b;
}
function draw(canvas, t, ilan) {
  const ctx = canvas.getContext("2d"),
    w = 1280,
    h = (w * canvas.height) / canvas.width,
    k = h / 720,
    [a, b] = customColors ? [$("c0").value, $("c1").value] : palettes[t];
  ctx.setTransform(canvas.width / w, 0, 0, canvas.width / w, 0, 0);
  let seed = 178;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function gradient(...colors) {
    let g = ctx.createLinearGradient(0, 0, 0, h);
    colors.forEach((v, i) => g.addColorStop(i / (colors.length - 1), v));
    return g;
  }
  function rect(color, x = 0, y = 0, W = w, H = h) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, W, H);
  }
  function path(color, pts, line = 0) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
    if (line) {
      ctx.strokeStyle = color;
      ctx.lineWidth = line;
      ctx.stroke();
    } else {
      ctx.fillStyle = color;
      ctx.fill();
    }
  }
  function glow(x, y, r, color) {
    let g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, color.slice(0, 7) + "00");
    rect(g, x - r, y - r, 2 * r, 2 * r);
  }
  const { seller, lines } = ilan;
  if (t >= 3) {
    poster({
      ctx,
      w,
      h,
      a,
      b,
      t,
      seller,
      lines,
      rand,
      rect,
      path,
      glow,
      gradient,
    });
    return;
  }
  rect("#080921");
  if (t === 0) {
    rect(gradient("#080625", a + "88", a, "#100632", "#04041a"));
    glow(640, h * 0.55, 640, a);
    for (let i = 0; i < 450; i++) {
      let x = rand() * w,
        y = rand() * h * 0.65,
        s = rand() ** 4 * 3 + 1;
      rect("#ffffffaa", x, y, s, s);
      if (s > 3.8) {
        rect("#ffffff99", x - 8, y + 1, 20, 1);
        rect("#ffffff99", x + 1, y - 8, 1, 20);
      }
    }
    for (let i = 0; i < 23; i++) {
      let x = rand() * w,
        y = rand() * h * 0.6;
      path(
        i % 2 ? b + "88" : "#ffffff66",
        [x, y, x + rand() * 160, y - 60],
        rand() * 3,
      );
    }
    ctx.save();
    ctx.beginPath();
    ctx.arc(640, h * 0.49, Math.min(347, h * 0.415), 0, 7);
    ctx.clip();
    let sun = ctx.createLinearGradient(0, h * 0.07, 0, h * 0.65);
    sun.addColorStop(0, b);
    sun.addColorStop(0.55, a);
    sun.addColorStop(1, "#fc69df");
    rect(sun, 0, 0, w, h * 0.17);
    for (let y = h * 0.17; y < h; y += 21)
      rect(sun, 0, y, w, Math.max(3, 21 - (y / h) * 22));
    ctx.restore();
    for (let j = 0; j < 3; j++) {
      let pts = [0, h],
        y = 0;
      for (let x = 0; x <= 1280; x += 8) {
        let d = Math.abs(x - 640) / 640;
        y =
          h *
          (0.73 +
            j * 0.05 -
            d *
              (0.35 -
                j * 0.045 +
                0.09 * Math.sin(x * 0.031 + j) +
                0.04 * Math.cos(x * 0.073) +
                rand() * 0.04));
        pts.push(x, y);
      }
      path(["#27105f", "#130d3b", "#070520"][j], [...pts, 1280, h]);
      path(j === 0 ? b + "af" : a, pts.slice(2), 3);
      for (let i = 2; i < pts.length; i += 2) {
        let x = pts[i],
          y = pts[i + 1];
        path(a + "66", [
          x,
          y,
          x + (640 - x) * rand() * 0.14,
          y + rand() * 95,
          x + 7,
          y + 8,
        ]);
      }
    }
    let horizon = h * 0.79;
    rect("#090523", 0, horizon);
    glow(640, horizon, 410, a + "88");
    for (let i = -24; i <= 24; i++)
      path(a, [640 + i * 22, horizon, 640 + i * 152, h], 2);
    for (let j = 0; j <= 10; j++)
      rect(a, 0, horizon + h * 0.21 * (j / 10) ** 2, w, 2);
    rect(b, 0, horizon, w, 3);
  } else if (t === 1) {
    glow(100, h, 900, a);
    for (let i = 0; i < 72; i++) {
      let x = rand() * 1700 - 300,
        s = rand() ** 3 * 100;
      path((i % 4 ? a : b) + (i % 3 ? "33" : "98"), [
        x,
        h,
        x + 520,
        0,
        x + 520 + s,
        0,
        x + s,
        h,
      ]);
    }
    path("#090921cd", [
      0,
      h * 0.16,
      w,
      h * 0.16,
      w * 0.71,
      h * 0.85,
      0,
      h * 0.85,
    ]);
  } else {
    rect(gradient("#111327", "#080919"));
    glow(w, 0, 810, a);
    glow(0, h, 700, b + "99");
    for (let i = 0; i < 28; i++) {
      ctx.strokeStyle = i % 2 ? a : b;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.arc(w, 0, 170 + i * 13, 0, 7);
      ctx.stroke();
    }
    rect(b, 95, h * 0.17, 132, 10);
  }
  if (productImage)
    tile(ctx, t ? 168 : 640, h * 0.115, Math.min(122, h * 0.165), 0, a);
  function textLine(str, y, size, max, color, heavy) {
    ctx.save();
    ctx.textAlign = t ? "left" : "center";
    ctx.font = size + "px " + (heavy ? "Poster" : "Inter");
    if (!heavy) {
      ctx.font = "700 " + size + "px Inter";
      ctx.letterSpacing = "5px";
    }
    let m = ctx.measureText(str),
      scale = Math.min(
        1,
        max / (m.width + 1),
        heavy
          ? (h * 0.196) /
              (m.actualBoundingBoxAscent + m.actualBoundingBoxDescent + 1)
          : 1,
      );
    ctx.translate(t ? 95 : 640, h * y);
    ctx.scale(scale, scale);
    let base = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    ctx.lineJoin = "round";
    if (heavy && t !== 2) {
      ctx.strokeStyle = "#10082c";
      ctx.lineWidth = size * 0.115;
      ctx.strokeText(str, 0, base + 9);
      ctx.strokeText(str, 0, base);
      ctx.strokeStyle = color;
      ctx.lineWidth = size * 0.045;
      ctx.strokeText(str, 0, base);
    }
    ctx.fillStyle = color;
    ctx.fillText(str, 0, base);
    ctx.restore();
  }
  let factor = Math.min(k, 1.23);
  textLine(lines[0], 0.355, 180 * factor, 1080, "white", true);
  textLine(lines[1], 0.575, 192 * factor, 1040, b, true);
  if (seller) textLine(seller, 0.925, 32, 950, "white", false);
  if (lines[2]) {
    if (!t) {
      rect("#090825", 330, h * 0.79 - 33, 620, 66);
      for (let x of [355, 925])
        path(b, [
          x + 3,
          h * 0.79 - 19,
          x - 13,
          h * 0.79 + 3,
          x,
          h * 0.79 + 3,
          x - 4,
          h * 0.79 + 19,
          x + 13,
          h * 0.79 - 4,
          x,
          h * 0.79 - 4,
        ]);
    }
    textLine(lines[2], 0.79, 34, t ? 1010 : 490, "white", false);
  }
}
function render() {
  const ilan = {
    seller: $("seller").value.trim(),
    lines: fields.map((field) => field.value.trim()),
  };
  const [w, h] = $("size").value.split(" × ").map(Number);
  const art = $("art");
  art.width = w;
  art.height = h;
  draw(art, themeIndex, ilan);
  cards.forEach((card, i) => {
    card.setAttribute("aria-pressed", i === themeIndex);
    draw(card.firstChild, i, ilan);
  });
}
document.addEventListener("input", (e) => {
  if (e.target.type !== "file") render();
});

$("expand").onclick = () =>
  document.querySelector(".preview").classList.toggle("full");
document.onkeydown = (e) => {
  if (e.key === "Escape")
    document.querySelector(".preview").classList.remove("full");
};
$("reset").onclick = () => {
  for (const field of [...fields, $("seller")])
    field.value = field.defaultValue;
  customColors = false;
  watermark = $("wm").checked = true;
  setProduct(null);
  $("size").selectedIndex = $("format").selectedIndex = 0;
  selectTemplate(4);
};
$("save").onclick = async () => {
  await ready;
  render();
  let jpg = $("format").selectedIndex,
    link = document.createElement("a");
  link.download = "ilan-kapagi." + (jpg ? "jpg" : "png");
  $("art").toBlob(
    (blob) => {
      link.href = URL.createObjectURL(blob);
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 60000);
    },
    jpg ? "image/jpeg" : "image/png",
    0.96,
  );
};
function tile(c, x, y, size, rotation, color) {
  c.save();
  c.translate(x, y);
  c.rotate(rotation);
  c.scale(size / 100, size / 100);
  const g = c.createLinearGradient(0, -50, 0, 50);
  g.addColorStop(0, color);
  g.addColorStop(1, color + "ce");
  c.shadowColor = "#00101ccb";
  c.shadowBlur = size * 0.09;
  c.shadowOffsetY = size * 0.025;
  c.beginPath();
  c.roundRect(-50, -50, 100, 100, 22);
  c.fillStyle = g;
  c.fill();
  c.shadowColor = "transparent";
  c.clip();
  if (productImage) {
    const ratio = 100 / Math.max(productImage.width, productImage.height);
    let w = productImage.width * ratio,
      h = productImage.height * ratio;
    c.drawImage(productImage, -w / 2, -h / 2, w, h);
  } else {
    c.strokeStyle = "white";
    c.lineWidth = 5;
    c.lineJoin = c.lineCap = "round";
    c.beginPath();
    c.moveTo(-31, -12);
    c.lineTo(0, -29);
    c.lineTo(31, -12);
    c.lineTo(0, 5);
    c.closePath();
    for (const y of [0, 13]) {
      c.moveTo(-31, y);
      c.lineTo(0, y + 17);
      c.lineTo(31, y);
    }
    c.stroke();
  }
  c.restore();
}
function poster({
  ctx: c,
  w,
  h,
  a,
  b,
  t,
  seller,
  lines,
  rand,
  rect,
  path,
  glow,
  gradient,
}) {
  const tilt = t === 3 || t === 5;
  rect(gradient("#05080d", "#030708", "#10141a"));
  glow(640, h * 0.22, 910, b + "a0");
  glow(640, h * 0.78, 700, a + "42");
  if (t === 4) glow(w, h, 390, b + "bb");
  if ((t === 3 || t === 4) && seller && watermark) {
    c.save();
    c.translate(640, h / 2);
    c.rotate(t === 3 ? 0.12 : 0);
    c.font = "700 77px Inter";
    c.lineWidth = 1.4;
    c.strokeStyle = t === 3 ? "#ffffff32" : "#ffffff0d";
    const step = c.measureText(seller).width + 42;
    for (let j = -10; j <= 10; j++)
      for (let x = -850 - ((j % 2) * step) / 2; x < 900; x += step)
        c.strokeText(seller, x, j * 100);
    c.restore();
  }
  if (t === 3) {
    for (let j = 0; j < 44; j++) {
      const angle = rand() * Math.PI * 2;
      c.save();
      c.translate(640, h / 2);
      c.scale(1, h / 720);
      c.rotate(angle);
      path("#ffffff1c", [280 + rand() * 230, 0, 1000, -rand() * 45, 1000, 12]);
      c.restore();
    }
  } else if (t === 5) {
    for (let j = 0; j < 140; j++) {
      let x = rand() * w,
        y = rand() * h,
        r = rand() ** 4;
      glow(x, y, 20 + 100 * r, b + "52");
      path(a + "b0", [
        x - 100 * r,
        y + 60 * r,
        x,
        y - 3 * r,
        x + 100 * r,
        y - 60 * r,
        x,
        y + 3 * r,
      ]);
      rect("white", x, y, 4 * r, 4 * r);
    }
    path(a, [
      0,
      0,
      408,
      0,
      244,
      h * 0.22,
      260,
      h * 0.05,
      100,
      h * 0.14,
      0,
      h * 0.63,
    ]);
    path(a, [w, h, w - 306, h, w - 82, h * 0.85, w, h * 0.39]);
  } else if (t === 6) {
    for (let x = 0; x < w + h; x += 80) path("#ffffff0a", [x, 0, x - h, h], 1);
    path(a, [0, 0, 176, 0, 0, 150]);
    path(a, [w, h, w - 176, h, w, h - 150]);
    glow(640, h * 0.5, 590, a + "44");
  }
  if (t !== 5) {
    c.save();
    c.shadowColor = a;
    c.shadowBlur = c.canvas.width * 0.026;
    c.strokeStyle = a;
    c.lineWidth = 18;
    c.strokeRect(0, 0, w, h);
    c.restore();
  }
  const d = Math.min(h * (t === 4 ? 0.33 : t === 3 ? 0.36 : 0.31), 415);
  const gap = t === 4 ? 1.02 : 0.81;
  for (let i of [-1, 1])
    tile(
      c,
      640 + i * d * gap,
      h * (t === 4 ? 0.247 : 0.307),
      d * (t === 4 ? 0.8 : 0.92),
      tilt ? i * 0.15 : 0,
      b,
    );
  tile(c, 640, h * (t === 4 ? 0.206 : 0.217), d, 0, b);
  function line(str, cy, height, max, color, italic = false, shade = false) {
    if (!str) return;
    c.save();
    c.font = italic ? "200px Poster" : "700 200px Inter";
    c.textAlign = "center";
    c.lineJoin = "round";
    c.letterSpacing = italic ? "6px" : "0px";
    let m = c.measureText(str),
      bh = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    let sy = Math.min((height * h) / (bh + 10), (1.48 * max) / (m.width + 18));
    let sx = Math.min(max / (m.width + 18), sy * 1.36);
    c.translate(640, h * cy);
    c.scale(sx, sy);
    const base = (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
    let ink = color;
    if (shade) {
      ink = c.createLinearGradient(-400, -80, 410, 80);
      [color, color, "#828885", color, color, "#737b74", color].forEach(
        (v, i) => ink.addColorStop(i / 6, v),
      );
    }
    c.shadowColor = "#000b";
    c.shadowBlur = c.canvas.width * 0.012;
    c.shadowOffsetY = c.canvas.width * 0.006;
    c.lineWidth = 12;
    c.strokeStyle = ink;
    c.strokeText(str, 0, base);
    c.shadowColor = "transparent";
    c.fillStyle = ink;
    c.fillText(str, 0, base);
    c.restore();
  }
  const [first, second, last] = lines;
  if (t === 3) {
    line(first, 0.565, 0.147, 1150, a, false, true);
    line(second, 0.737, 0.144, 1150, "#ffffff", false, true);
    line(last, 0.87, 0.054, 1040, a);
  } else if (t === 5) {
    line(first, 0.416, 0.169, 1030, "white", true);
    if (second) {
      c.save();
      c.beginPath();
      c.roundRect(190, h * 0.54, 900, h * 0.218, 42);
      c.shadowColor = a;
      c.shadowBlur = 12;
      c.fillStyle = b;
      c.fill();
      c.clip();
      glow(640, h * 0.65, 410, "#000000ae");
      c.restore();
      line(second, 0.648, 0.148, 842, "white", true);
    }
    line(last, 0.847, 0.119, 985, "white", true);
  } else {
    line(first, t === 4 ? 0.518 : 0.485, 0.143, 1110, "white", t === 6);
    line(second, t === 4 ? 0.69 : 0.66, 0.134, 1160, a, t === 6);
    line(last, 0.835, 0.116, 1120, "white", t === 6);
  }
  line(seller, 0.952, 0.042, 1010, "white");
}

function setProduct(image) {
  productImage = image;
  $("clearLogo").hidden = !image;
  let c = $("sample").getContext("2d");
  c.clearRect(0, 0, 64, 64);
  tile(c, 32, 32, 64, 0, "#00ACAE");
}
function choose(button, file, apply) {
  $(button).onclick = () => $(file).click();
  $(file).onchange = async (e) => {
    const f = e.target.files[0];
    if (!f) return;
    e.target.value = "";
    const url = URL.createObjectURL(f);
    try {
      const img = new Image();
      img.src = url;
      await img.decode();
      const canvas = document.createElement("canvas");
      const k = Math.min(
        1,
        (file === "siteFile" ? 192 : 800) / Math.max(img.width, img.height),
      );
      canvas.width = Math.max(1, Math.round(img.width * k));
      canvas.height = Math.max(1, Math.round(img.height * k));
      canvas.getContext("2d").drawImage(img, 0, 0, canvas.width, canvas.height);
      apply(canvas);
    } catch {
      alert("Görsel okunamadı. PNG, JPG veya WebP seç.");
    } finally {
      URL.revokeObjectURL(url);
    }
  };
}
choose("upload", "productFile", (img) => {
  setProduct(img);
  render();
});
$("clearLogo").onclick = () => {
  setProduct(null);
  render();
};
$("brand").onclick = () => $("settings").showModal();
$("close").onclick = () => $("settings").close();
const defaultLogo =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36"><rect width="36" height="36" rx="10" fill="#6745ee"/><path d="M7 13 18 7 29 13 18 19Z M7 18 18 24 29 18 M7 23 18 29 29 23" fill="none" stroke="white" stroke-width="2.3" stroke-linejoin="round" stroke-linecap="round"/></svg>',
  );
function logo(src) {
  $("logo").src = $("favicon").href = src || defaultLogo;
}
function cache(key, value) {
  try {
    if (value === undefined) return localStorage.getItem("kapak." + key);
    localStorage.setItem("kapak." + key, value);
  } catch {}
}
function setTheme(mode) {
  const dark = mode === "dark";
  document.body.classList.toggle("dark", dark);
  $("theme").title = dark ? "Açık temaya geç" : "Koyu temaya geç";
  $("theme").setAttribute("aria-label", $("theme").title);
  $("theme")
    .querySelector("path")
    .setAttribute(
      "d",
      dark
        ? "M12 7a5 5 0 1 0 .01 0M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1"
        : icons.moon,
    );
}
$("theme").onclick = () => {
  const next = document.body.classList.contains("dark") ? "light" : "dark";
  setTheme(next);
  cache("theme", next);
};
let config = {};
choose("pick", "siteFile", (canvas) => {
  const data = canvas.toDataURL();
  logo(data);
  cache("logo", data);
  $("settings").close();
});
$("restore").onclick = () => {
  cache("logo", "");
  logo(config.logo);
  $("settings").close();
};
$("logo").onerror = () => logo(defaultLogo);
async function init() {
  try {
    config = await (await fetch("./config.json", { cache: "no-store" })).json();
  } catch {}
  const name = config.projectName || "Thumb Studio";
  document.title = name + " • İlan kapağı oluşturucu";
  const parts = name.trim().split(/\s+/);
  $("brandName").textContent =
    parts.length > 1 ? parts.slice(0, -1).join(" ") : name;
  if (parts.length > 1) {
    const span = document.createElement("span");
    span.textContent = " " + parts.at(-1);
    $("brandName").append(span);
  }
  logo(cache("logo") || config.logo);
  setTheme(cache("theme") || config.theme);
}
let watermark = true;
$("wm").oninput = (e) => (watermark = e.target.checked);
setProduct(null);
selectTemplate(4);
const ready = Promise.allSettled([
  init(),
  document.fonts.load("100px Poster"),
  document.fonts.load("700 34px Inter"),
]).then(render);
