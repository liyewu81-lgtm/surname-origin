const test = require("node:test");
const assert = require("node:assert/strict");
const { SURNAMES, findSurnames } = require("../data.js");

test("每个姓氏的资料字段齐全", () => {
  for (const s of SURNAMES) {
    assert.ok(s.name, "缺少姓氏");
    assert.match(s.pinyin, /^[a-z]+$/, `${s.name} 的拼音格式不对`);
    for (const key of ["origins", "junwang", "tanghao", "famous"]) {
      assert.ok(Array.isArray(s[key]) && s[key].length > 0, `${s.name} 缺少 ${key}`);
    }
    for (const p of s.famous) {
      assert.ok(p.name && p.era && p.desc, `${s.name} 的名人资料不完整`);
    }
    assert.ok(s.regions, `${s.name} 缺少分布地区`);
  }
});

test("姓氏不重复", () => {
  const names = SURNAMES.map((s) => s.name);
  assert.equal(new Set(names).size, names.length);
});

test("按汉字查找", () => {
  assert.deepEqual(findSurnames("吴").map((s) => s.name), ["吴"]);
  assert.deepEqual(findSurnames(" 欧阳 ").map((s) => s.name), ["欧阳"]);
});

test("按拼音查找，不区分大小写，同音姓都返回", () => {
  assert.deepEqual(findSurnames("WU").map((s) => s.name), ["吴"]);
  assert.deepEqual(findSurnames("xu").map((s) => s.name).sort(), ["徐", "许"].sort());
  assert.deepEqual(findSurnames("ou yang").map((s) => s.name), ["欧阳"]);
});

test("未收录或空输入返回空数组", () => {
  assert.deepEqual(findSurnames("龙"), []);
  assert.deepEqual(findSurnames(""), []);
  assert.deepEqual(findSurnames(null), []);
});
