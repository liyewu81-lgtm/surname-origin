// 姓氏资料：综合常见姓氏典籍与族谱的通行说法。
// 同一姓氏往往有多个来源，这里只收录流传较广的几种，仅供参考。
const SURNAMES = [
  {
    name: "王", pinyin: "wang",
    origins: [
      "源于姬姓：周灵王太子晋的后代，因是王族之后，号称“王家”，以王为氏。",
      "源于子姓：商代比干的后代，以王为氏。",
      "源于妫姓：战国时齐国王族田氏的后代，亡国后以王为氏。",
    ],
    junwang: ["太原", "琅琊"],
    tanghao: ["三槐堂", "太原堂", "琅琊堂"],
    famous: [
      { name: "王羲之", era: "东晋", desc: "书法家，被誉为“书圣”" },
      { name: "王安石", era: "北宋", desc: "政治家、文学家，主持变法" },
      { name: "王守仁", era: "明", desc: "思想家，号阳明，心学集大成者" },
    ],
    regions: "全国分布广泛，北方尤多，如河北、山东、河南等地。",
  },
  {
    name: "李", pinyin: "li",
    origins: [
      "源于嬴姓：皋陶任大理（掌管刑狱的官），子孙以官为氏，称“理”氏。",
      "商末理征得罪纣王被杀，其子理利贞逃难时靠吃木子（李子）活命，遂改“理”为“李”。",
    ],
    junwang: ["陇西", "赵郡"],
    tanghao: ["陇西堂", "赵郡堂"],
    famous: [
      { name: "李耳", era: "春秋", desc: "即老子，道家学派创始人" },
      { name: "李白", era: "唐", desc: "诗人，被誉为“诗仙”" },
      { name: "李世民", era: "唐", desc: "唐太宗，开创“贞观之治”" },
      { name: "李清照", era: "宋", desc: "女词人，婉约派代表" },
    ],
    regions: "全国分布广泛，北方较多。",
  },
  {
    name: "张", pinyin: "zhang",
    origins: [
      "源于姬姓：相传黄帝之孙挥发明弓箭，被封为弓正，赐姓张（“弓”与“长”合成）。",
    ],
    junwang: ["清河", "南阳"],
    tanghao: ["清河堂", "百忍堂"],
    famous: [
      { name: "张良", era: "西汉", desc: "谋士，辅佐刘邦建立汉朝" },
      { name: "张衡", era: "东汉", desc: "科学家，发明浑天仪、地动仪" },
      { name: "张仲景", era: "东汉", desc: "医学家，著《伤寒杂病论》" },
    ],
    regions: "全国分布广泛，北方较多，如河北、山东、河南等地。",
  },
  {
    name: "刘", pinyin: "liu",
    origins: [
      "源于祁姓：帝尧的后代刘累善于驯龙，其后人以刘为氏。",
      "汉代以刘为国姓，赐姓刘的人很多，进一步扩大了刘姓人口。",
    ],
    junwang: ["彭城", "沛国", "中山"],
    tanghao: ["彭城堂", "藜照堂"],
    famous: [
      { name: "刘邦", era: "西汉", desc: "汉高祖，西汉开国皇帝" },
      { name: "刘备", era: "三国", desc: "蜀汉开国皇帝" },
      { name: "刘禹锡", era: "唐", desc: "诗人，有“诗豪”之称" },
    ],
    regions: "全国分布广泛，北方较多。",
  },
  {
    name: "陈", pinyin: "chen",
    origins: [
      "源于妫姓：舜的后代胡公满被周武王封于陈国（今河南淮阳一带），陈国灭亡后，子孙以国为氏。",
    ],
    junwang: ["颍川"],
    tanghao: ["颍川堂", "德星堂"],
    famous: [
      { name: "陈胜", era: "秦末", desc: "农民起义领袖" },
      { name: "陈寿", era: "西晋", desc: "史学家，著《三国志》" },
      { name: "陈子昂", era: "唐", desc: "诗人，代表作《登幽州台歌》" },
    ],
    regions: "南方较多，如广东、福建、浙江等地，也是台湾的大姓。",
  },
  {
    name: "杨", pinyin: "yang",
    origins: [
      "源于姬姓：周代杨国（今山西洪洞一带）的后代，以国为氏。",
    ],
    junwang: ["弘农"],
    tanghao: ["四知堂", "弘农堂"],
    famous: [
      { name: "杨震", era: "东汉", desc: "以“天知、地知、你知、我知”拒收贿赂闻名" },
      { name: "杨坚", era: "隋", desc: "隋文帝，统一南北" },
      { name: "杨万里", era: "南宋", desc: "诗人" },
    ],
    regions: "全国分布广泛，西南地区如四川、云南较多。",
  },
  {
    name: "黄", pinyin: "huang",
    origins: [
      "源于嬴姓：伯益的后代被封于黄国（今河南潢川一带），黄国被楚国所灭，子孙以国为氏。",
    ],
    junwang: ["江夏"],
    tanghao: ["江夏堂"],
    famous: [
      { name: "黄香", era: "东汉", desc: "以孝闻名，“扇枕温衾”的主人公" },
      { name: "黄庭坚", era: "北宋", desc: "诗人、书法家" },
      { name: "黄宗羲", era: "明末清初", desc: "思想家、史学家" },
    ],
    regions: "南方较多，如广东、福建、四川等地。",
  },
  {
    name: "赵", pinyin: "zhao",
    origins: [
      "源于嬴姓：造父为周穆王驾车立功，被封于赵城（今山西洪洞一带），子孙以邑为氏。",
    ],
    junwang: ["天水", "涿郡"],
    tanghao: ["天水堂", "半部堂"],
    famous: [
      { name: "赵武灵王", era: "战国", desc: "推行“胡服骑射”改革" },
      { name: "赵匡胤", era: "北宋", desc: "宋太祖，北宋开国皇帝" },
      { name: "赵孟頫", era: "元", desc: "书画家" },
    ],
    regions: "北方较多。",
  },
  {
    name: "吴", pinyin: "wu",
    origins: [
      "源于姬姓：周太王的长子泰伯、次子仲雍让位给弟弟季历，南奔江南建立勾吴国，吴国灭亡后子孙以国为氏。",
    ],
    junwang: ["渤海", "延陵"],
    tanghao: ["至德堂", "延陵堂"],
    famous: [
      { name: "季札", era: "春秋", desc: "吴国公子，以贤德、守信著称，封于延陵" },
      { name: "吴道子", era: "唐", desc: "画家，被尊为“画圣”" },
      { name: "吴承恩", era: "明", desc: "小说家，著《西游记》" },
    ],
    regions: "南方较多，如江苏、浙江、广东、福建等地。",
  },
  {
    name: "周", pinyin: "zhou",
    origins: [
      "源于姬姓：周朝王族的后代，周朝灭亡后以国为氏。",
    ],
    junwang: ["汝南"],
    tanghao: ["爱莲堂", "汝南堂"],
    famous: [
      { name: "周公旦", era: "西周", desc: "辅佐周成王，制礼作乐" },
      { name: "周瑜", era: "三国", desc: "东吴名将，赤壁之战主帅" },
      { name: "周敦颐", era: "北宋", desc: "理学家，著《爱莲说》" },
    ],
    regions: "全国分布广泛，南方稍多。",
  },
  {
    name: "徐", pinyin: "xu",
    origins: [
      "源于嬴姓：伯益之子若木被封于徐国（今江苏、安徽北部一带），徐国灭亡后子孙以国为氏。",
    ],
    junwang: ["东海"],
    tanghao: ["东海堂", "南州堂"],
    famous: [
      { name: "徐福", era: "秦", desc: "方士，传说率童男童女东渡求仙" },
      { name: "徐光启", era: "明", desc: "科学家，与利玛窦合译《几何原本》" },
      { name: "徐霞客", era: "明", desc: "地理学家、旅行家，著《徐霞客游记》" },
    ],
    regions: "华东较多，如江苏、浙江等地。",
  },
  {
    name: "孙", pinyin: "sun",
    origins: [
      "源于姬姓：卫国公族惠孙的后代，以孙为氏。",
      "源于妫姓：齐国大夫田书伐莒有功，被赐姓孙，孙武即出自这一支。",
      "源于芈姓：楚国令尹孙叔敖的后代。",
    ],
    junwang: ["乐安", "富春"],
    tanghao: ["乐安堂", "映雪堂"],
    famous: [
      { name: "孙武", era: "春秋", desc: "军事家，著《孙子兵法》" },
      { name: "孙思邈", era: "唐", desc: "医学家，被尊为“药王”" },
      { name: "孙中山", era: "近代", desc: "民主革命先行者" },
    ],
    regions: "北方较多，山东尤多。",
  },
  {
    name: "马", pinyin: "ma",
    origins: [
      "源于嬴姓：战国时赵国名将赵奢被封为马服君，子孙以“马”为氏。",
    ],
    junwang: ["扶风"],
    tanghao: ["扶风堂", "伏波堂"],
    famous: [
      { name: "马援", era: "东汉", desc: "伏波将军，“马革裹尸”的出处" },
      { name: "马致远", era: "元", desc: "曲作家，代表作《天净沙·秋思》" },
    ],
    regions: "西北较多，也是回族的常见姓氏。",
  },
  {
    name: "朱", pinyin: "zhu",
    origins: [
      "源于曹姓：周代邾国的后代，邾国被楚国所灭后，子孙去掉“邑”旁，以朱为氏。",
    ],
    junwang: ["沛国", "吴郡"],
    tanghao: ["紫阳堂", "沛国堂"],
    famous: [
      { name: "朱熹", era: "南宋", desc: "理学家，号紫阳" },
      { name: "朱元璋", era: "明", desc: "明太祖，明朝开国皇帝" },
      { name: "朱自清", era: "现代", desc: "散文家，代表作《背影》" },
    ],
    regions: "全国分布广泛，华东较多。",
  },
  {
    name: "胡", pinyin: "hu",
    origins: [
      "源于妫姓：陈国开国君主胡公满谥号为“胡”，后代以谥号为氏。",
    ],
    junwang: ["安定"],
    tanghao: ["安定堂"],
    famous: [
      { name: "胡瑗", era: "北宋", desc: "教育家，世称“安定先生”" },
      { name: "胡雪岩", era: "清", desc: "商人，创办胡庆余堂" },
      { name: "胡适", era: "现代", desc: "学者，新文化运动代表人物" },
    ],
    regions: "全国分布广泛，华东、中南较多。",
  },
  {
    name: "郭", pinyin: "guo",
    origins: [
      "源于姬姓：周文王的弟弟虢叔被封于虢国，“虢”与“郭”读音相近，后代以郭为氏。",
    ],
    junwang: ["太原", "汾阳"],
    tanghao: ["汾阳堂"],
    famous: [
      { name: "郭子仪", era: "唐", desc: "名将，平定安史之乱，封汾阳王" },
      { name: "郭守敬", era: "元", desc: "天文学家，主持编制《授时历》" },
    ],
    regions: "北方较多，如河南、山东等地。",
  },
  {
    name: "何", pinyin: "he",
    origins: [
      "源于姬姓：战国时韩国灭亡后，韩王族后裔流落江淮，因当地“韩”“何”读音相近，改姓何。",
    ],
    junwang: ["庐江"],
    tanghao: ["庐江堂"],
    famous: [
      { name: "何休", era: "东汉", desc: "经学家" },
      { name: "何绍基", era: "清", desc: "书法家" },
    ],
    regions: "全国分布，南方较多，如广东、四川、湖南等地。",
  },
  {
    name: "林", pinyin: "lin",
    origins: [
      "源于子姓：商代比干被纣王所杀，其子坚逃到长林山中避难，周武王赐姓林。",
    ],
    junwang: ["西河", "济南"],
    tanghao: ["西河堂", "九牧堂"],
    famous: [
      { name: "林逋", era: "北宋", desc: "诗人，隐居西湖，有“梅妻鹤子”之称" },
      { name: "林则徐", era: "清", desc: "政治家，主持虎门销烟" },
    ],
    regions: "东南沿海较多，如福建、广东、浙江，也是台湾的大姓。",
  },
  {
    name: "高", pinyin: "gao",
    origins: [
      "源于姜姓：齐太公的后代公子高，其孙傒以祖父的字为氏。",
    ],
    junwang: ["渤海"],
    tanghao: ["渤海堂"],
    famous: [
      { name: "高渐离", era: "战国", desc: "燕国乐师，荆轲的好友" },
      { name: "高适", era: "唐", desc: "边塞诗人" },
    ],
    regions: "全国分布广泛，北方较多。",
  },
  {
    name: "罗", pinyin: "luo",
    origins: [
      "源于妘姓：祝融的后代建立罗国，罗国被楚国所灭后，子孙以国为氏。",
    ],
    junwang: ["豫章"],
    tanghao: ["豫章堂"],
    famous: [
      { name: "罗隐", era: "唐末", desc: "诗人" },
      { name: "罗贯中", era: "元末明初", desc: "小说家，著《三国演义》" },
    ],
    regions: "南方较多，如江西、湖南、广东、四川等地。",
  },
  {
    name: "郑", pinyin: "zheng",
    origins: [
      "源于姬姓：周宣王的弟弟友被封于郑，即郑桓公；郑国被韩国所灭后，子孙以国为氏。",
    ],
    junwang: ["荥阳"],
    tanghao: ["荥阳堂"],
    famous: [
      { name: "郑玄", era: "东汉", desc: "经学家，遍注儒家经典" },
      { name: "郑和", era: "明", desc: "航海家，七下西洋" },
      { name: "郑成功", era: "明末清初", desc: "收复台湾" },
      { name: "郑板桥", era: "清", desc: "书画家，“扬州八怪”之一" },
    ],
    regions: "全国分布，福建、广东、浙江、河南较多。",
  },
  {
    name: "梁", pinyin: "liang",
    origins: [
      "源于嬴姓：秦仲的小儿子康被封于梁国，梁国被秦国所灭后，子孙以国为氏。",
    ],
    junwang: ["安定"],
    tanghao: ["安定堂"],
    famous: [
      { name: "梁鸿", era: "东汉", desc: "隐士，与妻子孟光“举案齐眉”" },
      { name: "梁启超", era: "近代", desc: "思想家、学者" },
    ],
    regions: "南方较多，如广东、广西等地。",
  },
  {
    name: "谢", pinyin: "xie",
    origins: [
      "源于姜姓：周宣王将申伯封于谢邑，后代以邑为氏。",
    ],
    junwang: ["陈郡"],
    tanghao: ["宝树堂", "东山堂"],
    famous: [
      { name: "谢安", era: "东晋", desc: "政治家，“东山再起”的出处" },
      { name: "谢灵运", era: "南朝", desc: "山水诗派开创者" },
      { name: "谢朓", era: "南朝", desc: "诗人" },
    ],
    regions: "南方较多，如广东、福建、江西、湖南、四川等地。",
  },
  {
    name: "宋", pinyin: "song",
    origins: [
      "源于子姓：商纣王的庶兄微子启被周朝封于宋国，宋国灭亡后子孙以国为氏。",
    ],
    junwang: ["京兆", "广平"],
    tanghao: ["京兆堂"],
    famous: [
      { name: "宋玉", era: "战国", desc: "辞赋家" },
      { name: "宋慈", era: "南宋", desc: "法医学家，著《洗冤集录》" },
      { name: "宋应星", era: "明", desc: "科学家，著《天工开物》" },
    ],
    regions: "北方较多。",
  },
  {
    name: "唐", pinyin: "tang",
    origins: [
      "源于祁姓：帝尧号陶唐氏，后代以唐为氏。",
    ],
    junwang: ["晋昌", "晋阳"],
    tanghao: ["晋昌堂"],
    famous: [
      { name: "唐寅", era: "明", desc: "书画家、诗人，即唐伯虎" },
      { name: "唐顺之", era: "明", desc: "文学家，抗倭名臣" },
    ],
    regions: "南方较多，如湖南、四川、广西等地。",
  },
  {
    name: "许", pinyin: "xu",
    origins: [
      "源于姜姓：伯夷的后代文叔被封于许国（今河南许昌一带），子孙以国为氏。",
    ],
    junwang: ["高阳", "汝南"],
    tanghao: ["高阳堂"],
    famous: [
      { name: "许慎", era: "东汉", desc: "文字学家，著《说文解字》" },
      { name: "许衡", era: "元", desc: "理学家、教育家" },
    ],
    regions: "全国分布，华东、华南较多。",
  },
  {
    name: "韩", pinyin: "han",
    origins: [
      "源于姬姓：晋国大夫韩武子被封于韩原，后来三家分晋建立韩国，韩国灭亡后子孙以国为氏。",
    ],
    junwang: ["南阳", "颍川"],
    tanghao: ["昌黎堂", "南阳堂"],
    famous: [
      { name: "韩非", era: "战国", desc: "法家思想集大成者" },
      { name: "韩信", era: "西汉", desc: "军事家，“兵仙”" },
      { name: "韩愈", era: "唐", desc: "文学家，唐宋八大家之首" },
    ],
    regions: "北方较多。",
  },
  {
    name: "邓", pinyin: "deng",
    origins: [
      "源于曼姓：商周时的邓国（今河南邓州一带）被楚国所灭，子孙以国为氏。",
    ],
    junwang: ["南阳"],
    tanghao: ["南阳堂", "高密堂"],
    famous: [
      { name: "邓禹", era: "东汉", desc: "开国功臣，云台二十八将之首，封高密侯" },
      { name: "邓艾", era: "三国", desc: "魏国名将，灭蜀" },
    ],
    regions: "南方较多，如广东、四川、湖南、广西等地。",
  },
  {
    name: "冯", pinyin: "feng",
    origins: [
      "源于姬姓：毕万的后代被封于冯城，子孙以邑为氏。",
    ],
    junwang: ["始平", "上党"],
    tanghao: ["始平堂", "大树堂"],
    famous: [
      { name: "冯异", era: "东汉", desc: "开国名将，人称“大树将军”" },
      { name: "冯梦龙", era: "明", desc: "文学家，编“三言”" },
    ],
    regions: "北方较多。",
  },
  {
    name: "曹", pinyin: "cao",
    origins: [
      "源于颛顼：陆终的第五子安被赐姓曹。",
      "源于姬姓：周文王之子曹叔振铎被封于曹国，后代以国为氏。",
    ],
    junwang: ["谯郡"],
    tanghao: ["谯国堂"],
    famous: [
      { name: "曹操", era: "东汉末", desc: "政治家、军事家、诗人" },
      { name: "曹植", era: "三国", desc: "诗人，“才高八斗”" },
      { name: "曹雪芹", era: "清", desc: "小说家，著《红楼梦》" },
    ],
    regions: "全国分布，华中、华东较多。",
  },
  {
    name: "欧阳", pinyin: "ouyang",
    origins: [
      "源于姒姓：越王勾践的后代被封于乌程欧余山之南（山南为阳），称欧阳亭侯，子孙以封地为氏。",
    ],
    junwang: ["渤海"],
    tanghao: ["渤海堂"],
    famous: [
      { name: "欧阳询", era: "唐", desc: "书法家，“欧体”创始人" },
      { name: "欧阳修", era: "北宋", desc: "文学家，唐宋八大家之一" },
    ],
    regions: "南方较多，如湖南、江西、广东等地。",
  },
  {
    name: "司马", pinyin: "sima",
    origins: [
      "以官为氏：周代程伯休父任司马（掌管军事的官）立有大功，后代以官名为氏。",
    ],
    junwang: ["河内"],
    tanghao: ["河内堂"],
    famous: [
      { name: "司马迁", era: "西汉", desc: "史学家，著《史记》" },
      { name: "司马懿", era: "三国", desc: "魏国重臣，西晋王朝的奠基人" },
      { name: "司马光", era: "北宋", desc: "史学家，主编《资治通鉴》" },
    ],
    regions: "人数较少，散见于各地。",
  },
];

// 按姓氏汉字或拼音查找；拼音不区分大小写，可带空格。
// 返回匹配到的姓氏数组（拼音可能对应多个姓，如 xu 对应徐、许）。
function findSurnames(query) {
  const q = String(query || "").trim();
  if (!q) return [];
  const byName = SURNAMES.filter((s) => s.name === q);
  if (byName.length) return byName;
  const py = q.toLowerCase().replace(/\s+/g, "");
  return SURNAMES.filter((s) => s.pinyin === py);
}

if (typeof module !== "undefined") {
  module.exports = { SURNAMES, findSurnames };
}
