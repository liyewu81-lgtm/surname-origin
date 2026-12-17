// 页面交互：查询 → 翻族谱动画 → 结果卡片 → 生成海报。
// 数据和查找函数来自 data.js，海报来自 poster.js，品牌配置来自 config.js。

const $ = (id) => document.getElementById(id);
const form = $("search-form");
const input = $("search-input");
const result = $("result");
const loading = $("loading");
const modal = $("poster-modal");

$("brand").textContent = CONFIG.brand;
$("count").textContent = SURNAMES.length;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function section(title, content) {
  const frag = document.createDocumentFragment();
  frag.append(el("h3", "", title), content);
  return frag;
}

function tags(items) {
  const box = el("div", "tags");
  items.forEach((t) => box.append(el("span", "", t)));
  return box;
}

function renderCard(s) {
  const card = el("article", "card");

  const head = el("div", "card-head");
  head.append(el("span", s.name.length > 1 ? "big compound" : "big", s.name));
  const meta = el("div", "meta");
  meta.append(el("strong", "", `${s.name}氏`), el("br"), document.createTextNode(`拼音 ${s.pinyin} · 源出 ${s.source}`));
  head.append(meta);
  card.append(head);

  card.append(el("p", "motto", `天下${s.name}氏，望出${s.junwang.join("、")}`));

  const origins = el("ul");
  s.origins.forEach((o) => origins.append(el("li", "", o)));
  card.append(section("起源", origins));
  card.append(section("堂号", tags(s.tanghao)));

  const famous = el("ul");
  s.famous.forEach((p) => {
    const li = el("li");
    li.append(el("strong", "", p.name), el("span", "era", `（${p.era}）`), document.createTextNode(p.desc));
    famous.append(li);
  });
  card.append(section("同姓先贤", famous));
  card.append(section("分布地区", el("p", "", s.regions)));

  const actions = el("div", "actions");
  const make = el("button", "primary", "生成我的姓氏名片");
  make.type = "button";
  make.addEventListener("click", () => openPoster(s, make));
  const again = el("button", "ghost", "再查一个姓");
  again.type = "button";
  again.addEventListener("click", () => {
    input.value = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
    input.focus();
  });
  actions.append(make, again);

  const wrap = document.createDocumentFragment();
  wrap.append(card, actions);
  return wrap;
}

function renderNotFound(query) {
  const name = guessSurname(query);
  const box = el("div", "notice");
  box.append(document.createTextNode("暂未收录“"), el("strong", "", name), document.createTextNode("”姓"));
  box.append(el("p", "sub", CONFIG.notFoundTip));
  return box;
}

const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let busy = false;

// 翻族谱 → 盖印章 → 出结果，约 1.3 秒，增加一点仪式感
async function show(query) {
  const q = String(query || "").trim();
  if (!q || busy) return;
  busy = true;
  input.blur();
  result.replaceChildren();

  const found = findSurnames(q);
  $("loading-seal").textContent = found.length ? found[0].name : "?";
  $("loading-text").textContent = "正在翻阅族谱……";
  loading.classList.remove("stamped");
  loading.hidden = false;
  loading.scrollIntoView({ behavior: "smooth", block: "center" });

  await wait(900);
  loading.classList.add("stamped");
  $("loading-text").textContent = found.length ? "寻得源流" : "族谱中暂无记载";
  await wait(450);
  loading.hidden = true;

  if (found.length) {
    found.forEach((s) => result.append(renderCard(s)));
  } else {
    result.append(renderNotFound(q));
  }
  result.scrollIntoView({ behavior: "smooth", block: "start" });
  busy = false;
}

async function openPoster(s, button) {
  const label = button.textContent;
  button.textContent = "名片生成中……";
  button.disabled = true;
  try {
    const { url, qrBlocked } = await makePoster(s, CONFIG);
    $("poster-img").src = url;
    const note = $("poster-note");
    note.hidden = !qrBlocked;
    note.textContent = qrBlocked ? "本地直接打开时无法放入二维码，部署到网站后即可正常显示。" : "";
    modal.hidden = false;
  } finally {
    button.textContent = label;
    button.disabled = false;
  }
}

$("poster-close").addEventListener("click", () => { modal.hidden = true; });
modal.addEventListener("click", (e) => { if (e.target === modal) modal.hidden = true; });

form.addEventListener("submit", (e) => {
  e.preventDefault();
  show(input.value);
});

SURNAMES.forEach((s) => {
  const b = el("button", "", s.name);
  b.type = "button";
  b.addEventListener("click", () => {
    input.value = s.name;
    show(s.name);
  });
  $("surname-list").append(b);
});
