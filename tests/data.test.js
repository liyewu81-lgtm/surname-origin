const test = require("node:test");
const assert = require("node:assert/strict");
const { SURNAMES, findSurnames, guessSurname } = require("../data.js");

const names = (list) => list.map((s) => s.name);

test("收录至少 100 个姓氏", () => {
  assert.ok(SURNAMES.length >= 100, `目前只有 ${SURNAMES.length} 个`);
});

test("每个姓氏的资料字段齐全", () => {
  for (const s of SURNAMES) {
    assert.ok(s.name, "缺少姓氏");
    assert.match(s.pinyin, /^[a-z]+$/, `${s.name} 的拼音格式不对`);
    assert.ok(s.source && s.source.length <= 8, `${s.name} 的源出缺失或太长（海报放不下）`);
    for (const key of ["origins", "junwang", "tanghao", "famous"]) {
      assert.ok(Array.isArray(s[key]) && s[key].length > 0, `${s.name} 缺少 ${key}`);
      assert.ok(s[key].every(Boolean), `${s.name} 的 ${key} 有空项`);
    }
    for (const p of s.famous) {
      assert.ok(p.name && p.era && p.desc, `${s.name} 的名人资料不完整：${JSON.stringify(p)}`);
    }
    assert.ok(s.regions, `${s.name} 缺少分布地区`);
  }
});

test("姓氏不重复", () => {
  const all = names(SURNAMES);
  assert.equal(new Set(all).size, all.length);
});

test("按汉字查找，可带“氏”“姓”", () => {
  assert.deepEqual(names(findSurnames("吴")), ["吴"]);
  assert.deepEqual(names(findSurnames(" 欧阳 ")), ["欧阳"]);
  assert.deepEqual(names(findSurnames("吴氏")), ["吴"]);
  assert.deepEqual(names(findSurnames("诸葛姓")), ["诸葛"]);
});

test("输入全名时取出姓，复姓优先", () => {
  assert.deepEqual(names(findSurnames("王小明")), ["王"]);
  assert.deepEqual(names(findSurnames("欧阳修")), ["欧阳"]);
  assert.deepEqual(names(findSurnames("司马光")), ["司马"]);
  assert.deepEqual(names(findSurnames("上官婉儿")), ["上官"]);
});

test("按拼音查找，不区分大小写，同音姓都返回", () => {
  assert.deepEqual(names(findSurnames("ZHAO")), ["赵"]);
  assert.deepEqual(names(findSurnames("xu")).sort(), ["徐", "许"].sort());
  assert.deepEqual(names(findSurnames("ou yang")), ["欧阳"]);
});

test("未收录或空输入返回空数组，并能取出用户的姓", () => {
  assert.deepEqual(findSurnames("岳"), []);
  assert.deepEqual(findSurnames("岳飞"), []);
  assert.deepEqual(findSurnames(""), []);
  assert.deepEqual(findSurnames(null), []);
  assert.equal(guessSurname("岳飞"), "岳");
  assert.equal(guessSurname("欧阳某"), "欧阳");
});
