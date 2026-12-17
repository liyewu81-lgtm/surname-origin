// 页面交互：查询姓氏并显示结果。数据和查找函数来自 data.js。
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const result = document.getElementById("result");
const list = document.getElementById("surname-list");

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

  const title = el("div", "card-title");
  title.append(el("span", "big", s.name), el("span", "py", s.pinyin));
  card.append(title);

  const origins = el("ul");
  s.origins.forEach((o) => origins.append(el("li", "", o)));
  card.append(section("起源", origins));

  card.append(section("郡望", tags(s.junwang)));
  card.append(section("堂号", tags(s.tanghao)));

  const famous = el("ul");
  s.famous.forEach((p) => {
    const li = el("li");
    li.append(el("strong", "", p.name), el("span", "era", `（${p.era}）`), document.createTextNode(p.desc));
    famous.append(li);
  });
  card.append(section("历史名人", famous));

  card.append(section("分布地区", el("p", "", s.regions)));
  return card;
}

function show(query) {
  result.replaceChildren();
  const q = String(query || "").trim();
  if (!q) return;
  const found = findSurnames(q);
  if (!found.length) {
    result.append(el("p", "notice", `暂未收录“${q}”姓，可以从下面已收录的姓氏中选择。`));
    return;
  }
  found.forEach((s) => result.append(renderCard(s)));
}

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
    result.scrollIntoView({ behavior: "smooth" });
  });
  list.append(b);
});
