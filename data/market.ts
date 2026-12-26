// 市场数据看板：GTA 关键指标与利率追踪
// 数据为 2026-10-18 搜集的研究快照，页面上会明确标注"数据截至"时间；
// 日常更新走每日情报 cron，结构性数据按月/季刷新。

export interface MarketMetric {
  label: string;
  value: string;
  change?: string; // 同比 / 环比
  trend?: "up" | "down" | "flat";
  note?: string;
}

export interface MarketSection {
  id: string;
  title: string;
  asOf: string; // 数据截至
  source: string;
  metrics: MarketMetric[];
  wendyTake?: string; // Wendy 解读
}

export const marketSections: MarketSection[] = [
  {
    id: "gta-overview",
    title: "GTA 整体市场",
    asOf: "2026 年 11 月",
    source: "TRREB Market Watch",
    metrics: [
      { label: "成交套数", value: "4,471", change: "同比 -9.9%", trend: "down", note: "季调后环比 -9.2% 至 4,752 套，2月以来最低" },
      { label: "新增房源", value: "10,207", change: "同比 -8.4%", trend: "down", note: "在售库存同比 -7.2% 至 22,396 套" },
      { label: "平均成交价", value: "$991,853", change: "同比 -4.6%", trend: "down", note: "8月以来首次跌破100万" },
      { label: "MLS 房价指数", value: "-4.4%", change: "同比", trend: "down", note: "基准价 $919,000；季调后环比 -0.6% 至 $930,000" },
      { label: "在售库存", value: "22,396", change: "同比 -7.2%", trend: "down", note: "新挂牌与在售同步收缩" },
    ],
    wendyTake:
      "11月成交4,471套同比-9.9%、季调环比-9.2%，为2月以来最低月成交；均价$991,853同比-4.6%、8月以来首次跌破100万；Condo基准价跌7.1%至$524,100，跌幅最大。这是10月加息后遗症仍在释放，但新挂牌也同比少8.4%、在售库存同比-7.2%，供应没有泛滥。12月4日就业数据已出炉：新增2.39万、失业率6.4%，好于预期，加息预期进一步巩固；12月9日议息是下一个变数，买家仍有议价空间，卖家定价要贴紧成交价。",
  },
  {
    id: "housing-types",
    title: "各房型价格",
    asOf: "2026 年 Q3",
    source: "Royal LePage / TRREB",
    metrics: [
      { label: "独立屋中位价", value: "$1,364,400", change: "Q3", trend: "flat", note: "Royal LePage" },
      { label: "Condo 中位价", value: "$641,500", change: "Q3", trend: "flat", note: "Royal LePage" },
      { label: "Condo 基准价", value: "$527,200", change: "同比 -6%", trend: "down" },
      { label: "Q4 房价预测", value: "-2%", change: "Royal LePage 预测", trend: "down" },
    ],
    wendyTake:
      "Condo 是明确的买方市场，独立屋要具体到小区看，不能一概而论。Q4 预测再跌 2%，年底可能是议价窗口。",
  },
  {
    id: "rates",
    title: "利率追踪",
    asOf: "2026 年 12 月 26 日（2027展望/WOWA定价）",
    source: "Bank of Canada / 市场报价",
    metrics: [
      { label: "政策利率", value: "2.75%", change: "12 月 9 日再 +25 基点，连续第二次加息", trend: "up" },
      { label: "最优惠利率 Prime", value: "4.95%", change: "六大行 12 月 10 日生效", trend: "up", note: "TD Mortgage Prime 预计约 5.10%" },
      { label: "5 年固定最低", value: "4.39%", change: "WOWA 12 月 15 日受保最低报价，30天+13基点", trend: "up", note: "常规最低 4.44%；受保价 30 天升 13 基点，须核资格" },
      { label: "5 年浮动最低", value: "3.84%", change: "WOWA 12 月 15 日受保最低报价，30天+24基点", trend: "up", note: "常规最低 3.90%；Prime 4.95%" },
      { label: "5 年国债收益率", value: "3.40%", change: "12 月 18 日下午，较上周五3.31%升约9.5基点", trend: "up", note: "CMT追踪；RBC/Scotia五年固定上调5基点、TD下调5基点（挂牌价）" },
      { label: "11 月 CPI", value: "2.4%", change: "12 月 14 日公布，10 月为 3.1%", trend: "down", note: "CPI-trim 1.7%、median 2.0%；住房分项 1.4%" },
      { label: "下次议息", value: "2027 年 1 月 27 日", note: "同日发布货币政策报告" },
    ],
    wendyTake:
      "12 月 9 日央行连续第二次加息至 2.75%，六大行 Prime 12 月 10 日升至 4.95%。浮动与 HELOC 持有者立即重算月供，买家预批按新 Prime 复核；WOWA 12 月 10 日快照：受保 5 年固定最低 4.39%、浮动最低 3.75%（常规浮动 3.90%），均为最低报价、须核资格。下次议息 2027 年 1 月 27 日。加息后三天22家机构调房贷价（65升对3降，最佳常规5年固定4.59%）；Desjardins预计2027年政策利率不动、5年债息年中降至3.15%，固定或有下调空间（预测非承诺）。12月14日11月CPI实际2.4%低于预期、核心trim 1.7%/median 2.0%，1月议息暂停可能性上升但非保证；RateHunter 12月14日数据显示选5年固定的中位溢价已收窄至0.49个百分点。12月15日CMHC Toronto 11月开工3,339套同比增63%但累计仍跌4%，以租赁用途为主；Macklem同日讲话未提货币政策，1月27日议息无新信号。12月16日C-42御准成法，海外买家禁令延至2029年1月1日、新房豁免仍待规例；RBC预计2027年上半年再加息，与Desjardins料全年不动分歧。12月17日CBRE指市场料1月27日暂停、三连加息概率低于20%，但仍料2027年年中再加一次；Teranet 11月Toronto指数环比跌0.5%，Zoocasa回顾安省28市26个下跌。12月18日大行固定利率分化：RBC五年固定5.19%、Scotia eHome 5.08%各上调5基点，TD下调5基点至5.24%（挂牌价）；统计局同日公布10月住宅建筑投资环比跌2.2%至$155亿，安省单户降幅居前。12月17日Scotiabank预测2027年上半年再加息三次至3.5%（机构预测，与Desjardins料全年不动分歧）；12月19日Best Rates快照受保五年固定最低4.39%、浮动3.85%，Prime 4.95%。12月21日TD Securities称2027年再加息理据不足、2.75%已回中性区间中点，但风险仍偏向再加息，与Scotiabank三次加息至3.5%的基准情景分歧；12月22日BILD公布11月GTA新房售1,313套，低层1,104套靠HST退税撑场，高层仅209套、库存约43个月。12月22日CIBC指央行在2003年来最弱数据背景下加息、主张1月27日看数据定方向，最低五年固定4.39%/浮动3.90%，2027续约月供最高或升19.2%；同日统计局NHPI显示Toronto新房价格11月跌0.8%、同比跌5.0%至103.9，房屋部分100.2近2016年底水平。12月23日央行纪要确认12月加息为明确共识、2.75%为中性区间中点且住房活动仍低迷；同日10月GDP增0.2%、11月初估跌0.1%，RBC/CIBC/TD料1月27日按兵不动；RBC Q3 Toronto负担指数63.4%，且未含秋季两次加息。12月24日CP年终展望：RBC料2027年累计加息50基点至3.25%，Royal LePage料Q4全国房价升2%、RE/MAX料销量升1%/均价升1.1%，Desjardins料Toronto仍偏买方；WOWA同日CORRA定价指1月暂停概率86%、4月升至3%、9月3.25%，Prime年底料5.45%，最低五年固定4.39%/浮动约3.75%（最低报价口径）。",
  },
  {
    id: "condo-market",
    title: "Condo 市场深读",
    asOf: "2026 年 Q3（Urbanation 新盘调查）",
    source: "Urbanation / TRREB",
    metrics: [
      { label: "新盘 Q3 销量", value: "760 套", change: "同比翻倍，连续 2 季度增长", trend: "up", note: "但仍比 Q3 十年均值低 78%" },
      { label: "批量交易", value: "$763 /呎", change: "低于原售价约 40%", trend: "down", note: "339 套占 Q3 销量 45%" },
      { label: "竣工未售", value: "5,127 套", change: "环比 -7%，四年首次下降", trend: "down" },
      { label: "楼花销量", value: "60 套", change: "同比 -61%，连续 12 季度下降", trend: "down" },
    ],
    wendyTake:
      "新盘的去化引擎彻底切换：卖出去的几乎全是竣工盘打折货，楼花继续躺平。5127 套竣工未售仍是压顶石，但库存首次下降、投资机构开始扫货，是底部正在构筑的信号。自住买家慢慢挑，不用抢；楼花继续避开。",
  },
  {
    id: "ontario-2027",
    title: "安省 2027 年展望",
    asOf: "2026 年 10 月 29 日（安省秋季经济报告）",
    source: "安省秋季经济报告 / Desjardins 预测",
    metrics: [
      { label: "新开工", value: "65,100 套", change: "2027 年预测，较 3 月预算下调 5,200 套", trend: "flat", note: "2026 年 64,700 套，2028 年 71,700 套" },
      { label: "成屋销量", value: "+7.8%", change: "2027 年预测（秋季经济报告）", trend: "up" },
      { label: "平均房价", value: "+1.4%", change: "2027 年预测（秋季经济报告）", trend: "up", note: "2026 年预计 -2.4%" },
      { label: "加息预期", value: "2 次", change: "2027 年", trend: "up", note: "Desjardins 预测，利率环境依然有挑战" },
    ],
    wendyTake:
      "官方自己把 2027 年开工预期砍到 65,100 套，三年累计少 15,400 套——供应紧张是中长期的事，但价格预测只有 +1.4%，量升价稳。今年 Q4 到明年 Q1 仍是买家议价窗口，卖家可以熬到明春。",
  },
];

export const marketUpdatedAt = "2026-12-26";
