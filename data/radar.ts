// 雷达信息流种子数据：每日精选的多伦多 GTA 地产动态
// 字段约定：每条 = 一条"情报"，含信源、标签、热度与 Wendy 点评
// points / image：总结图卡片用（scripts/shot-summaries.sh 截图生成）

export interface RadarItem {
  id: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  source: string;
  firstHand: boolean; // 是否一手来源（官方/机构原始发布）
  tags: string[];
  heat: number; // 热度 0-100
  points: string[]; // 总结图：3 条关键点
  image: string; // 总结图路径 /summaries/<id>.jpg
  title: string;
  summary: string;
  wendyNote: string; // Wendy 点评：这条情报对买卖/租赁决策意味着什么
  url: string;
}

export const radarItems: RadarItem[] = [
{
  "id": "toronto-rental-snapshot-jan2-2027",
  "date": "2027-01-02",
  "time": "08:00",
  "source": "Propi原始平台统计，1月2日04:16快照；非TRREB官方月报；Hot Radar编辑示意图",
  "firstHand": true,
  "tags": [
    "Toronto租赁",
    "挂牌快照",
    "416"
  ],
  "heat": 86,
  "points": [
    "平台04:16快照：Toronto在租6,944条",
    "Condo公寓4,010条，典型要价$2,600/月",
    "挂牌要价，不是签约租金或空置率"
  ],
  "image": "/summaries/brief-jan2-toronto-rentals.svg",
  "title": "Toronto今晨租赁快照：Condo公寓典型要价$2,600，定价仍须逐楼比较",
  "summary": "Propi的1月2日04:16平台快照显示Toronto有6,944条活跃出租挂牌，其中Condo公寓4,010条、典型要价$2,600/月。全房型典型要价$2,550，典型已挂牌31天。该平台注明数据为MLS活跃挂牌要价，并非已签约租金；这是单个平台的时点统计，不是TRREB官方月报，也不能据此判断市场涨跌或空置率。",
  "wendyNote": "为Scarborough、North York及Downtown房东更新同楼或同街竞争清单，核对车位、面积、费用与近月实际租约后定价。不要用全Toronto混合房型要价代替自己房源的成交租金。",
  "url": "https://propi.ca/rental-market/toronto"
},
{
  "id": "nesto-insured-mortgage-jan2-2027",
  "date": "2027-01-02",
  "time": "08:00",
  "source": "nesto官方1月2日Ontario报价页面；报价观察、非调息公告；Hot Radar编辑示意图",
  "firstHand": true,
  "tags": [
    "房贷报价",
    "受保贷款",
    "买家预算"
  ],
  "heat": 83,
  "points": [
    "nesto页面：五年固定受保4.44%",
    "三年固定受保4.54%，须满足条件",
    "特定机构产品报价，不是央行政策利率"
  ],
  "image": "/summaries/brief-jan2-mortgage-offer.svg",
  "title": "买家预算观察：nesto列示五年固定受保4.44%，须先核资格和总成本",
  "summary": "nesto页面标注2027年1月2日、物业位于Ontario，列示五年固定受保房贷4.44%、三年4.54%，并明确另有条件。该页说明这些受保报价适用于高成数房贷，且受物业价格等资格限制。这是贷款机构的产品报价观察，不是全市场统一优惠，更不是央行政策利率或今日降息；不能与六大银行挂牌统计直接视为同条件产品。",
  "wendyNote": "让准备买房的客户请贷款经纪按实际首付、房价及自住或投资用途确认资格，再把保险保费、提前还款条款和书面锁息有效期纳入三年与五年方案比较。",
  "url": "https://www.nesto.ca/mortgage-rates/fixed/"
},
{
  "id": "ontario-student-housing-tax-jan2027",
  "date": "2027-01-02",
  "time": "08:00",
  "source": "安省政府12月31日公布、1月1日起生效的新规汇总；Assessment Act交叉核对；Hot Radar编辑示意图",
  "firstHand": true,
  "tags": [
    "Ontario政策",
    "学生住房",
    "物业税"
  ],
  "heat": 79,
  "points": [
    "1月1日起：大学学生宿舍税务调整",
    "大学土地上的部分第三方合作项目获部分减免",
    "普通私人学生租屋不自动适用"
  ],
  "image": "/summaries/brief-jan2-student-housing.svg",
  "title": "已生效住房政策：安省扩大部分大学合作学生宿舍的地税减免",
  "summary": "安省12月31日的新年生效法规汇总说明：为支持专建大学学生宿舍，Assessment Act变化扩大适用大学与开发商合作模式。大学运营的学生宿舍继续享有物业税豁免；在大学土地上由其他组织运营的学生宿舍可获得部分物业税减免，并有规定维持已开展项目的现行税务待遇。汇总将这些变化列为1月1日起生效；具体资格及减免幅度须按法例与适用规定核对，并非普通私人学生租房一律免税。",
  "wendyNote": "服务校园周边投资客时，把新增专建宿舍当作潜在竞争供应观察，不推定已开工或已降低租金；遇到大学合作项目，先请项目律师及税务顾问核验资格，再写入现金流。",
  "url": "https://news.ontario.ca/en/release/1008440/regulations-and-statutes-in-force-as-of-january-1-2027"
},
{
  "id": "census-2026-feb10-2027-watch-jan2",
  "date": "2027-01-02",
  "time": "08:00",
  "source": "Statistics Canada官方2026 Census发布计划；2月10日未来观察项；Hot Radar编辑示意图",
  "firstHand": true,
  "tags": [
    "社区数据",
    "Insights",
    "人口普查"
  ],
  "heat": 74,
  "points": [
    "2月10日计划公布人口及住宅数量",
    "收入7月14日、住房专题9月8日",
    "未来发布，今天没有新普查结果"
  ],
  "image": "/summaries/brief-jan2-census-watch.svg",
  "title": "社区内容观察：2月10日迎2026人口普查首批数据，Insights可先准备更新框架",
  "summary": "统计局官方计划在2027年2月10日发布2026 Census首批人口及住宅数量。家庭与收入专题排在7月14日，住房专题排在9月8日；官方说明日期及产品可能更新。这是有明确日期的未来发布观察，今天没有公布2026社区人口或住房结果，也不能把不同专题视为2月一次全部提供。",
  "wendyNote": "先为Toronto、Scarborough、North York及Markham社区页列出现有数据年份和来源，准备人口及住宅数量更新栏；发布后核对地理边界与可用粒度，帮助买卖客户比较社区，避免把旧数字标成2026新结果。",
  "url": "https://www.statcan.gc.ca/en/census/census-engagement/community-supporter/posters/encourage-completion"
},
{
  "id": "webmcp-recent-website-watch-jan2-2027",
  "date": "2027-01-02",
  "time": "08:00",
  "source": "Vercel官方12月15日工程说明；近期实验技术观察、非今日上线；Hot Radar编辑示意图",
  "firstHand": true,
  "tags": [
    "AI工具",
    "网站技术",
    "WebMCP"
  ],
  "heat": 71,
  "points": [
    "WebMCP是拟议、实验中的浏览器API",
    "可把网页搜索等功能暴露为结构化工具",
    "不代表全部浏览器支持或网站自动接入"
  ],
  "image": "/summaries/brief-jan2-webmcp.svg",
  "title": "近期AI网站技术：WebMCP让网页功能可被AI调用，现阶段宜先做只读测试",
  "summary": "Vercel在12月15日说明WebMCP：这项拟议的浏览器API可把网页搜索、联系支持等既有功能注册为AI可调用的结构化工具，让代理调用明确动作。官方将其描述为实验技术，浏览器支持仍在推进；不是1月2日新功能，也不表示Wendy的网站已接入、所有浏览器都支持或能提升搜索排名。",
  "wendyNote": "可请网站维护人员先在测试页尝试只读社区或房源搜索，检查准确率与可见反馈；保留正常浏览流程。提交询盘、预约或发送消息等操作仍需独立授权设计，本次不改网站功能。",
  "url": "https://vercel.com/blog/making-the-web-agent-native-with-webmcp"
},
{
  "id": "bank-posted-rates-dec30-2026-jan1-watch",
  "date": "2027-01-01",
  "time": "08:30",
  "source": "Bank of Canada银行周度挂牌利率表，数据日2026年12月30日；近期数据观察；Hot Radar编辑示意图",
  "firstHand": true,
  "tags": [
    "房贷利率",
    "央行数据",
    "年初预算"
  ],
  "heat": 81,
  "points": [
    "12月30日周表：Prime 4.95%",
    "五年传统房贷挂牌6.19%，与上周相同",
    "银行挂牌统计≠央行政策利率≠客户实际报价"
  ],
  "image": "/summaries/brief-jan1-mortgage-rates.svg",
  "title": "年初房贷观察：12月30日银行周表Prime 4.95%、五年挂牌6.19%，未见周度变化",
  "summary": "元旦核对加拿大央行公布的六大银行典型挂牌利率周表：最新数据日为2026年12月30日，Prime为4.95%、一年传统房贷挂牌5.49%、三年6.05%、五年6.19%，均与12月23日相同。这是近期统计观察，不是元旦调息公告，也不是央行政策目标或借款人实际可获优惠报价；表内典型利率依据银行挂牌的众数等方法确定。央行已排定下一次政策利率决定于2027年1月27日09:45 ET发布。",
  "wendyNote": "为2027年初出价或续约客户，向贷款机构取得同一天、同贷款条件的固定及浮动书面报价；把Prime、折扣及锁息到期日分开记录，避免用6.19%的挂牌统计代替客户预算。",
  "url": "https://www.bankofcanada.ca/rates/banking-and-financial-statistics/posted-interest-rates-offered-by-chartered-banks/"
},
{
  "id": "vercel-auto-routing-dec26-recent-jan1",
  "date": "2027-01-01",
  "time": "08:30",
  "source": "Vercel官方12月26日发布；近期工具观察、非元旦新功能；Hot Radar编辑示意图",
  "firstHand": true,
  "tags": [
    "AI工具",
    "网站技术",
    "成本管理"
  ],
  "heat": 73,
  "points": [
    "AI Gateway Auto Routing公开测试",
    "按任务难度、模型能力及估算成本选模型",
    "无路由附加费，但模型及决策调用仍计费"
  ],
  "image": "/summaries/brief-jan1-ai-routing.svg",
  "title": "近期网站AI工具：Vercel推出自动模型路由，可测试网站问答的质量与成本",
  "summary": "Vercel 12月26日宣布AI Gateway Auto Routing进入公开测试：vercel/auto按请求难度、可用模型能力及估算成本选择模型，并通过会话粘性和缓存机制减少切换造成的重复处理。路由记录可查看实际服务模型。官方说明无路由附加费，但服务模型及适用的决策模型调用仍按标准token价格计费；并非免费AI。此为近期工具补充，不是1月1日新发布。",
  "wendyNote": "可请网站维护人员用同一组公开房源问答和中英营销草稿，在测试环境比较正确率、延迟与费用，再判断是否适合Amy或网站问答。不要假定现有网站已接入；本次只发布说明，不更改模型、预算或账户设置。",
  "url": "https://vercel.com/changelog/auto-routing-now-available-on-ai-gateway"
},
{
  "id": "gta-condo-fees-up24-dec30-2026",
  "date": "2027-01-01",
  "time": "07:00",
  "source": "Canadian Mortgage Trends · 12月30日报道，Valery分析TRREB MLS近6.2万套挂牌",
  "firstHand": false,
  "tags": [
    "Condo管理费",
    "持有成本",
    "Valery"
  ],
  "heat": 86,
  "points": [
    "中位管理费90.4分/呎",
    "五年涨近24%",
    "700呎约$633/月"
  ],
  "image": "/summaries/gta-condo-fees-up24-dec30-2026.jpg",
  "title": "GTA Condo管理费五年涨近24%：中位90.4分/呎，700呎约$633/月",
  "summary": "Canadian Mortgage Trends 12月30日引Valery分析：2026年1–10月GTA在售Condo公寓中位月管理费为90.4分/呎，高于2021年同期的73.1分，涨近24%；按700呎换算约$633/月，较五年前约$512多付约$1,453/年。13个市镇中Milton涨幅最大、近40%，Burlington涨37%。样本为两期近6.2万套TRREB MLS挂牌、非同一批楼，楼宇组合与费用包含项差异会影响结果。",
  "wendyNote": "买Condo别只比售价：每呎管理费差10分，700呎一年就是$840。逐套核status certificate的预算、储备金与费用包含项，低售价配高管理费未必便宜；卖家则要准备好解释费用去向。",
  "url": "https://www.canadianmortgagetrends.com/newsdesk/2026/12/30/gta-condo-fees-climb-24-in-five-years-study-finds/"
},
{
  "id": "gta-power-of-sale-177-jan1-2027",
  "date": "2027-01-01",
  "time": "07:00",
  "source": "Home Leader Realty GTA Power of Sale Tracker · 1月1日06:40快照，挂牌备注识别",
  "firstHand": false,
  "tags": [
    "Power of Sale",
    "GTA在售",
    "议价"
  ],
  "heat": 82,
  "points": [
    "GTA在售177套",
    "中位要价$849,000",
    "中位挂牌79天"
  ],
  "image": "/summaries/gta-power-of-sale-177-jan1-2027.jpg",
  "title": "元旦快照：GTA power of sale在售177套，中位要价$849,000、挂牌79天",
  "summary": "Home Leader Realty追踪器1月1日06:40快照：GTA有177套power of sale住宅在售（Toronto 71、Peel 38、Durham 31、York 29、Halton 8），中位要价$849,000，中位挂牌79天，55套已降价、中位降幅5.5%。近30天新增37套、售出36套；2026年12月底为190套。计数靠挂牌备注识别power of sale、每套计一次，未注明者会漏计，数字每几分钟刷新。",
  "wendyNote": "177套占GTA在售约1.1%，不是遍地捡漏：贷款机构须以公平市价出售，过去12个月成交中位为最后要价的95.6%。看这类房先备好融资与验房方案、接受as-is条款，附近卖家定价也要把它们算作竞争对手。",
  "url": "https://homeleaderrealty.com/power-of-sale-tracker"
},
{
  "id": "toronto-heritage-3276-jan1-2027",
  "date": "2027-01-01",
  "time": "07:00",
  "source": "The Canadian Wire · 12月31日发布，引CBC Toronto与市府工作人员数字",
  "firstHand": false,
  "tags": [
    "遗产清单",
    "规划",
    "开发"
  ],
  "heat": 78,
  "points": [
    "确切数3,276处",
    "1月1日脱离清单",
    "2032年前不得重列"
  ],
  "image": "/summaries/toronto-heritage-3276-jan1-2027.jpg",
  "title": "Toronto遗产清单今日生效：确切3,276处脱离，2032年前不得重新列入",
  "summary": "The Canadian Wire 12月31日引CBC Toronto：市府工作人员确认，Toronto有3,276处仅列入遗产清单、未正式指定的物业于2027年1月1日脱离清单，包括Toronto Islands的Gibraltar Point Lighthouse、Bloor St的Manufacturer's Life Building与Little Trinity Church。此前12月28日估计约3,250处，今日为确切数。脱离后不再需要遗产拆除通知，且5年内至2032年1月1日不得重新列入；但脱离本身不等于获准拆除。",
  "wendyNote": "旧Toronto买老宅或开发地，今天起以新清单为准：12月还在册的地址，1月可能已不在。脱离清单只少一层遗产程序，分区、许可与其他审批仍在，卖家别把“保护失效”写成可拆建承诺。",
  "url": "https://www.thecanadianwire.com/news/ontario-cities-must-drop-undesignated-heritage-properties-from-registers-on"
},
{
  "id": "toronto-water-waste-375-jan1-2027",
  "date": "2027-01-01",
  "time": "07:00",
  "source": "City of Toronto议程项2027.EX1.4 · 市议会12月9–10日通过，1月1日生效",
  "firstHand": true,
  "tags": [
    "Toronto水费",
    "垃圾费",
    "持有成本"
  ],
  "heat": 74,
  "points": [
    "水费垃圾费涨3.75%",
    "Block 1为$5.0452/立方米",
    "属临时费率、2月预算定案"
  ],
  "image": "/summaries/toronto-water-waste-375-jan1-2027.jpg",
  "title": "Toronto水费与垃圾费今日涨3.75%：临时费率，2月预算再定全年",
  "summary": "Toronto市议会12月9–10日通过议程项2027.EX1.4：2027年1月1日起，Block 1用水与污水合并费率临时上调3.75%至按时付款$5.0452/立方米（逾期$5.3107），固体废物费率各客户组同样临时涨3.75%。年用230立方米的典型家庭水费约由$1,118升至约$1,160；中号垃圾桶约$400.33/年、多付$14.47。最终2027年费率待2月预算通过，可能再调整。",
  "wendyNote": "金额不大但要进2027年持有成本表：独立屋房东与自住客先按+3.75%预算，并留意2月预算是否再改。租约里水费、垃圾费由谁付，签约前写清，别默认沿用去年数字。",
  "url": "https://secure.toronto.ca/council/agenda-item.do?item=2027.EX1.4"
},
{
  "id": "ontario-confidence-4814-dec30-2026",
  "date": "2027-01-01",
  "time": "07:00",
  "source": "Canadian Mortgage Trends · 12月30日报道，Bloomberg-Nanos信心指数",
  "firstHand": false,
  "tags": [
    "消费者信心",
    "Ontario",
    "买家情绪"
  ],
  "heat": 72,
  "points": [
    "Ontario信心48.14",
    "低于50的负面区",
    "全国51.58、均值54.62"
  ],
  "image": "/summaries/ontario-confidence-4814-dec30-2026.jpg",
  "title": "Ontario信心年末仍在负面区：48.14，全国51.58低于历史均值",
  "summary": "Canadian Mortgage Trends 12月30日引Bloomberg-Nanos：截至12月25日四周全国信心指数51.58，略高于四周前的51.23，但低于历史均值54.62；Ontario由48.64微降至48.14，B.C.由53.01降至48.94，50以下代表负面情绪占上风。对就业安全有信心的比例全国由67.5%降至64.2%。调查为约1,000名成年人的四周滚动电话样本。",
  "wendyNote": "信心弱解释了为何买家出价谨慎、条件不肯放：春季挂牌别指望情绪自动回暖，定价与呈现要先说服犹豫的买家。买家则可用谈判空间换验房与融资条件，别为抢房放弃保护。",
  "url": "https://www.canadianmortgagetrends.com/newsdesk/2026/12/30/consumer-confidence-slips-in-b-c-remains-weak-in-ontario/"
},
{
  "id": "ontario-condo-disclosure-in-force-dec31-2026",
  "date": "2026-12-31",
  "time": "08:00",
  "source": "CAO、TRREB及安省官方表格；12月31日生效更新，原公告12月16日；Hot Radar编辑示意图",
  "firstHand": true,
  "tags": [
    "Condo新规",
    "Status Certificate",
    "今日生效"
  ],
  "heat": 95,
  "points": [
    "12月31日生效，已不是待实施提案",
    "Status增加诉讼财务影响、电梯及预算资料",
    "今日起按新版要求核对交易文件"
  ],
  "image": "/summaries/brief-dec31-condo-rules.svg",
  "title": "今日生效：安省Condo披露新规，Status Certificate审阅清单要更新",
  "summary": "12月31日起，安省Condo新规进入生效阶段。CAO说明Status Certificate须增加涉及法团的诉讼及判决财务影响、电梯停运信息和预算修订副本。楼花披露须电子交付，列明宠物及短租限制；管理费上涨不足10%或因税项引起的上涨不再计入相关material change定义。安省官方Disclosure Statement Table of Contents新表明确标示12月31日生效。本条为此前预告的生效状态更新，不是今日新提案。",
  "wendyNote": "为416及GTA的Condo交易更新审阅清单：今天起订购或收到Status Certificate及楼花披露文件时，请律师核对适用的新版本与新增资料；不要沿用旧检查表或把预览表当正式表。官方新表：https://forms.mgcs.gov.on.ca/dataset/on00974 。",
  "url": "https://www.condoauthorityontario.ca/news/additional-condo-act-changes-are-coming-dec-31-join-our-webinar-to-learn-more/"
},
{
  "id": "gta-2027-forecast-comparison-dec30-2026",
  "date": "2026-12-31",
  "time": "08:00",
  "source": "Valery Research 12月30日汇编；Royal LePage原始预测表核对；Hot Radar编辑示意图",
  "firstHand": false,
  "tags": [
    "GTA买卖",
    "2027预测",
    "房型分化"
  ],
  "heat": 85,
  "points": [
    "12月30日八机构预测比较，属展望",
    "RE/MAX料GTA年均价持平；RLP料Q4同比+2%",
    "RLP料独立屋+3%、Condo -1%"
  ],
  "image": "/summaries/brief-dec31-forecasts.svg",
  "title": "年末预测比较：2027年GTA难用一个涨幅概括，独立屋与Condo分化",
  "summary": "Valery Research 12月30日比较八家机构的2027年住房预测。Toronto/GTA部分显示RE/MAX预计GTA全年平均价格持平，Royal LePage则预计2027年第四季综合价较2026年第四季升2%，其中独立屋升3%、Condo跌1%。RLP原始预测表可核对这些数值。全年均价与第四季综合价的指标、期间及发布时点不同，不能直接当作统一共识，更不是2027年已实现成交结果。",
  "wendyNote": "为416、Scarborough、North York及GTA客户准备2027计划时，把独立屋、Condo和具体社区分开；先更新同街或同楼近月成交，再做持平、上涨及下跌情景预算。GTA展望不能直接套成416房源的目标售价。RLP原表：https://www.royallepage.ca/en/realestate/royal-lepage-2027-market-survey-forecast/ 。",
  "url": "https://valery.ca/research/canada-housing-market-forecast-2027/"
},
{
  "id": "google-ads-ai-text-reporting-watch-dec31-2026",
  "date": "2026-12-31",
  "time": "08:00",
  "source": "Google Ads官方帮助文档现行说明；12月29–30日行业关注；文档观察，非今日新上线；Hot Radar编辑示意图",
  "firstHand": true,
  "tags": [
    "AI工具",
    "Google Ads",
    "网站营销"
  ],
  "heat": 76,
  "points": [
    "美国定向英文广告：10月起增加AI文案",
    "文案需达更高展示门槛才进入素材报告",
    "官方未公布具体门槛，也未据此确认加拿大扩展"
  ],
  "image": "/summaries/brief-dec31-google-ai.svg",
  "title": "AI营销文档观察：Google Ads素材报告可能看不到全部AI文案",
  "summary": "Google Ads官方现行文档说明：自2026年10月起，定向美国的英文广告生成更多AI text customization素材，素材须达到更高展示次数门槛才显示在报告中，文档没有列出门槛数值。可用Added by栏的Google AI标记辨识已显示的生成素材。文案来自广告最终网址，内容过少的落地页可能生成较少素材。这是近期受到行业关注的文档观察，不是12月31日新上线，也不能据此声称同项变化已扩展至加拿大定向广告。",
  "wendyNote": "先核对自己的账户是否启用AI Max文字自订及目标地区；若适用，审阅生成文案和对应落地页，清除已过期价格、已租售房源及无法证实的学区宣传。报表中没出现某条AI文案，不能据此判断它从未投放；本次不修改广告账户。",
  "url": "https://support.google.com/google-ads/answer/16739013?hl=en"
},
{
  "date": "2026-12-31",
  "firstHand": false,
  "heat": 90,
  "id": "macklem-bank-split-2027-dec29-2026",
  "image": "/summaries/macklem-bank-split-2027-dec29-2026.jpg",
  "points": [
    "Macklem称2027再加息不算大概率",
    "六大行年末预测2.75%–3.50%",
    "无一家预测2027降息"
  ],
  "source": "FinanceCanada · 12月29日发布，引Global News 12月28日Macklem专访与Canadian Mortgage Trends六大行预测汇总",
  "summary": "央行行长Tiff Macklem在Global News年终专访中被问2027年是否不大可能再加息时称，这是“fair assessment（合理评估）”，但强调不会预判下一次会议；他指11月通胀降至2.4%、核心指标接近2%，通胀风险的锋芒有所减弱。Canadian Mortgage Trends汇总的12月预测则显示六大行严重分歧：TD、CIBC料全年维持2.75%，BMO与National Bank料再加一次至3.00%，RBC料加两次至3.25%，Scotiabank料加三次至3.50%，且无一家预测降息。政策利率现为2.75%，下次议息为2027年1月27日。",
  "tags": [
    "央行利率",
    "2027展望",
    "房贷预算"
  ],
  "time": "07:00",
  "title": "Macklem称2027年再加息可能性不大，但六大行预测分歧至3.50%",
  "url": "https://financecanada.ca/news/economy-finance/bank-of-canada-rate-hikes-2027-macklem-big-banks-forecast",
  "wendyNote": "行长的话是信号、不是承诺，更不是降息：浮动利率客户按Prime 4.95%做预算，并预留再加0.25–0.50个百分点的余地。2027年续约或出价的，先锁利率hold再谈价格，别把“不大可能加息”当成月供会降。"
},
{
  "date": "2026-12-31",
  "firstHand": false,
  "heat": 84,
  "id": "gta-detached-inventory-dec30-2026",
  "image": "/summaries/gta-detached-inventory-dec30-2026.jpg",
  "points": [
    "12月30日在售独立屋7,104套",
    "库存约3.2个月",
    "1–11月中位价同比跌5.3%"
  ],
  "source": "DetachedConnect · 12月30日发布，PropTx/TRREB MLS独立屋数据自算",
  "summary": "DetachedConnect 12月30日按PropTx/TRREB MLS数据自算：GTA 25个市镇12月30日共有7,104套独立屋在售，按过去一年月均成交计约3.2个月库存（节日期间计数）。2026年1–11月GTA独立屋成交中位价$1,155,000，同比跌5.3%（25,054套成交）；9–11月中位价$1,120,000、同比跌5.1%，成交价中位为要价的96.7%。各市分化大：Burlington库存仅1.9个月，Richmond Hill达4.6个月；Markham 9–11月中位价同比跌8.8%。",
  "tags": [
    "GTA独立屋",
    "库存",
    "2027展望"
  ],
  "time": "07:00",
  "title": "GTA独立屋年末盘点：7,104套在售、3.2个月库存，中位价同比跌5.3%",
  "url": "https://detachedconnect.com/gta-detached-home-market-forecast-2027",
  "wendyNote": "独立屋不是一盘棋：3.2个月是GTA平均，Richmond Hill卖家面对的竞争远高于Burlington。春季挂牌前先查本市库存月数与近三月成交/要价比，定价贴近成交中位，别用全GTA平均给自家房子定价。"
},
{
  "date": "2026-12-31",
  "firstHand": false,
  "heat": 82,
  "id": "cmhc-capital-31b-dec30-2026",
  "image": "/summaries/cmhc-capital-31b-dec30-2026.jpg",
  "points": [
    "联邦1月注入CMHC $31亿",
    "多户贷款保险约$3,000亿",
    "计划或2028年再需$20亿"
  ],
  "source": "Better Dwelling · 12月30日发布，引CMHC财报与企业计划；CanadaQuant同日同源核对",
  "summary": "Better Dwelling 12月30日引CMHC文件：联邦于2026年1月7日向CMHC注入$31亿资本，此前CMHC已停发股息（Q3为连续第九个季度）并从证券化业务调拨$17.5亿至保险业务；无注资时其2026年资本比率料跌破监管目标。压力主要来自多户租赁贷款保险——在保约$3,000亿，近乎购房者保险$1,600亿的两倍；2026年前九个月CMHC承保的210,105套租赁单位中仅40%为新建。企业计划称或需多次注资，2028年或再申请$20亿（未获批）；Q3末资本比率209%，好于原预计的175%。",
  "tags": [
    "CMHC",
    "房贷保险",
    "租赁融资"
  ],
  "time": "07:00",
  "title": "CMHC获联邦注资$31亿仍或不够：多户保险$3,000亿，2028年或再需$20亿",
  "url": "https://betterdwelling.com/canadas-housing-agency-got-a-3-1-billion-bailout-may-need-more/",
  "wendyNote": "这不改变现有受保房贷的条款，购房者无需恐慌；但它说明联邦住房信贷重心已转向租赁楼融资。买多户楼或出租Condo的房东要留意：保险与融资政策若收紧，先受影响的是杠杆买家与开发商，不是自住首套。"
},
{
  "date": "2026-12-31",
  "firstHand": false,
  "heat": 80,
  "id": "gta-condo-rent-tightening-dec30-2026",
  "image": "/summaries/gta-condo-rent-tightening-dec30-2026.jpg",
  "points": [
    "前三季Condo租约54,324份创新高",
    "在租挂牌同比跌25%至3,705套",
    "旧Toronto租金同比转升0.7%"
  ],
  "source": "Real Estate Industry Media · 12月30日发布，引TRREB、Urbanation与Rentals.ca数据",
  "summary": "Real Estate Industry Media 12月30日梳理2026年GTA Condo租赁：TRREB数据显示一房平均租金由Q1的$2,246升至Q3的$2,341，同比跌幅由4.1%收窄至0.6%；两房Q3平均$3,069、同比跌1.0%。Urbanation Q3报告指GTHA前三季Condo租约达54,324份、同比升6%创新高，在租挂牌同比跌25%至3,705套、仅0.7个月供应，平均租金环比升2.4%至$3.83/呎，旧Toronto租金同比升0.7%、为2024年初以来核心区首次同比上涨。Rentals.ca指Toronto 11月平均要价租金$2,577，两房同比升3.5%。",
  "tags": [
    "Condo租金",
    "租赁库存",
    "Urbanation"
  ],
  "time": "07:00",
  "title": "GTA Condo租金或已触底：租约量创新高，在租挂牌同比跌25%",
  "url": "https://realestateindustrymedia.com/2026/12/30/greater-toronto-area-condo-rental-prices-in-2026-from-winter-softness-to-a-tightening-market-turn/",
  "wendyNote": "租客议价窗口在收窄，尤其市中心两房：好单位别等春季再抢。房东定价可回到同楼近月成交租金，但别一步跳回2023年峰值——全GTA租金同比仍微跌，郊区与一房的竞争仍在。"
},
{
  "date": "2026-12-31",
  "firstHand": true,
  "heat": 78,
  "id": "gta-condo-rented-share-46-dec30-2026",
  "image": "/summaries/brief-dec31-condo-rentals.svg",
  "points": [
    "46%仅指新落成楼宇中的Condo",
    "上年同口径39.3%",
    "出租Condo整体空置率1.1%"
  ],
  "source": "CMHC 2026 Rental Market Report原文核对；STOREYS 12月30日解读；12月31日纠正46%适用范围；Hot Radar编辑示意图",
  "summary": "CMHC 2026年租赁报告Toronto章节指出：新落成楼宇中，Condo被出租的比例达到46%，高于上年同口径的39.3%。原文有for newly completed structures限定，不代表全部GTA存量Condo有46%出租。弱转售市况促使部分业主转租；出租Condo整体空置率1.1%，同样本租金增幅仅0.4%，业主仍可能用议价及优惠加快出租。STOREYS 12月30日的二次解读使这个角度再受关注，非今日新统计发布。",
  "tags": [
    "Condo转租",
    "CMHC",
    "租赁供应"
  ],
  "time": "07:00",
  "title": "口径核对：GTA新落成楼宇Condo出租占比46%，并非全部公寓",
  "url": "https://www.cmhc-schl.gc.ca/professionals/housing-markets-data-and-research/market-reports/rental-market-reports-major-centres",
  "wendyNote": "416新交付Condo的房东需要评估同楼交付及出租竞争；不能用46%推断所有楼宇情况，也不能把低空置率直接理解为能涨租。列出同楼近期成交租金，分别测算立即出租和空置一个月的净收入，再决定要价。"
},
{
  "id": "cloudflare-site-insights-jan15-watch-dec30",
  "date": "2026-12-30",
  "time": "08:45",
  "source": "Cloudflare官方12月8日说明；2027年1月15日观察项；编辑示意图",
  "firstHand": true,
  "tags": [
    "AI发现",
    "网站营销",
    "Cloudflare"
  ],
  "heat": 75,
  "points": [
    "现有Cloudflare站点1月15日起适用",
    "共享页面存在、变化和汇总兴趣信号",
    "不共享正文，也不保证排名或推荐"
  ],
  "image": "/summaries/brief-dec30-discovery.svg",
  "title": "1月网站观察：Cloudflare将默认分享页面发现信号，适用站点需核接入方式",
  "summary": "Cloudflare 12月8日公布，2027年1月15日起将Share site and page insights扩至其现有站点、所有计划，默认启用。向搜索及AI服务共享公开页面存在、是否加载及变化、汇总兴趣等信号，不共享页面正文、图片或个人访客资料，并保留既有访问控制；可在Agent Readiness关闭。此为未来实施观察，不保证搜索排名或AI推荐，也不能据此认定Wendy的Vercel站点已适用。",
  "wendyNote": "先请网站维护人员确认域名流量是否经过Cloudflare及该功能是否适用，再审阅公开页面范围和设置；结合Insights的实际引荐流量与询盘判断价值，本次不更改任何访问或隐私设置。",
  "url": "https://blog.cloudflare.com/ai-discovery/"
},
{
  "id": "bmo-toronto-price-drop-1990s-dec29-2026",
  "date": "2026-12-30",
  "time": "07:00",
  "source": "Canadian Mortgage Trends · 12月29日报道，BMO Economics年终报告",
  "firstHand": false,
  "tags": [
    "Toronto房价",
    "BMO",
    "2027展望"
  ],
  "heat": 88,
  "points": [
    "Toronto跌幅某些口径超90年代初",
    "全国较2022年初峰值跌21%",
    "南安省多市处本轮周期低位"
  ],
  "image": "/summaries/bmo-toronto-price-drop-1990s-dec29-2026.jpg",
  "title": "BMO：Toronto房价跌幅某些口径已超90年代初，全国较2022年峰值跌21%",
  "summary": "Canadian Mortgage Trends 12月29日报道BMO Economics年终报告：首席经济师Douglas Porter称，按某些口径Toronto房价跌幅已超过90年代初的剧烈回调，却未出现大范围经济损伤；BMO称全国房价较2022年初峰值跌21%，加拿大正经历有记录以来最严重、最持久的住房修正。高级经济师Robert Kavcic指安省南部多数市场以本轮周期最低价结束2026年，修正过的市场未见反弹；Porter料利率环境趋稳、人口增长回升至近1%，有助2027年房价企稳。",
  "wendyNote": "卖家定价别再锚2022年峰值，买家也别把“跌超90年代”当见底信号——BMO说的是某些口径、且未见反弹。逐套比同社区近月成交，2027年先按企稳而非反弹做预算。",
  "url": "https://www.canadianmortgagetrends.com/newsdesk/2026/12/29/toronto-home-price-drop-rivals-1990s-downturn-bmo-says/"
},
{
  "id": "cba-mortgage-arrears-oct2026-dec29",
  "date": "2026-12-30",
  "time": "07:00",
  "source": "Better Dwelling · 12月29日发布，CBA数据；Ontario分省数经CanadaQuant同源核对",
  "firstHand": false,
  "tags": [
    "房贷拖欠",
    "CBA",
    "Ontario"
  ],
  "heat": 86,
  "points": [
    "10月15,472笔90天+拖欠",
    "同比涨26.4%、2012年以来最多",
    "Ontario 8,045笔、同比涨45%"
  ],
  "image": "/summaries/cba-mortgage-arrears-oct2026-dec29.jpg",
  "title": "房贷拖欠创2012年以来新高：10月15,472笔，Ontario同比涨45%",
  "summary": "Better Dwelling 12月29日引加拿大银行家协会（CBA）数据：会员银行90天以上逾期房贷10月达15,472笔，单月增368笔、同比涨26.4%，为2012年以来最多；拖欠率0.316%，同比高7个基点，银行房贷总数约490万笔、基本持平。CanadaQuant按同一CBA数据拆分：Ontario 8,045笔、同比涨45%，拖欠率0.38%。统计局另指抵押投资实体Q2有2,631笔90天以上逾期。10月数据在12月加息之前。",
  "wendyNote": "拖欠率绝对水平仍低（约每316笔1笔），但Ontario涨幅说明续约与现金流压力集中在本地。2027年续约客户提前做月供压力测试，卖家遇到出价先核融资预批的扎实程度。",
  "url": "https://betterdwelling.com/canadian-mortgage-arrears-have-climbed-over-26-since-last-year/"
},
{
  "id": "cibc-sales-flat-2027-dec28-2026",
  "date": "2026-12-30",
  "time": "07:00",
  "source": "Canadian Mortgage Trends · 12月28日报道，CIBC Capital Markets展望",
  "firstHand": false,
  "tags": [
    "2027展望",
    "CIBC",
    "成交量"
  ],
  "heat": 84,
  "points": [
    "2026年销量料跌约5%",
    "2027年仅边际增长",
    "2028年料升约4.5%"
  ],
  "image": "/summaries/cibc-sales-flat-2027-dec28-2026.jpg",
  "title": "CIBC：加拿大房市复苏推迟至2028年，2027年销量大致持平",
  "summary": "Canadian Mortgage Trends 12月28日报道CIBC展望：加拿大住宅销量2026年料跌约5%，2027年仅边际增长，2028年才升约4.5%。经济师Benjamin Tal与Katherine Judge称，房价仍太高、不足以显著提振需求，却也不够高到明显改善供应条件；专用租赁建设是相对亮点。全国口径预测，无GTA分项与房价预测。",
  "wendyNote": "2027年别按成交量反弹定价或囤盘：量持平意味着好房源仍要靠定价和呈现抢买家。卖家若非急售，可把时间线拉到2028年情景再决定挂牌时机。",
  "url": "https://www.canadianmortgagetrends.com/newsdesk/2026/12/28/cibc-sees-home-sales-recovery-delayed-until-2028/"
},
{
  "id": "money-condo-to-rental-rent-cap-dec29-2026",
  "date": "2026-12-30",
  "time": "07:00",
  "source": "Money.ca · 12月29日发布，引Urbanation与CMHC",
  "firstHand": false,
  "tags": [
    "Condo转租赁",
    "租金上限",
    "供应"
  ],
  "heat": 82,
  "points": [
    "GTHA取消11,424套Condo",
    "其中4,064套转专用租赁",
    "新楼多不受1.9%涨租指引"
  ],
  "image": "/summaries/money-condo-to-rental-rent-cap-dec29-2026.jpg",
  "title": "Condo转租赁潮：GTHA取消11,424套、4,064套转租赁，新楼多无涨租上限",
  "summary": "Money.ca 12月29日引Urbanation：2024年初至2026年3月底，GTHA开发商取消11,424套Condo，其中4,064套转为专用租赁，净减少7,360套未来自有供应。CMHC指Toronto上半年租赁开工同比升82%、自1994年以来首次超过Condo开工，市内Condo开工仅156套。2018年11月15日后首次入住的单位不受安省涨租指引约束（2027年指引1.9%），多数转租赁新楼属此列。",
  "wendyNote": "租客签新楼先查首次入住日期：无上限的楼首年便宜、续约可能大涨。房东则要算专用租赁大批入市的竞争；买家留意未来新Condo供应被掏空的长期影响。",
  "url": "https://money.ca/real-estate/toronto-condo-rental-conversions-rent-cap-exemption"
},
{
  "id": "toronto-heritage-3250-jan1-dec28-2026",
  "date": "2026-12-30",
  "time": "07:00",
  "source": "Better Dwelling · 12月28日发布，Toronto市数据分析",
  "firstHand": false,
  "tags": [
    "遗产清单",
    "规划",
    "开发"
  ],
  "heat": 76,
  "points": [
    "约3,250处1月1日脱离清单",
    "未正式指定者自动移除",
    "移除后5年不得重新列入"
  ],
  "image": "/summaries/toronto-heritage-3250-jan1-dec28-2026.jpg",
  "title": "Toronto约3,250处遗产清单物业1月1日失效，5年内不得重新列入",
  "summary": "Better Dwelling 12月28日分析Toronto市数据：安省Bill 23与Bill 200规定，2023年前列入遗产清单但未正式指定的物业，市府须在2027年1月1日前发出指定意向通知，否则自动脱离清单且5年内（至2032年1月1日）不得重新列入。Toronto该池共3,770处，511处已获更强保护，余下约3,250处面临失效，87%在旧Toronto，五区占65%以上；名单含Danforth Music Hall、The Opera House等。最终数目以市府为准。",
  "wendyNote": "旧Toronto买老宅或开发地，先查该址1月1日后是否仍在遗产清单：脱离清单不等于可任意拆建，分区与其他审批仍在。卖家别把“遗产保护失效”当溢价承诺写进挂牌。",
  "url": "https://betterdwelling.com/ontario-to-kill-heritage-status-for-3250-toronto-properties-like-queens-park/"
},
{
  "id": "build-canada-homes-board-dec29-2026",
  "date": "2026-12-30",
  "time": "07:00",
  "source": "Housing, Infrastructure and Communities Canada · 12月29日官方发布",
  "firstHand": true,
  "tags": [
    "联邦住房",
    "可负担住房",
    "供应"
  ],
  "heat": 72,
  "points": [
    "首届董事会任命7名董事",
    "已承诺近21,000套住房",
    "逾6,600套已在建"
  ],
  "image": "/summaries/build-canada-homes-board-dec29-2026.jpg",
  "title": "Build Canada Homes首届董事会成形：已承诺近21,000套、逾6,600套在建",
  "summary": "联邦住房部12月29日宣布任命7名董事加入Build Canada Homes首届董事会，与主席Evan Siddall共事，董事会仍将增补。官方称截至2026年12月，该机构已通过21个伙伴关系承诺近21,000套住房，其中逾6,600套已在全国各地开工建设。承诺数不等于竣工或可入住套数，Toronto分项未在本次发布中列明。",
  "wendyNote": "联邦供应在加速但以租赁与可负担为主，短期不直接压二手Condo价。看周边项目时分清“已承诺、在建、竣工”三档，别为未落地的供应先降价或先加价。",
  "url": "https://www.canada.ca/en/housing-infrastructure-communities/news/2026/12/new-appointees-to-build-canada-homes-board-of-directors.html"
},
{
  "id": "boc-jan18-surveys-watch-dec29",
  "date": "2026-12-29",
  "time": "08:25",
  "source": "Bank of Canada官方发布安排；2027年1月18日观察项；编辑示意图",
  "firstHand": true,
  "tags": [
    "央行观察",
    "通胀预期",
    "房贷预算"
  ],
  "heat": 79,
  "points": [
    "2027年1月18日11:30 ET发布",
    "企业前景与消费者预期两项调查",
    "发布安排不是利率决定或房贷报价"
  ],
  "image": "/summaries/brief-dec29-surveys.svg",
  "title": "一月新增观察节点：18日11:30公布央行企业前景与消费者预期调查",
  "summary": "加拿大央行已排定2027年1月18日11:30 ET发布Business Outlook Survey及Canadian Survey of Consumer Expectations。前者概括约100家企业访谈，后者调查家庭对通胀、就业与财务状况的看法。本条为明确日期的未来发布观察项，不是今天公布调查结果，也不代表央行已改变政策利率或贷款机构房贷报价。",
  "wendyNote": "为计划一月出价或续贷的客户记录当前书面报价和有效期；调查发布后观察通胀及收入预期，并请贷款顾问按实际产品报价复核预算。",
  "url": "https://www.bankofcanada.ca/2027/01/release-business-outlook-survey-and-canadian-survey-of-consumer-expectations-january-18-2027/"
},
{
  "id": "google-ads-ai-translation-32-dec29",
  "date": "2026-12-29",
  "time": "08:25",
  "source": "Google Ads官方Help；12月23日报道、12月27日跟进，12月29日核对；编辑示意图",
  "firstHand": true,
  "tags": [
    "AI广告",
    "中英营销",
    "网站落地页"
  ],
  "heat": 75,
  "points": [
    "官方Beta文档列32种目标语言及变体",
    "从美式英语Search广告生成独立副本",
    "默认暂停，出价及预算需人工检查"
  ],
  "image": "/summaries/brief-dec29-translation.svg",
  "title": "近期AI营销：Google搜索广告翻译支持简繁中文，独立副本默认暂停",
  "summary": "Google Ads官方AI campaign translation Beta说明页目前列32种目标语言及地区变体，包括简体与繁体中文；此变化12月23日被报道、27日有跟进，本次29日核对。工具以美式英语Search广告为源，创建独立广告系列副本，默认暂停；预算与出价原样复制。落地页可选择翻译代码或更新到已有译文URL，账户及广告资格另核，官方页未给出新增语言的精确上线日。",
  "wendyNote": "如已有英文Google Search投放，可先做暂停的中文副本，人工检查地产用语、关键词、目标地域和预算，并指向已校对的中文页面后才考虑启用；本次不修改广告或主站。",
  "url": "https://support.google.com/google-ads/answer/17218209"
},
{
  "id": "dibz-gta-condo-psf-dec28-2026",
  "date": "2026-12-29",
  "time": "07:00",
  "source": "Dibz · 12月28日发布，TRREB MLS活跃挂牌经PropTx",
  "firstHand": false,
  "tags": [
    "Condo每呎价",
    "GTA要价",
    "选房"
  ],
  "heat": 84,
  "points": [
    "GTA中位要价$740/呎",
    "Toronto $801、Brampton $485",
    "小户型每呎贵、大户型便宜"
  ],
  "image": "/summaries/dibz-gta-condo-psf-dec28-2026.jpg",
  "title": "Dibz每呎价地图：GTA Condo中位要价$740/呎，Toronto $801、Brampton $485",
  "summary": "Dibz 12月28日分析5,927套500呎以上GTA Condo活跃挂牌（要价除以面积区间中点）：中位要价$740/呎，中间一半$599–$883；Toronto 3,734套中位$801/呎、中位要价$589,000，Markham $736、Vaughan $732、Mississauga $619、Brampton $485。500–599呎中位$837/呎，1,200–1,399呎仅$523/呎；市中心C01+C08中位$894/呎，C02最高$1,092。全部为要价、非成交价。",
  "wendyNote": "比Condo先同面积、同区比每呎价：小户型每呎天然贵，大户型低每呎常伴高管理费。$60万预算按中位粗算Toronto约750呎、Brampton约1,240呎，再逐套核车位、管理费与成交。",
  "url": "https://dibz.ca/blog/condo-price-per-square-foot-gta/"
},
{
  "id": "costar-gta-multifamily-31b-dec28-2026",
  "date": "2026-12-29",
  "time": "07:00",
  "source": "CoStar Analytics · 12月28日发布（订阅内容，公开摘要）",
  "firstHand": true,
  "tags": [
    "公寓楼投资",
    "多户住宅",
    "机构买家"
  ],
  "heat": 80,
  "points": [
    "2026年公寓楼成交$31亿",
    "五大买家占近45%",
    "大单主导、非散户行情"
  ],
  "image": "/summaries/costar-gta-multifamily-31b-dec28-2026.jpg",
  "title": "CoStar：GTA公寓楼2026年成交$31亿，五大买家占近45%",
  "summary": "CoStar Analytics 12月28日报道：GTA多户住宅投资市场2026年至今录得约$31亿公寓楼成交，少数大交易占显著份额，五大买家合计占近45%。公开摘要举例：Toronto Chalkfarm Drive 160-200号1,212套的The Oaks于2026年8月以$2.65亿售出。全文为订阅内容，买家名单与逐笔明细未在公开摘要披露。",
  "wendyNote": "机构在低位扫整栋租赁资产，不等于散户Condo已见底。手里有出租Condo的房东别拿整栋成交给单套定价；想买多户楼的先算租金、空置与融资，机构价不是零售价。",
  "url": "https://www.costar.com/article/224584157/big-apartment-deals-drive-toronto-multifamily-sales-in-2026"
},
{
  "id": "toronto-housing-target-approved-started-dec28-2026",
  "date": "2026-12-29",
  "time": "07:00",
  "source": "Toronto Ledger · 12月28日，引市府住房目标追踪与统计局",
  "firstHand": false,
  "tags": [
    "住房目标",
    "开工",
    "建筑许可"
  ],
  "heat": 78,
  "points": [
    "已批达今年目标229%",
    "实际开工仅目标28%",
    "10月许可$26.6亿涨23%"
  ],
  "image": "/summaries/toronto-housing-target-approved-started-dec28-2026.jpg",
  "title": "Toronto批得多、开得少：已批达今年目标229%，实际开工仅28%",
  "summary": "Toronto Ledger 12月28日引市府Municipal Housing Target追踪：市议会已批单位达今年目标的229.0%，但已开工单位仅为目标的28.0%，审批明显跑在建设前面。统计局数据则显示Toronto 2026年10月建筑许可价值$26.6亿、同比涨23%。许可价值与开工套数口径不同，不能互相替代。",
  "wendyNote": "批文多不等于供应马上到：买家别因“已批很多”就等大跌，卖家也别因开工少就指望稀缺涨价。看具体项目是否真开工、真竣工，再算周边供应。",
  "url": "https://torontoledger.ca/2026/12/28/"
},
{
  "id": "storeys-yonge-city-square-family-dec21-2026",
  "date": "2026-12-29",
  "time": "07:00",
  "source": "STOREYS · 12月21日更新，2026年2月场地规划修订申请",
  "firstHand": false,
  "tags": [
    "North York",
    "大户型Condo",
    "开发调整"
  ],
  "heat": 74,
  "points": [
    "4050 Yonge由700套减至500",
    "两三房占近63%",
    "车位由387增至458个"
  ],
  "image": "/summaries/storeys-yonge-city-square-family-dec21-2026.jpg",
  "title": "North York大户型转向：Yonge City Square由700套减至500套，两三房占近63%",
  "summary": "STOREYS 12月21日更新：Gupta Group在4050 Yonge St（32层+14层，2024年12月已开工）的场地规划修订申请把单位由700多套减至500套，合并单间与一房做大户型——三房63套、两房250套、一房169套、单间18套，两三房占近63%，此前2023年获批方案仅35%。车位由387增至458个，两栋楼高各加15呎与9呎；修订申请审理中。",
  "wendyNote": "开发商用大户型换自住客，是小户型投资盘卖不动的直接证据。North York换房客可留意这类大两房/三房供应；卖小一房的别等新盘托价，同楼成交才是锚。",
  "url": "https://storeys.com/yonge-city-square-family-units/"
},
{
  "id": "quayside-259-lakeshore-123-dec28-2026",
  "date": "2026-12-29",
  "time": "07:00",
  "source": "Ontario Minute · 12月28日，Toronto市开放许可数据",
  "firstHand": false,
  "tags": [
    "Quayside",
    "可负担住房",
    "许可申请"
  ],
  "heat": 68,
  "points": [
    "259 Lake Shore拟建12层",
    "共123套可负担单位",
    "申请on hold、未发许可"
  ],
  "image": "/summaries/quayside-259-lakeshore-123-dec28-2026.jpg",
  "title": "Quayside新申请：259 Lake Shore拟建12层123套可负担住房，许可未发",
  "summary": "Ontario Minute 12月28日读Toronto市开放数据：259 Lake Shore Blvd. E.于12月23日提交建筑许可申请，拟建12层、123套可负担住房（描述含“Block 1C1-Phase 1, Quayside”），现为商业建筑、拟作混合用途。12月28日数据中申请列为on hold，未显示许可已发出，动工与入住时间未定。",
  "wendyNote": "湖滨东区供应在排队但只是申请阶段，周边Condo卖家不必为123套未批单位先降价。买家看Quayside前景时，把“已申请”和“已建成”分开算。",
  "url": "https://www.ontariominute.ca/news/application-filed-for-12-storey-affordable-housing-building-in-quayside"
},
{
  "id": "low-ratio-insurance-feb1-confirmed-dec28",
  "date": "2026-12-28",
  "time": "08:30",
  "source": "Finance Canada · 12月21日确认；2月1日放款适用观察；编辑示意图",
  "firstHand": true,
  "tags": [
    "房贷保险",
    "首套及新房",
    "2027政策"
  ],
  "heat": 90,
  "points": [
    "12月21日公布确认细则",
    "2027年2月1日起放款适用",
    "LTV不高于80%、房价低于150万"
  ],
  "image": "/summaries/brief-dec28-mortgage.svg",
  "title": "2月房贷政策观察：合资格低成数保险房贷确认扩大，最长30年摊销",
  "summary": "财政部12月21日确认预算措施并公布参数：2027年2月1日或之后放款，合资格低成数保险贷款须LTV不高于80%、房价低于150万，且借款人为首套买家或购买新建住房，可采用最长30年摊销。其他保险资格仍适用；不符合首套或新房条件者仍为100万与25年限额。本条更新此前预算提案的确认状态和放款日期，不代表今天已生效或央行调整利率。",
  "wendyNote": "筛选计划2月及以后交割、首付至少20%的首套或新房客户，要求贷款顾问按25年与30年提供月供及总利息比较，并书面核对首套定义、物业和放款资格。",
  "url": "https://www.canada.ca/en/department-finance/news/2026/12/low-ratio-mortgage-insurance-rule-changes.html"
},
{
  "id": "chatgpt-search-guidance-insights-dec28",
  "date": "2026-12-28",
  "time": "08:30",
  "source": "OpenAI官方Help Center · 12月28日核对，页面显示近期更新；编辑示意图",
  "firstHand": true,
  "tags": [
    "AI搜索",
    "Insights",
    "网站获客"
  ],
  "heat": 74,
  "points": [
    "官方说明相关性、新近性与意图",
    "记忆、位置及对话影响查询",
    "新说明不代表算法改版或保证排名"
  ],
  "image": "/summaries/brief-dec28-search.svg",
  "title": "近期网站观察：OpenAI解释ChatGPT搜索排序，Insights宜逐页回答具体问题",
  "summary": "OpenAI官方近期更新的ChatGPT search recommendation, ranking, and personalization说明，搜索可参考页面相关性、信息新近性与用户意图；位置、对话和启用的Memory会影响查询。12月28日核对页面显示约三日前更新；文档说明不等于宣布新排序算法，也不保证任何网站被引用。",
  "wendyNote": "把一篇Insights整理为一个明确的Ontario客户问题，注明规则及数据日期、原始来源；评估AI搜索曝光时记录测试问题与个性化条件，结合实际网站询盘，不把自己的搜索结果当成所有客户看到的排名。",
  "url": "https://help.openai.com/en/articles/20001763-chatgpt-search-recommendation-ranking-and-personalization"
},
{
  "id": "valery-bis-canada-real-prices-dec27-2026",
  "date": "2026-12-28",
  "time": "07:00",
  "source": "Valery Research · 12月27日发布，BIS数据（12月22日更新）",
  "firstHand": false,
  "tags": [
    "实际房价",
    "BIS",
    "Toronto中位价"
  ],
  "heat": 88,
  "points": [
    "加拿大实际价较峰值跌31%",
    "名义跌20.3%、通胀侵蚀",
    "Toronto Condo中位$55.1万"
  ],
  "image": "/summaries/valery-bis-canada-real-prices-dec27-2026.jpg",
  "title": "BIS口径：加拿大实际房价较2022年峰值跌31%，57个经济体中最大",
  "summary": "Valery Research 12月27日按BIS住宅价格指数计算：加拿大实际（扣通胀）房价2022年一季度至2026年三季度跌31.02%，为57个经济体中最大；名义跌20.28%，同期累计CPI侵蚀15.58%。Toronto独立屋中位价同期由$1,630,166跌至$1,184,000，Condo公寓中位由$736,750跌至$551,054，Condo成交量跌49%。",
  "wendyNote": "卖家别再拿2022年峰值定价：实际购买力口径已跌三成。买家议价有据，但中位价受成交结构影响，仍要逐套比同楼同户型近月成交。",
  "url": "https://valery.ca/research/global-real-house-prices-canada-bis-analysis/"
},
{
  "id": "utpro-gtha-proposals-rental-starts-dec28-2026",
  "date": "2026-12-28",
  "time": "07:00",
  "source": "UrbanToronto UTPro · 12月23日年终回顾，12月27日周报转引",
  "firstHand": true,
  "tags": [
    "开发申请",
    "租赁开工",
    "供应"
  ],
  "heat": 84,
  "points": [
    "GTHA新申请8.9万套跌55%",
    "Toronto租赁开工1.74万套",
    "已批未开工近45万套"
  ],
  "image": "/summaries/utpro-gtha-proposals-rental-starts-dec28-2026.jpg",
  "title": "UTPro年终回顾：GTHA新申请跌55%至89,223套，Toronto租赁开工涨56%",
  "summary": "UrbanToronto UTPro 12月23日回顾：2026年GTHA开发商申请89,223套新房，较2025年198,012套跌55%，开工34,321套跌近35%；含Condo成分项目跌60%。反之Toronto专用租赁开工17,369套、涨56%，四年近七倍；Toronto已批未开工449,833套，竣工18,072套同比跌33%。",
  "wendyNote": "新供应几年后会更紧，但已批未开工近45万套是压舱石，短期别指望靠供应短缺涨价。租赁房东要留意专用租赁大批入市的竞争。",
  "url": "https://urbantoronto.ca/news/2026/12/diverging-development-activity-utpro-2026-year-review.62453"
},
{
  "id": "vaughan-vmc-25-interchange-1095-dec28-2026",
  "date": "2026-12-28",
  "time": "07:00",
  "source": "City of Vaughan · 12月15日By-law 240-2026，12月27日周报转引",
  "firstHand": true,
  "tags": [
    "Vaughan",
    "VMC",
    "规划审批"
  ],
  "heat": 72,
  "points": [
    "50层+44层双塔1,095套",
    "限高由25层升至50层",
    "约三成两房或更大户型"
  ],
  "image": "/summaries/vaughan-vmc-25-interchange-1095-dec28-2026.jpg",
  "title": "Vaughan VMC批50+44层双塔：25 Interchange Way共1,095套",
  "summary": "Vaughan市议会12月15日通过By-law 240-2026（OPA 173）：25 Interchange Way南侧地块可建50层与44层双塔、共1,095套，限高由25层升至50层，容积率由4.5升至7.0，含地面零售与新公园；约30%为两房或更大户型。仍须走分区与场地设计审批，未开盘。",
  "wendyNote": "VMC地铁站周边密度继续加码，附近二手Condo卖家要把未来1,095套新供应算进定价。买家看大户型比例，别只看总套数。",
  "url": "https://www.vaughan.ca/sites/default/files/2026-12/240-2026.pdf?file-version=1798164024188"
},
{
  "id": "brampton-heritage-heights-376-dec28-2026",
  "date": "2026-12-28",
  "time": "07:00",
  "source": "Brampton Bulletin转Guardian · 委员会12月7日批准，12月27日周报转引",
  "firstHand": false,
  "tags": [
    "Brampton",
    "镇屋",
    "新社区"
  ],
  "heat": 68,
  "points": [
    "376套地面住宅获批",
    "324套镇屋为大头",
    "另有最高25层混合地块"
  ],
  "image": "/summaries/brampton-heritage-heights-376-dec28-2026.jpg",
  "title": "Brampton Heritage Heights获批：376套地面住宅+最高25层混合地块",
  "summary": "Brampton规划委员会12月7日批准Primont Homes在Mississauga Rd、Wanless Dr以南约26.18公顷地块的分区修订并背书草拟分地计划：50套独立屋、2套半独立、324套镇屋，另有4块最高25层混合用途高层地块及小学用地。高层地块细节待日后场地规划，未定价未开盘。",
  "wendyNote": "西北Brampton镇屋供应在排队，附近二手镇屋卖家别等新盘开盘才调价。买新盘的先确认高层地块与学校落地时间，别为规划图买单。",
  "url": "https://www.bramptonbulletin.com/story/brampton-planning-committee-approves-26-hectare-mississauga-road-development-south-of-wanless-drive"
},
{
  "id": "detachedconnect-gta-detached-fall-dec26-2026",
  "date": "2026-12-27",
  "time": "07:00",
  "source": "DetachedConnect · 12月26日发布，PropTx/TRREB MLS数据",
  "firstHand": false,
  "heat": 82,
  "tags": [
    "独立屋",
    "GTA成交",
    "议价空间"
  ],
  "points": [
    "6,710套中位20天售出",
    "典型成交为要价96.7%",
    "中位价$112万同比跌5.1%"
  ],
  "image": "/summaries/detachedconnect-gta-detached-fall-dec26-2026.jpg",
  "title": "DetachedConnect：GTA独立屋今秋中位20天售出，典型成交为最后要价96.7%",
  "summary": "DetachedConnect 12月26日统计2026年9月1日至11月30日25个GTA市镇6,710套独立屋成交：中位20天售出、成交价为最后要价96.7%，79%低于要价、19%高于要价，中位成交价$1,120,000、同比跌5.1%。Toronto与Whitby中位16天最快，Markham超要价比例29%最高；口径为最后要价，重挂会重置天数。",
  "wendyNote": "独立屋卖家别用春季要价硬撑：今秋典型成交低于最后要价约3.3%。买家可据此谈，但Markham等局部仍有近三成超要价，逐区看成交。",
  "url": "http://detachedconnect.com/blog/gta-detached-days-on-market-sold-vs-asking-september-to-november-2026"
},
{
  "id": "eurorenos-toronto-basement-suites-dec26-2026",
  "date": "2026-12-27",
  "time": "07:00",
  "source": "EuroRenos · 12月26日发布，Toronto市开放许可数据",
  "firstHand": false,
  "heat": 76,
  "tags": [
    "地下室套房",
    "租赁供应",
    "Scarborough"
  ],
  "points": [
    "2026年646户申请套房",
    "2018年仅280户、翻倍多",
    "43%申请在Scarborough"
  ],
  "image": "/summaries/eurorenos-toronto-basement-suites-dec26-2026.jpg",
  "title": "Toronto地下室套房申请翻倍：2026年646户，Scarborough占43%",
  "summary": "EuroRenos 12月26日按Toronto市开放许可数据统计：2026年截至12月23日646户住宅申请地下室套房，较2018年280户翻倍多，2025年为730户；2024年以来2,008户申请中871户在Scarborough、占43%。2026年申请一半在24天内拿到许可，但从许可到结案中位250天；无许可套房不在统计内。",
  "wendyNote": "带合法套房的独立屋在Scarborough供给正在增加，买投资房要核许可与结案记录，别只听口头“合法”。卖家有完整许可文件，是实打实的加分项。",
  "url": "https://eurorenos.ca/blog/toronto-basement-permits"
},
{
  "id": "crestwood-thornhill-fall-sales-dec26-2026",
  "date": "2026-12-27",
  "time": "07:00",
  "source": "Robert Lin · 12月更新，TRREB成交统计（小样本）",
  "firstHand": false,
  "heat": 68,
  "tags": [
    "Thornhill",
    "独立屋",
    "小样本"
  ],
  "points": [
    "今秋仅11套独立屋成交",
    "中位价约$134.8万",
    "成交约为要价94.5%"
  ],
  "image": "/summaries/crestwood-thornhill-fall-sales-dec26-2026.jpg",
  "title": "Crestwood今秋小样本：11套独立屋成交，中位约$134.8万、约为要价94.5%",
  "summary": "Robert Lin 12月更新Thornhill Crestwood（Yonge与Bathurst之间、Steeles以北）数据：2026年10月1日至12月26日11套独立屋成交，平均$1,637,000、中位约$1,348,000，平均37天售出、成交约为要价94.5%，低于此前12个月的98%；12月26日当地26套独立屋在售。样本仅11套，均价易被大宅拉高。",
  "wendyNote": "York区卖家注意：小样本也显示买家砍价更狠，首价定高只会拖长天数。定价贴近同街近月成交，$150万首付门槛附近更要算清买家池。",
  "url": "https://www.robertlinrealtor.com/blog/selling-your-home-crestwood-thornhill"
},
{
  "id": "toronto-property-tax-2027-watch-dec27",
  "date": "2026-12-27",
  "time": "07:00",
  "source": "Schott Homes · 12月22日更新，援引市府预算时间表",
  "firstHand": false,
  "heat": 72,
  "tags": [
    "物业税",
    "2027预算",
    "持有成本"
  ],
  "points": [
    "2027涨幅尚未定案",
    "1月14日预算启动",
    "每涨1%约多$42/年"
  ],
  "image": "/summaries/toronto-property-tax-2027-watch-dec27.jpg",
  "title": "Toronto 2027物业税观察：涨幅未定，1月14日预算启动、2月1日前市长提案",
  "summary": "Schott Homes 12月22日整理市府时间表：Toronto 2027年预算1月14日启动、公众陈述1月26–27日、市长提案2月1日前、议会2月9日开会，物业税涨幅尚未定案；市府预算缺口约$11亿，市长12月15日称或需高于通胀的涨幅。2026年涨2.2%令平均住宅多付$91.53，即每1%约$42/年；1月临时账单仍为2026年税额50%。",
  "wendyNote": "2027年买Toronto房，持有成本预算别只按2026年税单：预留高于通胀的涨幅垫。临时账单不变不代表全年不变，差额在夏季分期补上。",
  "url": "https://www.schotthomes.com/blog/toronto-property-tax-increase-2027"
},
{
  "date": "2026-12-27",
  "time": "08:20",
  "firstHand": true,
  "id": "ontario-lithium-fire-code-jan1-watch-dec27",
  "source": "Ontario Fire Marshal 12月17日公报；Oshawa 12月23日提醒；1月1日生效观察；编辑示意图",
  "tags": [
    "安省消防",
    "租赁交接",
    "电动自行车"
  ],
  "heat": 87,
  "title": "1月1日消防观察：住宅公共走廊及出口禁停放、储存和充电锂电微型车",
  "points": [
    "O. Reg. 382/26将于2027年1月1日生效",
    "住宅公共走廊、出口及通向出口的大堂适用",
    "不是全面禁止住宅单位内持有电动自行车"
  ],
  "summary": "安省已批准的O. Reg. 382/26将于2027年1月1日生效。省消防局12月17日说明、Oshawa 12月23日提醒：住宅公共走廊、出口及通向出口的大堂不得充电、停放或储存锂电微型交通设备及其电池；另有按厂家说明使用充电等要求。相关公共区域禁令不等于全面禁止在住宅单位内持有设备；单位内仍须遵守其他安全及适用楼规。",
  "wendyNote": "为一月租赁交接向管理处取得书面的停放及充电安排，并把具体位置和安全规则加入交接清单；不要自行把法规扩大为全面租客禁令。",
  "url": "https://www.ontario.ca/page/fire-marshals-communiques-2026",
  "image": "/summaries/brief-dec27-fire.svg"
},
{
  "date": "2026-12-27",
  "time": "08:20",
  "firstHand": true,
  "id": "nesto-insured-quotes-dec27-2026",
  "source": "nesto Toronto利率页及发布披露；12月27日核对；Bank of Canada；编辑示意图",
  "tags": [
    "房贷报价",
    "受保资格",
    "买家预算"
  ],
  "heat": 81,
  "title": "年末房贷参考：nesto五年受保固定4.44%、浮动3.95%，须另核资格",
  "points": [
    "nesto广告五年固定4.44%、浮动3.95%",
    "广告报价有贷款保险及其他条件",
    "央行政策利率2.75%不是客户房贷利率"
  ],
  "summary": "12月27日核对nesto Toronto页，广告五年固定4.44%、五年浮动3.95%（Prime减1个百分点），受贷款保险及其他条件限制。其固定利率说明页最近标注12月24日4.44%，本条为当前报价参考，不声称今天才调价。央行最新政策利率为2.75%；政策利率、贷款机构Prime和实际合同利率须区分。",
  "wendyNote": "给买家准备受保与非受保两份书面报价，并对照提前还款权、解约罚金、锁息和交割日适用条件；不要把最低广告价套在每个客户。",
  "url": "https://www.nesto.ca/mortgage-rates-toronto/",
  "image": "/summaries/brief-dec27-rates.svg"
},
{
  "date": "2026-12-27",
  "time": "08:20",
  "firstHand": false,
  "id": "propi-toronto-rental-pricecuts-dec27-2026",
  "source": "Propi Toronto活跃挂牌样本；12月27日04:16快照；编辑示意图",
  "tags": [
    "Toronto租赁",
    "挂牌降价",
    "空置预算"
  ],
  "heat": 78,
  "title": "Toronto租赁降价观察：Propi样本13%近30日减价，挂牌已历时中位29天",
  "points": [
    "12月27日04:16样本7,530套在租",
    "13%近30日有降价记录",
    "已挂牌中位29天，不是签约耗时"
  ],
  "summary": "Propi 12月27日04:16 Toronto快照显示7,530套在租，挂牌已历时中位29天，13%在过去30日有降价记录，中位要价$2,550/月。该数据为平台活跃挂牌样本，不是已签租约或TRREB正式报告；不同平台和挂牌组合不可直接比较为租金趋势。",
  "wendyNote": "对空置近一个月的房源，按同楼户型、停车和起租日期复核竞争，再计算继续空置一个月与小幅调整租金的成本。",
  "url": "https://propi.ca/rental-market/toronto",
  "image": "/summaries/brief-dec27-rent.svg"
},
{
  "date": "2026-12-27",
  "time": "08:20",
  "firstHand": true,
  "id": "gemini-helium-dec18-recent-tool-dec27",
  "source": "Google官方12月18日发布；近期工具补充；编辑示意图",
  "tags": [
    "AI工作流",
    "Gemini",
    "成本评估"
  ],
  "heat": 72,
  "title": "近期AI工具：Gemini Helium面向高频工作流，可先测试地产文稿整理",
  "points": [
    "12月18日发布，非今日新上线",
    "API每百万输入/输出token为1.50/7.50美元",
    "用公开资料比较准确率、用时与成本"
  ],
  "summary": "Google 12月18日推出Gemini Helium，面向较快、较低成本的多步骤及高频任务。官方API标价为每百万输入token 1.50美元、输出7.50美元；这不是月费，亦不代表所有功能或调用免费。Gemini应用的免费账户经自动模型选择使用，具体账户和产品可用性另核。厂商性能比较不等于地产任务独立测试结果。",
  "wendyNote": "用同一份公开楼盘资料测试要点整理和双语文稿，记录事实错误与人工校对时间，再决定是否用于日常流程；不要先上传租客身份证或银行流水。",
  "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
  "image": "/summaries/brief-dec27-ai.svg"
},
{
  "date": "2026-12-27",
  "time": "08:20",
  "firstHand": true,
  "id": "godaddy-airo-dec3-marketing-review-dec27",
  "source": "GoDaddy官方12月3日月度更新；近期工具补充；编辑示意图",
  "tags": [
    "网站营销",
    "社交排程",
    "Google评价"
  ],
  "heat": 69,
  "title": "本月营销工具补充：Airo可统一排Facebook和Instagram，并起草评价回复",
  "points": [
    "12月3日官方月度更新，非今日发布",
    "一个活动可安排Facebook及Instagram",
    "Google评价回复须人工选择后发布"
  ],
  "summary": "GoDaddy 12月3日Airo AI Builder更新说明，一个营销活动可安排Facebook与Instagram内容；Google商家评价的定时检查可准备回复草稿，由用户编辑、选择后发布。Instagram自动排程要求恰好关联一个账户；评价流程需已发布站点、Automations和已连接商家资料，每次运行消耗AI credits。这是GoDaddy产品能力，不会自动出现在Wendy现有Vercel网站。",
  "wendyNote": "可借鉴其流程建立一条新闻对应中英社交文稿与评价回复草稿的检查清单；先核现有工具能否完成，不为单一功能迁移主站或增加订阅。",
  "url": "https://airo-builder.godaddy.com/discover/news/airo-ai-builder-product-update-december-2026",
  "image": "/summaries/brief-dec27-marketing.svg"
},
{
  "date": "2026-12-26",
  "time": "08:45",
  "firstHand": true,
  "id": "condo-performance-audit-dec31-watch-dec26",
  "source": "Condominium Authority of Ontario · 12月31日生效观察；编辑示意图",
  "tags": [
    "Condo政策",
    "新楼尽调",
    "审计"
  ],
  "heat": 77,
  "points": [
    "12月31日起的新Condo规则观察",
    "首年performance audit完成期最长12个月",
    "范围扩至法团拥有的不动产"
  ],
  "image": "/summaries/brief-dec26-audit.svg",
  "title": "12月31日政策观察：新Condo首年performance audit期限及范围调整",
  "summary": "CAO说明12月31日起的新Condo规则包括：新公寓法团完成首年performance audit的期限最长12个月，审计范围除公共部分外，还包括法团拥有的不动产。这是即将生效的规则观察，今天没有新修法；与此前已报道的Status Certificate资料披露不同，本条关注新楼工程缺陷审查。",
  "wendyNote": "购买刚交接的新Condo时，向物业管理索取审计安排及已出具的报告，并让律师核对缺陷、保修跟进与潜在费用；不要只看当期管理费。",
  "url": "https://www.condoauthorityontario.ca/news/additional-condo-act-changes-are-coming-dec-31-join-our-webinar-to-learn-more/"
},
{
  "date": "2026-12-26",
  "time": "08:45",
  "firstHand": true,
  "id": "google-canvas-calculator-dec21-roundup-dec26",
  "source": "Google官方 · 12月21日工具回顾；编辑示意图",
  "tags": [
    "AI工具",
    "网站互动",
    "Gemini Canvas"
  ],
  "heat": 72,
  "points": [
    "官方12月21日回顾Canvas应用",
    "表格可转为计算器与跟踪工具",
    "原型须复核公式再嵌入网站"
  ],
  "image": "/summaries/brief-dec26-canvas.svg",
  "title": "近期工具：Gemini Canvas可把表格变成计算器和互动网页原型",
  "summary": "Google于12月21日发布年度实用技巧回顾，列出用Gemini Canvas把表格转为价格计算器、跟踪工具，以及将手绘草图变成互动网页原型的方法。这是近期使用指南，非12月26日推出新功能；具体可用性按账户与产品界面核查。",
  "wendyNote": "可先用虚构数字做Condo持有成本计算器原型，把房贷、管理费、地税和保险列清，人工核对公式和手机显示，再考虑放入Insights；本次没有改动主站。",
  "url": "https://blog.google/innovation-and-ai/technology/ai/google-ai-tips-2026/"
},
{
  "id": "cp-2027-outlook-rbc-325-dec24-2026",
  "date": "2026-12-26",
  "time": "07:00",
  "source": "Canadian Mortgage Trends · 12月24日转Canadian Press年终展望",
  "firstHand": false,
  "heat": 88,
  "tags": [
    "2027展望",
    "RBC",
    "政策利率"
  ],
  "points": [
    "RBC料2027年累计加息50基点",
    "政策利率或由2.75%升至3.25%",
    "Royal LePage料Q4房价升2%"
  ],
  "image": "/summaries/cp-2027-outlook-rbc-325-dec24-2026.jpg",
  "title": "2027年终展望：RBC料央行再加息50基点至3.25%，经纪行料量价温和",
  "summary": "Canadian Press 12月24日年终展望：RBC经济师Rachel Battaglia料央行2027年累计加息50基点、政策利率由2.75%升至3.25%，称2023年底以来的负担能力改善已结束，冬季转售或偏静。Royal LePage料2027年Q4全国综合房价同比升2%、Condo大致停滞；RE/MAX料全国销量升1%、均价升1.1%。Desjardins则料多数地区大致平衡、Toronto仍偏买方。均为机构预测，非承诺。",
  "wendyNote": "2027预算别只押降息。浮动与续约客户按政策利率3.25%的情景再测一次月供；买家议价空间仍在，但要用同社区成交、不是全国预测定价。",
  "url": "https://www.canadianmortgagetrends.com/2026/12/housing-market-under-pressure-from-bank-of-canada-rate-hikes-in-2027/"
},
{
  "id": "wowa-corra-forecast-dec24-2026",
  "date": "2026-12-26",
  "time": "07:00",
  "source": "WOWA · 12月24日更新，CORRA远期定价（Chatham Financial）",
  "firstHand": false,
  "heat": 84,
  "tags": [
    "利率预期",
    "CORRA",
    "房贷"
  ],
  "points": [
    "1月27日暂停概率86%",
    "市场料4月升至3%、9月3.25%",
    "Prime年底或达5.45%"
  ],
  "image": "/summaries/wowa-corra-forecast-dec24-2026.jpg",
  "title": "WOWA市场定价：1月暂停概率86%，2027年底政策利率料3.25%",
  "summary": "WOWA 12月24日按CORRA远期合约更新：2027年1月27日维持2.75%的隐含概率86%，4月28日升至3.00%、9月8日升至3.25%为最可能路径，年底Prime料5.45%。最低五年浮动现约3.75%、料年底升至4.40%；最低五年固定4.39%、料年底约4.50%。为市场隐含定价、非央行指引，数字为最低报价口径。",
  "wendyNote": "浮动现时便宜约64基点，但市场定价指向优势在2027年被吃掉。选浮动前先算加息两次后的月供，续约提前锁息、别等降息。",
  "url": "https://wowa.ca/interest-rate-forecast"
},
{
  "id": "buyrealty-over-asking-nov-dec25-2026",
  "date": "2026-12-26",
  "time": "07:00",
  "source": "BuyRealty.ca · 12月25日发布，9–11月成交统计",
  "firstHand": false,
  "heat": 80,
  "tags": [
    "GTA成交",
    "议价空间",
    "要价"
  ],
  "points": [
    "仅17.3%成交高于最后要价",
    "典型成交低于要价3.1%",
    "205社区仅3个典型超要价"
  ],
  "image": "/summaries/buyrealty-over-asking-nov-dec25-2026.jpg",
  "title": "BuyRealty：GTA典型成交低于要价3.1%，仅17.3%超要价成交",
  "summary": "BuyRealty.ca 12月25日报告统计2026年9月1日至11月30日GTA及Simcoe共16,497宗成交：17.3%高于最后要价、79.6%低于要价，典型成交低于要价3.1%、约$24,000；Toronto典型低3.1%、约$22,000。205个有30宗以上成交的社区中，仅3个典型成交高于要价，Roncesvalles高4.0%居首。口径为最后要价、非最初挂牌价。",
  "wendyNote": "出价可把低于要价约3%作谈判起点参考，但不是每套房的折扣。热门社区仍超要价，逐套看同类成交和挂牌天数再定价。",
  "url": "https://buyrealty.ca/market-report/over-asking/"
},
{
  "id": "dweller-toronto-asking-dec26-2026",
  "date": "2026-12-26",
  "time": "07:00",
  "source": "dweller.ca · 12月26日Toronto活跃挂牌要价快照",
  "firstHand": false,
  "heat": 72,
  "tags": [
    "Toronto要价",
    "Condo",
    "租金要价"
  ],
  "points": [
    "在售6,913套中位要价$749,000",
    "Condo中位要价$569,000",
    "在租7,813套中位$2,505/月"
  ],
  "image": "/summaries/dweller-toronto-asking-dec26-2026.jpg",
  "title": "Dweller快照：Toronto在售中位要价$749,000，Condo中位$569,000",
  "summary": "dweller.ca 12月26日Toronto活跃挂牌快照：在售6,913套、中位要价$749,000，其中Condo公寓3,872套中位$569,000、独立屋1,730套中位$1,510,000；在租7,813套、中位要价租金$2,505/月，一房中位$2,250、两房$2,800。全部为平台要价、非成交价，假期挂牌组合变化会影响中位数。",
  "wendyNote": "要价中位数只作假期市场温度参考。买卖以同楼同户型成交定价，租赁对照已签租约，别把要价当成交价。",
  "url": "https://www.dweller.ca/market/toronto/2026-12"
},
{
  "id": "jan2027-jobs-cpi-rate-watch-dec25",
  "date": "2026-12-25",
  "time": "08:15",
  "source": "Statistics Canada 2027发布日历；Bank of Canada议息日历；观察项；编辑示意图",
  "firstHand": true,
  "tags": [
    "1月数据",
    "房贷预算",
    "央行观察"
  ],
  "heat": 83,
  "points": [
    "1月8日：12月就业调查",
    "1月18日：12月CPI",
    "1月27日：央行利率决定"
  ],
  "image": "/summaries/brief-dec25-calendar.png",
  "title": "一月房贷观察：8日就业、18日通胀、27日央行决定",
  "summary": "统计局排定2027年1月8日公布12月劳动力调查、18日公布12月CPI；加拿大央行下一次利率决定为1月27日。目前政策目标仍为2.75%。这些是已排定的发布观察项，贷款机构的实际固定与浮动报价按具体合同另行核对。",
  "wendyNote": "为一月交割与续贷客户记录书面报价和锁息到期日，数据发布后再按新报价更新预算。",
  "url": "https://www150.statcan.gc.ca/n1/release-diffusion/2027-eng.pdf"
},
{
  "id": "toronto-rental-condo-starts-dec21-2026-analysis",
  "date": "2026-12-25",
  "time": "08:15",
  "source": "Open Data Canada · 12月21日分析CMHC/Statistics Canada表34-10-0148-01；近期分析；编辑示意图",
  "firstHand": false,
  "tags": [
    "Toronto CMA",
    "租赁供应",
    "Condo开工"
  ],
  "heat": 80,
  "points": [
    "截至11月的12个月租赁公寓开工12,280套",
    "同期Condo公寓开工6,757套",
    "统计范围为Toronto CMA；开工有待后续交付"
  ],
  "image": "/summaries/brief-dec25-starts.png",
  "title": "近期供应分析：Toronto CMA租赁公寓开工超过Condo",
  "summary": "Open Data Canada于12月21日汇总CMHC经统计局发布的数据：截至2026年11月的12个月，Toronto CMA公寓及类似建筑中租赁用途开工12,280套，Condo公寓开工6,757套。统计按预期用途划分，涵盖Toronto CMA，排除独立屋等其他住宅类型；建设进度与后续交付仍须逐项目核对。",
  "wendyNote": "评估416出租Condo或楼花投资时，把周边专用租赁项目的预计交付列入现金流情景，当前租金仍查同楼实际已签租约。",
  "url": "https://opendatacanada.ca/articles/toronto-rental-starts-2026"
},
{
  "id": "toronto-rental-demolition-2027-form-watch",
  "date": "2026-12-25",
  "time": "08:15",
  "source": "City of Toronto · 2027 Rental Housing Demolition & Conversion申请文件；1月1日生效观察；编辑示意图",
  "firstHand": true,
  "tags": [
    "Toronto租赁",
    "拆迁转换",
    "政策观察"
  ],
  "heat": 76,
  "points": [
    "2027申请文件标注1月1日生效",
    "文件列明租赁分类、现有单位和租客资料",
    "申请费用按涉及单位及申请种类核算"
  ],
  "image": "/summaries/brief-dec25-policy.png",
  "title": "年初政策观察：Toronto租赁拆迁及转换申请文件1月1日启用",
  "summary": "多伦多市已公布2027 Rental Housing Demolition & Conversion申请文件，标明2027年1月1日生效，并列出申请费、租金分类及现有单位和租客信息要求。涉及租赁物业的重建或转换时，应先核对相关市府审批要求及适用范围。",
  "wendyNote": "为带租客的多单元物业买家做尽调时，把市府许可、租赁置换要求与预算交律师及规划顾问核实。",
  "url": "https://www.toronto.ca/wp-content/uploads/2026/10/909f-planning-and-development-rental-housing-demolition-and-conversion-2027.pdf"
},
{
  "id": "google-ads-language-jan2027-watch",
  "date": "2026-12-25",
  "time": "08:15",
  "source": "Google Ads API官方文档 · 12月18日更新；2027年1月变更观察；编辑示意图",
  "firstHand": true,
  "tags": [
    "Google Ads",
    "中英双语",
    "网站营销"
  ],
  "heat": 75,
  "points": [
    "官方文档列明2027年1月语言定位变化",
    "Search广告按创意、落地页及用户语言偏好匹配",
    "API新建或修改Search语言条件将报错"
  ],
  "image": "/summaries/brief-dec25-ads.png",
  "title": "一月营销观察：Google Search广告语言定位将调整",
  "summary": "Google Ads API官方变更表及配套说明列明，2027年1月起Search、AI Max for Search及Search渠道上的Performance Max广告不再使用手动语言定位，转为参考广告创意、落地页及用户语言偏好。API新建或修改Search语言条件将失败，其他广告渠道适用范围另核。",
  "wendyNote": "如使用Google投放，让服务商核查语言设置和API工作流，并检查中文、英文广告分别指向内容相符的落地页。",
  "url": "https://developers.google.com/google-ads/api/docs/deprecations"
},
{
  "id": "microsoft-ai-attack-cost-dec23-2026",
  "date": "2026-12-25",
  "time": "08:15",
  "source": "Microsoft Security · 12月23日原始研究，12月24日媒体跟进；编辑示意图",
  "firstHand": true,
  "tags": [
    "AI",
    "网站安全",
    "交易资料"
  ],
  "heat": 74,
  "points": [
    "研究记录AI自动化攻击的成本降低",
    "一个案例模型推理成本估计约30美元",
    "业务侧核查访问权限及付款信息"
  ],
  "image": "/summaries/brief-dec25-security.png",
  "title": "Microsoft研究：AI降低自动化攻击成本，地产团队应核查访问权限",
  "summary": "Microsoft于12月23日发布研究，记录攻击者利用AI代理协调任务的情况；一个针对金融机构域名、持续约五天的案例，模型推理费用估计约30美元。该数额只描述模型调用成本，不能用来推断全部攻击成本或每个目标的入侵结果。",
  "wendyNote": "核查邮箱和网站后台的多因素认证及协作者权限。任何临时更换收款账户或汇款指示，先用已核实的号码回拨确认。",
  "url": "https://www.microsoft.com/en-us/security/blog/2026/12/23/behind-the-prompts-what-agentic-attackers-own-conversations-reveal/"
},
{
  "id": "tarion-2027-forms-cooling-2028-watch",
  "date": "2026-12-24",
  "time": "08:40",
  "source": "Tarion现行官方更新；O. Reg. 343/26于11月3日备案；年初签约观察；编辑示意图",
  "firstHand": true,
  "tags": [
    "安省新房",
    "Tarion",
    "政策观察"
  ],
  "heat": 79,
  "points": [
    "新freehold冷静期与新版附件要求延至2028-01-01",
    "2027-01-01起签约继续用现行Tarion附件",
    "11月已备案调整，年初签约前核对"
  ],
  "image": "/summaries/brief-dec24-tarion.png",
  "title": "年初签约观察：新freehold冷静期及新版附件要求延至2028年",
  "summary": "Tarion现行官方更新确认，新freehold购房冷静期、新房信息表及附录要求的实施日期延至2028年1月1日。2027年1月1日起签署新房购房协议，卖方仍须附现行2020年10月7日版本的附录，以及适用的2022年4月20日Condo信息表。相关O. Reg. 343/26于2026年11月3日备案，本条为年初签约观察。",
  "wendyNote": "准备2027年初新房交易时，先让律师核对当前适用附件和合同解除权，并核对Tarion登记要求。",
  "url": "https://www.tarion.com/homeowners/important-updates"
},
{
  "id": "adobe-ps281-ai-controls-dec2026",
  "date": "2026-12-24",
  "time": "08:40",
  "source": "Adobe Photoshop 28.1官方发布说明（12月22日更新）；近期工具；编辑示意图",
  "firstHand": true,
  "tags": [
    "AI修图",
    "房源图片",
    "网站营销"
  ],
  "heat": 71,
  "points": [
    "Photoshop 28.1增加生成式AI开关",
    "Preferences中的Generative AI设置",
    "第三方插件需另外管理"
  ],
  "image": "/summaries/brief-dec24-adobe.png",
  "title": "近期工具：Photoshop 28.1加入生成式AI总开关",
  "summary": "Adobe在12月22日更新的官方发布说明中列出，Photoshop 28.1可在Preferences的Generative AI设置里启用或关闭生成式AI。官方指引说明，该开关不会同步关闭已安装第三方插件提供的生成式AI功能。Lightroom Classic也提供独立开关，原有生成式编辑仍会保留并随照片导出。",
  "wendyNote": "为房源原图保留一份副本，按项目设置修图工具，发布到网站前逐张对照原图核验窗景、空间边界与固定设施。",
  "url": "https://helpx.adobe.com/photoshop/desktop/whats-new/whats-new-in-adobe-photoshop-on-desktop.html"
},
{
  "id": "boc-deliberations-dec9-dec23-2026",
  "date": "2026-12-24",
  "time": "07:00",
  "source": "Bank of Canada · 12月23日审议摘要（官方）",
  "firstHand": true,
  "heat": 90,
  "tags": [
    "央行纪要",
    "政策利率",
    "房贷"
  ],
  "points": [
    "明确共识加息至2.75%",
    "2.75%为中性区间中点",
    "住房活动仍低迷有局部压力"
  ],
  "image": "/summaries/boc-deliberations-dec9-dec23-2026.jpg",
  "title": "央行纪要：12月加息是明确共识，2.75%定位中性、后续看数据",
  "summary": "加拿大央行12月23日发布12月9日决定审议摘要：管委会曾讨论维持2.5%等两份CPI等数据，最终明确共识加息至2.75%，称其为中性区间中点。理由是前三季平均增长2.4%高于潜在水平、闲置产能大部被吸收，且生产者与进口成本压力仍高；纪要同时指整体住房活动仍低迷、部分市场有局部压力。央行称后续路径由新数据决定，下次议息2027年1月27日。",
  "wendyNote": "纪要不支持把1月暂停当承诺。浮动和续约客户按Prime 4.95%算现月供，再测算再加25基点的版本，锁息期限写进报价。",
  "url": "https://www.bankofcanada.ca/2026/12/summary-of-governing-council-deliberations-fixed-announcement-date-of-december-9-2026/"
},
{
  "id": "gdp-oct2026-boc-hold-case-dec23-2026",
  "date": "2026-12-24",
  "time": "07:00",
  "source": "Canadian Mortgage Professional · 12月23日，引统计局GDP及RBC/CIBC/TD",
  "firstHand": false,
  "heat": 86,
  "tags": [
    "GDP",
    "1月议息",
    "利率预期"
  ],
  "points": [
    "10月GDP增0.2%",
    "11月初估跌0.1%",
    "RBC/CIBC/TD料1月按兵不动"
  ],
  "image": "/summaries/gdp-oct2026-boc-hold-case-dec23-2026.jpg",
  "title": "10月GDP增0.2%、11月初估跌0.1%，三家银行料央行1月按兵不动",
  "summary": "统计局12月23日公布10月实际GDP环比增0.2%（9月跌0.3%），商品生产行业增1.2%、服务业跌0.2%，11月初估跌0.1%。CMP同日引RBC、CIBC与TD经济师：四季度增长低于央行与银行预测，强化1月27日维持2.75%的理据；CIBC更料2027年全年不动（无油价新冲击前提）。均为机构预测，不是央行承诺。",
  "wendyNote": "数据偏软对浮动借款人是缓冲，但Scotiabank此前料2027年加至3.5%，分歧未消。出价和续约仍按两种利率情景测算，别只押暂停。",
  "url": "https://www.mpamag.com/ca/mortgage-industry/market-updates/case-for-a-prolonged-boc-hold-strengthens-after-latest-gdp-data/601907"
},
{
  "id": "rbc-affordability-q3-toronto-dec23-2026",
  "date": "2026-12-24",
  "time": "07:00",
  "source": "Canadian Mortgage Professional · 12月23日，引RBC Economics 12月21日报告",
  "firstHand": false,
  "heat": 84,
  "tags": [
    "负担能力",
    "RBC",
    "Toronto"
  ],
  "points": [
    "Toronto负担指数63.4%",
    "全国52.7%升0.7个百分点",
    "Q3数据未含秋季两次加息"
  ],
  "image": "/summaries/rbc-affordability-q3-toronto-dec23-2026.jpg",
  "title": "RBC：Toronto Q3负担指数63.4%，近三年改善在加息前已停滞",
  "summary": "RBC Economics 12月21日报告（CMP 12月23日报道）：2026年Q3全国负担能力指数升0.7个百分点至52.7%，为2025年秋季以来最高，近三年改善结束；Toronto升至63.4%，仍近五年低位，独立屋负担仅改善0.1个百分点。指数假设20%首付、25年摊还、五年固定，且Q3在10月与12月两次加息之前，固定利率上升已先推高成本。",
  "wendyNote": "63.4%是中位收入家庭的模型值，不是客户个人资格。买家按实际首付、房贷报价、税费和管理费重算，别用指数代替预批。",
  "url": "https://www.mpamag.com/ca/news/general/national-housing-affordability-gains-are-slowing-says-rbc/601884"
},
{
  "id": "toronto-benchmark-28pct-peak-dec23-2026",
  "date": "2026-12-24",
  "time": "07:00",
  "source": "Canadian Mortgage Professional · 12月23日年终市场回顾",
  "firstHand": false,
  "heat": 82,
  "tags": [
    "Toronto房价",
    "基准价",
    "2027展望"
  ],
  "points": [
    "11月MLS HPI同比跌4.4%",
    "基准价较2022年高点低约28%",
    "CREA：本轮加息料温和短暂"
  ],
  "image": "/summaries/toronto-benchmark-28pct-peak-dec23-2026.jpg",
  "title": "年终回顾：Toronto基准价较2022年高点低约28%，11月同比跌4.4%",
  "summary": "CMP 12月23日年终回顾：Toronto销售二季度曾回升、秋季再转弱，11月MLS房价指数同比跌4.4%，基准价较2022年高点低约28%；Condo受新供应冲击、首置买家对小户型兴趣有限。CREA高级经济师Shaun Cathcart称11月放缓部分源于10月底重启加息，但预计本轮加息温和且短暂，不同于上一紧缩周期。",
  "wendyNote": "28%是全市基准价距高点，不是每套房的折扣。买家用同楼同户型成交谈价，卖家别用2022年高点锚定要价。",
  "url": "https://www.mpamag.com/ca/mortgage-industry/market-updates/canadas-hottest-and-coldest-housing-markets-heading-into-2027/601846"
},
{
  "id": "strata-toronto-condo-leases-dec2026",
  "date": "2026-12-24",
  "time": "07:00",
  "source": "Strata.ca · 12月1–24日Toronto Condo已签租约样本",
  "firstHand": false,
  "heat": 78,
  "tags": [
    "Toronto Condo租金",
    "已签租约",
    "Strata"
  ],
  "points": [
    "12月至今均租$2,649/月",
    "每呎$3.95同比升3.1%",
    "平均23天、以要价低0.7%签约"
  ],
  "image": "/summaries/strata-toronto-condo-leases-dec2026.jpg",
  "title": "Strata：Toronto Condo 12月至今均租$2,649，23天签约、低于要价0.7%",
  "summary": "Strata.ca按12月1–24日2,100份已签租约统计：Toronto Condo平均租金$2,649/月，与去年同期$2,626相近；每平方呎$3.95、同比升3.1%，平均23天出租、成交租金比要价低0.7%。一房均租$2,249、两房$3,065、三房$3,744。平台样本非全市普查，与要价样本口径不同。",
  "wendyNote": "房东定价对照同楼已签租约和每呎租金，假期别只看要价。租客可谈的空间平均不到1%，好户型仍要快。",
  "url": "https://strata.ca/toronto/condos-for-rent"
},
{
  "id": "homicity-gta-asking-dec23-2026",
  "date": "2026-12-24",
  "time": "07:00",
  "source": "Homicity · 12月23日GTA活跃挂牌要价快照",
  "firstHand": false,
  "heat": 72,
  "tags": [
    "GTA要价",
    "挂牌快照",
    "租金要价"
  ],
  "points": [
    "在售15,755套中位要价$870,000",
    "Condo 5,558套中位$550,000",
    "在租12,669套中位$2,525/月"
  ],
  "image": "/summaries/homicity-gta-asking-dec23-2026.jpg",
  "title": "Homicity快照：GTA在售15,755套中位要价$870,000，Condo中位$550,000",
  "summary": "Homicity 12月23日活跃挂牌快照：GTA在售15,755套、中位要价$870,000（取整至$5,000），其中房屋7,577套中位$1,250,000、Condo及公寓5,558套中位$550,000、排屋2,227套中位$760,000；在租12,669套、中位要价租金$2,525/月。全部为平台要价、非成交价，假期挂牌量波动大。",
  "wendyNote": "要价中位数只作假期市场温度参考，不能当成交价。买卖定价仍以TRREB同社区近期成交为准，租赁对照已签租约。",
  "url": "https://homicity.com/ca-on-greater-toronto-area/housing-market"
},
{
  "id": "statcan-gdp-oct2026-dec23-2026",
  "date": "2026-12-23",
  "time": "08:35",
  "source": "Statistics Canada · 12月23日GDP发布；编辑示意图",
  "firstHand": true,
  "tags": [
    "GDP",
    "央行观察",
    "贷款预算"
  ],
  "heat": 91,
  "points": [
    "10月实际GDP环比增长0.2%",
    "11月初值下降0.1%，可能修订",
    "住宅建筑10月下降1.3%"
  ],
  "image": "/summaries/brief-dec23-gdp.png",
  "title": "加拿大10月GDP增长0.2%，11月初值下降0.1%",
  "summary": "统计局12月23日08:30公布，10月实际GDP环比增长0.2%，商品生产增长1.2%，服务业下降0.2%；住宅建筑下降1.3%。11月初值为下降0.1%，受节前较短编制时间影响，可能出现较大修订，正式数据定于2027年1月29日发布。",
  "wendyNote": "续贷或近期交割客户仍按贷款机构有效书面报价算月供。今天13:30央行将发布12月9日决定的审议摘要，可作为下一次议息的观察材料。",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261223/dq261223a-eng.htm"
},
{
  "id": "ai-meeting-followups-referrals-dec23-2026",
  "date": "2026-12-23",
  "time": "08:35",
  "source": "OpenAI · 12月22日发布说明；REM 12月23日Proptech Collective原创访谈；编辑示意图",
  "firstHand": true,
  "tags": [
    "AI工作流",
    "会议跟进",
    "网站归因"
  ],
  "heat": 73,
  "points": [
    "OpenAI为合资格Business和Enterprise推出会议转录",
    "所有参会人同意后使用，笔记存到Space",
    "REM访谈强调AI节省运营时间、网站访问可来自转介绍"
  ],
  "image": "/summaries/brief-dec23-ai.png",
  "title": "AI会议跟进工具更新，地产团队把重点放在行动清单和客户关系",
  "summary": "OpenAI 12月22日宣布，合资格Business和Enterprise用户的macOS桌面端逐步获得经全体参会人同意后转录会议、生成笔记与行动清单的功能，Enterprise还需管理员启用。REM 12月23日刊载的行业访谈则强调运营节省时间及信任关系，Ownright受访者指出部分搜索获客实际来自经纪推荐。",
  "wendyNote": "先用已有AI工具整理一份会议后的负责人和期限清单，再逐项核对；网站线索同时记录客户如何得知你，帮助判断搜索与转介绍的贡献。Plus账户需另核对新会议功能资格。",
  "url": "https://help.openai.com/en/articles/6825453-chatgpt-release-notes"
},
{
  "id": "statcan-nhpi-nov2026-toronto-dec23-2026",
  "date": "2026-12-23",
  "time": "07:00",
  "source": "Statistics Canada · 12月22日《The Daily》11月新房价格指数",
  "firstHand": true,
  "heat": 88,
  "tags": [
    "新房价格",
    "NHPI",
    "Toronto"
  ],
  "points": [
    "Toronto指数103.9月跌0.8%",
    "同比跌5.0%房屋部分100.2",
    "全国连跌9个月至119.7"
  ],
  "image": "/summaries/statcan-nhpi-nov2026-toronto-dec23-2026.jpg",
  "title": "统计局：Toronto新房价格11月跌0.8%，同比跌5.0%近2016年水平",
  "summary": "统计局12月22日公布11月新房价格指数（NHPI）：Toronto指数跌0.8%至103.9（2016年12月=100），同比跌5.0%；房屋部分100.2、同比跌5.8%，几乎回到2016年底水平，土地部分111.1、同比跌3.6%。安省跌0.4%至116.3、同比跌3.2%为各省最深；全国跌0.2%至119.7，连跌9个月、同比跌2.0%。指数只覆盖新建独立屋、半独立与排屋的合同价，不含HST与Condo公寓。",
  "wendyNote": "买新低层可把指数当谈判背景，再与HST退税资格叠加算净价，别只看标价。二手卖家不要把新房指数直接套到自己房子，仍以同社区成交为准。",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261222/dq261222d-eng.htm"
},
{
  "id": "cibc-boc-weak-data-dec22-2026",
  "date": "2026-12-23",
  "time": "07:00",
  "source": "Canadian Mortgage Professional · 12月22日，引CIBC Capital Markets",
  "firstHand": false,
  "heat": 84,
  "tags": [
    "CIBC",
    "央行利率",
    "房贷"
  ],
  "points": [
    "CIBC：加息前数据为2003年来最弱档",
    "五年固定4.39%浮动3.90%",
    "2027续约月供最高或升19.2%"
  ],
  "image": "/summaries/cibc-boc-weak-data-dec22-2026.jpg",
  "title": "CIBC：央行在2003年来最弱数据背景下加息，1月27日看数据定方向",
  "summary": "CMP 12月22日引CIBC Capital Markets《Three Weeks Ahead》：按Citi数据意外指数排名，12月9日加息至2.75%之前的数据相对预期之弱，为2003年以来历次加息前最弱一档，CIBC主张1月27日决定应由新数据而非预设叙事主导。Prime为4.95%，Ratehub最低五年固定4.39%、浮动3.90%；12月加息令$629,658样本房贷月供约多$84，部分2027年续约固定借款人月供或升最高19.2%。CIBC与TD料按兵不动，RBC料2027上半年再加50基点。",
  "wendyNote": "浮动借款人别按任何一家预测下注，按现行Prime算月供再压力测试多加25至75基点。2027年续约的现在就向多家询价，别等到期才发现月供跳升。",
  "url": "https://www.mpamag.com/ca/news/general/cibc-note-says-bank-of-canada-hiked-into-weak-data/601810"
},
{
  "id": "toronto-condo-moi-nov2026-dec23-2026",
  "date": "2026-12-23",
  "time": "07:00",
  "source": "Michael Ouzas团队 · 12月22日晚，TRREB 11月数据及MLS成交拆分",
  "firstHand": false,
  "heat": 80,
  "tags": [
    "Toronto Condo",
    "库存月数",
    "车位"
  ],
  "points": [
    "库存6.2个月10月5.5个月",
    "两房带车位均价约$747,000",
    "无车位两房库存10.1个月"
  ],
  "image": "/summaries/toronto-condo-moi-nov2026-dec23-2026.jpg",
  "title": "Toronto Condo库存升至6.2个月，两房带车位与无车位均价差约$174,000",
  "summary": "Michael Ouzas团队12月22日晚拆分TRREB 11月数据：多伦多市Condo成交780套同比跌11.0%，均价$650,092跌7.4%、中位数$538,000跌7.2%，在售4,829套跌9.6%，平均38天、以要价96%成交；库存由10月5.5个月升至6.2个月。两房带车位207套均价约$747,000、库存6.0个月，无车位21套均价约$573,000、库存10.1个月，差约$174,000（非同户型对照）。Yonge以西市中心库存5.8个月、均价$741,963较10月回升，以东7.7个月。",
  "wendyNote": "无车位大户型和一房选择最多、议价空间大；带车位好户型别指望等出大折扣。卖家按同楼带车位与无车位成交分别定价，别用全市均价。",
  "url": "https://michaelouzas.com/toronto-condo-stats/"
},
{
  "id": "zumper-toronto-rent-dec23-2026",
  "date": "2026-12-23",
  "time": "07:00",
  "source": "Zumper · 12月22日页面更新时间；30天滚动挂牌样本",
  "firstHand": false,
  "heat": 72,
  "tags": [
    "Toronto租金",
    "Zumper",
    "要价样本"
  ],
  "points": [
    "中位租金$2,355同比跌1.7%",
    "一房$2,057，两房$2,700",
    "平台在租挂牌2,094套"
  ],
  "image": "/summaries/zumper-toronto-rent-dec23-2026.jpg",
  "title": "Zumper滚动样本：Toronto中位要价租金$2,355/月，同比跌1.7%",
  "summary": "Zumper页面标注12月22日更新的30天滚动样本：Toronto中位要价租金$2,355/月，同比跌1.7%（少$40）、环比持平，接近2026年4月低位$2,329；一房中位$2,057、两房$2,700、三房$3,500，平台在租挂牌2,094套，全国中位$1,900。这是平台要价样本、非已签租约，与Rentals.ca 11月公寓及Condo平均要价$2,568口径不同，不能混用。",
  "wendyNote": "租客按房型和社区用要价样本谈判，房东定价对照同楼已签租约。假期挂牌样本波动大，单日数字只作方向参考。",
  "url": "https://www.zumper.com/rent-research/toronto-on"
},
{
  "id": "brownlow-58-rental-switch-dec2026",
  "date": "2026-12-23",
  "time": "07:00",
  "source": "UrbanToronto · 12月21日报道",
  "firstHand": false,
  "heat": 76,
  "tags": [
    "Midtown",
    "转租赁",
    "开发项目"
  ],
  "points": [
    "60层Condo改37层租赁",
    "单位718套减至224套",
    "两三房占市场租金单位75%"
  ],
  "image": "/summaries/brownlow-58-rental-switch-dec2026.jpg",
  "title": "Midtown 58 Brownlow由60层Condo改37层租赁，单位718套减至224套",
  "summary": "UrbanToronto报道：Eglinton Ave. E.与Mount Pleasant Rd.附近58 Brownlow Ave.（Benvenuto Group）已提交修订的场地规划申请，把原获批60层Condo塔改为37层专用租赁楼，单位由718套减至224套且明显放大户型——studio由56套减至3套、一房由438套减至53套，两房及三房占市场租金单位75%。住宅总建筑面积由47,750平方米降至25,067平方米。申请尚待市府审理，未获批、未开工。",
  "wendyNote": "楼花供应继续转租赁是明确信号，未来大户型租赁竞争加剧。周边二手小户型卖家别指望新盘托价，定价贴同楼成交。",
  "url": "https://urbantoronto.ca/news/2026/12/58-brownlow-loses-23-storeys-plan-switch-rentals.62440"
},
{
  "id": "bathurst-1677-14storey-dec2026",
  "date": "2026-12-23",
  "time": "07:00",
  "source": "UrbanToronto · 12月22日报道",
  "firstHand": false,
  "heat": 74,
  "tags": [
    "Forest Hill",
    "Avenues政策",
    "规划申请"
  ],
  "points": [
    "4层旧方案改14层182套",
    "169套市场加13套租赁置换",
    "容积率2.20升至6.65"
  ],
  "image": "/summaries/bathurst-1677-14storey-dec2026.jpg",
  "title": "Forest Hill Bathurst街4层旧方案改14层182套，借Avenues政策放大",
  "summary": "UrbanToronto 12月22日报道：1677-1679 Bathurst St.（Trez Capital，Forest Hill站以南）新团队提交官方规划及分区修订申请，以14层182套取代十年前获批的4层方案，其中169套为产权类型未定的市场单位、13套租赁置换单位；容积率由2.20升至6.65。申请援引2025年3月生效的修订版Avenues政策，允许在高阶公交站500至800米内的Avenue地块考虑超出中层指引的高度。申请审理中，未获批。",
  "wendyNote": "公交站周边Avenue地块价值正在重估，但申请未批、未建。买周边物业别为规划溢价付全价，先核申请状态与同街成交。",
  "url": "https://urbantoronto.ca/news/2026/12/four-storey-plan-grows-14-storeys-bathurst-forest-hill.62448"
},
{
  "id": "valery-gta-leasing-dec22-2026",
  "date": "2026-12-22",
  "time": "08:35",
  "source": "Valery · 12月22日GTA租赁快照与多伦多公寓MLS汇总；编辑示意图",
  "firstHand": false,
  "tags": [
    "416 Condo",
    "GTA租赁",
    "MLS快照"
  ],
  "heat": 82,
  "points": [
    "GTA约14,900套在租，约两成曾降要价",
    "11月GTA已签租约数同比约少3%",
    "416在售Condo要价中位约$565,000"
  ],
  "image": "/summaries/brief-dec22-market.png",
  "title": "GTA约14,900套在租，约两成挂牌曾降要价",
  "summary": "Valery的12月22日MLS快照显示GTA约14,900套住宅挂牌出租，约两成当前要价低于初次挂牌价；平台统计11月已签租约数较去年同期约少3%。同日其416公寓在售样本的要价中位约$565,000。各指标来自不同样本，汇总数字会随挂牌刷新。",
  "wendyNote": "给兼顾出租和出售的Condo业主各做一组同楼近期已签租约和已售成交，用当前竞争挂牌决定测试价格。",
  "url": "https://valery.ca/market/gta/rentals/"
},
{
  "id": "statcan-nhpi-nov2026-release-dec22",
  "date": "2026-12-22",
  "time": "08:35",
  "source": "Statistics Canada · 12月22日《The Daily》；安省2026秋季经济报告；编辑示意图",
  "firstHand": true,
  "tags": [
    "新房价格指数",
    "HST",
    "安省新房"
  ],
  "heat": 77,
  "points": [
    "统计局确认发布11月新房价格指数",
    "指数剔除销售税，覆盖独立屋、半独立屋和联排",
    "现行安省临时优惠通常适用至2027年3月31日签约"
  ],
  "image": "/summaries/brief-dec22-housing.png",
  "title": "统计局发布11月新房价格指数，安省买家仍须单独核算HST优惠",
  "summary": "加拿大统计局12月22日《The Daily》确认发布11月新房价格指数，覆盖独立屋、半独立屋和联排，价格口径剔除销售税。安省现行临时HST优惠一般适用于2026年4月1日至2027年3月31日与建商签署合资格购房协议，须另外核对资格。",
  "wendyNote": "比较同片区新低层项目时，请建商把含税价、各项可用退税和预计交割净价分开列在报价中。",
  "url": "https://www.statcan.gc.ca/en/bcp/pdf/daily.pdf#page=16"
},
{
  "id": "google-ask-advisor-trends-dec21-2026",
  "date": "2026-12-22",
  "time": "08:35",
  "source": "Google · 12月21日产品公告与Analytics帮助中心；编辑示意图",
  "firstHand": true,
  "tags": [
    "GA4",
    "Google Trends",
    "AI"
  ],
  "heat": 73,
  "points": [
    "Ask Advisor加入Google Trends搜索兴趣",
    "英文Analytics媒体资源Beta",
    "可对照站内流量与市场关注度"
  ],
  "image": "/summaries/brief-dec22-analytics.png",
  "title": "Google Analytics 的 AI 助手加入 Google Trends",
  "summary": "Google于12月21日宣布，Analytics的Ask Advisor可在对话中加入Google Trends搜索兴趣，帮助比较站内流量和市场搜索热度。功能面向英文媒体资源的Beta测试；单靠同期变化无法确定流量增减原因。",
  "wendyNote": "从一个416社区页开始，对照过去30天自然流量与多伦多相关关键词的搜索趋势，再到Search Console核对页面点击与展示。",
  "url": "https://blog.google/products/marketingplatform/analytics/google-trends-ask-advisor/"
},
{
  "id": "bild-newhome-nov2026-dec22-2026",
  "date": "2026-12-22",
  "time": "07:00",
  "source": "BILD · 12月22日官方发布（Altus Group数据）",
  "firstHand": true,
  "heat": 90,
  "tags": [
    "GTA新房",
    "BILD",
    "HST退税"
  ],
  "points": [
    "11月新房售1,313套，低于十年均值48%",
    "低层1,104套，高于十年均值50%",
    "高层仅209套，库存约43个月"
  ],
  "image": "/summaries/bild-newhome-nov2026-dec22-2026.jpg",
  "title": "BILD：11月GTA新房售1,313套，低层靠HST退税撑场、高层仅209套",
  "summary": "BILD 12月22日公布Altus Group数据：11月GTA新房共售1,313套，较去年11月大增，但仍比十年均值2,535套低48%。低层售1,104套、高于十年均值50%；高层（含叠拼）仅209套、同比约持平、低于十年均值88%。剩余库存19,652套，低层约11个月、高层约43个月；高层基准价$1,052,206同比升2.9%，低层$1,229,472同比跌13%，均为未扣HST退税价。",
  "wendyNote": "买新低层要把退税资格、签约期限和净价一起算，退税撑起的销量不等于价格见底。高层库存43个月，楼花买家议价空间仍大，优先看竣工未售和开发商让利。",
  "url": "https://www.globenewswire.com/news-release/2026/12/22/3425807/0/en/hst-rebate-continues-to-support-low-rise-sales-in-gta-adjustments-required-to-extend-similar-benefits-to-high-rise.html"
},
{
  "id": "gta-power-of-sale-surge-nov2026-dec22-2026",
  "date": "2026-12-22",
  "time": "07:00",
  "source": "Canadian Mortgage Trends · 12月21日，引Edge Realty Analytics",
  "firstHand": false,
  "heat": 86,
  "tags": [
    "法拍挂牌",
    "GTA",
    "融资压力"
  ],
  "points": [
    "11月在售法拍挂牌同比升72.2%",
    "同期整体库存同比跌逾7%",
    "含HELOC负资产按揭近26.7万宗"
  ],
  "image": "/summaries/gta-power-of-sale-surge-nov2026-dec22-2026.jpg",
  "title": "GTA及周边11月在售法拍挂牌同比升72.2%，整体库存却跌逾7%",
  "summary": "Canadian Mortgage Trends 12月21日引Edge Realty Analytics：11月GTA及安省周边多个市场的在售power-of-sale挂牌同比升72.2%，同期整体库存跌逾7%。Edge创办人Ben Rabidoux预计强制出售增加会为2027年价格带来额外下行压力。报道另引Equifax数据，计入HELOC后加拿大近26.7万宗按揭处于负资产。",
  "wendyNote": "法拍挂牌增速快但基数未公布，不能直接读成抛售潮。看中个别法拍房源，先让律师核附表、产权和交割条件，再核贷款与维修预算后报价。",
  "url": "https://www.canadianmortgagetrends.com/newsdesk/2026/12/21/distressed-listings-surge-more-than-70-in-toronto-and-vancouver/"
},
{
  "id": "td-securities-no-more-hikes-2027-dec22-2026",
  "date": "2026-12-22",
  "time": "07:00",
  "source": "TD Securities · 12月21日研究（FXStreet刊载）",
  "firstHand": true,
  "heat": 85,
  "tags": [
    "TD预测",
    "2027利率",
    "浮动利率"
  ],
  "points": [
    "TD称2027年再加息理据不足",
    "2.75%为中性区间中点",
    "风险仍偏向再加息，非降息"
  ],
  "image": "/summaries/td-securities-no-more-hikes-2027-dec22-2026.jpg",
  "title": "TD Securities：2027年再加息理据不足，与Scotiabank三次加息预测分歧",
  "summary": "TD Securities经济师Robert Both与Emma Lawrence 12月21日表示，通胀压力缓和、经济过剩产能持续，看不到加拿大央行2027年继续紧缩的充分理据；12月加息后2.75%已回到中性区间中点。即使2027年GDP平均增长1.8%，过剩产能料延续至2028年。TD同时提醒风险仍偏向再加息，尤其4月中性利率或上调。这与Scotiabank 12月17日以2027年约3.5%为基准情景明显分歧。",
  "wendyNote": "两家大行预测相反，浮动借款人别按任何一家下注：按现行Prime 4.95%算月供，再压力测试多加25至75基点。固定与浮动的取舍看合同条款和提前还款计划。",
  "url": "https://www.fxstreet.com/news/canadian-dollar-excess-supply-limits-boc-hike-prospects-td-securities-202612210830"
},
{
  "id": "toronto-condo-snapshot-dec21-2026",
  "date": "2026-12-22",
  "time": "07:00",
  "source": "Alloway Property Group · 12月21日TRREB IDX挂牌分析",
  "firstHand": false,
  "heat": 80,
  "tags": [
    "Toronto Condo",
    "挂牌快照",
    "中位要价"
  ],
  "points": [
    "在售Condo 2,589套，中位要价$566,000",
    "一房中位要价$499,000，两房$669,000",
    "全市22%在售房源曾改价"
  ],
  "image": "/summaries/toronto-condo-snapshot-dec21-2026.jpg",
  "title": "多伦多Condo周快照：2,589套在售中位要价$566,000，一房$499,000",
  "summary": "Alloway Property Group 12月21日分析TRREB IDX在售挂牌：多伦多市2,589套Condo公寓中位要价$566,000，略低于一周前2,585套的$569,000；studio及一房1,155套中位要价$499,000，两房1,174套为$669,000。过去7天全市各房型仅394套新挂牌，约为近期周均的78%，5,582套在售中有1,245套（22%）曾改价。要价不等于成交价，TRREB 11月市内Condo成交中位数为$538,000。",
  "wendyNote": "预算按房型和社区中位数定，别用全市平均价。假期新挂牌少、改价房源多，买家可重点谈挂牌久又改过价的单位；卖家定价贴近同楼成交。",
  "url": "https://allowayproperty.com/average-toronto-condo-price/"
},
{
  "id": "valery-toronto-leasing-snapshot-dec21-2026",
  "date": "2026-12-21",
  "time": "08:20",
  "source": "Valery · 12月21日MLS汇总；编辑示意图",
  "firstHand": false,
  "heat": 84,
  "tags": [
    "416租赁",
    "MLS挂牌快照",
    "已签租约"
  ],
  "title": "Toronto租赁快照：约8,000套挂牌，11月已签租金中位数$2,500",
  "summary": "Valery 12月21日页面汇总Toronto约8,000套在租房源，在租挂牌时间中位数27天；其11月已签样本成交中位租金为每月$2,500、挂牌时间中位数16天。现行挂牌和已签为不同样本，覆盖多种住宅类型。",
  "wendyNote": "用同楼或同街近期已签租约核对价格，再与目前在租单位比较面积、车位及优惠。买卖端仍以TRREB同社区近期成交为依据。",
  "points": [
    "12月21日平台快照约8,000套",
    "11月已签中位$2,500/月",
    "已签16天与在租27天属于不同样本"
  ],
  "image": "/summaries/brief-dec21-lease.png",
  "url": "https://valery.ca/market/toronto/rentals/"
},
{
  "id": "google-december-core-complete-dec18-2026",
  "date": "2026-12-21",
  "time": "08:20",
  "source": "Google Search Status Dashboard · 12月18日状态；Search Central指引；编辑示意图",
  "firstHand": true,
  "heat": 72,
  "tags": [
    "SEO",
    "社区网页",
    "AI辅助分析"
  ],
  "title": "Google 12月核心更新已结束，完整一周后查社区页搜索表现",
  "summary": "Google确认12月核心更新于12月2日开始、12月18日完成。这是此前预告后的实质进展。Search Central建议完成后至少等待一整周，再用Search Console比较更新前后的表现。",
  "wendyNote": "等完整一周数据入库后，比较416社区页的点击和展示。可用AI将导出的公开搜索词按社区归类，之后回到Search Console核对结果，结合假期流量解释差异。",
  "points": [
    "12月2日开始，12月18日完成",
    "至少等待完整一周数据",
    "按社区页查看点击与展示"
  ],
  "image": "/summaries/brief-dec21-seo.png",
  "url": "https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X"
},
{
  "id": "stress-test-radar-dec2026",
  "date": "2026-12-21",
  "time": "07:00",
  "source": "OSFI现行规则；Bloomberg 12月15日采访及CMT 12月20日周报；编辑示意图",
  "firstHand": true,
  "heat": 86,
  "tags": [
    "压力测试",
    "房贷资格",
    "联邦政策"
  ],
  "points": [
    "政策仍处讨论阶段",
    "未受保资格按合同利率+2个百分点或5.25%取高",
    "合资格直接转贷另有安排"
  ],
  "image": "/summaries/brief-dec21-stress.png",
  "title": "联邦考虑房贷资格规则，现行未受保按揭压力测试保持不变",
  "summary": "住房部长12月15日接受Bloomberg采访表示正在考虑房贷资格规则；CMT 12月20日周报重提此事。截至12月21日，OSFI列出的联邦监管机构未受保贷款最低审查利率仍为合同利率加2个百分点与5.25%取较高者。符合条件的未受保续约直接转贷适用独立安排，按OSFI条件核对。",
  "wendyNote": "安排出价前，请贷款顾问以现行规则书面核准额度；续约转贷则单独确认是否满足直接转贷条件。",
  "url": "https://www.osfi-bsif.gc.ca/en/supervision/financial-institutions/banks/minimum-qualifying-rate-uninsured-mortgages"
},
{
  "id": "week-ahead-nhpi-boc-deliberations-dec2026",
  "date": "2026-12-21",
  "time": "07:00",
  "source": "Statistics Canada发布日历和Bank of Canada 12月23日公告；编辑示意图",
  "firstHand": true,
  "heat": 80,
  "tags": [
    "本周数据",
    "新房价格",
    "央行纪要"
  ],
  "points": [
    "12月22日：11月新房价格指数",
    "12月23日：10月GDP",
    "12月23日13:30：央行12月9日决定纪要"
  ],
  "image": "/summaries/brief-dec21-week.png",
  "title": "本周观察：12月22日新房价格指数，23日GDP和央行纪要",
  "summary": "统计局排定12月22日公布11月新房价格指数，23日公布10月按行业GDP。加拿大央行将于23日多伦多时间13:30发布12月9日决策的审议摘要。12月9日决定的隔夜政策目标为2.75%，下一次议息定于2027年1月27日。",
  "wendyNote": "有近期交割或续贷时，先记录贷款机构书面报价与有效期，数据发布后只按实际报价重新计算月供。",
  "url": "https://www.bankofcanada.ca/2026/12/release-bank-canada-summary-deliberations-2026-12-23/"
},
{
  "id": "sheppard-500-rental-conversion-dec2026",
  "date": "2026-12-21",
  "time": "07:00",
  "source": "UrbanToronto · 12月16日；Valery项目资料；编辑示意图",
  "firstHand": false,
  "heat": 78,
  "tags": [
    "North York",
    "转租赁",
    "Bayview站"
  ],
  "points": [
    "500 Sheppard Ave. E.，Bayview站旁",
    "修订方案拟提供1,031套租赁住宅",
    "一期场地规划仍在审理"
  ],
  "image": "/summaries/brief-dec21-bayview.png",
  "title": "Bayview站旁500 Sheppard E修订方案拟提供1,031套专用租赁住宅",
  "summary": "UrbanToronto于12月16日报道，500 Sheppard Avenue East修订方案由前版1,072套Condo改为两栋38层和45层楼、共1,031套专用租赁住宅。一期场地规划申请仍在审理，二期另有后续。拟议数量用于观察远期供应。",
  "wendyNote": "服务Willowdale或Bayview投资客户时，把它列入周边规划观察表，并用同楼近期已签租约确定当前租金。",
  "url": "https://urbantoronto.ca/news/2026/12/proposed-towers-bayview-station-add-height-go-rental.62413"
},
{
  "id": "statcan-mortgage-debt-oct2026-dec2026",
  "date": "2026-12-21",
  "time": "07:00",
  "source": "Statistics Canada · 12月18日信贷发布；Mortgage Directory 12月20日整理",
  "firstHand": false,
  "heat": 74,
  "tags": [
    "房贷债务",
    "统计局",
    "HELOC"
  ],
  "points": [
    "住宅房贷余额$2.484万亿",
    "单月增$99亿、同比增3.8%",
    "HELOC余额$1,854亿"
  ],
  "image": "/summaries/statcan-mortgage-debt-oct2026-dec2026.jpg",
  "title": "统计局：10月住宅房贷余额升至$2.484万亿，单月增$99亿为一年来最大",
  "summary": "统计局12月18日发布10月月度信贷数据并修订2020年1月至2026年9月序列。Mortgage Directory按其季调数据表计算，10月底加拿大家庭住宅按揭余额约2.484万亿加元，较9月增加约99亿加元、同比增3.8%。统计局排定2027年1月19日发布11月数据。",
  "wendyNote": "全国按揭余额用来观察信贷背景。为具体客户估算购买力时，按实际融资和收入审核。",
  "url": "https://mortgagedirectory.ca/industry-news/household-credit-mortgage-debt-october-2026/"
},
{
  "id": "highclere-lending-suspension-dec2026",
  "date": "2026-12-21",
  "time": "07:00",
  "source": "Canadian Mortgage Trends · 12月18日，援引Mortgage Logic News",
  "firstHand": false,
  "heat": 72,
  "tags": [
    "Alt-A贷款",
    "贷款机构",
    "预批"
  ],
  "points": [
    "12月18日报道暂停大部分业务",
    "CEO表示仍有Alt-A业务",
    "已有承诺请逐笔书面确认"
  ],
  "image": "/summaries/highclere-lending-suspension-dec2026.jpg",
  "title": "Highclere据报暂停大部分放贷，已有档案宜书面核实",
  "summary": "Canadian Mortgage Trends于12月18日援引Mortgage Logic News称，贷款机构Highclere Capital暂停大部分业务，并探讨增资或收购。公司CEO表示仍有Alt-A业务，预计履行现有承诺；报告亦称经纪可选择转走档案。每份承诺的资金落实情况须向贷款经纪或机构核对。",
  "wendyNote": "若客户有Highclere档案，本周请贷款经纪书面确认资金和交割日期，并评估可行备选。",
  "url": "https://www.canadianmortgagetrends.com/newsdesk/2026/12/18/highclere-capital-suspends-most-lending-operations/"
},
{
  "id": "openai-gpt-live-1-2-video-dec18-2026",
  "date": "2026-12-20",
  "time": "08:36",
  "source": "OpenAI · 12月18日公告与官方配图",
  "firstHand": true,
  "heat": 71,
  "tags": [
    "AI语音",
    "看房",
    "网站助理"
  ],
  "title": "GPT‑Live‑1.2为ChatGPT手机端增加实时相机和屏幕分享",
  "summary": "OpenAI于12月18日发布GPT‑Live‑1.2。Plus、Pro、Business和Enterprise用户可在iOS及Android语音对话中使用实时视频及屏幕分享。开发者也可通过API构建支持视频的语音助手。",
  "wendyNote": "用已获授权且无个人资料的空房画面，试做中英双语带看检查清单，逐项核实AI看到的细节。网站语音助理的API评估单独进行。",
  "points": [
    "12月18日官方发布",
    "合资格方案手机端可用相机及屏幕分享",
    "提供API，网站集成须单独开发"
  ],
  "image": "https://images.ctfassets.net/kftzwdyauwt9/6ovMGFKAgBbIuf1Mm3ScD0/1df26d1f3c8dad304b3451ec3dee6e3f/chatgpt-voice-cup-social.png",
  "url": "https://openai.com/index/introducing-gpt-live-1-2/"
},
{
  "id": "scotiabank-three-hikes-2027-dec2026",
  "date": "2026-12-20",
  "time": "07:00",
  "source": "Scotiabank Economics · 12月17日原始研究；CMT 12月18日报道",
  "firstHand": true,
  "heat": 88,
  "tags": [
    "Scotiabank预测",
    "2027加息",
    "浮动利率"
  ],
  "points": [
    "机构基准情景约3.5%",
    "央行现行隔夜目标2.75%",
    "下次议息2027年1月27日"
  ],
  "image": "/summaries/scotiabank-three-hikes-2027-dec2026.jpg",
  "title": "Scotiabank 12月17日研究以2027年央行利率3.5%为基准情景",
  "summary": "Scotiabank Economics 12月17日研究以2027年政策利率约3.5%为基准情景，并模拟了股价和油价变化对央行路径的可能影响。基准情景是银行研究团队的预测。加拿大央行12月9日公布的现行隔夜目标为2.75%，下次公告排在2027年1月27日。",
  "wendyNote": "请贷款顾问按客户的合同条款模拟浮动报价上升75基点后的利息和现金流。固定月供的浮动按揭须另外核对本金偿还及触发条款。",
  "url": "https://www.scotiabank.com/content/dam/scotiabank/sub-brands/scotiabank-economics/english/documents/insights-views/insightsandviews20261217.pdf"
},
{
  "id": "ontario-condo-act-dec31-2026",
  "date": "2026-12-20",
  "time": "07:00",
  "source": "Condominium Authority of Ontario · 12月16日公告；编辑示意图",
  "firstHand": true,
  "heat": 86,
  "tags": [
    "Condo Act",
    "Status Certificate",
    "楼花披露"
  ],
  "points": [
    "12月31日生效",
    "状态证明新增诉讼、电梯和预算信息",
    "楼花披露包含宠物及短租限制"
  ],
  "image": "/summaries/brief-dec20-condo.png",
  "title": "安省Condo披露新规12月31日生效，Status Certificate新增三类资料",
  "summary": "安省Condo管理局在12月16日说明，12月31日起，Status Certificate须提供涉及法团的诉讼和判决的财务影响、电梯停运信息和预算修订副本。新公寓购买披露文件须电子交付，并列明宠物及短租限制。CAO定于2027年1月14日下午5点开说明会。",
  "wendyNote": "对跨年交割的公寓买卖，把诉讼财务影响、电梯记录及预算修订列入给律师的文件核查清单。本次适用范围和文件日期由律师确认。",
  "url": "https://www.condoauthorityontario.ca/news/additional-condo-act-changes-are-coming-dec-31-join-our-webinar-to-learn-more/"
},
{
  "id": "ontario-hst-rebate-no-extension-dec2026",
  "date": "2026-12-20",
  "time": "07:00",
  "source": "Ontario 2026 Fall Statement；Global News 12月14日采访、InsidePreCon 12月18日周报；编辑示意图",
  "firstHand": true,
  "heat": 84,
  "tags": [
    "HST退税",
    "新房",
    "签约期限"
  ],
  "points": [
    "一般签约截止日2027年3月31日",
    "最高13万加元减免，按资格和房价核算",
    "合资格新建出租住宅也有相应规则"
  ],
  "image": "/summaries/brief-dec20-hst.png",
  "title": "GTA新房观察：安省临时HST减免的通常签约截止日为2027年3月31日",
  "summary": "安省秋季财政报告列明，符合条件的新建或大幅翻修住宅临时HST减免合计最高13万加元。与开发商购买的通常适用签约期为2026年4月1日至2027年3月31日，并涵盖符合条件的新建出租住宅。InsidePreCon 12月18日周报重提住房厅长12月14日表示当时不支持延期的采访。",
  "wendyNote": "比较GTA新盘时，请律师或税务顾问书面确认合资格金额、购买合同日期和项目条件，同时比较退税后的净价与定金安排。",
  "url": "https://www.budget.ontario.ca/2026/fallstatement/annex.html"
},
{
  "id": "bestrates-mortgage-snapshot-dec19-2026",
  "date": "2026-12-20",
  "time": "07:00",
  "source": "Best Rates · 12月20日页面；编辑示意图",
  "firstHand": false,
  "heat": 78,
  "tags": [
    "房贷报价",
    "固定浮动",
    "周末快照"
  ],
  "points": [
    "网站受保五年固定4.39%",
    "网站受保五年浮动3.85%",
    "报价以资格及产品为准"
  ],
  "image": "/summaries/brief-dec20-rates.png",
  "title": "12月20日受保按揭参考：五年固定4.39%，浮动3.85%",
  "summary": "Best Rates 12月20日刊载的受保类别五年固定及浮动最低报价分别为4.39%和3.85%，贷款机构Prime在该页列为4.95%。央行隔夜政策目标为2.75%。表中利率取决于贷款金额、首付、房屋及客户资格。",
  "wendyNote": "先确认客户适用受保、可保或不可保类别，再核经纪或贷款机构的书面利率、月供和提前还款细则。",
  "url": "https://bestrates.ca/current-rates"
},
{
  "id": "toronto-vacant-home-tax-deadlines-dec2026",
  "date": "2026-12-20",
  "time": "07:00",
  "source": "City of Toronto · 12月18日更新的官方页面；编辑示意图",
  "firstHand": true,
  "heat": 76,
  "tags": [
    "空置税",
    "多伦多",
    "申报期限"
  ],
  "points": [
    "2025税单异议：2027年7月2日",
    "2026占用申报：2027年4月30日",
    "买卖双方确认申报责任并留存凭证"
  ],
  "image": "/summaries/brief-dec20-vht.png",
  "title": "多伦多空置税：2025税单异议截止为2027年7月2日，2026申报截止4月30日",
  "summary": "多伦多市12月18日更新的官方页面列明，2025年度空置住宅税账单异议截止2027年7月2日，2026年度占用状态申报截止2027年4月30日。2026年内完成买卖的物业可由买方或卖方提交当年申报，完全转移产权的交易可按市府条件核对豁免。",
  "wendyNote": "协助416买卖客户时，请双方约定谁负责当年申报，保存确认号，并由律师核对历史税单及欠款。如有单独补发税单，按市府规则查该税单的异议期限。",
  "url": "https://www.toronto.ca/services-payments/property-taxes-utilities/vacant-home-tax/"
},
{
  "id": "openai-marketing-plugin-dec18-2026",
  "date": "2026-12-19",
  "time": "08:14",
  "source": "OpenAI · 12月18日产品公告及官方配图",
  "firstHand": true,
  "heat": 75,
  "tags": [
    "AI营销",
    "网站内容",
    "房源推广"
  ],
  "title": "OpenAI推出ChatGPT Marketing插件，可用品牌资料起草推广内容",
  "summary": "OpenAI 12月18日发布Marketing插件。按账户权限连接品牌指南、过往活动及研究资料后，可协助拟推广计划、网页文案、广告及社交素材。可用性受方案、地区与工作区设置影响。",
  "wendyNote": "选一套已获授权的房源，用准确资料和同一份品牌简报制作双语落地页及社交短稿，人工核对房源事实后再发布。",
  "points": [
    "12月18日发布",
    "可按品牌资料拟推广内容",
    "账户可用性按地区、方案和工作区而异"
  ],
  "image": "https://images.ctfassets.net/kftzwdyauwt9/3WH0xhxTLHe9R5qTr13FMG/66c303f19f922b7b237923a75b5a2fe0/market-beyond-your-means-social.png",
  "url": "https://openai.com/index/market-beyond-your-means/"
},
{
  "id": "big-bank-fixed-rates-dec18-2026",
  "date": "2026-12-19",
  "time": "07:00",
  "source": "Canadian Mortgage Trends · 12月18日报价追踪；编辑示意图",
  "firstHand": false,
  "heat": 88,
  "tags": [
    "固定利率",
    "大行报价",
    "续贷"
  ],
  "points": [
    "RBC五年固定升至5.19%",
    "Scotia eHome升至5.08%",
    "TD五年固定降至5.24%"
  ],
  "image": "/summaries/brief-dec19-rates.png",
  "title": "五年固定按揭挂牌价分化：RBC、Scotia eHome上调5基点，TD下调5基点",
  "summary": "Canadian Mortgage Trends 12月18日追踪：常规五年固定挂牌报价RBC升至5.19%、Scotia eHome升至5.08%，TD降至5.24%。三家调整幅度均为5个基点。产品、首付及资格可影响实际获批利率。加拿大央行隔夜政策目标为2.75%，由央行另行决定。",
  "wendyNote": "跟进临近出价或续贷的客户时，按同一首付比例、贷款金额和摊还期索取同日书面报价，核对锁息期限与提前还款条件。",
  "url": "https://www.canadianmortgagetrends.com/newsdesk/2026/12/18/rbc-and-scotia-raise-fixed-mortgage-rates-td-trims-5-year-offer/"
},
{
  "id": "statcan-building-investment-oct2026-dec2026",
  "date": "2026-12-19",
  "time": "07:00",
  "source": "Statistics Canada · 12月18日发布；编辑示意图",
  "firstHand": true,
  "heat": 84,
  "tags": [
    "建筑投资",
    "住宅建设",
    "安省"
  ],
  "points": [
    "住宅投资环比跌2.2%",
    "单户与多户同步回落",
    "安省单户投资降$1.218亿"
  ],
  "image": "/summaries/brief-dec19-building.png",
  "title": "10月住宅建筑投资跌2.2%至$155亿，安省单户建设降幅居前",
  "summary": "统计局12月18日公布，10月建筑投资总额环比跌1.4%至$230亿，其中住宅投资跌2.2%（减少$3.442亿）至$155亿；单户住宅投资跌2.4%至$71亿、多户跌2.0%至$85亿。安省单户投资减少$1.218亿为各省最大，但安省多户投资增加$4,390万。数字为季调现价、可能修订，且早于12月9日加息。",
  "wendyNote": "用建筑投资确认项目供给背景。为416卖家定价时，再用TRREB同区同类型近期成交和当前挂牌判断竞争。",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261218/dq261218b-eng.htm"
},
{
  "id": "toronto-council-settlements-dec2026",
  "date": "2026-12-19",
  "time": "07:00",
  "source": "UrbanToronto · 12月市议会和解汇总（12月18日报道）",
  "firstHand": false,
  "heat": 80,
  "tags": [
    "市议会",
    "开发和解",
    "North York"
  ],
  "points": [
    "五个项目共2,918套",
    "North York占2,037套",
    "含1,816套Condo、302套租赁"
  ],
  "image": "/summaries/toronto-council-settlements-dec2026.jpg",
  "title": "多伦多市议会12月支持五项开发和解，推进2,918套住房",
  "summary": "12月18日的行业汇总称，多伦多市议会12月会议支持五项涉及安省土地审裁处的开发和解，项目合计约2,918套。项目的确切单位组合和审批进度按各案文件与审裁处决定核对。",
  "wendyNote": "给Glencairn及North York客户梳理未来供应时，按地址区分市议会立场、审裁处决定和施工状态。",
  "url": "https://urbantoronto.ca/news/2026/12/settlements-over-2900-homes-december-2026-city-council.62433"
},
{
  "id": "federal-housing-2026-review-dec18-2026",
  "date": "2026-12-19",
  "time": "07:00",
  "source": "Housing, Infrastructure and Communities Canada · 12月18日年终报告；编辑示意图",
  "firstHand": true,
  "heat": 78,
  "tags": [
    "联邦住房",
    "开发费",
    "供应政策"
  ],
  "points": [
    "联邦报告列19个安省市镇",
    "各市镇承诺下调30%至100%，至少三年",
    "项目适用性及生效时间须查市镇正式规定"
  ],
  "image": "/summaries/brief-dec19-policy.png",
  "title": "联邦年终报告：安省19市镇承诺降低开发费",
  "summary": "联邦住房部12月18日年终报告指出，为19个承诺把开发费下调30%至100%、至少维持三年的安省市镇宣布逾37亿加元资金。具体适用项目和生效时间以各市镇的规定为准。报告称2026年投资促成或支持逾278,000套住房，这个口径统计获支持的住宅。",
  "wendyNote": "做楼花成本或交割预算时，核对项目所在地的开发费附例、生效日期和购买协议的调整条款。",
  "url": "https://www.canada.ca/en/housing-infrastructure-communities/news/2026/12/more-homes-lower-costs-and-stronger-communities-canadas-government-delivers-on-housing-in-2026.html"
},
{
  "id": "midhurst-rental-financing-dec17-2026",
  "date": "2026-12-19",
  "time": "07:00",
  "source": "安省政府经Springwater镇转发 · 12月17日发布",
  "firstHand": true,
  "heat": 70,
  "tags": [
    "租赁供应",
    "Building Ontario Fund",
    "家庭型租赁"
  ],
  "points": [
    "最高$1.79亿建筑融资",
    "330套家庭型租赁",
    "租金封顶35年"
  ],
  "image": "/summaries/midhurst-rental-financing-dec17-2026.jpg",
  "title": "安省为Midhurst 330套家庭型租赁提供最高$1.79亿融资，2027年底首批入住",
  "summary": "安省12月17日宣布，经Building Ontario Fund提供最高$1.79亿融资，在Barrie以北Midhurst与The Rose Corporation建330套家庭型可负担租赁房，约93套两房、237套三房；租金35年内封顶于地区家庭收入中位数的30%。项目10月已开工，预计2027年底首批入住，省府称将使Springwater镇租赁供应增加约42%。",
  "wendyNote": "这是GTA以外但值得看的模式：省府循环建筑贷款支持大户型租赁。考虑Barrie方向投资或自住的客户，可把2027年底交付记入供应清单；当前出租定价仍按当地已签租约。",
  "url": "https://www.springwater.ca/news/posts/media-release-ontario-investing-179-million-to-build-affordable-family-sized-rental-homes-in-midhurst/"
},
{
  "id": "isabella-843-rental-notice-dec18-2026",
  "date": "2026-12-19",
  "time": "07:00",
  "source": "City of Toronto · 12月18日正式申请通知；编辑示意图",
  "firstHand": true,
  "heat": 68,
  "tags": [
    "Church-Wellesley",
    "专用租赁",
    "规划申请"
  ],
  "points": [
    "12月18日正式申请通知",
    "843套住宅含83套替代租赁",
    "案号26 271234 STE 13 OZ，待审"
  ],
  "image": "/summaries/brief-dec19-isabella.png",
  "title": "55 Isabella：多伦多公布75层、843套住宅的规划申请通知",
  "summary": "多伦多市12月18日发布55 Isabella St.规划申请通知，案号26 271234 STE 13 OZ。申请拟建75层混合用途楼，共843套住宅，包括替代83套现有租赁单位，另设零售及办公空间。通知所列为申请内容，后续由市府审理。",
  "wendyNote": "把项目列入Bloor–Yonge未来供应观察表，标注申请状态及替代租赁套数。给附近客户定租时，用现时同类已签租约。",
  "url": "https://secure.toronto.ca/nm/api/individual/notice/8126.do"
},
{
  "id": "openai-real-estate-agent-workflows-dec2026",
  "date": "2026-12-18",
  "time": "08:42",
  "source": "OpenAI Help Center · 12月18日核验；配图为OpenAI官方插件图标",
  "firstHand": true,
  "heat": 70,
  "tags": [
    "AI地产工具",
    "房源营销",
    "客户网站"
  ],
  "title": "近期工具观察：ChatGPT Real Estate Agent提供房源营销及客户跟进流程",
  "summary": "截至12月18日，OpenAI官方指南列出住宅经纪可用的预设流程，包括房源文案、营销资料、物业研究、跟进和交易期限。个性化买家网站流程需要ChatGPT Sites，可用性以账户或工作区显示为准。",
  "wendyNote": "挑一套已授权房源，用已核实的面积、配套和照片试做中英双语网页文案及社交短稿，人工核对后再发布。",
  "points": [
    "官方插件提供住宅地产预设流程",
    "支持文案、营销和跟进草稿",
    "买家网站功能取决于ChatGPT Sites可用性"
  ],
  "image": "https://images.ctfassets.net/kftzwdyauwt9/6I1WClo5AUC9lBDjplwZm3/ec0dd842400ce1cbe23ac6a97c69d383/real-estate-agent-plugin-icon.png",
  "url": "https://help.openai.com/en/articles/20001736-using-chatgpt-for-real-estate-work"
},
{
  "id": "cbre-jan-pause-odds-dec17-2026",
  "date": "2026-12-18",
  "time": "07:00",
  "source": "CBRE Canada · 12月17日；配图为编辑示意图",
  "firstHand": true,
  "heat": 90,
  "tags": [
    "1月议息",
    "利率预期",
    "债息"
  ],
  "points": [
    "1月暂停为当前预期",
    "三连加息概率低于20%",
    "10年债息降至3.56%"
  ],
  "image": "/summaries/brief-dec18-rates.png",
  "title": "CBRE 12月17日观察：市场隐含1月27日再加息概率低于20%",
  "summary": "CBRE Canada 12月17日评论：政策利率2.75%已处央行估计中性区间中部，11月通胀降温后，市场隐含的1月27日第三次连续加息概率降至20%以下，普遍预期暂停；但交易员仍料2027年年中前后再加息一次。加拿大10年期国债收益率12月至今至14日跌14基点至3.56%。这是市场定价与机构评论，不是央行承诺。",
  "wendyNote": "续贷或近期出价时，取得同日同资格的固定及浮动书面报价，比较月供、费用、锁息期限及提前还款条件。市场定价随数据更新。",
  "url": "https://www.cbre.ca/insights/briefs/canada-monthly-market-commentary-december-2026"
},
{
  "id": "teranet-toronto-nov2026-dec2026",
  "date": "2026-12-18",
  "time": "07:00",
  "source": "Teranet–National Bank · 12月17日；配图为编辑示意图",
  "firstHand": true,
  "heat": 86,
  "tags": [
    "Teranet指数",
    "Toronto房价",
    "买方市场"
  ],
  "points": [
    "Toronto指数环比跌0.5%",
    "综合指数环比跌0.1%",
    "安省仍属买方市场"
  ],
  "image": "/summaries/brief-dec18-sales.png",
  "title": "Teranet 11月Toronto重复销售房价指数季调环比跌0.5%",
  "summary": "Teranet–National Bank 12月17日公布，Toronto都会区11月房价指数季调环比下跌0.5%，11个都会区的综合指数季调下跌0.1%。该指数以同一物业两次成交的价格变化编制，时间及地区范围与TRREB成交统计有别。",
  "wendyNote": "指数用于判断区域趋势。416个别房源定价时，先比较同楼或同街、同类房型的近期成交，再调整房况、面积和车位差异。",
  "url": "https://housepriceindex.ca/2026/12/november2026/"
},
{
  "id": "zoocasa-ontario-2026-review-dec2026",
  "date": "2026-12-18",
  "time": "07:00",
  "source": "Zoocasa · 12月14日原始研究，使用CREA基准价",
  "firstHand": true,
  "heat": 84,
  "tags": [
    "2026回顾",
    "安省房价",
    "Oakville-Milton"
  ],
  "points": [
    "安省28市26个下跌",
    "Oakville-Milton跌$72,200",
    "Mississauga较去年底跌7.5%"
  ],
  "image": "/summaries/zoocasa-ontario-2026-review-dec2026.jpg",
  "title": "Zoocasa 2026回顾：安省28个样本市场中26个基准价均值下跌",
  "summary": "Zoocasa追踪44个市场（2026年数据至10月，与2025全年比较，CREA综合基准价月均值）：31个市场较2025年便宜，中位市场跌3.1%；安省28个市场中26个下跌。Oakville-Milton平均基准价跌$72,200为全国最大金额跌幅；Mississauga由2025年12月$973,300降至$900,500、跌7.5%。基准价均值不等于单套房实际节省。",
  "wendyNote": "年度基准价比较用于筛选进一步研究的区域。定价时优先比较同类房型近期成交，留意报告用2026年前10个月对比2025年全年。",
  "url": "https://www.zoocasa.com/blog/canadian-housing-market-trends-2026/"
},
{
  "id": "ltb-forms-cutoff-dec17-2026",
  "date": "2026-12-18",
  "time": "07:00",
  "source": "Tribunals Ontario官方公告 · 12月17日行业重提；配图为编辑示意图",
  "firstHand": true,
  "heat": 82,
  "tags": [
    "LTB表格",
    "房东实务",
    "N12"
  ],
  "points": [
    "10份旧版自11月30日起停收",
    "N4通知期另有更新",
    "N12房东自用与买家自用分别核对"
  ],
  "image": "/summaries/brief-dec18-ltb.png",
  "title": "安省租务提醒：LTB自11月30日起停收10份指定表格的旧版",
  "summary": "LTB官宣N5、N6、N8、N12、N13、L1、L2、L9、L10和T5的旧版自2026年11月30日起停止接受。12月17日行业报道重提现行要求。另据LTB，自9月21日起，原适用14天的N4欠租通知期缩为7天。房东自用N12至少120天通知时免补偿或另供单位，通常须于通知所列日期后60天内入住。买家自用N12须按自己的通知及补偿规则核对。",
  "wendyNote": "涉及带租客物业交易时，从LTB官网下载表格，交由有资质的法律专业人士核实适用的通知、补偿及交割安排。",
  "url": "https://tribunalsontario.ca/2026/09/21/ltb-operational-update-legislative-changes-at-the-landlord-and-tenant-board-effective-september-21-2026/"
},
{
  "id": "galleria-rental-loan-dec17-2026",
  "date": "2026-12-18",
  "time": "07:00",
  "source": "ApartmentBuildings.com · 12月17日（Almadev披露）",
  "firstHand": false,
  "heat": 76,
  "tags": [
    "专用租赁",
    "Galleria",
    "CMHC融资"
  ],
  "points": [
    "拟议CMHC贷款$2.64亿",
    "50层588套租赁塔",
    "预计2030年中完工"
  ],
  "image": "/summaries/galleria-rental-loan-dec17-2026.jpg",
  "title": "Galleria第四栋租赁塔拟获$2.64亿CMHC贷款：50层588套，2030年中完工",
  "summary": "12月17日报道：Almadev披露已就多伦多Galleria重建第四栋住宅塔达成$2.64亿建筑贷款条款，拟由CMHC提供，融资50层、588套专用租赁；CMHC信贷委员会已批条款，具约束力承诺预计2027年Q1，开发商预计2030年中完工。项目位于1245 Dupont St.，整个社区最终逾3,000套住房。贷款尚未落定，不是当前可租供应。",
  "wendyNote": "为Dupont走廊客户做长期租赁分析时，可记录2027年一季度的融资承诺节点，并核对项目方将来公布的施工进度。现有出租按近期已签租约定价。",
  "url": "https://www.apartmentbuildings.com/news/torontos-galleria-lands-anchor-tenant-lines-up-264m-loan/"
},
{
  "id": "wilson-dufferin-492-dec2026",
  "date": "2026-12-18",
  "time": "07:00",
  "source": "Toronto市府开放规划数据经Urbyn整理 · 案号26 274440 NNY 06 OZ",
  "firstHand": false,
  "heat": 72,
  "tags": [
    "Wilson站区",
    "开发申请",
    "Downsview"
  ],
  "points": [
    "拟建32层及492套住宅",
    "市府案号26 274440 NNY 06 OZ",
    "规划申请仍在审理"
  ],
  "image": "/summaries/wilson-dufferin-492-dec2026.jpg",
  "title": "Wilson站旁拟建32层492套：Dufferin分区修订申请审理中",
  "summary": "3687及3693–3695 Dufferin St.的分区修订申请拟建32层混合用途楼、492套住宅，204个机动车位及311个单车位，总建筑面积35,245平方米。公开规划资料列该申请处于审理中，最终范围以市府决定及批准图纸为准。",
  "wendyNote": "为Wilson站附近客户比较房源时，将申请状态标在供应清单中，等市府决定后再更新预期。",
  "url": "https://urbyn.ca/toronto/developments/26274440nny06oz"
},
{
  "id": "willow-place-seniors-dec17-2026",
  "date": "2026-12-18",
  "time": "07:00",
  "source": "City of Toronto · 12月17日官方发布；配图为编辑示意图",
  "firstHand": true,
  "heat": 68,
  "tags": [
    "长者住房",
    "North York",
    "支持性住房"
  ],
  "points": [
    "185 Cummer 59套开幕",
    "15套无障碍单位",
    "租金不超收入30%"
  ],
  "image": "/summaries/brief-dec18-willow.png",
  "title": "North York Willow Place开幕：59套长者支持性住房，租金按收入封顶30%",
  "summary": "多伦多市12月17日宣布，185 Cummer Ave.的Willow Place正式开幕，提供59套永久住房（含15套无障碍单位）予脱离无家可归的长者，由WoodGreen营运，租金按收入计算、不超过收入30%，并设24/7现场支持。市府投入逾$1,700万资金与激励，联邦投入$2,470万；市府另每年贡献$230万租金补贴与支持服务。属支持性住房，不是市场租赁供应。",
  "wendyNote": "Willow Place属于按收入计租的支持性住房。为Willowdale房东定价时，取同区市场租赁成交作比较。如客户需要长者住房资源，按WoodGreen项目资格和转介流程查询。",
  "url": "https://www.toronto.ca/news/city-of-toronto-government-of-canada-woodgreen-community-services-open-59-new-homes-for-seniors-in-north-york/"
},
{
  "id": "google-vids-25-ai-videos-dec16-2026",
  "date": "2026-12-17",
  "time": "08:23",
  "source": "Google Workspace · 12月16日官方公告及配图",
  "firstHand": true,
  "heat": 69,
  "tags": [
    "AI视频",
    "房源营销",
    "限时工具更新"
  ],
  "title": "Google Vids限时开放最多25次免费AI视频生成，持续至1月31日",
  "summary": "Google 12月16日宣布个人Google或Workspace账户至2027年1月31日可在Google Vids免费生成最多25次AI视频，平时为每月4次。可用来测试社交短片和营销素材。",
  "wendyNote": "选一套已有使用授权的房源，用真实照片做15秒双语短片，核对字幕、房屋细节和咨询链接后再用于营销。",
  "points": [
    "12月16日宣布，至2027年1月31日",
    "个人Google及Workspace账户适用",
    "先用授权实拍图测试双语短片"
  ],
  "image": "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/Keyword_Blog_Snippet.width-1200.format-webp.webp",
  "url": "https://blog.google/products-and-platforms/products/workspace/vids-25-videos-offer/"
},
{
  "date": "2026-12-17",
  "firstHand": true,
  "heat": 92,
  "id": "bill-c42-royal-assent-dec16-2026",
  "image": "/summaries/brief-dec17-bill.png",
  "points": [
    "12月16日御准，C-42已成法",
    "现有房禁令延至2029年1月1日",
    "新房豁免待规例，未生效"
  ],
  "source": "加拿大财政部及国会 · 12月16日御准；Hot Radar示意图",
  "summary": "联邦财政部12月16日宣布，C-42《Grocery and Housing Affordability Act》已获御准。适用的现有住宅购买限制延至2029年1月1日，具体交易仍须核对法定适用范围和豁免。财政部拟通过规例豁免新建住宅，该项豁免尚待规例出台。",
  "tags": [
    "海外买家禁令",
    "C-42成法",
    "新房豁免"
  ],
  "time": "07:00",
  "title": "C-42获御准，非加拿大人购买现有住宅的联邦限制延至2029年1月1日",
  "url": "https://www.canada.ca/en/department-finance/news/2026/12/legislation-passes-to-ease-grocery-costs-support-homeownership-and-encourage-homebuilding.html",
  "wendyNote": "有非加拿大买家参与时，在拟定报价前请安省地产律师按买家身份、物业类别及现有豁免确认适用规则。"
},
{
  "date": "2026-12-17",
  "firstHand": true,
  "heat": 88,
  "id": "rbc-gta-resales-nov2026-dec2026",
  "image": "/summaries/brief-dec17-sales.png",
  "points": [
    "GTA转售季调环比−9.2%",
    "RBC预测2027年上半年进一步加息",
    "央行目标2.75%，下次议息1月27日"
  ],
  "source": "RBC Economics · 12月15日分析；Hot Radar示意图",
  "summary": "RBC Economics 12月15日分析指出，大多伦多11月转售季调环比下降9.2%。RBC预计央行在2027年上半年进一步加息，属于机构预测。12月9日央行议息设定的隔夜目标为2.75%，下次议息日期为2027年1月27日。固定及浮动贷款按机构产品独立报价。",
  "tags": [
    "RBC展望",
    "GTA成交",
    "2027加息"
  ],
  "time": "07:00",
  "title": "RBC：GTA 11月转售季调环比跌9.2%，预计2027上半年再加息",
  "url": "https://www.rbc.com/en/economics/canadian-analysis/canadian-housing/monthly-housing-market-update/canadas-housing-market-hits-a-november-chill-as-rate-hikes-bite/",
  "wendyNote": "用贷款机构的书面报价为买家复算出价上限，并对照较高利率情景。卖家可按同社区同房型的近期成交和目前在售竞争房源调整挂牌策略。"
},
{
  "date": "2026-12-17",
  "firstHand": false,
  "heat": 86,
  "id": "dibz-gta-price-cuts-dec16-2026",
  "image": "/summaries/dibz-gta-price-cuts-dec16-2026.jpg",
  "points": [
    "在售18,372套，19%已降价",
    "中位降5.1%，即$48,500",
    "Toronto降价比例18.9%"
  ],
  "source": "Dibz 活跃挂牌分析 · 12月16日（TRREB MLS经PropTx）",
  "summary": "Dibz 12月16日快照：GTA五区在售18,372套，3,538套（19.3%）要价低于首次挂牌价，中位降幅5.1%（$48,500），过去30天有1,753套降价；Toronto市在售7,470套、18.9%已降价，中位降5.2%（$40,000）。在售量较11月8日22,736套少19%，但降价比例由18.6%微升至19.3%。这是挂牌要价对比、非成交价，重新挂牌会重置原价，同一物业的完整要价历史须另核。",
  "tags": [
    "GTA降价",
    "挂牌要价",
    "议价空间"
  ],
  "time": "07:00",
  "title": "12月16日GTA在售18,372套，19%已降价，中位降5.1%即$48,500",
  "url": "https://dibz.ca/blog/gta-price-cuts-report-december-2026/",
  "wendyNote": "把降价房源列入买家复查清单，再以同街同类成交和房况判断新要价。比较两个挂牌快照时，留意季节、房源组合和重新挂牌影响。"
},
{
  "date": "2026-12-17",
  "firstHand": true,
  "heat": 84,
  "id": "statcan-rent-q3-2026-dec2026",
  "image": "/summaries/brief-dec17-rent.png",
  "points": [
    "Toronto两房要价$2,680",
    "实付$2,160，差距$520",
    "全国要价同比跌4.1%"
  ],
  "source": "Statistics Canada · 12月16日季度租金统计；Hot Radar示意图",
  "summary": "统计局12月16日公布Q3实验性季度租金数据。Toronto CMA两房公寓平均挂牌租金为每月$2,680，现有租客平均实付$2,160。两组样本相差$520，涵盖的是不同单位，单位位置、楼龄及租金包含项目可能不同。全国CMA合计两房平均挂牌租金$2,130，同比降4.1%，平均实付$1,710，同比增5.6%。",
  "tags": [
    "季度租金",
    "要价与实付",
    "Toronto两房"
  ],
  "time": "07:00",
  "title": "统计局Q3：Toronto两房要价租金$2,680、实付$2,160，差距$520",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261216/dq261216c-eng.htm",
  "wendyNote": "同一套房的招租、续租和搬家比较需要分开算。招租定价时，可拉取同楼或同街近期已签的两房租约，并核对停车、水电及优惠。"
},
{
  "date": "2026-12-17",
  "firstHand": true,
  "heat": 82,
  "id": "pbo-first-time-buyer-dec15-2026",
  "image": "/summaries/pbo-first-time-buyer-dec15-2026.jpg",
  "points": [
    "负担能力整体基本未改善",
    "Toronto中位收入难买入门房",
    "成功买家收入多高于中位"
  ],
  "source": "Parliamentary Budget Officer · 12月15日原始报告",
  "summary": "国会预算官（PBO）12月15日报告：自2025年10月上次评估以来，加拿大平均买家负担能力整体基本未变，Toronto、温哥华、Victoria仍是最难负担市场。用CMHC高杠杆首次买家（首付低于10%）数据看，2025年Toronto、Hamilton、温哥华、Victoria的中位收入家庭很可能连入门房（该群体成交价第25百分位）的月供都负担不起；这四市加Montreal，成功买家的低端收入已接近或超过本地中位收入。",
  "tags": [
    "PBO报告",
    "首次买家",
    "负担能力"
  ],
  "time": "07:00",
  "title": "PBO：Toronto中位收入家庭难负担入门房，负担能力整体未改善",
  "url": "https://www.pbo-dpb.ca/en/publications/RP-2627-022-S--house-price-assessment-impacts-first-time-homebuyers--evaluation-prix-proprietes-effets-acheteurs-une-premiere-habitation",
  "wendyNote": "首次买家客户要先算清资格再看房：价格跌了不等于月供过关，压力测试与首付才是门槛。预算卡在中位收入附近的，优先看Condo与镇屋的实际成交区间，并预留交割后储备，别把批准额当目标价。"
},
{
  "date": "2026-12-17",
  "firstHand": true,
  "heat": 78,
  "id": "statcan-population-q3-2026-dec2026",
  "image": "/summaries/statcan-population-q3-2026-dec2026.jpg",
  "points": [
    "Q3人口仅增61,529人",
    "非永久居民连跌四季",
    "安省非永久居民季跌3.4%"
  ],
  "source": "Statistics Canada · 12月16日Q3人口估计",
  "summary": "统计局12月16日估计：加拿大人口10月1日为41,859,936，Q3仅增61,529人（+0.1%），为1946年有可比数据以来第二低的Q3增速；非永久居民连跌四季至2,712,591（季跌2.4%），安省非永久居民1,204,033、季跌3.4%，安省总人口16,283,081仅增0.1%。同期新移民127,889人为历来Q3最高。数字为初步估计、2027年会修订，不是2026年人口普查结果。",
  "tags": [
    "人口增长",
    "非永久居民",
    "租赁需求"
  ],
  "time": "07:00",
  "title": "人口Q3仅增0.1%：非永久居民连跌四季，安省减少3.4%",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261216/dq261216a-eng.htm",
  "wendyNote": "省级人口数据可用于观察需求背景。出租决策先核同区实际问询、空置时长和已签租金，并对申请人统一适用一致的审核标准。"
},
{
  "date": "2026-12-17",
  "firstHand": true,
  "heat": 74,
  "id": "quadreal-gta-rental-dec16-2026",
  "image": "https://quadreal.com/wp-content/uploads/2026/12/Resi-Development-web-1920-px-scaled.webp",
  "points": [
    "GTA在建租赁合计2,036套",
    "Bayview Village 471套",
    "Bayview计划2028年入市"
  ],
  "source": "QuadReal Property Group · 12月15日公司公告及配图",
  "summary": "QuadReal 12月15日公告列出四个Toronto专用租赁项目。Bayview Village (471套)、4800 Yonge (511套)、55 Brownlow (732套)及30 Merton (322套)，合计2,036套。Bayview Village三栋住宅楼已封顶，公司预计471套于2028年入市。其余三个项目的交付时间须各自查证。",
  "tags": [
    "专用租赁",
    "North York",
    "在建供应"
  ],
  "time": "07:00",
  "title": "QuadReal在North York和Midtown有2,036套专用租赁房在建",
  "url": "https://quadreal.com/quadreal-advances-more-than-4000-new-homes-in-b-c-and-ontario/",
  "wendyNote": "做North York及Midtown出租投资测算时，将附近项目和预计交付日期列入供应清单，依据当期的已签租约和挂牌库存定租。"
},
{
  "id": "google-search-console-ai-api-dec2026",
  "date": "2026-12-16",
  "time": "08:40",
  "source": "Google Search Central · 12月9日原始更新；近期观察；示意图：Hot Radar",
  "firstHand": true,
  "heat": 57,
  "tags": [
    "网站营销",
    "AI搜索",
    "Search Console"
  ],
  "title": "近期工具观察：Search Console API可读AI搜索点击、展示及CTR",
  "summary": "近期更新，非今日发布：Google 12月9日宣布Search Console API支持生成式AI表现数据，可按页面、国家、设备或日期分析点击、展示与CTR；不提供该报告的平均排名或查询词明细。历史数据可追溯至5月18日，实际仍取决于网站是否有数据。平台属性也加入API支持；本条不代表Wendy账户已验证、已启用或已有流量。",
  "wendyNote": "能帮助判断社区页与Insights是否经AI搜索带来访问，而非仅看网站总浏览量。行动：先在已获授权并验证的Search Console中查看近28天页面表现，比较社区页与新闻页；核是否有数据，再决定是否需要自动化报表。",
  "points": [
    "12月9日：AI表现数据进入API",
    "点击、展示及CTR，非访客身份",
    "先查近28天内容表现再评估集成"
  ],
  "image": "/summaries/brief-dec16-tech.svg",
  "url": "https://developers.google.com/search/blog/2026/12/search-console-api-ai-platforms"
},
{
  "id": "cmhc-toronto-starts-nov2026-dec2026",
  "date": "2026-12-16",
  "time": "07:00",
  "source": "CMHC 12月15日原始发布及CMA表；示意图：Hot Radar",
  "firstHand": true,
  "heat": 88,
  "tags": [
    "CMHC开工",
    "Toronto供应",
    "租赁开工"
  ],
  "title": "Toronto 11月实际开工3,339套、同比+63%；年内累计仍低4%",
  "summary": "CMHC 12月15日公布的Toronto CMA表列：11月实际开工3,339套，同比+63%；其中独立屋418套、多户等其他类别2,921套。1–11月累计22,636套，同比-4%；六个月开工趋势环比仅+1%。这是昨日全国报告之外的Toronto细分，不等于Toronto市或416，也不是完工或已可租房源。",
  "wendyNote": "单月开工跳升不足以证明供应持续反转，也不能据此预测两三年租金或开发商售价。行动：416及GTA买卖以同社区实际成交作比较；出租投资另核项目位置、实际交付和竞争房源。",
  "points": [
    "Toronto CMA实际开工3,339套",
    "11月同比+63%，年内累计-4%",
    "开工不同于竣工或可租库存"
  ],
  "image": "/summaries/brief-dec16-starts.svg",
  "url": "https://www.cmhc-schl.gc.ca/media-newsroom/news-releases/2026/housing-starts-construction-data-november-2026"
},
{
  "id": "wowa-rates-dec15-2026",
  "date": "2026-12-16",
  "time": "07:00",
  "source": "WOWA 12月15日报价区与正文；同页图表有差异；示意图：Hot Radar",
  "firstHand": false,
  "heat": 84,
  "tags": [
    "房贷报价",
    "固定浮动",
    "续贷"
  ],
  "title": "12月15日WOWA受保报价区：五年固定4.39%、浮动3.84%，须核资格及同页差异",
  "summary": "WOWA标注12月15日的受保报价区与正文均列五年固定最低4.39%、浮动3.84%，30天变动分别+13及+24基点；常规五年固定4.44%、浮动3.90%。同页其他图表仍出现4.26%等不同数值，故本条仅注明所用受保报价区，不声称全市场绝对最低。报价依资格与产品条件，不是客户获批利率；也不能把该快照的变动称为跟足两次加息。",
  "wendyNote": "这里比较的是贷款报价，固定与浮动相差0.55个百分点；不是保险费，也不保证固定或浮动总成本更低。行动：向贷款顾问取得同一资格、同一日的书面报价，列明月供、费用、罚金与锁息条件，再作预算。",
  "points": [
    "受保固定4.39%，30天+13基点",
    "受保浮动3.84%，30天+24基点",
    "最低报价须核资格，非人人可得"
  ],
  "image": "/summaries/brief-dec16-rates.svg",
  "url": "https://wowa.ca/mortgage-rates"
},
{
  "id": "build-canada-homes-ontario-dec15-2026",
  "date": "2026-12-16",
  "time": "07:00",
  "source": "Build Canada Homes 12月15日官方发布；示意图：Hot Radar",
  "firstHand": true,
  "heat": 82,
  "tags": [
    "租赁供应",
    "Build Canada Homes",
    "可负担住房"
  ],
  "title": "联邦推进安省1,250多套租赁房合作：含Toronto，融资仍有条件",
  "summary": "Build Canada Homes 12月15日在Toronto宣布与非营利机构Nesting Ground合作，推进Toronto、Ottawa与Guelph共8个项目、1,250多套专用租赁房，其中多达510套（约40%）为可负担单位、维持99年，联邦提供近$1.7亿财务支持。目前只是签署条款清单（term sheet），融资仍须尽职调查、资金与正式协议，项目地点、租金与竣工时间均未公布，不是已开工供应。",
  "wendyNote": "这是计划供应，不能单凭公告预测Toronto短期租金或据此调整某社区售价。行动：将项目后续正式协议、地址、申请资格及交付时间列入观察；当前出租仍以同楼近期已签租约和实际竞争房源定价。",
  "points": [
    "1,250多套租赁，8个项目",
    "510套可负担，维持99年",
    "仅条款清单，地点时间未公布"
  ],
  "image": "/summaries/brief-dec16-housing.svg",
  "url": "https://www.bch-mc.ca/news/build-canada-homes-and-nesting-ground-advance-partnership-deliver-more-1250-rental-homes-across"
},
{
  "id": "macklem-ai-speech-dec15-2026",
  "date": "2026-12-16",
  "time": "07:00",
  "source": "Bank of Canada 12月15日官方讲话及政策利率页；示意图：Hot Radar",
  "firstHand": true,
  "heat": 68,
  "tags": [
    "Macklem讲话",
    "利率前景",
    "金融稳定"
  ],
  "title": "Macklem谈AI金融风险及通胀影响，没有给出下一次利率决定承诺",
  "summary": "12月15日官方讲话聚焦AI融资、网络、第三方依赖与模型风险，强调部署速度须配合治理和人工监督。更正原摘要：结语确实讨论货币政策和通胀，称AI目前对加拿大通胀影响不大，全球AI投资则增加相关需求及价格压力；不能写成“未提货币政策与通胀”。本讲话不是议息声明，也未给出下次利率路径承诺；官网当前政策利率2.75%，下次议息2027年1月27日。",
  "wendyNote": "不把AI讲话当作暂停或加息信号。行动：为地产AI流程保留人工核对，尤其租客资料、价格、合同及付款指示；客户融资预算仍用贷款机构书面报价，政策利率不同于Prime或按揭合同利率。",
  "points": [
    "12月15日讲话：AI治理及金融风险",
    "结语确有货币政策与通胀讨论",
    "没有下一次利率决定承诺"
  ],
  "image": "/summaries/brief-dec16-boc.svg",
  "url": "https://www.bankofcanada.ca/2026/12/financial-stability-in-the-age-of-ai/"
},
{
  "id": "claude-design-integrated-dec14-2026",
  "date": "2026-12-15",
  "time": "08:55",
  "source": "Anthropic官方 · 12月14日更新；示意图：Hot Radar",
  "firstHand": true,
  "heat": 58,
  "tags": [
    "AI设计",
    "网站营销",
    "工作流迁移"
  ],
  "title": "Claude Design并入聊天与Artifacts：独立设计站12月14日关闭",
  "summary": "Anthropic 12月14日宣布Claude Design已内置到Claude，可在聊天、Claude Code或Artifacts启动设计并在画布编辑；官方列Free及多种付费套餐可用。独立claude.ai/design站已关闭并跳转Claude。原站项目须依官方帮助迁移或下载，原聊天和评论不随项目迁移且已不可阅读；并不代表Wendy使用过原站，也不是网站已自动改版。",
  "wendyNote": "可评估在同一对话制作社区页、Insights配图或营销页面草稿，减少设计往返。行动：先用公开社区资料做一页手机端草稿，核事实、品牌及咨询入口；如有旧Design项目，由账户持有人按官方帮助核对保留方式。不改本站布局或访问设置。",
  "points": [
    "12月14日：设计进入聊天及Artifacts",
    "独立设计站关闭，旧项目须核迁移",
    "先试社区页草稿，核事实与手机显示"
  ],
  "image": "/summaries/brief-dec15-ai.svg",
  "url": "https://claude.com/changelog/claude-design-built-into-claude"
},
{
  "id": "cpi-nov2026-actual-dec2026",
  "date": "2026-12-15",
  "time": "07:00",
  "source": "Statistics Canada · 12月14日官方CPI及核心指标表；示意图：Hot Radar",
  "firstHand": true,
  "heat": 92,
  "tags": [
    "CPI实际值",
    "核心通胀",
    "1月议息"
  ],
  "title": "11月CPI同比2.4%，由10月3.1%回落；核心trim 1.7%、median 2.0%",
  "summary": "统计局12月14日公布11月实际CPI：整体同比2.4%，由10月3.1%回落；季调环比-0.3%，主要受汽油价格影响。核心表列trim同比1.7%、median 2.0%；住房分项同比1.4%。是全国价格指数，非Toronto新签租约或安省涨租许可。11月参考期早于12月9日加息，不能将本次回落当成该次加息已产生效果，也不能据此保证下次议息暂停或降息。",
  "wendyNote": "较温和通胀有助讨论融资情景，但客户贷款利率仍受其合同、贷款机构报价等影响；政策利率、Prime和按揭利率不同。行动：请贷款顾问用客户实际报价复核预算，并保留不利利率情景，不按单月CPI承诺更低月供。",
  "points": [
    "11月实际CPI同比2.4%",
    "trim 1.7%、median 2.0%",
    "参考期早于12月加息，非降息保证"
  ],
  "image": "/summaries/brief-dec15-cpi.svg",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261214/dq261214a-eng.htm"
},
{
  "id": "fixed-variable-gap-dec14-2026",
  "date": "2026-12-15",
  "time": "07:00",
  "source": "RateHunter原始研究 · 12月14日，跨机构普通报价样本；示意图：Hot Radar",
  "firstHand": true,
  "heat": 86,
  "tags": [
    "固定浮动价差",
    "续贷",
    "房贷报价"
  ],
  "title": "固定溢价近乎腰斩：12月14日中位5年固定5.14%对浮动4.65%，价差0.49个百分点",
  "summary": "RateHunter比较10月27日至12月14日无保险5年封闭房贷的机构最低普通报价：12月14日固定中位5.14%、浮动中位4.65%；逐机构固定相对浮动溢价的中位数由0.94收窄至0.49个百分点。是样本统计，不是所有Ontario客户可获得的报价，也不是固定利率已下降。0.94是逐机构价差的中位数，不能用两组总体中位数相减后要求完全一致。",
  "wendyNote": "固定利率的起始溢价较秋季小，值得比较，但不等于固定一定更便宜或所有固定罚金都更高。行动：请贷款顾问按同一资格列出实际月供、提前还款、转贷及计划持有期限，比较总成本和灵活性。",
  "points": [
    "样本固定5.14%、浮动4.65%",
    "逐机构价差中位0.94→0.49个百分点",
    "非最低成交价，逐份核产品条件"
  ],
  "image": "/summaries/brief-dec15-rates.svg",
  "url": "https://ratehunter.ca/news/fixed-vs-variable-mortgage-gap-december-2026"
},
{
  "id": "toronto-asking-rent-nov2026-dec2026",
  "date": "2026-12-15",
  "time": "07:00",
  "source": "Rentals.ca / Urbanation · 12月7日原始报告，12月15日复核",
  "firstHand": true,
  "heat": 80,
  "tags": [
    "要价租金",
    "Toronto",
    "两房租金"
  ],
  "title": "近期Toronto租金报告更正：专用租赁及Condo两房要价同比+2.6%",
  "summary": "近期背景，非今日新月报：Rentals.ca/Urbanation的12月7日报告列11月Toronto专用租赁及Condo平均要价$2,568，同比+2.4%；同一口径两房$2,930，同比+2.6%，三房$3,597、+2.8%，一房$2,231。原3.5%取自另一城市汇总表，不能混用；该口径两年变化为-2.7%，不支持“较两年前低约$500”。挂牌要价不同于实际签约、存量租金和合法涨租幅度。",
  "wendyNote": "不同房型样本不能支持一概守价或加家具就更易出租。行动：按同楼面积、停车和租期筛近期实际签约，再比较挂牌竞争和空置成本；不将样本同比作为涨租许可。",
  "points": [
    "Toronto专用租赁/Condo要价$2,568",
    "同口径两房同比+2.6%，非3.5%",
    "要价不同于已签及法定涨租"
  ],
  "image": "/summaries/toronto-asking-rent-nov2026-dec2026.jpg",
  "url": "https://rentals.ca/national-rent-report"
},
{
  "id": "crea-cmhc-macklem-dec15-2026",
  "date": "2026-12-15",
  "time": "08:15",
  "source": "CREA 12月15日正式发布；CMHC 08:15 ET经CNW发布；示意图：Hot Radar",
  "firstHand": true,
  "heat": 90,
  "tags": [
    "今日实际数据",
    "CREA",
    "CMHC开工"
  ],
  "title": "今早正式数据：全国成交环比-4.4%，开工年化+6%，Toronto开工趋势+1%",
  "summary": "更新早间待公布条目：CREA今早11月报告显示全国成交环比-4.4%、同比-8.3%，HPI环比-0.5%、同比-2.9%。CMHC今日08:15 ET正式公布全国11月开工季调年率258,438套、环比+6%；六个月趋势246,550套，基本持平，Toronto CMA趋势环比+1%。年化速度不是11月实际开工套数；开工不是完工或可出租库存，全国转售与Toronto CMA供应也不能替代416社区数据。Macklem下午讲话尚未发生，非本条数据结果。",
  "wendyNote": "转售转弱与开工回升可同时出现，不能直接推断Toronto短期房价或租金走向。行动：买卖客户以本社区同房型近期成交定价；出租投资另核项目实际交付时间，不把开工年率加进当前可租库存。",
  "points": [
    "CREA全国成交环比-4.4%",
    "CMHC全国开工年化258,438套",
    "Toronto CMA六个月趋势环比+1%"
  ],
  "image": "/summaries/brief-dec15-data.svg",
  "url": "https://www.crea.ca/media-hub/news/canadian-home-sales-and-prices-soften-in-november/"
},
{
  "id": "gta-bungalow-asking-dec14-2026",
  "date": "2026-12-15",
  "time": "07:00",
  "source": "Dibz 活跃挂牌分析 · 12月14日（TRREB MLS经PropTx）",
  "firstHand": false,
  "heat": 70,
  "tags": [
    "Bungalow",
    "挂牌要价",
    "GTA快照"
  ],
  "title": "12月14日快照：GTA在售Bungalow 1,835套中位要价$1,099,000，比双层独立屋低约$40万",
  "summary": "Dibz 12月14日分析活跃MLS挂牌：GTA独立Bungalow在售1,835套，中位要价$1,099,000，约为双层独立屋中位要价$1,499,000的四分之三；其中810套要价$100万或以下，该组中位$829,950。Bungalow约占GTA在售独立屋8,430套的五分之一。这是挂牌要价中位数，不是成交价，两类房地段与面积组合也不同。",
  "wendyNote": "想住平层、为长辈或无障碍需求找房的买家，Bungalow是GTA相对低价的独立屋入口，但老房翻新与地库渗水成本要预留。卖家别拿双层屋要价给Bungalow定价，按同区同类成交对标。",
  "points": [
    "Bungalow在售1,835套，中位$1,099,000",
    "双层独立屋中位要价$1,499,000",
    "810套要价不超$100万"
  ],
  "image": "/summaries/gta-bungalow-asking-dec14-2026.jpg",
  "url": "https://dibz.ca/blog/bungalows-for-sale-gta-prices-by-city/"
},
{
  "id": "trca-flood-outlook-dec15-2026",
  "date": "2026-12-15",
  "time": "07:00",
  "source": "TRCA官方Flood Forecasting & Warning Centre · 12月13日发、14日更新；15日复核；示意图：Hot Radar",
  "firstHand": true,
  "heat": 68,
  "tags": [
    "洪水展望",
    "地库风险",
    "看房提示"
  ],
  "title": "TRCA洪水展望有效至今天17:00：看房与交接前先核道路及安全",
  "summary": "TRCA官方页本晨列Watershed Conditions Statement – Flood Outlook有效至12月15日17:00，原12月13日发布、14日更新；引用全流域30–50毫米降雨预报，并提示河流水位、流速与低洼积水风险。是潜在洪水的早期展望，不是已发生洪水或某套房受损证明；原预报雨量也不是实测累计，状态可能再更新。",
  "wendyNote": "今天看房或交接前，先查官方最新状态及道路情况，不进入积水地库或靠近河岸。行动：在安全前提下核对物业排水、可见渗漏及既有维修资料，疑点交验房或相关专业人士评估；不由此断言每位卖家具体披露义务。",
  "points": [
    "展望有效至今日17:00，非警告",
    "30–50毫米为预报，非实测",
    "看房交接前核道路及安全"
  ],
  "image": "/summaries/brief-dec15-flood.svg",
  "url": "https://trca.ca/floodnotice/"
},
{
  "id": "gemini-business-plugins-dec10-2026",
  "date": "2026-12-14",
  "time": "08:15",
  "source": "Google Workspace官方 · 12月10日；近期工具更新；示意图：Hot Radar",
  "firstHand": true,
  "heat": 55,
  "tags": [
    "AI工具",
    "营销内容",
    "工作流"
  ],
  "title": "近期AI更新：Gemini新增Business与Productivity插件，可辅助营销和客户会前准备",
  "summary": "Google 12月10日宣布Gemini应用推出初始插件，Business用于价格和评价比较、结果回顾、客户会前准备及营销帖子；Productivity涵盖日程邮件摘要等。官方列适用于18岁及以上的合资格Workspace及个人Google用户；须用户启用。插件将技能与Connected Apps组合，不等于账户已经连接所有应用，也不保证输出或自动发布内容。",
  "wendyNote": "可评估减少房源营销和会前资料整理的重复工作，效果须以实际账户和输出验证。行动：先用公开房源测试一篇双语营销草稿，核公司名Bay Street Group Inc.、价格、面积及来源日期，人工审核后使用；不连接客户资料或改现有任务。",
  "points": [
    "12月10日推出Gemini初始插件",
    "Business辅助营销及客户会前准备",
    "先试公开房源，核事实再使用"
  ],
  "image": "/summaries/brief-dec14-ai.svg",
  "url": "https://workspaceupdates.googleblog.com/2026/12/get-more-out-of-gemini-app-with-new-plugins.html"
},
{
  "id": "desjardins-fixed-relief-2027-dec2026",
  "date": "2026-12-14",
  "time": "07:00",
  "source": "Desjardins 12月10日原始经济展望及预测表；12月14日复核",
  "firstHand": true,
  "heat": 88,
  "tags": [
    "Desjardins预测",
    "固定利率",
    "2027展望"
  ],
  "title": "Desjardins料2027年政策利率不动、5年债息年中降至3.15%，固定或有下调空间",
  "summary": "Desjardins 12月10日展望预计央行2027年全年维持政策利率2.75%，5年期国债收益率由预计年底3.50%降35基点至2027年年中3.15%、年底回升至3.20%，或给贷款机构下调固定房贷的空间。其预计2027年通胀平均2.4%、经济增长2%。这是机构预测，不是央行承诺，债息下降也不等于固定报价等幅下降。",
  "wendyNote": "这是机构情景，不是央行承诺或贷款机构报价。行动：客户可比较不同利率路径下的实际月供、锁息及转换条款，不以预计降息保证融资预算；CPI及后续数据公布后再复核。",
  "points": [
    "料2027年政策利率维持2.75%",
    "5年债息料年中降至3.15%",
    "预测非承诺，固定未必等幅降"
  ],
  "image": "/summaries/desjardins-fixed-relief-2027-dec2026.jpg",
  "url": "https://www.desjardins.com/en/savings-investment/economic-studies/economic-financial-outlook-december-2026.html"
},
{
  "id": "mortgage-repricing-dec12-2026",
  "date": "2026-12-14",
  "time": "07:00",
  "source": "AdvaEqs原文 · 12月13日发布，统计12月9–12日；示意图：Hot Radar",
  "firstHand": true,
  "heat": 84,
  "tags": [
    "房贷报价",
    "加息传导",
    "固定利率"
  ],
  "title": "加息后三天报价重定价：22家机构调房贷，65次上调对3次下调",
  "summary": "AdvaEqs 12月13日简报统计12月9–12日：22家机构调整房贷产品，共65次上调、3次下调。12月12日该平台最低5年常规固定4.59%、高比率固定4.49%、高比率浮动3.75%。是平台样本及历史日期快照，不是全市场或今早统一报价，机构地域、资格、物业用途和产品条件须另核。调价次数不是基点数；政策利率、Prime与实际贷款合同利率不同。",
  "wendyNote": "债息回落与部分机构报价上调可以同时发生，不能认定所有固定贷款已降价或所有机构都只在传导央行加息。行动：请贷款顾问按Ontario客户的实际资格、用途、锁息与罚金条件重出书面比较，再更新出价预算。",
  "points": [
    "22家调价：65升对3降",
    "最佳常规5年固定4.59%",
    "受保浮动最佳维持3.75%"
  ],
  "image": "/summaries/brief-dec14-rates.svg",
  "url": "https://www.advaeqs.com/articles/gic-savings-rate-briefing-event-2026-12-12"
},
{
  "id": "mortgage-borrowing-q3-dec2026",
  "date": "2026-12-14",
  "time": "07:00",
  "source": "Statistics Canada · 12月11日官方发布；近期背景；示意图：Hot Radar",
  "firstHand": true,
  "heat": 82,
  "tags": [
    "房贷借款",
    "家庭债务",
    "统计局"
  ],
  "title": "Q3净房贷借款$209亿为2024年初以来最低，家庭债务收入比升至177.2%",
  "summary": "统计局12月11日公布全国Q3数据：季调净房贷借款$209亿，较Q2少$16亿，为2024年Q1以来最低；家庭信贷市场债务与可支配收入比由176.2%升至177.2%，偿债比率14.45%。净借款流量不是所有新批按揭或GTA成交量；177.2%是债务存量与收入比，不是每月月供占收入比例，也不是客户获贷门槛。",
  "wendyNote": "全国借款放缓提供融资背景，但不能推断某位客户偿付能力或某社区即将跌价。行动：为换房及续贷客户逐项计算实际月供、其他债务、地税管理费及交割后储备，再确认舒适预算。",
  "points": [
    "Q3净房贷借款$209亿，逾两年低",
    "总借款连续四季放缓",
    "债务收入比升至177.2%"
  ],
  "image": "/summaries/brief-dec14-debt.svg",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261211/dq261211a-eng.htm"
},
{
  "id": "toronto-mtsa-capacity-dec2026",
  "date": "2026-12-14",
  "time": "07:00",
  "source": "Toronto市府Schedule A草案550.40.40.1(5)及官网 · 12月14日复核；示意图：Hot Radar",
  "firstHand": true,
  "heat": 78,
  "tags": [
    "站区规划",
    "六联排",
    "供应容量"
  ],
  "title": "站区草案细读：部分80套及以上项目的两房、三房比例不能重复计算",
  "summary": "近期草案细读，并非今天新生效政策：市府拟议Chapter 550的MTSA Mixed Use Areas条款550.40.40.1(5)，适用于80套及以上的混合用途或公寓楼，要求至少15%单位为两房及以上、至少10%为三房及以上；用于满足后一项的三房单位不能重复计入前一项。不能简化为所有近站地块统一适用。分区草案仍待2027年1月21日委员会审议，须与对应地图及其他适用规定合读。",
  "wendyNote": "户型组合会影响开发测算与家庭型住房规划，但草案不是单一地块的建房批准。行动：涉及近站改建或投资时，将实际地块、适用分区、户型配额与成本交规划专业人士核对，再讨论可行性和地价；不保证增建权。",
  "points": [
    "草案：MTSA混合用途部分项目",
    "80套及以上：15%两房＋10%三房",
    "配额不重复；未生效、逐址核实"
  ],
  "image": "/summaries/brief-dec14-zoning.svg",
  "url": "https://www.toronto.ca/wp-content/uploads/2026/11/982c-zoning-for-major-transit-station-areas-schedule-a-569-2013-primary-bylaw.pdf"
},
{
  "id": "homicity-gta-asking-dec13-2026",
  "date": "2026-12-14",
  "time": "07:00",
  "source": "Homicity原始平台页面 · 12月13日更新；示意图：Hot Radar",
  "firstHand": false,
  "heat": 72,
  "tags": [
    "挂牌快照",
    "中位要价",
    "租赁库存"
  ],
  "title": "12月13日平台快照：GTA在售20,208套，在租13,726套，均为挂牌样本",
  "summary": "Homicity 12月13日页面列GTA在售20,208套、中位要价$855,000；Condo & Apartments 6,199套，中位$550,000。在租13,726套，中位要价$2,525/月。属于平台活跃挂牌研究估计，非TRREB全市场成交或CMHC空置调查；中位要价有取整，不能与其他平台或官方成交均价直接比较后解释为价格涨跌。",
  "wendyNote": "样本可帮助观察选择面，却不能证明独立屋估值、租赁成交价或房源结构变化的原因。行动：销售和出租分别筛选同社区、房型、面积与车位的可比房源，并用近期实际签约核定报价。",
  "points": [
    "平台在售20,208套，中位要价$855,000",
    "在租13,726套，中位要价$2,525/月",
    "要价样本，非成交价或空置率"
  ],
  "image": "/summaries/brief-dec14-market.svg",
  "url": "https://homicity.com/ca-on-greater-toronto-area/housing-market"
},
{
  "id": "vercel-astra63-gateway-dec11-2026",
  "date": "2026-12-13",
  "time": "08:20",
  "firstHand": true,
  "heat": 55,
  "tags": [
    "AI网站工具",
    "营销技术",
    "近期更新"
  ],
  "title": "近期网站AI更新：Vercel AI Gateway加入GPT-6.3 Astra",
  "source": "Vercel官方 · 12月11日发布；示意图：Hot Radar",
  "summary": "Vercel 12月11日宣布AI Gateway加入GPT-6.3 Astra，支持结构化输出、工具调用及AI SDK等集成。厂商称其改进前端设计及长任务跟进能力；这是厂商能力说明，不是本站测试结论或自动升级通知，也不代表ChatGPT套餐包含此API用量。上线需另核模型价格、调用成本和适用数据处理条件。",
  "wendyNote": "可作为地产网站FAQ、双语内容整理或移动端页面维护的候选工具，但不因新模型发布就更换现有流程。行动：用公开房源资料做小规模测试，比较事实准确性、来源链接、手机显示效果及实际成本，再决定是否值得采用；不改模型配置、凭证或收费设置。",
  "points": [
    "12月11日：AI Gateway新增模型",
    "支持结构化输出及工具集成",
    "先测公开资料、效果及实际成本"
  ],
  "url": "https://vercel.com/changelog/gpt-6-3-astra-now-available-on-ai-gateway",
  "image": "/summaries/brief-dec13-ai.svg"
},
{
  "id": "cpi-nov-preview-rbc-dec2026",
  "date": "2026-12-13",
  "time": "07:00",
  "source": "RBC Economics 12月11日原文；Statistics Canada日程复核；示意图：Hot Radar",
  "firstHand": true,
  "heat": 86,
  "tags": [
    "CPI预览",
    "通胀",
    "1月议息"
  ],
  "title": "明日CPI观察的新预测：RBC料整体2.5%，剔除食能指标2.1%",
  "summary": "RBC 12月11日对12月14日公布的11月CPI预测：整体同比由10月3.1%降至2.5%，剔除食品及能源指标由1.8%升至2.1%，后者主要受基期效应影响。该剔除指标不是央行CPI-trim或CPI-median，不能混称所有核心指标。RBC预计较弱挂牌租金向实际支付租金的传导存在时滞。均为机构预测，12月13日尚非官方结果；这是在既有日程观察上补充预测细节。",
  "wendyNote": "整体通胀下降与剔除食能指标上升可同时出现，不能用单一预测保证央行暂停或房贷变便宜。行动：明日对照实际整体、trim/median及住房分项，再向融资客户解释差异；出价预算仍以实际书面贷款条件为准。",
  "points": [
    "RBC预测：整体CPI同比2.5%",
    "剔除食能2.1%，非trim/median",
    "12月14日才公布官方结果"
  ],
  "image": "/summaries/brief-dec13-cpi.svg",
  "url": "https://www.rbc.com/en/economics/forward-guidance/canadian-inflation-to-ease-in-november-as-energy-prices-drop/"
},
{
  "id": "bond-yield-fall-fixed-dec2026",
  "date": "2026-12-13",
  "time": "07:00",
  "source": "Bank of Canada官方基准债息页及Valet日序列 · 12月13日读取；示意图：Hot Radar",
  "firstHand": true,
  "heat": 84,
  "tags": [
    "5年债息",
    "固定利率",
    "房贷"
  ],
  "title": "近期债息回落：央行5年基准日值12月10日为3.33%，不等于房贷报价",
  "summary": "本次读取的央行5年期加拿大国债基准日序列，12月3日为3.61%，12月10日为3.33%；所返回数据截至12月10日。原经纪文章的3.625%至12月11日早3.27%属于不同来源或时点，本条不将其混作同一官方收盘序列。债息、央行政策利率、银行Prime及客户实际按揭利率不是同一指标；固定报价受债息等融资成本影响，非机械同步。",
  "wendyNote": "债息回落为重新比较固定报价提供背景，但不能保证贷款机构立即下调或所有客户拿到相同利率。行动：请贷款顾问按同一借款资格及物业用途提供当日固定与浮动书面方案，核锁息及提前还款条款，再做决定。",
  "points": [
    "官方5年基准：12月3日3.61%",
    "12月10日3.33%，非今晨实时数",
    "债息、政策利率及客户报价不同"
  ],
  "image": "/summaries/brief-dec13-bonds.svg",
  "url": "https://www.bankofcanada.ca/rates/interest-rates/canadian-bonds/"
},
{
  "id": "livrent-toronto-dec2026",
  "date": "2026-12-13",
  "time": "07:00",
  "source": "liv.rent 12月报告 · 12月8日发布，12月13日读取原文；示意图：Hot Radar",
  "firstHand": true,
  "heat": 80,
  "tags": [
    "租金报告",
    "一房租金",
    "Downtown"
  ],
  "title": "近期租金报告：Toronto无家具一房要价$1,944，Downtown样本环比上升",
  "summary": "liv.rent 12月8日报告：Toronto市无家具一房平均挂牌要价$1,944/月，环比跌1.60%、同比跌2.13%；其Downtown样本一房环比涨1.75%至$2,056、两房涨5.78%至$2,878。报告为平台挂牌要价样本，非TRREB实际签约、CMHC存量租金或法定涨租许可。Downtown分区样本与市均值不应当作同一套房的变化。",
  "wendyNote": "区域分化提醒出租定价须看本地竞争，不能据样本上涨就一概守价，也不能认定所有降价都更划算。行动：用同楼同户型已签租约、现有竞争和空置成本比较挂牌方案，分别测算不同租金及出租时间的收益。",
  "points": [
    "一房均价$1,944，同比-2.13%",
    "Downtown一房$2,056，逆势涨",
    "挂牌要价，非已签租金"
  ],
  "image": "/summaries/brief-dec13-rental.svg",
  "url": "https://liv.rent/blog/rent-reports/december-2026-ontario-rent-report/"
},
{
  "id": "toronto-hotel-parking-levy-dec2026",
  "date": "2026-12-13",
  "time": "07:00",
  "source": "Toronto市议会2027.EX1.3 · 12月9–10日决议，12月13日复核；示意图：Hot Radar",
  "firstHand": true,
  "heat": 76,
  "tags": [
    "市政税费",
    "短租税",
    "停车征费"
  ],
  "title": "Toronto已批准未来住宿税上调；2029停车征费仍有实施条件",
  "summary": "市议会12月9–10日通过经修订收入措施：住宿税由6%调至8.5%，生效日为2027年3月1日，不能当作今天已按新税率征收。商业停车征费获批拟于2029年1月1日实施，Zone A每年$12/平方米、Zone B $6/平方米，首450平方米豁免，并受服务商协议等条件影响；2028年另须研究部分减免与差别费率，符合议会所列政府收入安排条件时可暂停实施工作。",
  "wendyNote": "短租及商业物业客户需要按未来生效日期评估成本，不能把商业停车征费直接套在所有住宅车位，也不代表住宅地税在本项决议中统一上调。行动：对相关物业核实适用范围、面积豁免及实施条件，把新税率和仍可能调整的征费分别列入收益情景。",
  "points": [
    "住宿税8.5%：2027年3月1日",
    "停车征费目标2029年，首450㎡豁免",
    "已批准未来安排，仍有实施条件"
  ],
  "image": "/summaries/brief-dec13-tax.svg",
  "url": "https://secure.toronto.ca/council/agenda-item.do?item=2027.EX1.3"
},
{
  "id": "gta-active-listings-dec12-2026",
  "date": "2026-12-13",
  "time": "07:00",
  "source": "Forouzan Realty 实时MLS计数 · 12月12日",
  "firstHand": false,
  "heat": 72,
  "tags": [
    "在售库存",
    "挂牌价",
    "GTA"
  ],
  "title": "12月12日GTA在售约20,412套，中位挂牌价$889,000，低于11月底22,396套",
  "summary": "第三方实时MLS计数显示，12月12日GTA约20,412套在售，中位挂牌价$889,000，过去7天新增约1,469套；其中独立屋约8,535套、Condo约6,918套。TRREB官方11月底在售为22,396套、11月成交均价$991,853。实时计数口径与官方月末数不同，挂牌价也不等于成交价。",
  "wendyNote": "进入12月中在售量季节性回落不等于市场转热，买家仍有大量选择、尤其Condo。卖家若冬季挂牌，竞争对手在减少，但定价仍须贴近近期成交，挂牌中位价不能当估值依据。",
  "points": [
    "在售约20,412套（12月12日）",
    "中位挂牌价$889,000",
    "实时计数，非TRREB官方月末数"
  ],
  "image": "/summaries/gta-active-listings-dec12-2026.jpg",
  "url": "https://forouzanrealty.com/gta-homes-for-sale-december-12-2026"
},
{
  "id": "vercel-2fa-jan20-dec11-2026",
  "date": "2026-12-12",
  "time": "08:20",
  "firstHand": true,
  "heat": 66,
  "tags": [
    "网站维护",
    "账户要求",
    "截止日期"
  ],
  "title": "Vercel公布双重验证要求：最迟2027年1月20日须启用验证器",
  "source": "Vercel官方 · 12月11日；示意图：Hot Radar",
  "summary": "Vercel 12月11日宣布，2027年1月20日起所有账户须启用2FA，期限前会分阶段实施并通过邮件和Dashboard通知。要求适用于账户时，须先配置验证器App才能继续使用Dashboard、CLI或API；已有验证器的账户已满足要求。官方同时提示核对发布脚本所用个人访问令牌所属账户。此公告不代表Wendy账户当前未合规。",
  "wendyNote": "网站编辑、部署及获客页面维护可能受账户访问影响，不等于现有公开网站会在截止日自动下线。行动：请实际账户持有人核对官方通知及发布账户是否满足要求；本轮不修改凭证或访问设置。",
  "url": "https://vercel.com/changelog/two-factor-authentication-required-for-all-vercel-accounts-by-january-20-2027",
  "points": [
    "12月11日宣布：2FA将分阶段要求",
    "最终日期：2027年1月20日",
    "核对账户通知及发布依赖"
  ],
  "image": "/summaries/brief-dec12-auth.svg"
},
{
  "id": "claude-dispatch-retired-dec11-2026",
  "date": "2026-12-12",
  "time": "08:20",
  "firstHand": true,
  "heat": 52,
  "tags": [
    "AI任务",
    "功能退役",
    "资料导出"
  ],
  "title": "Claude Dispatch正式退役：旧定时任务停止，资料不会自动迁移",
  "source": "Anthropic官方 · 12月11日；示意图：Hot Radar",
  "summary": "Anthropic 12月11日宣布Claude Cowork中的Dispatch已退役，不能再发送Dispatch消息，旧Dispatch定时任务不再在电脑运行。记忆和聊天不会自动迁移；按组织许可可下载资料与任务清单。官方称原使用电脑的Settings > Desktop app中保存选项，自退役通知出现后至少保留30天。云端Cowork及Projects等替代能力须核套餐资格；不代表其他平台任务受影响。",
  "wendyNote": "若团队曾用Dispatch安排房源资料或营销整理，应检查任务是否停止及是否有资料需要保留；尚未确认Wendy使用此功能。行动：仅在确实使用过Dispatch时，由账户持有人核对旧任务清单、保存所需资料，再评估替代流程，避免漏做或重复执行。",
  "url": "https://claude.com/changelog/dispatch-is-now-retired",
  "points": [
    "12月11日：Dispatch已退役",
    "旧任务停止，资料不自动迁移",
    "导出窗口至少自通知后30天"
  ],
  "image": "/summaries/brief-dec12-dispatch.svg"
},
{
  "id": "crea-ontario-nov2026-dec2026",
  "date": "2026-12-12",
  "time": "07:00",
  "source": "CREA / OREA 统计页 · 11月数据，12月12日读取",
  "firstHand": true,
  "heat": 88,
  "tags": [
    "CREA",
    "安省成交",
    "库存月数"
  ],
  "title": "CREA安省11月：成交11,194套跌7.7%，库存5.4个月远高于长期均值",
  "summary": "CREA统计页显示，安省11月MLS成交11,194套，同比跌7.7%，较10年平均低25.2%；平均价$780,063跌4.5%，月末在售60,535套，库存5.4个月（去年5.2、长期均值3.2）。全国成交同比跌8.3%，综合基准价$728,400跌3.7%，公寓基准价跌6.6%为各房型最弱。",
  "wendyNote": "安省库存明显高于常态，买家选择多、卖家不能靠稀缺定价；但GTA与安省口径不同，定价仍要落到社区与房型。公寓基准跌幅最大，Condo卖家尤其要贴近近期成交。",
  "points": [
    "安省成交11,194套，跌7.7%",
    "库存5.4个月，长期均值3.2",
    "全国公寓基准价跌6.6%"
  ],
  "image": "/summaries/crea-ontario-nov2026-dec2026.jpg",
  "url": "https://stats.crea.ca/board/orea/"
},
{
  "id": "boc-jan-pause-odds-dec2026",
  "date": "2026-12-12",
  "time": "07:00",
  "source": "Statistics Canada官方2026–2027发布日历 · 12月12日复核；示意图：Hot Radar",
  "firstHand": true,
  "heat": 84,
  "tags": [
    "央行展望",
    "1月议息",
    "浮动利率"
  ],
  "title": "下周观察：11月CPI定于12月14日公布，利率预测不能当按揭承诺",
  "summary": "统计局官方日历列明11月消费者物价指数于2026年12月14日发布；截至12月12日尚未公布。它是央行后续观察的经济数据之一，不是议息结果。原条目引用12月10日报道的76%暂停概率属于当时市场定价，未作本晨实时复核，本条不将其作为最新概率或央行承诺。政策利率、银行Prime和客户实际按揭合同利率不同。",
  "wendyNote": "融资客户应按自身合同及有效报价做预算，不靠一次CPI或暂停加息预测保证月供。行动：核对当前锁息到期日和实际利率，再请贷款顾问按利率不变及上升情景比较负担能力；公布后以实际结果和书面报价更新。",
  "points": [
    "11月CPI：2026年12月14日发布",
    "截至12月12日尚无该月结果",
    "市场预测≠央行决定≠房贷报价"
  ],
  "image": "/summaries/brief-dec12-cpi.svg",
  "url": "https://www150.statcan.gc.ca/n1/en/release-diffusion/2026-eng.pdf"
},
{
  "id": "suburban-condo-905-dec11-2026",
  "date": "2026-12-12",
  "time": "07:00",
  "source": "TRREB 11月Market Watch原PDF复核；CMP 12月11日分析；示意图：Hot Radar",
  "firstHand": true,
  "heat": 85,
  "tags": [
    "905 Condo",
    "Peel",
    "York"
  ],
  "title": "Condo区域分化：Peel与York基准跌幅大于多伦多市，不等于市中心比较",
  "summary": "CMP 12月11日分析11月Condo市场；TRREB原表确认公寓基准同比Peel -9.48%、York -9.41%、多伦多市 -6.51%。905平均成交价$536,629、416为$650,092，分别同比跌8.2%、7.4%。City of Toronto指全多伦多市，不能称为Downtown；基准指数与当月平均成交价也属不同指标。这是既有11月数据的区域解读，并非新月报。",
  "wendyNote": "区域跌幅可提示客户需要更细的比较，但不能据平均走势保证某套郊区Condo议价空间更大。行动：按同楼、面积、车位和租约情况拉近期成交及竞争房源，核现金流和管理费后再定报价或挂牌价。",
  "points": [
    "Peel公寓基准同比-9.48%",
    "York -9.41%，Toronto市-6.51%",
    "城市≠市中心；基准价≠成交均价"
  ],
  "image": "/summaries/brief-dec12-condo.svg",
  "url": "https://trreb.ca/wp-content/files/market-stats/market-watch/mw2611.pdf"
},
{
  "id": "valery-below-2022-median-dec2026",
  "date": "2026-12-12",
  "time": "07:00",
  "source": "Valery Research · 12月11日（TRREB MLS，1–10月）",
  "firstHand": false,
  "heat": 82,
  "tags": [
    "2022峰值",
    "Brampton",
    "成交价"
  ],
  "title": "今年成交低于2022中位价比例：Brampton达94%居首，多伦多70%最低",
  "summary": "Valery 12月11日研究（2026年1–10月对比各市2022年同房型中位价）：Brampton 93.95%成交低于2022中位，为19个GTA市镇最高，Milton 89.93%、Ajax 89.37%；多伦多69.85%最低。Brampton Condo公寓更达96.68%。这是与组别中位价的比较，不等于每个卖家的实际盈亏。",
  "wendyNote": "2022年高位买入的郊区业主，账面压力真实存在，卖房前先算净 proceeds 与换房差价；买家则可用同房型2022中位作谈判参照，但仍以同街近期成交为准，别把比例当折扣。",
  "points": [
    "Brampton 93.95%低于2022中位",
    "多伦多69.85%，19市镇最低",
    "比例不等于卖家实际盈亏"
  ],
  "image": "/summaries/valery-below-2022-median-dec2026.jpg",
  "url": "http://valery.ca/research/gta-homes-sold-below-2022-median/"
},
{
  "id": "construction-slump-supply-dec2026",
  "date": "2026-12-12",
  "time": "07:00",
  "source": "Financial Post · 12月10日（RESCON转载）",
  "firstHand": false,
  "heat": 80,
  "tags": [
    "建筑业",
    "供应风险",
    "楼花"
  ],
  "title": "建筑业寒冬：安省65%建筑商已裁员，Markham近完工楼盘进接管",
  "summary": "Financial Post 12月10日报道：CHBA一季度调查中安省65%建筑商称自己或分包商已裁员且无意即时复聘；Markham 131套EverHome项目约86%完工仍于10月被接管，欠Meridian约$5,770万、建筑留置权逾$1,100万。CMHC估恢复疫前负担能力需年开工41.7万–46.9万套，约为当前预测231,000套的两倍。",
  "wendyNote": "楼花买家要把开发商财务与完工风险放进决策：查Tarion登记、托管与延期条款，别只看折扣。长期看建筑产能流失会限制未来供应，但这不构成今天追价的理由。",
  "points": [
    "安省65%建筑商已裁员",
    "EverHome 86%完工仍被接管",
    "所需开工约为当前预测两倍"
  ],
  "image": "/summaries/construction-slump-supply-dec2026.jpg",
  "url": "https://www.rescon.com/news/how-canada%E2%80%99s-housing-slump-could-make-homes-even-less-affordable-in-the-long-run"
},
{
  "id": "statcan-permits-oct2026-dec2026",
  "date": "2026-12-12",
  "time": "07:00",
  "source": "Statistics Canada · 12月11日原始发布；示意图：Hot Radar",
  "firstHand": true,
  "heat": 78,
  "tags": [
    "建筑许可",
    "多户住宅",
    "供应"
  ],
  "title": "统计局10月建筑许可回升：住宅金额增15.3%，安省领涨多户增量",
  "summary": "统计局12月11日公布10月数据：全国建筑许可总值$136亿，环比增9.0%；住宅许可值$86亿、增15.3%，主要来自多户。安省多户许可值环比增量$6.204亿居首；全国获批住宅约25,800套、环比增14.5%。这些是季调许可与建设意向，不是已开工、完工或当前可出租供应；全国及安省金额不能直接代替Toronto某社区套数。",
  "wendyNote": "潜在住宅供应回升值得跟踪，但单月许可金额会受大型项目和造价影响，不能由此断言租金将跌。行动：评估出租或Condo投资时，逐个核附近项目有没有真正开工及预计交付时间，再做未来租金和竞争情景。",
  "points": [
    "住宅许可金额环比+15.3%",
    "安省多户增量$6.204亿",
    "许可意向不等于开工或可租供应"
  ],
  "image": "/summaries/brief-dec12-permits.svg",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261211/dq261211b-eng.htm"
},
{
  "id": "gemini-chrome-skills-dec10-2026",
  "date": "2026-12-11",
  "time": "08:20",
  "firstHand": true,
  "heat": 64,
  "tags": [
    "AI工作流",
    "营销文案",
    "浏览器技术"
  ],
  "title": "Gemini in Chrome更新：参考文件、对话建模板与自动选用技能",
  "summary": "Google 12月10日宣布Gemini in Chrome新增三项能力：为保存的技能附参考文件、通过对话创建技能、按当前页面和任务自动选用合适技能。更新向支持Gemini in Chrome的地区与语言的桌面版逐步推出；自动使用可逐技能关闭，发送邮件等敏感操作仍需确认，不保证Wendy账户已获功能。",
  "wendyNote": "可评估把房源文案标准、品牌语气和新闻解读模板保存下来，减少每日网站及营销内容的重复提示。行动：用公开房源做一个中英双语摘要模板测试，核对面积、价格、来源日期与链接，人工审稿后再用；不自动发布或发送。",
  "points": [
    "12月10日：桌面Chrome逐步推出",
    "参考文件＋对话创建＋自动选用",
    "先试公开资料，核事实后发布"
  ],
  "source": "Google Chrome官方博客 · 12月10日；12月11日复核；示意图：Hot Radar",
  "image": "/summaries/brief-dec11-chrome.svg",
  "url": "https://blog.google/products-and-platforms/products/chrome/gemini-chrome-skills-update/"
},
{
  "id": "wowa-mortgage-quotes-dec10-2026",
  "date": "2026-12-11",
  "time": "07:00",
  "source": "WOWA报价采集页 · 12月10日15:29 ET；12月11日复核；示意图：Hot Radar",
  "firstHand": false,
  "heat": 90,
  "tags": [
    "房贷报价",
    "固定利率",
    "浮动利率"
  ],
  "title": "加息后报价快照：受保5年固定最低4.39%，浮动最低3.75%",
  "summary": "WOWA 12月10日15:29 ET报价快照：受保5年固定最低4.39%、浮动最低3.75%；常规5年固定最低4.44%、浮动最低3.90%。这是平台采集的条件报价，不是所有客户都可获得，须核贷款保险资格、物业用途及产品条件。央行政策利率、贷款机构Prime与客户实际合同利率不同；本条是公告后的报价更新，不把旧报价称为今早实时承诺。",
  "wendyNote": "固定与浮动报价的差距不能单独决定哪款更合适；浮动合同的付款及摊销调整也须逐份核对。行动：请贷款顾问给买家或续贷客户出适用资格、锁息期限、提前还款条款及月供的书面比较，再更新出价与现金流预算。",
  "points": [
    "受保5年固定最低4.39%",
    "受保浮动3.75%，常规浮动3.90%",
    "最低报价须核资格与锁息期"
  ],
  "image": "/summaries/brief-dec11-rates.svg",
  "url": "https://wowa.ca/mortgage-rates"
},
{
  "id": "remax-2027-outlook-dec10-2026",
  "date": "2026-12-11",
  "time": "07:00",
  "source": "RE/MAX Canada官方2027展望 · 12月10日；12月11日复核；示意图：Hot Radar",
  "firstHand": true,
  "heat": 88,
  "tags": [
    "2027展望",
    "GTA成交",
    "买家调查"
  ],
  "title": "RE/MAX 2027展望：GTA均价料持平、成交增6%，York区价料跌6.3%",
  "summary": "RE/MAX 12月10日发布2027展望，经纪调查预计GTA平均住宅成交价持平、成交量增6%；York Region平均价预计跌6.3%、成交量增2.7%。属于经纪估计，不是已成交结果或保证。官方展示2026年1–10月价格基数；不可直接与Royal LePage的Q4同比综合价格预测比较，二者指标和比较期不同。",
  "wendyNote": "成交量回升预测不代表每个社区或房型价格必涨，官方页面的估计基数也不应当作2026全年最终成交均价。行动：卖家以同社区同房型近期成交定价；买家保留交割后现金储备，不按最高批准贷款额自动设预算。",
  "points": [
    "GTA均价料持平，成交料增6%",
    "York区均价料跌6.3%",
    "仅18%买家愿借满批准额"
  ],
  "image": "/summaries/brief-dec11-forecast.svg",
  "url": "https://blog.remax.ca/canadian-housing-market-outlook/"
},
{
  "id": "bill-c42-foreign-buyer-senate-dec2026",
  "date": "2026-12-11",
  "time": "07:00",
  "source": "加拿大国会LEGISinfo及C-42三读文本 · 12月11日复核",
  "firstHand": true,
  "heat": 84,
  "tags": [
    "海外买家禁令",
    "C-42",
    "住房政策"
  ],
  "title": "海外买家禁令延长案过参院三读：延至2029年只差御准，新房豁免仍未生效",
  "summary": "截至12月11日早间，国会LEGISinfo列C-42为等待御准，最新活动是12月8日参议院三读通过。三读文本拟将非加拿大人购住宅禁令相关法律及规例的废止日延至2029年1月1日，不能把两院通过视为已经御准。本法案文本未加入普遍新房豁免；拟议豁免不等于当前可据以签约的规则。",
  "wendyNote": "海外客户别把「只差御准」当成已可签约，也别把拟议新房豁免当成已放开。出价前把身份、工签、物业类别交律师按现行法核实，并预留御准与规管文本公布后再复核。",
  "points": [
    "12月8日参院三读通过",
    "延至2029年只差御准",
    "新房豁免仍未生效"
  ],
  "image": "/summaries/bill-c42-foreign-buyer-senate-dec2026.jpg",
  "url": "https://www.parl.ca/legisinfo/en/bill/45-1/c-42"
},
{
  "id": "valery-gta-rental-nov2026-dec2026",
  "date": "2026-12-11",
  "time": "07:00",
  "source": "Valery Research · 12月8日发布，TRREB MLS样本12月7日读取；12月11日复核；示意图：Hot Radar",
  "firstHand": false,
  "heat": 80,
  "tags": [
    "GTA租赁",
    "Condo租金",
    "成交租约"
  ],
  "title": "GTA Condo租赁11月：成交4,194套跌6.9%，平均租金$2,640涨2%、中位持平",
  "summary": "近期报告（12月8日发布，非今日新月报）：Valery分析TRREB MLS记录，11月GTA Condo公寓成交租约4,194套、同比跌6.9%；平均成交租金$2,640、同比涨2.0%，中位$2,450持平。Toronto平均涨2.8%，York跌0.9%、Durham跌1.5%。该样本不包括专用租赁与MLS外租约，也不是TRREB官方独立月报、平台要价或法定涨租许可。",
  "wendyNote": "平均涨幅与中位数不变说明房型组合和区域差异值得细查，不能据整体平均为每套房加价。行动：本周出租房以同楼同户型近期签约、车位及空置天数作比较，再调整挂牌和收益预算。",
  "points": [
    "11月成交租约4,194套，跌6.9%",
    "平均租金$2,640涨2%，中位持平",
    "在租库存降至1.53个月"
  ],
  "image": "/summaries/brief-dec11-rental.svg",
  "url": "https://valery.ca/research/gta-rental-market-report-december-2026/"
},
{
  "id": "toronto-mtsa-zoning-dec10-2026",
  "date": "2026-12-11",
  "time": "07:00",
  "source": "Toronto市府站区分区草案及日程 · 12月11日复核；12月10日议员消息跟进；示意图：Hot Radar",
  "firstHand": true,
  "heat": 78,
  "tags": [
    "站区规划",
    "Toronto 416",
    "住房供应"
  ],
  "title": "Toronto 120站区分区草案待审：1月11日说明会、1月21日委员会",
  "summary": "Toronto市府已公开120个P/MTSA站区的分区附例草案、地图及Official Plan Amendment，计划2027年1月11日18:30–20:30线上说明会、1月21日提交Planning and Housing Committee审议。站区一般距地铁、GO或LRT约500–800米；2025年省府批准的政策与目前待审分区草案是不同阶段。具体地块须结合分区文本和对应地图，不能当作全市统一已生效的建房权。",
  "wendyNote": "对416近站房源，规划潜力可能影响买卖双方评估，但不等于审批保证或已落成供应。行动：把客户目标地址对应到市府草案地图，记录适用限制和待审事项，在定价或宣传前核实，不保证任何地块必能增建。",
  "points": [
    "120站区：附例草案及地图可查",
    "2027年1月11日线上说明会",
    "1月21日委员会审议，非已获建房批准"
  ],
  "image": "/summaries/brief-dec11-zoning.svg",
  "url": "https://www.toronto.ca/city-government/planning-development/planning-studies-initiatives/zoning-for-major-transit-station-areas/"
},
{
  "id": "gta-buy-sell-first-dec10-2026",
  "date": "2026-12-11",
  "time": "07:00",
  "source": "LocalToronto · 12月10日核实（TRREB 11月数据）",
  "firstHand": false,
  "heat": 74,
  "tags": [
    "换房决策",
    "库存月数",
    "过桥贷款"
  ],
  "title": "换房先买还是先卖：11月库存多伦多4.6个月、York 5.0个月，过桥成本随Prime升",
  "summary": "LocalToronto 12月10日按TRREB 11月数据分析：GTA均价$991,853同比跌4.6%、在售22,396套，库存月数多伦多市4.6、Peel 4.8、York 5.0，Halton被形容为平衡市场。Prime升至4.95%后，若过桥贷款为Prime加2–3个百分点，年成本约6.95%–7.95%。",
  "wendyNote": "需要卖房款才能买下一套的家庭，先卖的风险明显更低；先买就要把过桥利息、双持成本和卖价不确定性都算进预算。换房客户先让我按其社区与房型拉近期成交和在售竞争，再定顺序。",
  "points": [
    "库存：多伦多4.6个月，York 5.0",
    "GTA在售22,396套，均价跌4.6%",
    "过桥年成本约6.95%–7.95%"
  ],
  "image": "/summaries/gta-buy-sell-first-dec10-2026.jpg",
  "url": "https://www.localtoronto.com/buy-first-or-sell-first-gta/"
},
{
  "id": "claude-explore-beta-dec9-2026",
  "date": "2026-12-10",
  "time": "08:20",
  "source": "Anthropic官方 · 12月9日；Team/Enterprise Beta；示意图：Hot Radar",
  "firstHand": true,
  "heat": 55,
  "tags": [
    "AI工具",
    "团队模板",
    "Artifacts"
  ],
  "title": "Claude Explore测试上线：团队可查找及复制同事共享的计算器与工具",
  "summary": "Anthropic 12月9日推出Explore Beta，适用于合资格Team及Enterprise套餐的网页与桌面端，可查找同事分享的Artifacts、仪表盘及计算器，直接使用或建立可修改的私人副本。Team默认开放，Enterprise由管理员启用；副本可能包含该同事可见的文件和保存数据。另有公开Explore页面，不等于个人套餐自动取得团队功能，也不保证工具计算正确。",
  "wendyNote": "若团队实际采用相关套餐，可评估复用公开的看房清单、费用估算或社区比较模板，减少重复制作；尚未确认Wendy使用该工作区。行动：先用无客户资料的模板复测公式、币种和日期，再决定是否适用，不调整共享或访问设置。",
  "points": [
    "12月9日：Explore Beta网页/桌面推出",
    "合资格Team/Enterprise，可复制Artifacts",
    "先核公式及副本所含数据"
  ],
  "image": "/summaries/brief-dec10-explore.svg",
  "url": "https://claude.com/changelog/explore-is-now-in-beta"
},
{
  "id": "vercel-ci-deployment-check-dec9-2026",
  "date": "2026-12-10",
  "time": "08:20",
  "source": "Vercel官方 · 12月9日；示意图：Hot Radar",
  "firstHand": true,
  "heat": 49,
  "tags": [
    "网站技术",
    "发布核验",
    "CI"
  ],
  "title": "Vercel新增CI发布检查：可要求指定任务通过后才自动切换生产版本",
  "summary": "Vercel 12月9日宣布可将Vercel CI作为Deployment Check，要求项目及依赖的CI任务或指定任务通过，才自动提升新部署到production；必要检查未通过时，生产域名继续服务旧版本。须先启用Vercel CI并配置相应任务和项目检查，不是所有项目自动生效，也不是部署状态READY就一定已切换固定域名。",
  "wendyNote": "对地产网站，可评估在上线前检查最新文章、图片、咨询入口和手机页面，降低坏版本影响获客的机会；未确认本站已配置此功能。行动：先核现有发布流程与成本，再评估最有用的检查；本轮只报道，不改变部署规则或访问设置。",
  "points": [
    "12月9日新增CI作为发布检查",
    "任务通过后才自动提升production",
    "固定域名是否更新仍须实测"
  ],
  "image": "/summaries/brief-dec10-ci.svg",
  "url": "https://vercel.com/changelog/add-vercel-ci-as-a-deployment-check"
},
{
  "id": "boc-hike-275-dec9-2026",
  "date": "2026-12-10",
  "time": "07:00",
  "source": "Bank of Canada官方12月9日决定 · 12月10日复核；示意图：Hot Radar",
  "firstHand": true,
  "heat": 98,
  "tags": [
    "央行加息",
    "政策利率",
    "房贷"
  ],
  "title": "央行连续第二次加息：政策利率升至2.75%，下次议息1月27日",
  "summary": "央行12月9日宣布将隔夜目标利率提高25基点至2.75%，Bank Rate为3%、存款利率2.70%；下次计划决定与MPR于2027年1月27日发布。央行表示通胀仍高、未来路径视经济与通胀数据而定，并未承诺暂停或继续加息。政策利率不等于贷款机构Prime或客户实际合同利率。",
  "wendyNote": "买家融资、续贷和出租物业现金流需要用最新适用报价重新核对。行动：让贷款顾问核实客户合同基准、折扣、下一调整日、付款及摊销变化，并以书面报价更新出价预算；固定利率贷款不会因这次公告自动统一加25基点。",
  "points": [
    "12月9日宣布加25基点至2.75%",
    "政策利率、Prime及实际贷款利率不同",
    "下一计划决定：2027年1月27日"
  ],
  "image": "/summaries/brief-dec10-rates.svg",
  "url": "https://www.bankofcanada.ca/2026/12/fad-press-release-2026-12-09/"
},
{
  "id": "prime-495-dec10-2026",
  "date": "2026-12-10",
  "time": "07:00",
  "source": "RBC与TD官方利率页 · 12月10日；示意图：Hot Radar",
  "firstHand": true,
  "heat": 92,
  "tags": [
    "Prime利率",
    "浮动房贷",
    "月供"
  ],
  "title": "RBC及TD官网：Prime今日4.95%，客户月供与摊销须按合同核对",
  "summary": "RBC及TD官方页面均列明12月10日起加拿大Prime为4.95%。这是贷款机构基准，不是央行2.75%政策利率，也不是人人房贷报价。客户利率须核所用基准和合同加减点；TD Mortgage Prime等特定产品基准另核，不按惯常差额推定已公布数字。浮动产品有可变付款及固定付款等安排，利息、月供或摊销的实际变化须按合同及贷款机构通知确认；固定贷款不会自动同步调整。",
  "wendyNote": "避免直接以4.95%代替客户贷款利率计算月供。行动：请客户向贷款顾问索取适用基准、合同利率及付款生效日的书面确认，并核对固定付款浮动产品的摊销和触发条件。",
  "points": [
    "RBC与TD：Prime4.95%，12月10日生效",
    "Prime不是实际房贷合同利率",
    "付款、摊销及产品基准须逐项核实"
  ],
  "image": "/summaries/brief-dec10-rates.svg",
  "url": "https://www.td.com/ca/en/personal-banking/products/todays-rates-and-prime"
},
{
  "id": "royal-lepage-2027-forecast-dec9-2026",
  "date": "2026-12-10",
  "time": "07:00",
  "source": "Royal LePage官方2027预测表 · 12月9日发布，12月10日复核；示意图：Hot Radar",
  "firstHand": true,
  "heat": 88,
  "tags": [
    "2027预测",
    "GTA房价",
    "Condo"
  ],
  "title": "Royal LePage预测2027：GTA综合价涨2%至$1,091,279，Condo再跌1%",
  "summary": "Royal LePage 12月9日发布预测，以2027年Q4对2026年Q4估计值同比计算：GTA综合价格预计+2.0%至$1,091,279，独立屋中位价+3.0%至$1,399,710，Condo中位价-1.0%至$628,734。不是2027全年平均涨幅，也不是416各区或单套房预测；2026年Q4比较基数仍为估计值。机构预测不等于已成交价格或未来保证。",
  "wendyNote": "预测分化可帮助讨论不同房型风险，但不能据此认定某套独立屋必涨、Condo必跌或必须抢先入市。行动：为客户分别测算价格、租金不变及下降情景，并与目标社区近期成交、持有成本和实际融资条件比较。",
  "points": [
    "预测口径：2027Q4对2026Q4估计",
    "GTA综合+2%，独立屋+3%、Condo-1%",
    "非全年平均、非单套价格保证"
  ],
  "image": "/summaries/brief-dec10-forecast.svg",
  "url": "https://www.royallepage.ca/en/realestate/royal-lepage-2027-market-survey-forecast"
},
{
  "id": "rps-toronto-nov2026-hpi-dec9-2026",
  "date": "2026-12-10",
  "time": "07:00",
  "source": "Canadian Mortgage Trends / RPS House Price Index · 12月9日",
  "firstHand": false,
  "heat": 82,
  "tags": [
    "RPS房价指数",
    "多伦多",
    "Condo"
  ],
  "title": "RPS 11月指数：多伦多房价同比跌5%为一年多最小跌幅，Condo跌6%",
  "summary": "RPS房价指数显示，加拿大11月房价同比跌2%，自2025年末以来的修正延续。多伦多同比跌5%，是逾一年来最小年度跌幅；市内Condo跌6%，较2026年大半年的双位数跌幅明显收窄。全国独立屋与半独立跌2%，Condo与镇屋分别跌6%与7%。",
  "wendyNote": "跌幅收窄不等于见底，但说明多伦多下行斜率在放缓。谈判时可把RPS与TRREB基准价互相印证，避免只用挂牌价锚定；Condo仍弱于低层住宅，出价要分房型。",
  "points": [
    "全国11月房价同比跌2%",
    "多伦多跌5%，逾一年最小跌幅",
    "市内Condo跌6%，跌幅明显收窄"
  ],
  "image": "/summaries/rps-toronto-nov2026-hpi-dec9-2026.jpg",
  "url": "https://www.canadianmortgagetrends.com/newsdesk/2026/12/09/canadian-home-values-fall-2-in-november-rps/"
},
{
  "id": "storey-condo-sellthrough-2026-dec9-2026",
  "date": "2026-12-10",
  "time": "07:00",
  "source": "The Storey Team · 12月9日视频及原文摘要；2026年截至当时统计；示意图：Hot Radar",
  "firstHand": false,
  "heat": 78,
  "tags": [
    "Condo去化",
    "带租客",
    "车位"
  ],
  "title": "Toronto Condo挂牌观察：带租客与空置样本成交率不同，不能推定因果",
  "summary": "Storey Team 12月9日分析2026年截至当时Toronto Condo Apartment挂牌：约31%挂牌记录售出；带租客新挂牌记录售出比例不足20%（约1,000/5,300），空置约40%；有车位36%、无车位28%。重复挂牌会影响分母，因此挂牌记录售出率不等于不同单位最终成交概率。不是TRREB官方年度最终统计，也不能排除定价、面积、位置、租约和房源结构等差异。",
  "wendyNote": "带租约Condo交易需要更细致地说明实际交付条件，统计关联不能证明让租客搬离就可使某套房成交机会翻倍。行动：先核租约、带看安排、交割约定及同类成交，并请适当专业人士审阅租务与交割可行性；不据统计建议清空租客。",
  "points": [
    "12月9日：2026年截至当时挂牌样本",
    "带租记录不足20%，空置约40%",
    "挂牌≠独立单位，关联不等于因果"
  ],
  "image": "/summaries/brief-dec10-tenanted.svg",
  "url": "https://storeyteam.ca/video/you-wont-believe-what-the-toronto-condo-market-did-this-year/"
},
{
  "id": "cmhc-gta-rental-results-dec8-2026",
  "date": "2026-12-09",
  "time": "08:20",
  "firstHand": true,
  "heat": 99,
  "tags": [
    "CMHC正式报告",
    "GTA租赁",
    "416差异"
  ],
  "title": "CMHC正式结果：GTA专用租赁空置3.5%，出租Condo仅1.1%",
  "source": "CMHC 2026 Rental Market Report · 12月8日发布；示意图：Hot Radar",
  "summary": "CMHC于12月8日发布2026年报告：GTA专用租赁公寓空置率3.5%，出租Condo 1.1%；专用租赁两房平均租金$2,034、换租平均$2,446，出租Condo两房平均$2,829。专用租赁两房换租租金同比下降4%，但同样本平均租金仍增1.2%，新租与存量不能混用。报告指Bay Street Corridor、Waterfront Communities等旧市部分区域空置收紧，不能把GTA平均直接套到每个416社区。均为调查结果，不是每套房挂牌指导价或涨租许可。",
  "wendyNote": "房东需要同时看本地竞争和租赁类型，不能据全国空置率就认定Downtown Condo全面过剩。行动：为本周出租房匹配CMHC相应分区与房型，再与同楼实际租约和空置天数比较，调整挂牌及收益预算。",
  "points": [
    "专用租赁空置3.5%，出租Condo1.1%",
    "两房换租$2,446，不等于存量均租",
    "416部分核心区仍较紧，须分区核对"
  ],
  "image": "/summaries/brief-dec9-cmhc.svg",
  "url": "https://www.cmhc-schl.gc.ca/professionals/housing-markets-data-and-research/market-reports/rental-market-reports-major-centres?selected=gtaDiv"
},
{
  "id": "gemini-nano-banana3-dec8-2026",
  "date": "2026-12-09",
  "time": "08:20",
  "firstHand": true,
  "heat": 62,
  "tags": [
    "AI修图",
    "房源营销",
    "局部编辑"
  ],
  "title": "Google图像模型更新：Nano Banana 3正式上线，可用蒙版约束局部编辑",
  "source": "Google Gemini API官方 · 12月8日；付费层；示意图：Hot Radar",
  "summary": "Google 12月8日宣布Gemini Nano Banana 3在Gemini API付费层正式可用，无免费层。新增透明PNG、对象分割、分层输出、保留构图的放大，以及硬蒙版局部编辑；官方说明蒙版可将修改限制在指定白色区域。该公告是API能力与厂商说明，不代表每次房源编辑都必然准确。",
  "wendyNote": "可评估房源照片局部提亮、海报抠图和多尺寸素材，但应保持房屋实况。行动：用一张公开或获授权照片测试局部蒙版，逐项检查窗外景、固定设施、文字及边缘，再决定是否采用；先核调用成本，不改现有订阅。",
  "points": [
    "12月8日：Nano Banana 3 API正式可用",
    "付费层；支持局部蒙版与透明输出",
    "先测提亮及真实细节，核实际成本"
  ],
  "image": "/summaries/brief-dec9-gemini.svg",
  "url": "https://aistudio.google.com/docs/changelog#12-08-2026"
},
{
  "id": "vercel-analytics-monitors-dec9-2026",
  "date": "2026-12-09",
  "time": "08:20",
  "firstHand": true,
  "heat": 57,
  "tags": [
    "网站获客",
    "流量告警",
    "费用核查"
  ],
  "title": "Vercel新增网站监控选项：Pro可设流量及速度告警，仍有产品与费用条件",
  "source": "Vercel官方 · 12月9日；示意图：Hot Radar",
  "summary": "Vercel 12月9日宣布，Pro及Enterprise团队可为Speed Insights与Web Analytics建立自定义监控，无须Observability Plus订阅；可观察页面浏览量异常下降或加载指标超阈值。Speed Insights监控仍要求启用Speed Insights Plus，Web Analytics需启用对应产品并累积足够数据；既有监控扫描费用继续适用。不是Hobby免费通用告警，也不代表已为Wendy启用。",
  "wendyNote": "可帮助发现网页变慢或访问异常，辅助排查Insights获客入口；浏览量仍不等于有效客户。行动：先核网站实际套餐、现有分析数据及告警成本，再评估有意义的流量和移动端速度阈值，不因功能发布直接升级或改设置。",
  "points": [
    "12月9日：Pro/Enterprise监控条件调整",
    "流量及速度异常可告警，仍有费用条件",
    "先核套餐与数据，不自动升级启用"
  ],
  "image": "/summaries/brief-dec9-monitor.svg",
  "url": "https://vercel.com/changelog/create-custom-monitors-for-speed-insights-and-web-analytics"
},
{
  "id": "boc-decision-day-dec2026",
  "date": "2026-12-09",
  "time": "07:00",
  "source": "Bank of Canada官方日程及利率页 · 12月9日08:20复核；示意图：Hot Radar",
  "firstHand": true,
  "heat": 98,
  "tags": [
    "央行议息",
    "今日公布",
    "浮动利率"
  ],
  "title": "12月9日9:45议息前观察（结果已公布，保留历史记录）",
  "summary": "央行官方媒体通告确认，12月9日9:45 ET发布利率决定。早间核查时尚未到发布时间，官方现行隔夜目标利率仍为2.50%。市场或机构对加息25基点至2.75%的预测不等于结果，11月30日的概率也不能当作今早最新定价。政策利率不同于贷款机构的prime及客户房贷合同利率，不能把假设3.90%浮动报价当成统一利率或最坏情形。 12月10日补记：以上是12月9日公告前状态；官方已宣布加25基点至2.75%，请参阅boc-hike-275-dec9-2026正式结果，不把本历史观察作为现行利率。",
  "wendyNote": "今天出价及续贷客户应保留融资余量，不能靠预测保证成交预算。行动：让贷款顾问按客户实际合同分别测算利率不变及上升情景，核对锁息和有效期；公告后再以官方决定及贷款机构书面报价复核，不必一概延后所有贷款安排。",
  "points": [
    "今日9:45 ET公布，早间尚无新决定",
    "现行政策利率2.50%，非客户房贷利率",
    "预测不当结果，预算按实际合同测算"
  ],
  "image": "/summaries/brief-dec9-boc.svg",
  "url": "https://www.bankofcanada.ca/2026/12/bank-of-canada-interest-rate-announcement-2026-12-9/"
},
{
  "id": "mortgagesandbox-buyers-market-dec2026",
  "date": "2026-12-09",
  "time": "07:00",
  "source": "Mortgage Sandbox 12月9日分析；TRREB 11月原表交叉核对；示意图：Hot Radar",
  "firstHand": false,
  "heat": 76,
  "tags": [
    "Condo买方市场",
    "库存月数",
    "较峰值回调"
  ],
  "title": "TRREB覆盖区库存观察：Condo公寓6.4个月，Condo排屋6.1个月",
  "summary": "Mortgage Sandbox 12月9日分析，以11月TRREB覆盖区在售除当月成交计算：Condo Apartment 7,501/1,163，约6.4个月；Condo Townhouse 1,794/292，约6.1个月；Detached 10,243/2,102，约4.9个月。上述成交及在售数已与TRREB原PDF核对。超过6个月属该分析者采用的买方市场分界，不是法定门槛；这是全TRREB覆盖区、非416单区，排屋口径是Condo Townhouse，不包括所有Freehold Townhouse。非季调单月比值会受季节及成交量影响。",
  "wendyNote": "库存月数提示议价环境，不能保证每套房都可压价或断言议息决定后市场走向。行动：按客户目标社区、楼宇和准确房型核对近30–90天成交及现有竞争，再定报价与条件。",
  "points": [
    "公寓7,501/1,163≈6.4个月",
    "Condo排屋1,794/292≈6.1个月",
    "全TRREB范围，非416或全部排屋"
  ],
  "image": "/summaries/brief-dec9-inventory.svg",
  "url": "https://www.mortgagesandbox.com/news/toronto-condos-and-townhouses-tip-into-a-buyers-market-20261209"
},
{
  "id": "zumper-toronto-rent-dec2026",
  "date": "2026-12-09",
  "time": "07:00",
  "source": "Zumper动态页 · 12月9日读取；示意图：Hot Radar",
  "firstHand": false,
  "heat": 66,
  "tags": [
    "多伦多租金",
    "租赁市场",
    "12月淡季"
  ],
  "title": "Zumper滚动样本：Toronto中位要价$2,394/月，须按社区房型比较",
  "summary": "12月9日读取Zumper Toronto租金研究页：中位租金$2,394/月，环比-0.5%；一房$2,075、两房$2,750、三房$3,529。是平台动态样本，非CMHC空置率或已签MLS租约，不能与GTA其他来源的房型及范围混用。季节性观点也不能证明每位租客在12月都能得到全年最低价。",
  "wendyNote": "平台中位数可作背景，不能直接作为单套还价起点。行动：分别筛同楼或同社区、面积、停车及租期相近的实际租约，比较空置成本和条件后报价，不承诺淡季一定更便宜。",
  "points": [
    "Zumper样本中位$2,394/月",
    "一房$2,075，两房$2,750",
    "动态要价样本，不保证全年最低"
  ],
  "image": "/summaries/brief-dec9-zumper-correction.svg",
  "url": "https://www.zumper.com/rent-research/toronto-on"
},
{
  "id": "chow-rental-homes-phase2-dec2026",
  "date": "2026-12-09",
  "time": "07:00",
  "source": "Toronto市府11月16日正式通告 · 12月9日政策核查；示意图：Hot Radar",
  "firstHand": true,
  "heat": 62,
  "tags": [
    "市长手记",
    "租赁供应",
    "住房政策"
  ],
  "title": "租赁政策核查：Phase 2是有条件项目支持，市场租赁开发费主要为递延",
  "summary": "市府11月16日正式通告说明，PBR第二阶段选定19个项目、9,667套租赁房，其中2,059套可负担并受租金管制；当时仍需完成省府协议及项目条件，不代表全部已建成。市场租赁单位主要获开发费无限期递延；可负担单位另获相关费用及地税激励，不能简化为所有项目开发费全免、统一地税减15%。这不是12月8日才新批的供应政策，原文已把分阶段、项目条件及开工要求分开。",
  "wendyNote": "供应计划的规模与交付时间须分开看，不能把目标套数直接加入当前可出租库存。行动：评估附近出租投资时，按具体项目审批、资金与开工进度监测供应，不按口号估算短期租金。",
  "points": [
    "Phase 2：19项目，9,667套有条件支持",
    "市场租赁开发费为递延，不是一律免除",
    "可负担单位另有激励，供应非即时交付"
  ],
  "image": "/summaries/brief-dec9-policy-correction.svg",
  "url": "https://www.toronto.ca/news/toronto-moves-nearly-10000-new-rental-homes-closer-to-construction-including-more-than-2000-affordable-homes/"
},
{
  "id": "rentals-ca-nov-data-dec7-2026",
  "date": "2026-12-08",
  "time": "08:20",
  "firstHand": true,
  "heat": 88,
  "tags": [
    "租金新报告",
    "挂牌要价",
    "Ontario"
  ],
  "title": "Rentals.ca新报告：11月安省平均要价租金$2,237，同比降2.6%",
  "source": "Rentals.ca / Urbanation · 12月7日发布；示意图：Hot Radar",
  "summary": "Rentals.ca与Urbanation于12月7日发布12月报告（统计11月）：全国所有房型平均挂牌要价$2,027/月，同比降2.3%；安省$2,237，同比降2.6%。均为其网络挂牌样本的平均要价，并非已签租约、续租合法租金或官方空置率；Toronto、Scarborough、North York等区域及房型口径须分开，不能把全省跌幅套到每套416出租房。",
  "wendyNote": "报告提供房东定价背景，但新挂牌要价变化不自动改变既有租约租金。行动：按房源所在社区、同楼、房型和停车条件查实际成交租约，再评估挂牌价、优惠及空置成本。",
  "points": [
    "12月7日发布：11月要价数据",
    "安省平均$2,237，同比-2.6%",
    "挂牌平均数，不是成交或续租规则"
  ],
  "image": "/summaries/brief-dec8-rents.svg",
  "url": "https://rentals.ca/national-rent-report"
},
{
  "id": "mpac-backyard-structures-dec7-2026",
  "date": "2026-12-08",
  "time": "08:20",
  "firstHand": true,
  "heat": 78,
  "tags": [
    "后院屋",
    "巷道屋",
    "住房供应"
  ],
  "title": "MPAC新数据更正版：Toronto在2021–2025年新增594栋独立附属住宅",
  "source": "MPAC · 12月7日18:43更正通稿（CNW）；示意图：Hot Radar",
  "summary": "MPAC 12月7日更正通稿显示，安省2021–2025年建成2,529栋独立附属住宅结构，较2016–2020年的739栋逾三倍；Toronto为594栋，前五年43栋。口径为与主要住宅同一物业上的独立、自成一体住宅结构，可包括garden suites和laneway structures；这是历史建设数据新发布，不是今日新增批文，也不是所有地块已获开发许可。",
  "wendyNote": "后院屋和巷道屋可作为多代居住或出租用途的评估方向，但建设趋势不能保证个别物业可建或能取得预期回报。行动：客户看地块时，先核适用分区、出入通道、服务接驳和许可可行性，再预算建设、融资与出租费用。",
  "points": [
    "MPAC更正版：安省五年新增2,529栋",
    "Toronto 594栋，前五年43栋",
    "建设数据不代表单个地块已获许可"
  ],
  "image": "/summaries/brief-dec8-mpac.svg",
  "url": "https://www.newswire.ca/news-releases/construction-of-detached-additional-residential-structures-more-than-tripled-in-ontario-led-by-toronto-windsor-and-barrie-876173162.html"
},
{
  "id": "vercel-durable-rate-limits-dec8-2026",
  "date": "2026-12-08",
  "time": "08:20",
  "firstHand": true,
  "heat": 53,
  "tags": [
    "AI工作流",
    "网站技术",
    "调用限流"
  ],
  "title": "Vercel Workflow SDK新增持久限流：可评估新闻及AI内容任务的调用节奏",
  "source": "Vercel官方 · 12月8日；实验性API；示意图：Hot Radar",
  "summary": "Vercel 12月8日宣布Workflow SDK的experimental_rateLimit()：同一项目和环境内，共用key的运行共享调用限额；等待调用槽位时可挂起工作流，不占等待期间计算资源。适用于workflow 5.8.0及以上，接口名称明确为experimental；不能把等待不占计算理解为整个工作流、模型或托管服务免费。",
  "wendyNote": "若内容采集、摘要或网站AI流程使用该SDK，可评估分散集中调用，减少撞到外部限额的机会；尚未确认Hot Radar现有架构采用它。行动：先让维护人员确认实际工作流、限额、重试及去重机制，在测试环境评估后再决定采用；本轮仅报道，不改运行设置。",
  "points": [
    "12月8日：共享key跨运行限流",
    "等待可挂起，非整套服务免费",
    "实验性API，先核现有架构再测试"
  ],
  "image": "/summaries/brief-dec8-workflow.svg",
  "url": "https://vercel.com/changelog/workflow-sdk-adds-durable-rate-limits"
},
{
  "id": "rbc-nov2026-toronto-slump-dec2026",
  "date": "2026-12-08",
  "time": "07:05",
  "source": "RBC Economics · 12月7日报告；12月8日复核；示意图：Hot Radar",
  "firstHand": true,
  "heat": 94,
  "tags": [
    "多伦多转售",
    "房价指数",
    "Condo跌幅"
  ],
  "title": "RBC新分析：Toronto地区11月转售再转弱，Condo指数同比降7.1%",
  "summary": "RBC Economics 12月7日分析Toronto地区转售：11月较10月下降9.2%、同比约降10%，称为2008年以来最弱；MLS HPI环比降0.6%、同比降4.4%，Condo指数同比降7.1%。这些是地区/指数口径，不是416每个街区或单套物业价格变动。RBC预计短期疲软持续，并预计央行进一步加息；属于机构预测，非已公布的12月9日决定。",
  "wendyNote": "Condo卖家需关注同楼竞争，买家也不能凭地区指数假定每套房都有同等折扣。行动：今天更新同楼同户型近30–90天成交和在售竞争，出价前请贷款顾问按客户实际合同测预算；央行现行政策利率2.50%不同于实际房贷利率，明日决定后再复核。",
  "points": [
    "11月转售2008年来最弱",
    "HPI同比-4.4%，环比-0.6%",
    "Condo指数同比-7.1%"
  ],
  "image": "/summaries/brief-dec8-rbc.svg",
  "url": "https://www.rbc.com/en/economics/canadian-analysis/canadian-housing/local-real-estate-markets/canadas-housing-markets-slip-further-as-buyers-dither/"
},
{
  "id": "movesmartly-central-vs-suburbs-dec2026",
  "date": "2026-12-08",
  "time": "07:05",
  "source": "Starke Group 12月7日刊文，引Move Smartly 12月4日低层住宅分析；12月8日复核",
  "firstHand": false,
  "heat": 78,
  "tags": [
    "市中心独立屋",
    "416与905分化",
    "抢Offer"
  ],
  "title": "旧多伦多市低层住宅与郊区分化：近三月销量+7%对-11%",
  "summary": "Starke Group 12月7日刊文引述Move Smartly 12月4日低层住宅分析：近三个月旧多伦多市销量同比+7%，Durham、Halton、Peel、York郊区-11%；今秋高于要价成交比例42%对19%；过去一年平均库存月数3.0对4.4。统计是低层住宅，不是只统计独立屋，也不含Condo Apartment；“Central Toronto”指合并前旧多伦多市，不等于416全部或TRREB Toronto Central分区。高于要价成交亦不等于高于市场价值。",
  "wendyNote": "地区和房型会改变议价环境，不能把GTA总量或低挂牌策略当作单套估值。行动：按客户目标社区和房型查近期成交、首挂价策略及当前竞争，结合实际条件定报价和融资准备。",
  "points": [
    "低层住宅近三月：旧市+7%，郊区-11%",
    "旧市不等于416全部或TRREB Central",
    "库存3.0/4.4为过去一年平均"
  ],
  "image": "/summaries/brief-dec8-lowrise-correction.svg",
  "url": "https://www.thestarkegroup.com/blog/is-torontos-house-market-really-slow-central-toronto-house-sales-up-7-as-suburbs-fall-11"
},
{
  "id": "pureproperty-ontario-2027-forecasts-dec2026",
  "date": "2026-12-08",
  "time": "07:05",
  "source": "PureProperty预测汇总 · 原预测发布于2026年9–11月；12月8日复核",
  "firstHand": false,
  "heat": 62,
  "tags": [
    "2027展望",
    "安省房价预测",
    "成交量预测"
  ],
  "title": "2027展望汇总：四家机构料安省房价涨0.6%–2.3%，成交量增4.6%–8.2%",
  "summary": "PureProperty汇总2026年9–11月发布的安省2027年预测：Desjardins房价+2.3%、CREA +0.7%、TD +0.6%、RBC RPS指数+0.7%；成交预测范围+4.6%至+8.2%。RBC使用RPS指数，其余采用平均价格口径，并非完全可比的同一指标；都是安省层面机构观点，不是多伦多单独预测或12月8日新预测。",
  "wendyNote": "不以预测上限作为压力测试或投资回报保证。行动：按单套物业现金流分别测算价格、租金不变及下降情景，加入利率和空置成本；挂牌时机按客户需求与本地竞争决定。",
  "points": [
    "安省2027房价料涨0.6%–2.3%",
    "成交量料增4.6%–8.2%",
    "四家预测均为安省口径"
  ],
  "image": "/summaries/pureproperty-ontario-2027-forecasts-dec2026.jpg",
  "url": "https://www.pureproperty.ca/data/housing-market/toronto"
},
{
  "id": "claude-sonnet46-dec8-2026-watch",
  "date": "2026-12-07",
  "time": "08:15",
  "source": "Anthropic官方 · 11月24日公告；12月8日期限观察；示意图：Hot Radar",
  "firstHand": true,
  "heat": 66,
  "tags": [
    "AI工具",
    "模型迁移",
    "期限观察"
  ],
  "title": "明日AI工具观察：Claude个人版Sonnet 4.6于12月8日退出模型选择器",
  "summary": "Anthropic 11月24日公告称，12月8日Sonnet 4.6将从Free、Pro、Max及Ultra个人套餐的聊天/Cowork模型选择器移除；原聊天不会删除，继续时会逐步转到Sonnet 5.5或默认模型，但部分聊天及任务不会自行切换。Claude Code、Team、Enterprise及Claude API不在本次变更范围。属于明日既定变更观察，并非今天新发布或全部API停用。",
  "wendyNote": "若地产文案、双语翻译或日常整理流程实际用上述个人版模型，应先检查迁移后输出是否符合原格式；尚未确认Wendy使用它。行动：如适用，今天逐项检查相关聊天和任务的模型选择，并用一段公开房源文案复测，不凭公告自行改现有自动化。",
  "points": [
    "12月8日：个人版选择器移除Sonnet 4.6",
    "聊天不删除，部分任务须检查切换",
    "Claude Code/团队版/API不在此次范围"
  ],
  "image": "/summaries/brief-dec7-claude.svg",
  "url": "https://claude.com/changelog/claude-sonnet-4-6-leaves-the-model-selector"
},
{
  "id": "fish-audio-gateway-dec31-2026-watch",
  "date": "2026-12-07",
  "time": "08:15",
  "source": "Vercel官方 · 12月2日发布；12月31日优惠期限观察；示意图：Hot Radar",
  "firstHand": true,
  "heat": 50,
  "tags": [
    "网站语音",
    "视频字幕",
    "AI成本"
  ],
  "title": "网站语音工具近期更新：Fish Audio两模型经AI Gateway免费至12月31日",
  "summary": "Vercel 12月2日宣布，Fish Audio S3 Pro文字转语音与Transcribe 2 Pro录音转文字接入AI Gateway，两模型免费至12月31日；转写支持说话者区分和逐词时间段。另有s3-pro-free端点，速度较慢、无延迟或在线率保证，官方建议用于批量工作而非实时语音。优惠仅针对指定模型渠道，不等于网站托管、电话或整个语音服务免费。",
  "wendyNote": "可评估公开看房说明配音、短视频字幕或网站语音样稿，先验证中文地址、金额和日期的效果；不能据促销判断Amy现有服务可免费替换。行动：用公开脚本做小样，比较准确度、延迟及到期后成本，再决定是否值得采用，本轮不改订阅或网站服务。",
  "points": [
    "12月2日发布，指定模型免费至12月31日",
    "配音与录音转写，可试公开营销素材",
    "慢速free端点不保证实时体验"
  ],
  "image": "/summaries/brief-dec7-audio.svg",
  "url": "https://vercel.com/changelog/fish-audio-s3-pro-and-transcribe-2-pro-now-available-on-ai-gateway-for-free"
},
{
  "id": "google-favorites-labels-dec4-2026",
  "date": "2026-12-06",
  "time": "08:40",
  "firstHand": true,
  "heat": 49,
  "tags": [
    "网站获客",
    "AI搜索",
    "读者留存"
  ],
  "source": "Google Search Central · 12月4日文档更新，12月6日核实；示意图：Hot Radar",
  "title": "Google更新Favorites按钮说明：Insights可评估读者收藏入口，先查站点资格",
  "summary": "Google于12月4日为Favorites按钮文档新增default、source、creator三种标签选项及新的google-favorites-btn属性；旧属性实现仍可继续工作。官方指引说明，用户收藏站点后，该用户在Top Stories或AI Mode/AI Overviews更可能看到相关内容；这不是全站排名提升保证。仅域名或子域名可作为收藏对象，/insights等子目录不单独适用；AI功能展示另有站点资格要求。",
  "wendyNote": "对持续发布本地原创解读的Insights，这是读者留存和AI搜索展示的可评估入口，适用性比单纯增加文章数量更重要。行动：先在官方Favorites工具查实际域名是否可选，再评估是否需要入口及如何衡量回访；本轮仅报道，不改网站布局。",
  "points": [
    "12月4日新增按钮标签及属性说明",
    "域名/子域名适用，非单独/insights目录",
    "先核资格；个性化展示不保证排名"
  ],
  "url": "https://developers.google.com/search/docs/appearance/favorites",
  "image": "/summaries/brief-dec6-google.svg"
},
{
  "date": "2026-12-07",
  "time": "07:00",
  "firstHand": false,
  "id": "ratehub-bond-yields-fixed-dec2026",
  "heat": 94,
  "tags": [
    "房贷利率",
    "债券收益率",
    "央行议息"
  ],
  "title": "议息前房贷报价更新：受保5年固定4.34%、浮动3.65%，均须核资格",
  "source": "Ratehub报价表12月6日18:20；央行官网12月7日复核；示意图：Hot Radar",
  "summary": "Ratehub Toronto报价页于12月6日18:20更新，12月7日FAQ列最低高成数（受保）5年固定4.34%、5年浮动3.65%；这是特定条件下的比较平台报价，不是人人可获的利率。该平台提示债券收益率上升可能推高固定报价，并预计12月9日议息后浮动报价上行；这是其判断，不是央行已作决定。央行官方当前隔夜目标利率仍为2.50%，下一决定日期12月9日；政策利率不同于贷款报价。",
  "wendyNote": "买家和续贷客户应同时核固定与浮动方案，不能把央行利率直接代入月供。行动：请贷款顾问提供适用客户的书面报价，核实锁息期限、受保资格、提前还款条款，并按实际合同比较不变与上升25基点的预算。",
  "points": [
    "报价快照：受保固定4.34% / 浮动3.65%",
    "央行政策利率仍2.50%，12月9日待决定",
    "锁息及资格以客户书面报价为准"
  ],
  "url": "https://www.ratehub.ca/mortgage-rates-toronto",
  "image": "/summaries/brief-dec7-rates.svg"
},
{
  "date": "2026-12-07",
  "time": "07:00",
  "firstHand": false,
  "id": "condoconnect-toronto-condo-dec2026",
  "heat": 81,
  "tags": [
    "Condo市场",
    "成交价",
    "租金回报"
  ],
  "title": "近期Condo数据：Toronto 90天成交中位价$560,000，须与同楼成交核对",
  "source": "Condo Connect · 12月1日报告，12月7日复核；示意图：Hot Radar",
  "summary": "Condo Connect 12月1日Toronto报告统计此前90天：成交2,847套，同比减少15%，成交中位价$560,000、同比下降6.3%；中位成交价为最终要价的96.6%，13%高于要价成交；租赁中位租金$2,500/月。属于第三方汇总的Toronto Condo样本，不是今日新增成交，也不能与TRREB单月均价或其他房型直接比较。管理费须查具体单位，不能把不同样本的租金、售价及管理费中位数组合为单套实际投资收益。",
  "wendyNote": "本地Condo买卖与出租预算值得同时核对，但全市中位数不能作为每套房统一报价锚。行动：为客户筛同楼同户型近期成交及租约，加入该单位实际管理费、地税、融资、维修和空置预算后再出价。",
  "points": [
    "12月1日报告：此前90天成交2,847套",
    "成交中位$560,000；租金中位$2,500",
    "全市中位数不能当单套价格或收益率"
  ],
  "url": "https://condoconnect.com/blog/toronto-condo-market-report-december-2026",
  "image": "/summaries/brief-dec7-condo.svg"
},

{
  "date": "2026-12-06",
  "time": "07:00",
  "firstHand": false,
  "id": "valery-foreign-buyers-condo-supply-dec2026",
  "heat": 88,
  "tags": [
    "海外买家禁令",
    "新盘供应",
    "Condo转售"
  ],
  "title": "海外买家政策观察：C-42到参院三读阶段，新房豁免不能当作已生效",
  "source": "加拿大国会/财政部；Valery 12月1日研究 · 12月6日复核；示意图：Hot Radar",
  "summary": "12月6日核对国会官方页面：C-42于12月3日完成参议院二读，目前处于三读阶段，不能写成已获御准。财政部11月16日说明，拟将针对外国人购买现有住宅的禁令延至2029年1月1日，新住宅豁免另走规管程序；这些政策意向不等于新房购买资格已放开。Valery 12月1日研究按Red Bricks记录统计，截至12月1日Toronto市2026年Condo新盘开盘4个（2018年77个）；这是第三方项目记录口径，不应写成全年最终数字或官方供应总量。",
  "wendyNote": "海外客户的购买资格和税务成本须逐案核实，不能把拟议豁免作为推荐楼花或提前签约的依据，也不能凭开盘数量保证未来涨价。行动：带海外客户出价前，把身份、工签有效期、物业类别与现行豁免条件交律师确认，并另核税务；等待正式生效文本。",
  "points": [
    "12月3日完成参院二读，现三读阶段",
    "新住宅豁免仍须规管，不等于已生效",
    "项目记录：截至12月1日开盘4个"
  ],
  "url": "https://valery.ca/research/foreign-buyers-pre-construction-lessons-from-australia/",
  "image": "/summaries/brief-dec6-policy.svg"
},
{
  "date": "2026-12-06",
  "time": "07:00",
  "firstHand": false,
  "id": "pureproperty-toronto-dec2026-price-cuts",
  "heat": 78,
  "tags": [
    "降价潮",
    "多伦多成交",
    "2027展望"
  ],
  "title": "Toronto定价观察：第三方样本28%在售房源曾降价",
  "source": "PureProperty动态页面 · 12月6日读取，页面标注12月4日更新；示意图：Hot Radar",
  "summary": "12月6日读取PureProperty Toronto动态页面，当前版本标注12月4日更新：28%在售房源曾降价，这部分房源的中位降幅8.3%；过去12个月成交中73%低于首挂价，相关中位差幅3.2%。这是第三方基于MLS数据的自行统计，不是TRREB官方降价率。滚动页面的成交总数、在售数和更新时间在不同读取版本间略有差异，因此本次不以其作为固定官方总量，保留原ID更新口径说明。",
  "wendyNote": "降价比例说明卖家需要面对在售竞争，但不能把样本中位降幅当作每套房应砍的幅度。行动：对本周416活跃房源重新拉取同楼或同社区近期成交、首挂价与降价轨迹，再调整挂牌价或报价。",
  "points": [
    "第三方样本：28%在售房源曾降价",
    "降价房源中位降幅8.3%",
    "按同楼近期成交核价，不套统一折扣"
  ],
  "url": "https://www.pureproperty.ca/data/housing-market/toronto",
  "image": "/summaries/brief-dec6-pricing.svg"
},
{
  "date": "2026-12-06",
  "time": "07:00",
  "firstHand": false,
  "id": "homeleader-toronto-pos-dec06-2026",
  "heat": 55,
  "tags": [
    "法拍房",
    "多伦多",
    "拖欠信号"
  ],
  "title": "多伦多法拍在售71套，较30天前增18%，中位要价$699,900",
  "source": "HomeLeader自有挂牌追踪 · 12月6日复核；读取页面版本标注12月5日22:45；示意图：Hot Radar",
  "summary": "12月6日读取HomeLeader Toronto Power of Sale追踪页，版本标注12月5日22:45：在售71套，较30天前多11套（+18%）；近30天新增23套、售出8套、11套未售下架，中位要价$699,900。这是该公司按挂牌备注识别并去重的自有样本，不是TRREB官方违约或法院收楼总数；滚动页面更新时间及在市天数会随刷新变化，本条不将不同快照混写成固定统计。",
  "wendyNote": "该样本提示部分业主融资压力，不能证明整个市场出现抛售潮或每套法拍都有折扣。行动：如客户看中个别Power of Sale房源，先让律师审核附表、产权及交割条件，并核实贷款与维修预算，再报价。",
  "points": [
    "追踪样本在售71套，较30天前+18%",
    "中位要价$699,900，不是成交价",
    "挂牌备注样本，非官方违约总数"
  ],
  "url": "https://homeleaderrealty.com/power-of-sale-tracker/toronto/",
  "image": "/summaries/brief-dec6-pos.svg"
},
{
  "id": "gemini4-durable-cache-dec4-2026",
  "date": "2026-12-05",
  "time": "09:00",
  "source": "Google Gemini API官方更新 · 12月4日；示意图：Hot Radar",
  "firstHand": true,
  "tags": [
    "AI工具",
    "网站问答",
    "调用成本"
  ],
  "heat": 58,
  "title": "Gemini API更新：Gemini 4增加SSD隐式缓存，可评估地产FAQ调用成本",
  "summary": "Google 12月4日更新Gemini API：Gemini 4从内存淘汰的相同请求前缀可在加密SSD中尽力保留最多12小时，无额外缓存存储费；获批零数据保留例外的项目仍只用内存。缓存命中与实际节省并不保证，也不代表所有输入或整个AI服务免费。这是API能力，非消费者聊天订阅优惠。",
  "wendyNote": "若网站问答实际使用Gemini 4 API，重复的公开社区介绍、FAQ及工具说明可能复用缓存，减少重复输入费用。行动：先确认实际模型，用公开FAQ测试并比较缓存命中、总账单及保留要求，再决定是否采用。",
  "points": [
    "12月4日：Gemini 4缓存扩展至SSD",
    "尽力保留最多12小时，无额外存储费",
    "公开FAQ先测命中与实际总费用"
  ],
  "image": "/summaries/brief-dec5-gemini.svg",
  "url": "https://aistudio.google.com/docs/changelog#12-04-2026"
},
{
  "id": "vercel-drives-snapshots-dec4-2026",
  "date": "2026-12-05",
  "time": "09:00",
  "source": "Vercel官方Changelog · 12月4日；示意图：Hot Radar",
  "firstHand": true,
  "tags": [
    "网站技术",
    "内容恢复",
    "成本核查"
  ],
  "heat": 45,
  "title": "Vercel Drives新增命名快照：可保留内容检查点，需计入存储费用",
  "summary": "Vercel 12月4日发布Drives命名快照：保存Drive当时内容的只读副本，之后写入不会改变该副本；可挂载到多个Sandbox或分叉成新的可写Drive。功能面向Hobby、Pro和Enterprise，快照按实际使用容量持续收取Drive存储费直至删除。它仅覆盖相应Drive内容，不等于整个网站或数据库自动备份。",
  "wendyNote": "若日后用Vercel Drives存放社区资料或AI生成内容，可在批量编辑前保存检查点，降低内容误改后的恢复成本；尚未确认Wendy网站使用Drives。行动：请维护人员先核对实际存储架构及已有恢复机制，再评估此功能和存储费用，避免重复付费。",
  "points": [
    "12月4日：Drive可保存命名检查点",
    "只读副本可分叉，按容量计费",
    "先核对网站是否实际使用Drives"
  ],
  "image": "/summaries/brief-dec5-vercel.svg",
  "url": "https://vercel.com/changelog/vercel-drives-now-supports-named-snapshots"
},
{
  "date": "2026-12-05",
  "time": "07:00",
  "firstHand": false,
  "id": "valery-peak-to-trough-dec2026",
  "heat": 72,
  "tags": [
    "房价回调",
    "2022高点",
    "GTA"
  ],
  "title": "较2022年峰值：多伦多均价跌15.9%，基准价跌32.4%，Caledon跌38.3%",
  "source": "Valery Research × Starke Group · 12月4日",
  "summary": "Valery Research 11月25日报告（12月4日解读）：多伦多市平均售价较2022年峰值跌15.9%（$1,224,168→$1,029,877，约$19.4万），TRREB全区跌22.2%；但剔除成交结构影响的基准价显示多伦多跌32.4%，与郊区差距远小于均价所见。Caledon跌38.3%（约$68.7万）为70个地区之首，Brampton跌36.2%。",
  "wendyNote": "均价跌15.9%容易让人低估回调：看自家房子要用基准价与同类成交，Condo跌幅又比独立屋深。行动：给卖家定价只看近三个月同户型成交，别拿2022年买入价当锚；买家看郊区可重点比Brampton、Durham等回调三成以上的区域，但先算好月供再谈抄底。",
  "points": [
    "多伦多均价较峰值跌15.9%",
    "基准价跌32.4%更接近实情",
    "Caledon跌38.3%居安省之首"
  ],
  "url": "https://www.thestarkegroup.com/blog/how-far-below-the-2022-peak-are-toronto-home-prices-city-down-159-suburbs-down-more",
  "image": "/summaries/valery-peak-to-trough-dec2026.jpg"
},
{
  "date": "2026-12-05",
  "time": "07:00",
  "firstHand": false,
  "id": "reuters-boc-poll-dec2026",
  "heat": 97,
  "tags": [
    "央行议息",
    "利率预测",
    "房价展望"
  ],
  "title": "路透新调查：24/30经济学家预计12月9日加息；央行尚未决定",
  "source": "Reuters（Kitco转载）12月4日 · 12月5日复核；示意图：Hot Radar",
  "summary": "路透12月4日调查中，30位经济学家有24位预计加拿大央行12月9日加息25基点至2.75%；另一个问题的28位受访者中，15位预计2027年上半年至少再加一次。这是调查预测，并非已公布的央行决定。央行官网当前隔夜目标利率为2.50%，下一决定日期12月9日；政策利率不是贷款机构向客户提供的房贷利率。",
  "wendyNote": "新的调查共识会影响买家、续贷及浮息客户的预期，但不能据此承诺实际报价或月供走势。行动：让贷款顾问按客户实际合同利率和最新书面报价，比较利率不变与上升25基点的预算情景，并核对锁息期限；12月9日公告后再更新。",
  "points": [
    "24/30受访者预测12月加25基点",
    "现行政策利率2.50%，尚未决定",
    "房贷预算须使用客户实际报价"
  ],
  "url": "https://www.kitco.com/news/off-the-wire/2026-12-04/bank-canada-raise-interest-rates-december-9-and-again-next-year",
  "image": "/summaries/brief-dec5-boc.svg"
},
{
  "date": "2026-12-04",
  "time": "09:00",
  "firstHand": true,
  "id": "statcan-nov-jobs-dec4-2026",
  "heat": 94,
  "tags": [
    "就业实绩",
    "央行背景",
    "房贷预算"
  ],
  "title": "就业地方分项：Toronto CMA 11月估计减少21,200人，须注意抽样波动",
  "source": "Statistics Canada · 12月4日发布，12月5日核对月度表8；示意图：Hot Radar",
  "summary": "统计局12月4日发布11月劳动力调查：全国就业增加约24,000人，失业率6.4%；安省就业基本持平，失业率7.2%。季调月度表8显示Toronto CMA就业估计较10月减少21,200人、失业率由7.4%升至7.6%；月度就业变动的标准误为23,500人，不能凭单月估计认定趋势。CMA是统计都会区，不等同416市界；不要与表7的三个月移动平均数混用。",
  "wendyNote": "全国标题不能直接代表Toronto买家及租客收入状况，地方月度数据也有明显抽样不确定性。行动：买卖客户重新核对收入与融资预算；租赁申请按一致标准核实收入、资金及付款能力，成交或租金定价仍用本社区同类近期成交。",
  "points": [
    "Toronto CMA月度就业估计−21,200",
    "失业率7.6%；CMA不等于416",
    "变动标准误23,500，单月须审慎"
  ],
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261204/t008a-eng.htm",
  "image": "/summaries/brief-dec5-jobs.svg"
},
{
  "date": "2026-12-04",
  "time": "09:00",
  "firstHand": true,
  "id": "mai-transcribe25-dec3-2026",
  "heat": 52,
  "tags": [
    "AI工具",
    "会议记录",
    "语音转写"
  ],
  "title": "AI转写新选项：MAI-Transcribe-2.5接入Vercel AI Gateway",
  "source": "Vercel官方 · 12月3日更新",
  "summary": "Vercel于12月3日宣布Microsoft AI的MAI-Transcribe-2.5可经AI Gateway转写已录制音频，支持65种语言、区分多名说话者，并支持每次请求自定义关键词。录音转写与实时流式转写是不同能力；速度及准确度宣传属于厂商测试结果，不能等同于地产金额、地址和条款必然准确。",
  "wendyNote": "可评估用于看房反馈口述、会议纪要或视频字幕初稿，减少人工整理时间。行动：先用获授权、无客户敏感信息的短录音测试，并提供街道名和地产术语词表；逐项复核金额、日期、说话者归属，再形成客户可用版本。本次仅报道，不上传客户录音或改现有服务。",
  "points": [
    "12月3日新增录音转写模型",
    "65种语言，可区分说话者",
    "地产地址、金额及日期须复核"
  ],
  "url": "https://vercel.com/changelog/mai-transcribe-2-5-now-available-on-ai-gateway",
  "image": "/summaries/mai-transcribe25-dec3-2026.svg"
},
{
  "date": "2026-12-04",
  "time": "09:00",
  "firstHand": true,
  "id": "vercel-cdn-cache-bypass-dec3-2026",
  "heat": 46,
  "tags": [
    "网站技术",
    "分享预览",
    "缓存"
  ],
  "title": "网站技术：Vercel新增按请求及缓存响应判断的缓存绕过规则",
  "source": "Vercel官方 · 12月3日更新",
  "summary": "Vercel于12月3日推出框架用afterCacheBypass规则，可按请求与缓存响应头决定是否绕过缓存。官方示例用于缓存页面缺少完整head元数据时，为Bingbot及部分分享机器人返回完整响应；规则仅适用于预渲染页面，Next.js 16.5首先采用。它不会自动把静态新闻改为数据库更新，也不是所有旧内容问题的解决方案。",
  "wendyNote": "对地产文章及房源分享，标题和预览图是否完整会影响点击体验；能否受益取决于实际框架和版本。行动：先检查一篇Insights或Hot Radar链接在常用分享平台上的标题、预览图及最新日期，再由维护方评估适用性。本轮不升级框架、不改缓存或访问设置。",
  "points": [
    "12月3日框架缓存能力更新",
    "针对预渲染页面及元数据场景",
    "先验证分享预览与实际版本"
  ],
  "url": "https://vercel.com/changelog/vercel-cdn-adds-cache-bypass-rules-for-frameworks",
  "image": "/summaries/vercel-cdn-cache-bypass-dec3-2026.svg"
},
{
  "date": "2026-12-04",
  "time": "07:00",
  "firstHand": true,
  "id": "cmhc-newbuild-affordability-dec2026",
  "heat": 74,
  "tags": [
    "CMHC",
    "新建房负担力",
    "多伦多"
  ],
  "title": "CMHC新分析：Toronto新建住房仍难负担，须区分收入情景",
  "source": "CMHC · 12月3日新分析",
  "summary": "CMHC于12月3日发布基于2025年住房成本与17个行业平均收入的六大都会区分析。Toronto单一行业平均收入者对新建产权房选择极少；双收入示例的可负担产权类型仍主要限于叠拼与较低价排屋。双收入情景是一个行业平均收入加上都会区总体平均收入，不代表所有双薪家庭；这是新研究、旧年度数据，不是今天所有家庭的贷款资格或最新租金。",
  "wendyNote": "新建与二手市场的负担能力不可混用，行业平均收入也不能替代客户真实财务情况。行动：为首购或租赁客户分别列出新建与二手、月供或租金、管理费/地税和必要生活支出，再交贷款顾问或客户核对预算，不以研究结论直接断言其买不起或租不起。",
  "points": [
    "12月3日新分析，数据为2025年",
    "Toronto单薪平均收入选择少",
    "双薪为指定示例，非每户结论"
  ],
  "url": "https://www.newswire.ca/news-releases/access-to-newly-built-housing-varies-widely-across-canada-s-six-largest-metropolitan-areas-834154834.html",
  "image": "/summaries/cmhc-newbuild-affordability-dec2026-verified.svg"
},
{
  "date": "2026-12-04",
  "time": "07:00",
  "firstHand": false,
  "id": "td-final-hike-dec2026",
  "heat": 72,
  "tags": [
    "央行议息",
    "利率",
    "TD预测"
  ],
  "title": "TD：12月加至2.75%将是本轮最后一次加息，随后暂停",
  "source": "TD Securities · 12月3日",
  "summary": "TD Securities 12月3日预计央行12月9日再加息25基点至2.75%，到达中性利率区间中点后结束本轮紧缩，2027年按兵不动；但通胀上行风险偏高，2027年6月行长换届增加不确定性。C.D. Howe智库货币政策小组同日6比3投票支持加息至2.75%，对之后是否再加存在分歧。11月就业数据已于12月4日08:30公布，实际结果见当日统计局独立条目；本条记录的是12月3日预测，不是央行决定。",
  "wendyNote": "本条为12月3日预测快照。12月4日就业报告已发布，旧预告已兑现，不将该预测解释为报告发布后的新观点。行动：浮动利率及续贷客户仍按实际合同核对月供与锁息期限，12月9日09:45公告后再据实更新，政策利率不同于银行房贷报价。",
  "points": [
    "12月3日TD预测，非央行决定",
    "12月4日就业已公布，见新条目",
    "12月9日09:45议息待公布"
  ],
  "url": "https://www.fxstreet.com/news/bank-of-canada-final-hike-to-275-expected-in-december-td-securities-202612031600",
  "image": "/summaries/td-final-hike-dec2026.jpg"
},
{
  "date": "2026-12-04",
  "time": "07:00",
  "firstHand": true,
  "id": "toronto-transit-zoning-draft-dec2026",
  "heat": 62,
  "tags": [
    "Toronto 416",
    "交通站点",
    "分区草案"
  ],
  "title": "Toronto站区草案地图已可查：12月7日线上说明会",
  "source": "Toronto市府 · 12月3日更新",
  "summary": "市府120个交通站区项目页现已提供分区附例草案、地图及拟议Official Plan Amendment供查阅。下一场全市线上说明会为12月7日18:30–20:30，另有2027年1月11日场次。相较12月2日媒体预告，增量是可以查具体草案和地图；省级已批准政策与尚待落实的市级分区文本不同，不是所有站区地块均可直接建同样层数。",
  "wendyNote": "416站点附近买卖和出租投资客户现在可以先查地址对应图层，但必须将文本、地块条件、叠加限制与现行zoning一起读。行动：为客户关注的地块整理地址、站区地图编号及具体问题，参加12月7日说明会前核对；草案未最终确定前不把拟议开发潜力作为售价或收益保证。",
  "points": [
    "草案文本、地图及OPA已可查",
    "12月7日18:30–20:30线上说明会",
    "逐地块核对，尚非全面生效"
  ],
  "url": "https://www.toronto.ca/city-government/planning-development/planning-studies-initiatives/zoning-for-major-transit-station-areas/",
  "image": "/summaries/toronto-transit-zoning-draft-dec2026-verified.svg"
},
{
  "date": "2026-12-03",
  "time": "08:55",
  "firstHand": true,
  "id": "toronto-transit-zoning-dec2-2026-proposal",
  "heat": 76,
  "tags": [
    "Toronto 416",
    "交通站点",
    "拟议分区"
  ],
  "title": "Toronto拟调整120个交通站点周边分区，尚非全面生效的新建权",
  "source": "Toronto市府 · 12月2日媒体公告",
  "summary": "市府12月2日公告，拟在120个Major Transit Station Areas/Protected Major Transit Station Areas周边调整zoning，允许更多六户住宅、小型公寓及更高密度，并安排12月3日09:00–10:00媒体说明会。25个MTSA和95个PMTSA的相关省级Official Plan批准在2025年已发生；这次是为落实政策而提出的市级分区调整，不代表所有地块已自动获得相同建设权限。",
  "wendyNote": "416交通站点附近的买家、业主和小型投资客可关注长期用途与供应变化，但可建层数/户数必须按具体地址、站区范围及最终附例核查。行动：给关注地块标注现行zoning、站区和提案状态，待正式文本与通过情况明确后再更新开发潜力，暂不把拟议权限计入收益承诺。",
  "points": [
    "拟覆盖120个站点周边区域",
    "更多六户住宅、小型公寓和密度",
    "提案与现行地块权限须区分"
  ],
  "url": "https://www.toronto.ca/news/city-of-toronto-briefing-on-zoning-bylaw-updates-to-support-housing-near-transit/",
  "image": "/summaries/toronto-transit-zoning-dec2-2026-proposal.svg"
},
{
  "date": "2026-12-03",
  "time": "08:55",
  "firstHand": true,
  "id": "gemini4-live-dec2-2026",
  "heat": 58,
  "tags": [
    "AI工具",
    "双语沟通",
    "语音助理"
  ],
  "title": "Google发布Gemini 4 Live：可评估双语接待与实时翻译",
  "source": "Google官方 · 12月2日发布",
  "summary": "Google于12月2日发布Gemini 4 Live及Gemini 4 Live Translate，称新版降低实时语音等待时间，翻译覆盖70多种语言，并向开发者提供2,000多种预设声音。功能在Gemini应用、Google Translate、Meet和开发平台分批推出，具体可用性取决于产品、资格和推出进度；自定义声音复制另有Tier 3及同意验证要求，不等于普通账户已可用。",
  "wendyNote": "可评估英文看房问答、中文客户接待和Amy语音体验，但翻译流畅不代表金额、日期或合同含义准确。行动：用虚构的租金、入住日期及停车条件做一段中英双语预约测试，逐项核对数字与遗漏，再决定是否值得接入；本次不调整现有Amy或订阅。",
  "points": [
    "12月2日发布；分批推出",
    "实时翻译70多种语言",
    "先测试地产金额、日期与术语"
  ],
  "url": "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-4-live-gemini-4-live-translate/",
  "image": "/summaries/gemini4-live-dec2-2026.svg"
},
{
  "date": "2026-12-03",
  "time": "08:55",
  "firstHand": true,
  "id": "google-ai-search-guide-dec2-2026",
  "heat": 54,
  "tags": [
    "网站获客",
    "AI搜索",
    "内容分析"
  ],
  "title": "Google更新AI搜索指南：用真实点击判断Insights内容价值",
  "source": "Google Search Central · 12月2日文档更新",
  "summary": "Google于12月2日将旧AI features页面整合进AI optimization guide，补充内容控制、出处链接及网站分析指引。新版指南强调原创经验与基础SEO，并建议用Search Console看AI搜索的点击、CTR及主题表现；相关新增报告于12月1日宣布，部分Insights查询分组先向全球部分站点逐步推出，不能假定每个账户立即可见。",
  "wendyNote": "对Wendy’s Insights，更有价值的是带本地经验的社区、租务及成交解读，以及能否产生咨询；不是只增加通用AI文章。行动：在可访问的Search Console报告中记录最近28天重要文章的展示、点击及咨询线索，选一篇有曝光但点击弱的文章改善标题、日期和原始来源，再比较变化；不将展示量视作客户数。",
  "points": [
    "12月2日整合AI搜索指南",
    "原创本地经验及基础SEO仍重要",
    "按点击、CTR与咨询评估内容"
  ],
  "url": "https://developers.google.com/search/docs/fundamentals/ai-optimization-guide",
  "image": "/summaries/google-ai-search-guide-dec2-2026.svg"
},
{
  "date": "2026-12-03",
  "time": "07:00",
  "firstHand": true,
  "id": "trreb-nov2026-market-watch",
  "heat": 85,
  "tags": [
    "TRREB月报",
    "GTA成交",
    "房价"
  ],
  "source": "TRREB Market Watch · 12月3日发布",
  "title": "TRREB十一月月报：GTA成交4,471套，均价$991,853",
  "summary": "12月3日复核TRREB官方11月Market Watch页面：GTA成交4,471套，同比下降9.9%；新挂牌10,207套，同比下降8.4%。平均成交价$991,853，同比下降4.6%；MLS HPI综合基准指数同比下降4.4%。季调成交、新挂牌及两项价格指标较10月均回落。平均成交价与HPI是不同口径，不能直接当成单套物业价格变动。 官方PDF首页另列416 Condo Apartment成交780套、平均成交价$650,092；这不是全GTA Condo价格或12个月中位数。",
  "wendyNote": "买家仍可用近期可比成交支持议价，卖家需重新审视定价；全国或GTA平均不能直接套到416某栋Condo、独立屋或学区。行动：为本周活跃买卖客户更新同楼或同社区、同房型的最近成交、在售竞争及持有成本，再调整出价/挂牌建议；不把加息与成交变化写成已证实的单一因果。",
  "points": [
    "11月成交4,471套：同比-9.9%",
    "平均成交价$991,853：同比-4.6%",
    "416 Condo：780套，均价$650,092"
  ],
  "url": "https://trreb.ca/market-data/market-watch/",
  "image": "/summaries/trreb-nov2026-market-watch-verified.svg"
},
{
  "date": "2026-12-03",
  "time": "07:00",
  "firstHand": false,
  "id": "dec-hike-odds-dec03-2026",
  "heat": 72,
  "tags": [
    "央行议息",
    "利率",
    "加息概率"
  ],
  "source": "bips 12月议息预测追踪 · 12月3日",
  "title": "加息押注升至95%：CIBC改口押12月加息，就业数据成最后考验",
  "summary": "bips 12月3日追踪：Polymarket对12月9日加息的报价升至95%（12月2日为90%），Kalshi升至92%（87%）；按兵不动仅5%与7%。CIBC首席经济学家Shenfeld在Macklem 12月1日讲话后改口，称讲话“指向12月加息”，原预期为明年1月；FinChiefs汇总的5家研究机构全部押加息、0家押按兵不动。三季度GDP年化2.2%超预期后，LSEG数据显示市场定价加息概率约84%。政策利率现为2.50%，12月4日就业数据是议息前最后一个关键数据，下次公告为12月9日09:45。",
  "wendyNote": "预测市场与大行研究几乎一边倒押加息，但bips页面经济学家栏仍是10月旧表态、3人押按兵不动，分歧并未消失。12月4日就业数据可能再翻盘，浮动利率与续贷客户仍按两种情景准备，月供以贷款合同与银行报价为准。",
  "points": [
    "12月3日：95% / 92%",
    "CIBC改口押12月加息",
    "12月4日就业数据待公布"
  ],
  "url": "https://bips.ca/resources/bank-of-canada-forecasting",
  "image": "/summaries/dec-hike-odds-dec03-2026.jpg"
},
{
  "date": "2026-12-03",
  "time": "07:00",
  "firstHand": false,
  "id": "wowa-mortgage-rates-dec02-2026",
  "heat": 56,
  "tags": [
    "房贷利率",
    "固定利率",
    "WOWA"
  ],
  "source": "WOWA 加拿大房贷利率 · 12月2日更新",
  "title": "短期房贷报价更新：WOWA一年期固定受保贷款最低4.79%",
  "summary": "WOWA页面标注12月2日12:17 ET更新，其分期限摘要显示一年期固定受保房贷最低4.79%，较30天前高70基点、较7天前高60基点。这里是比价平台所收集的特定资格报价，不是所有贷款方的保证最低价，也不适用于所有首付、出租房、续贷或再融资。页面另有动态卡片与摘要报价差异，本条不将其合并为统一五年期最低价。",
  "wendyNote": "选一年短期固定的客户不能假定短期一定更便宜；政策利率与贷款方房贷报价不同，固定房贷也受债市、银行定价与预期影响。行动：让贷款顾问按客户保险资格、用途、摊还期及罚金条款提供同日书面报价并确认锁息期限。12月9日央行决定尚未公布，今天不预测锁定时点或保证未来报价方向。",
  "points": [
    "12月2日12:17 ET报价快照",
    "一年期固定受保：4.79%",
    "30天+70基点；须核实资格"
  ],
  "url": "https://wowa.ca/mortgage-rates",
  "image": "/summaries/wowa-mortgage-rates-dec02-2026-verified.svg"
},
{
  "date": "2026-12-03",
  "time": "07:00",
  "firstHand": false,
  "id": "homeh-toronto-condo-nov2026",
  "heat": 58,
  "tags": [
    "多伦多Condo",
    "成交价",
    "中位价"
  ],
  "source": "HOMEH 多伦多Condo成交 · 截至11月",
  "title": "多伦多市Condo中位成交价$564,628，12个月跌7.7%",
  "summary": "HOMEH按TRREB MLS成交统计：截至11月的12个月，多伦多市10,546套Condo成交，中位价$564,628、同比跌7.7%，平均32天成交、每平方英尺$757。目前在售4,613套，中位要价$574,900；按户型，一房中位要价$475,000、两房$580,000。这是多伦多市（416）口径，与TRREB全GTA基准价$524,100口径不同。",
  "wendyNote": "市中心Condo中位成交价一年跌了7.7%，但32天就能成交，说明定价合理的盘仍走得动。在售4,613套、中位要价$574,900，只比成交中位高约1.8%，议价空间已收窄；买家重点看同楼近期成交价，卖家别按要价定预期。",
  "points": [
    "中位价$564,628",
    "12个月跌7.7%",
    "平均32天成交"
  ],
  "url": "https://homeh.com/on/toronto/condos-for-sale",
  "image": "/summaries/homeh-toronto-condo-nov2026.jpg"
},
{
  "date": "2026-12-02",
  "time": "08:25",
  "firstHand": true,
  "id": "ltb-audit-dec1-2026",
  "heat": 88,
  "tags": [
    "租务政策",
    "LTB审计",
    "风险预算"
  ],
  "source": "安省审计长办公室12月1日原始新闻稿及Tribunals Ontario回应",
  "title": "LTB审计：案件处理有改善，仍不能承诺收租或腾空日期",
  "summary": "12月1日审计长办公室发布：LTB在2026年8月约有35,000宗活跃案件，未达到夏季30,000宗目标；平均结案时间由2023/24年度7.8个月降至2025/26年度5.3个月。欠租驱逐类房东案件平均3.6个月，租客案件超过14个月，均为历史统计而非个案保证。同日Tribunals Ontario表示当前活跃案件已低于32,000宗，统计时点不同。",
  "wendyNote": "这是运营审计与回应，不是新租务立法，也不能将整体结案均值解释为排期或执行期限。行动：有欠租或带租约出售的客户，整理租金台账、送达证明和程序文件，由持牌法律专业人士确认个案程序；现金流及交割预算预留缓冲，不保证某日收回房屋。",
  "points": [
    "12月1日审计与官方回应",
    "整体结案均值降至5.3个月",
    "历史平均不保证个案期限"
  ],
  "url": "https://www.newswire.ca/fr/news-releases/ontario-auditor-general-tables-2026-annual-report-834192021.html",
  "image": "/summaries/ltb-audit-dec1-2026.svg"
},
{
  "date": "2026-12-02",
  "time": "08:25",
  "firstHand": true,
  "id": "evans-arnold-mzo-dec1-2026-proposal",
  "heat": 73,
  "tags": [
    "Etobicoke",
    "住房供应",
    "征询提案"
  ],
  "source": "Ontario Environmental Registry · ERO 026-1231，12月1日",
  "title": "Etobicoke新征询：Evans/Arnold拟建约4,500户，尚未获批",
  "summary": "安省12月1日就Habitat for Humanity GTA提出的MZO请求开放征询，涉及340–364 Evans Avenue及12–16 Arnold Street。提案为6栋12至42层建筑、约4,483至4,623户，拟含1,171户可负担住房及至少1,520户专建出租住房。意见期至12月31日23:59。现阶段为请求/提案，不是已发出的MZO或已批准开工。",
  "wendyNote": "可纳入South Etobicoke社区资料和长期供应观察，但不能当成短期可交付房源或附近价格上涨保证。行动：为关注Kipling/Evans一带的客户标注项目位置、提案状态及征询期限，待省府决定和后续审批再更新预计供应。",
  "points": [
    "12月1日开放；12月31日截止",
    "拟约4,500户，含可负担及出租",
    "MZO请求征询中，未批准"
  ],
  "url": "https://ero.ontario.ca/notice/026-1231",
  "image": "/summaries/evans-arnold-mzo-dec1-2026-proposal.svg"
},
{
  "date": "2026-12-02",
  "time": "08:25",
  "firstHand": true,
  "id": "vercel-byok-fallback-dec1-2026",
  "heat": 48,
  "tags": [
    "AI工具",
    "网站技术",
    "调用可靠性"
  ],
  "source": "Vercel官方 · 12月1日更新",
  "title": "AI网站新功能：Vercel可让备用请求只使用自有供应商密钥",
  "summary": "Vercel于12月1日宣布，AI Gateway自带供应商密钥（BYOK）的团队可关闭Vercel密钥回退，仅以自有密钥尝试其他提供商或配置的备用模型；全部失败时请求失败。此模式需已购积分及正余额，自有密钥/私有模型成功请求收取每1,000次0.20美元；关闭该回退后Gateway网页搜索等工具不可用。",
  "wendyNote": "若网站AI问答实际使用AI Gateway，功能有助于明确备用请求的供应商账户与费用归属，但需权衡可用性和网页搜索能力。行动：先让维护方画清当前模型、备用路径和计费账户，以虚构客户问题做故障测试，再决定是否适用；本次只报道，不改凭证、配置或访问设置。",
  "points": [
    "12月1日新功能",
    "备用请求可限于自有密钥",
    "需评估费用、失败与搜索限制"
  ],
  "url": "https://vercel.com/changelog/byok-teams-on-ai-gateway-can-now-use-their-own-keys-for-fallback",
  "image": "/summaries/vercel-byok-fallback-dec1-2026.svg"
},
{
  "date": "2026-12-02",
  "time": "07:00",
  "firstHand": false,
  "id": "dec-hike-odds-dec02-2026",
  "heat": 70,
  "tags": [
    "央行议息",
    "利率",
    "加息概率"
  ],
  "source": "bips 12月议息预测追踪 · 12月2日",
  "title": "12月议息预期更新：加息押注仍约九成，经济学家多押按兵不动",
  "summary": "12月2日复核bips追踪页：Polymarket对12月9日加息的报价概率为90%，Kalshi为87%；12月1日为89%与88%，一日内变动不大。4位已表态经济学家中1人押加息、3人押按兵不动，CIBC与TD均预计12月不动、明年一季度再加。央行官方当前政策利率仍为2.50%，下一次公告为12月9日09:45。",
  "wendyNote": "预测市场与经济学家的分歧正是关键：九成押注不等于央行决定，12月4日就业数据后概率还可能大幅摆动。浮动利率与续贷客户按两种情景准备，月供以贷款合同与银行报价为准。",
  "points": [
    "12月2日：90% / 87%",
    "政策利率仍为2.50%",
    "12月9日09:45公告待公布"
  ],
  "url": "https://bips.ca/resources/bank-of-canada-forecasting",
  "image": "/summaries/dec-hike-odds-dec02-2026.jpg"
},
{
  "date": "2026-12-02",
  "time": "07:00",
  "firstHand": false,
  "id": "lendinghub-bank-forecasts-dec2026",
  "heat": 66,
  "tags": [
    "房贷利率",
    "大行预测",
    "政策利率"
  ],
  "source": "LendingHub 五大行预测汇总 · 11月更新",
  "title": "五大行预测：明年中前再加息1–3次，政策利率峰值2.75%–3.25%",
  "summary": "LendingHub汇总11月更新的五大行预测：RBC与丰业银行预计12月9日加息至2.75%，道明与Desjardins预计在2027年初；五家均预计明年中前至少再加一次，峰值在2.75%至3.25%之间。当前市场水平：大行prime为4.70%，五年固定最低约4.34%、六大行均值5.17%，五年国债收益率3.53%（11月16日）。LendingHub测算：政策利率每上调25基点，50万加元25年期浮动按揭月供约增加67至71加元。",
  "wendyNote": "大行对12月是否加息本身就有分歧，峰值区间也宽达半个点，预测应按区间理解、不要当成承诺。续贷客户比较固定与浮动的实际报价与罚金条款，浮动客户按prime升至4.95%的一档情景测算月供缓冲。",
  "points": [
    "明年中前再加1–3次",
    "峰值料2.75%–3.25%",
    "五年固定最低4.34%"
  ],
  "url": "https://lendinghub.ca/blog/canada-mortgage-rate-forecast-2026-2030",
  "image": "/summaries/lendinghub-bank-forecasts-dec2026.jpg"
},
{
  "date": "2026-12-02",
  "time": "07:00",
  "firstHand": false,
  "id": "homeleader-gta-pos-dec02-2026",
  "heat": 60,
  "tags": [
    "法拍挂牌",
    "GTA",
    "断供压力"
  ],
  "source": "HomeLeader Realty 法拍追踪 · 12月2日",
  "title": "GTA法拍在售189套，11月新增53套、售出29套",
  "summary": "HomeLeader 12月2日追踪：GTA在售法拍房189套，较30天前多4套（+2%）；近30天新增46套（之前30天为51套），售出30套；中位要价$839,900，中位在市78天，61套已降价、中位降幅6.3%。11月全月：月末在售194套，新增53套、售出29套；多伦多70套、Peel 48套、Durham 33套、York 28套、Halton 10套。这是经纪公司按公开挂牌备注识别的样本，不是TRREB官方法拍统计，也不等于违约或法院收楼总数。",
  "wendyNote": "法拍存量仍在高位徘徊但新增已放缓，11月新增53套、售出29套，净增有限。绝对量仍小：189套放在GTA逾2.2万套在售里不到1%。这类房源多按现状出售，买家要预留验房与资金缓冲，别把它当成抄底信号。",
  "points": [
    "在售189套月增2%",
    "近30天新增46套",
    "中位要价$839,900"
  ],
  "url": "https://homeleaderrealty.com/power-of-sale-tracker",
  "image": "/summaries/homeleader-gta-pos-dec02-2026.jpg"
},
{
  "date": "2026-12-02",
  "time": "07:00",
  "firstHand": false,
  "id": "summitly-toronto-rent-nov2026-monthly",
  "heat": 55,
  "tags": [
    "多伦多租金",
    "租赁市场",
    "MLS租约"
  ],
  "source": "Summitly 多伦多租金报告 · 12月1日更新",
  "title": "11月多伦多租出7,054宗，中位租金$2,500较10月回落$50",
  "summary": "Summitly 12月1日更新：按TRREB MLS已签租约，11月多伦多租出7,054宗，中位租金$2,500，较10月的$2,550回落$50、宗数较10月的5,709宗明显回升；去年11月为$2,500、4,504宗。过去12个月中位租金$2,500，一房$2,300、两房$2,900；Condo公寓中位$2,450。这是第三方整理的已签租约样本，非TRREB官方月报，也不是挂牌要价。",
  "wendyNote": "这是第三方整理的已签租约样本，不能与昨天的挂牌要价快照直接混用；整体中位数变化也受房型组合影响，不足以断言所有单位租金下跌。行动：给416出租房源重新筛选同楼或同社区、相似面积与停车条件的近期已租案例，不直接以全市$2,500为单套定价。",
  "points": [
    "11月已签租约7,054宗",
    "单月中位租金$2,500",
    "较10月$2,550低$50"
  ],
  "url": "https://www.summitly.ca/on/toronto/average-rent",
  "image": "/summaries/summitly-toronto-rent-nov2026-monthly-verified.svg"
},
{
  "date": "2026-12-01",
  "time": "09:05",
  "firstHand": true,
  "id": "ontario-2027-rent-guideline-dec1-watch",
  "heat": 64,
  "tags": [
    "租务政策",
    "2027预算",
    "年末观察"
  ],
  "source": "Ontario官方既定2027规则 · 12月7日年末观察；示意图：Hot Radar",
  "title": "年末租务观察：2027年受管制租金指引为1.9%，须预留通知期",
  "summary": "安省官方Residential rent increases页面列明2027年租金涨幅指引为1.9%。这是已公布的2027年度规则，不是12月1日新立法。多数受管制租约在未获LTB超指引批准等例外时适用；通常须距上次涨租或起租满12个月，并至少提前90日以正确表格通知。2018年11月15日后首次供住宅使用的合资格单位等存在豁免。",
  "wendyNote": "新年不代表所有租约可自动涨租。行动：现在建立2027年租约清单，逐套核实是否受管制、上次涨租时间、拟生效日期和实际送达方式；邮寄等送达须另留规则要求的时间。不要把今天解释成所有房东共同的通知截止日。",
  "points": [
    "2027年度指引：1.9%",
    "通常12个月间隔、90日通知",
    "逐套核实管制与送达规则"
  ],
  "url": "https://www.ontario.ca/page/residential-rent-increases",
  "image": "/summaries/brief-dec7-policy.svg"
},
{
  "date": "2026-12-01",
  "time": "09:05",
  "firstHand": true,
  "id": "vercel-firewall-cli-nov30-2026",
  "heat": 48,
  "tags": [
    "AI工具",
    "网站技术",
    "流量诊断"
  ],
  "source": "Vercel官方 · 11月30日更新",
  "title": "Vercel新功能：AI代理可协助查防火墙流量与机器人活动",
  "summary": "Vercel于11月30日宣布CLI可供代理检查Firewall配置、近期流量、警报和机器人活动，支持结构化JSON输出；亦可草拟管理规则。变更先成为草稿，须审阅后发布；部分能力受套餐条件限制。",
  "wendyNote": "地产网站若突然出现被拒请求增加，可让维护人员核对机器人流量或潜在误拦，协助定位咨询入口问题；防火墙数据不等于真实客户访问或转化。行动：先只读检查流量与表单漏斗，评估是否适用；本次仅报道功能，不修改防火墙、访问或凭证设置。",
  "points": [
    "11月30日新功能",
    "AI辅助查流量、警报与机器人",
    "先只读诊断，变更需审阅"
  ],
  "url": "https://vercel.com/changelog/agents-can-now-investigate-and-manage-vercel-firewall-from-the-cli",
  "image": "/summaries/vercel-firewall-cli-nov30-2026.svg"
},
{
  "id": "dec-hike-odds-dec01-2026",
  "date": "2026-12-01",
  "time": "09:05",
  "source": "bips 12月议息预测追踪 · 12月1日",
  "firstHand": false,
  "tags": [
    "央行议息",
    "利率",
    "加息概率"
  ],
  "heat": 72,
  "points": [
    "12月1日上午：89% / 88%",
    "央行政策利率仍为2.50%",
    "12月9日09:45公告待公布"
  ],
  "image": "/summaries/dec-hike-odds-dec01-2026-verified.svg",
  "title": "12月议息预期更新：预测市场加息押注约九成，尚非央行决定",
  "summary": "12月1日上午复核bips追踪页：Polymarket对12月9日加息的报价概率为89%，Kalshi为88%；早前入库的90%为当时快照，盘中数值会波动。这些是第三方汇总的预测市场报价，不是央行决定或经济学家共识。央行官方当前政策利率仍为2.50%，下一次公告为12月9日09:45。",
  "wendyNote": "续贷及浮动利率客户应准备利率不变和上调25基点两种情景，而不是按预测概率承诺结果。行动：让贷款顾问按实际贷款余额、摊还期和合同复核月供及锁息期限。政策利率、银行prime和客户实际房贷报价不同；本条不沿用未经央行确认的未来prime或统一月供估算。GDP原始数据请见11月30日统计局条目。",
  "url": "https://bips.ca/resources/bank-of-canada-forecasting"
},
{
  "id": "homeleader-toronto-pos-dec2026",
  "date": "2026-12-01",
  "time": "07:00",
  "source": "HomeLeader Realty 法拍追踪 · 12月1日",
  "firstHand": false,
  "tags": [
    "法拍挂牌",
    "多伦多",
    "断供压力"
  ],
  "heat": 65,
  "points": [
    "在售70套月增21%",
    "近30天新增21套",
    "中位要价$688,900"
  ],
  "image": "/summaries/homeleader-toronto-pos-dec2026-verified.svg",
  "title": "多伦多法拍在售70套，一个月增21%，中位要价$688,900",
  "summary": "HomeLeader 12月1日追踪：多伦多在售法拍房70套，较30天前多12套（+21%）；近30天新增21套（之前30天为17套），售出9套；中位要价$688,900，中位在市76天，16套已降价、中位降幅7.4%。GTA五区在售合计194套，多伦多占70套、Peel 49套、Durham 34套。 这是经纪公司按公开挂牌备注识别的样本，不是TRREB官方法拍统计，也不等于违约或法院收楼总数。",
  "wendyNote": "法拍在售量一个月涨两成，但绝对量仍小——70套放在多伦多近9,000套在售里不到1%。这类房源多按现状出售、交割条款偏贷款方，买家要预留验房与资金缓冲；有议价空间，但别把它当成抄底信号。",
  "url": "https://homeleaderrealty.com/power-of-sale-tracker/toronto/"
},
{
  "id": "rem-record-slow-2026-nov2026",
  "date": "2026-12-01",
  "time": "07:00",
  "source": "Real Estate Magazine 11月27日月度拆解",
  "firstHand": false,
  "tags": [
    "GTA销量",
    "年度回顾",
    "镇屋"
  ],
  "heat": 62,
  "points": [
    "11月前三周销量-13.4%",
    "2026年或成年销量最低",
    "77%新镇屋低于同类二手"
  ],
  "image": "/summaries/rem-record-slow-2026-nov2026.jpg",
  "title": "11月前三周GTA销量跌13.4%，2026年或成年销量最低年份",
  "summary": "Real Estate Magazine 11月27日月度拆解（Daniel Foch）：GTA 11月前三周销量同比跌13.4%，2026年预计成为有纪录以来销量最慢的一年；同期约77%的新建镇屋售价低于同类二手房。银行与开发商正呼吁渥太华出面担保Condo建设贷款，以防新盘断供潮。",
  "wendyNote": "年销量垫底的年份里，买家议价空间仍在，但要分清“量跌”与“价跌”：镇屋新盘七成七比二手便宜，说明开发商在让价清货。想捡新盘的买家重点看开发商资金与交楼能力，别只盯折扣。",
  "url": "https://realestatemagazine.ca/the-canadian-real-estate-november-2026-market-breakdown/"
},
{
  "id": "nestabode-gta-rent-dec2026",
  "date": "2026-12-01",
  "time": "07:00",
  "source": "NestAbode · 12月1日挂牌快照，12月7日复核并合并重复条目",
  "firstHand": false,
  "tags": [
    "租金",
    "租赁市场",
    "GTA"
  ],
  "heat": 55,
  "points": [
    "在租14,180套中位$2,550",
    "一房$1,999微跌0.1%",
    "两房$2,475跌1.0%"
  ],
  "image": "/summaries/nestabode-gta-rent-dec2026-verified.svg",
  "title": "12月GTA租金快照：中位要价$2,550，一房$1,999、两房$2,475",
  "summary": "NestAbode 12月1日快照（TRREB MLS挂牌租金）：GTA在租14,180套，中位要价$2,550/月；一房中位$1,999（环比-0.1%）、两房$2,475（环比-1.0%）、单间$1,800；Condo一房$2,250、两房$2,650。多伦多在租7,715套，Condo一房$2,300、两房$2,700。这是挂牌要价，非最终成交租金。",
  "wendyNote": "这是MLS挂牌要价快照，不是最终租金或全市场空置率。多伦多Condo与GTA全部房型不可混用，不能直接用GTA一房$1,999为Toronto Condo定价。行动：为Scarborough、North York及Downtown房源分别筛选同楼、同房型、相似面积及停车条件的实际租约，再评估报价与空置成本。 本次沿用原12月1日ID和日期，合并12月7日重复收录；无新租金数据。",
  "url": "https://nestabode.com/rent-report/"
},
{
  "id": "valery-power-of-sale-nov2026",
  "date": "2026-11-30",
  "time": "07:00",
  "source": "Valery Research 11月24日报告（TRREB MLS数据）",
  "firstHand": false,
  "tags": [
    "法拍挂牌",
    "断供压力",
    "GTA"
  ],
  "heat": 72,
  "points": [
    "今年法拍挂牌1,586套",
    "2010年以来最高",
    "占新挂牌1.08%创新高"
  ],
  "image": "/summaries/valery-power-of-sale-nov2026.jpg",
  "title": "GTA法拍挂牌今年已达1,586套：2010年以来最多，占新挂牌1.08%",
  "summary": "Valery Research 11月24日报告：2026年截至11月22日，GTA六区新增法拍（power of sale）挂牌1,586套，占全部新挂牌147,274套的1.08%，数量与占比均为2010年有统计以来最高；同期法拍成交719套，在售法拍房源396套。约克区284套，较2025年全年191套已多近五成。",
  "wendyNote": "法拍量创16年新高，但只占新挂牌约1%——压力真实、尚未系统性。对买家，这类房源可能议价空间更大，但须核查产权、欠款与交割条件；对2021–22年高点买入、明年续贷的屋主，现在就该和贷款经纪算好新月供。",
  "url": "https://valery.ca/research/power-of-sale/2026-11/"
},
{
  "id": "dec-hike-odds-nov30-2026",
  "date": "2026-11-30",
  "time": "07:00",
  "source": "bips 12月议息预测追踪 · 11月30日",
  "firstHand": false,
  "tags": [
    "央行议息",
    "利率",
    "加息概率"
  ],
  "heat": 68,
  "points": [
    "Polymarket加息84%持平",
    "Kalshi加息81%微降",
    "经济学家仍3人押按兵不动"
  ],
  "image": "/summaries/dec-hike-odds-nov30-2026.jpg",
  "title": "12月加息概率高位持平：Polymarket 84%、Kalshi 81%",
  "summary": "bips 11月30日追踪：12月9日加息概率 Polymarket 84%、按兵不动16%（29日同为84%/16%），Kalshi加息81%、降息1%（29日为82%/2%）；4位已表态经济学家仍3人押按兵不动、1人押加息。今日8:30三季度GDP与12月4日就业数据是议息前的下一个变数。",
  "wendyNote": "加息押注连续多日站在八成上下，但经济学家阵营纹丝不动——分歧本身就是信号。预测市场概率是会波动的预期，不是央行决定，也不是银行房贷报价；浮动利率与续贷客户按两种情景做月供测算，等GDP与就业数据出炉后再定。",
  "url": "https://bips.ca/resources/bank-of-canada-forecasting"
},
{
  "id": "enterhome-nov30-2026-pulse",
  "date": "2026-11-30",
  "time": "07:00",
  "source": "EnterHome GTA快照 · 11月30日更新",
  "firstHand": false,
  "tags": [
    "11月成交",
    "月度收官",
    "中位价"
  ],
  "heat": 60,
  "points": [
    "11月售出5,615套",
    "同比仅多30套",
    "中位价$860,000同比-4.4%"
  ],
  "image": "/summaries/enterhome-nov30-2026-pulse.jpg",
  "title": "11月收官：GTA售出5,615套，同比仅多30套，中位价$860,000跌4.4%",
  "summary": "EnterHome 11月30日快照：11月1–30日GTA售出5,615套，同比多30套（去年同期5,585套）、环比10月同期多917套；中位成交价$860,000，同比跌4.4%、环比跌0.7%；中位售期71天，同比快1天、环比快5天。此为第三方滚动快照，非TRREB完整月报。",
  "wendyNote": "11月以量平价跌收官：销量同比只多30套、中位价仍跌4.4%，仍是买方市场。单月快照别当趋势读，等TRREB完整11月月报出炉后再定调；买家继续按“可挑、可谈”操作，卖家定价仍贴市场。",
  "url": "https://www.enterhome.ca/research/gta"
},
{
  "id": "yorknine-toronto-weekly-nov29-2026",
  "date": "2026-11-30",
  "time": "07:00",
  "source": "YorkNine 多伦多周报 · 11月23–29日",
  "firstHand": false,
  "tags": [
    "多伦多挂牌",
    "周度快照",
    "挂牌价"
  ],
  "heat": 55,
  "points": [
    "在售8,987套周减2.3%",
    "中位挂牌价$759,900",
    "中位挂牌租金$2,550"
  ],
  "image": "/summaries/yorknine-toronto-weekly-nov29-2026.jpg",
  "title": "多伦多一周：在售8,987套，中位挂牌价$759,900周跌1.9%",
  "summary": "YorkNine 11月30日周报（11月23–29日，公开MLS数据）：多伦多在售8,987套，周减2.3%；中位挂牌价$759,900，周跌1.9%；当周新增挂牌2,151套；在租10,518套，中位挂牌租金$2,550。Condo中位挂牌$574,900、独立屋$1,500,000。这是挂牌价快照，非成交价。",
  "wendyNote": "在售量与挂牌价同步小幅回落，是典型的年末季节性收窄，不是趋势反转。买家可继续按同区成交价谈判，别被挂牌价牵着走；卖家若想年内成交，定价仍要贴紧近期可比成交。",
  "url": "https://yorknine.ca/market/toronto"
},
{
  "id": "statcan-q3-gdp-nov30-2026",
  "date": "2026-11-30",
  "time": "08:30",
  "firstHand": true,
  "source": "Statistics Canada · 11月30日08:30季度及月度GDP发布",
  "heat": 95,
  "tags": [
    "GDP实绩",
    "房贷背景",
    "住宅投资"
  ],
  "title": "今早GDP：第三季度环比增0.5%，住宅投资增2.5%；9月月度GDP下降",
  "summary": "统计局11月30日08:30公布：第三季度支出法实际GDP环比增长0.5%，第二季度由0.8%上修至1.0%。住宅投资环比增2.5%，其中装修增4.5%；反映转售活动的产权转移成本增1.2%，低于第二季度6.6%的增幅。同日另一份行业法发布显示9月GDP环比下降0.3%。季度与月度、支出法与行业法口径不同，不能混同或把0.5%写成年化/同比增速。",
  "wendyNote": "住房相关活动有增长，但转售活动增幅放缓、9月总体产出下降，不能据全国季度数据断言GTA楼市已反转或央行下一次必然加息/降息。行动：让贷款顾问复核客户报价、锁定期和利率情景，再结合同社区近期成交决定出价。央行当前政策利率2.50%，下次议息12月9日；政策利率不是客户银行房贷报价。",
  "points": [
    "Q3实际GDP环比+0.5%",
    "住宅投资环比+2.5%",
    "9月行业GDP环比-0.3%"
  ],
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261130/dq261130a-eng.htm",
  "image": "/summaries/statcan-q3-gdp-nov30-2026.svg"
},
{
  "date": "2026-11-30",
  "time": "08:30",
  "firstHand": true,
  "id": "cmhc-rental-report-dec8-2026-watch",
  "heat": 80,
  "tags": [
    "Toronto租赁",
    "CMHC日程",
    "未来观察"
  ],
  "title": "12月8日10:00租赁报告发布观察（已公布，保留原观察记录）",
  "source": "CMHC 12月7日14:30媒体通告（CNW）· 12月8日晨复核；示意图：Hot Radar",
  "summary": "CMHC于12月7日14:30发布媒体通告，确认12月8日10:00 ET发布年度Rental Market Report，涵盖主要CMA的专用租赁市场及出租Condo市场。截至本简报早间核查，正式发布时间尚未到，不能提前引用新空置率或租金结果。这是对既有观察项新增确切发布时间的更新，不另建重复条目。 12月9日更新：该报告已于12月8日正式发布；请参阅新结果条目cmhc-gta-rental-results-dec8-2026，原文早间待发布状态仅为历史记录。",
  "wendyNote": "新报告可帮助核对房东的租金和空置期预期，但CMA、专用租赁及出租Condo须分别看。行动：发布后优先比较Toronto相关分区及房型，并与同楼近期实际租约核对，再调整挂牌与收益测算。",
  "points": [
    "CMHC通告确认：今日10:00 ET",
    "分别看专用租赁与出租Condo",
    "早间尚无正式新结果，不提前引用"
  ],
  "url": "https://www.newswire.ca/news-releases/media-advisory-cmhc-to-release-latest-rental-market-report-842137457.html",
  "image": "/summaries/brief-dec8-cmhc.svg"
},
{
  "date": "2026-11-30",
  "time": "08:30",
  "firstHand": true,
  "id": "tribunals-ai-resource-nov24-2026",
  "heat": 58,
  "tags": [
    "AI工具",
    "租务程序",
    "官方指引"
  ],
  "title": "近期AI指引：Tribunals Ontario要求核实AI辅助准备的材料",
  "source": "Tribunals Ontario官方 · 11月24日资源发布",
  "summary": "Tribunals Ontario于11月24日推出“Using AI in a tribunal case”资源，配合既有AI实践指引。参与者可以使用AI辅助研究或准备材料，但须核对内容的准确、完整及适用性，包括姓名、日期、法律条文和引用案例；官方指出AI可能生成不存在的法律来源，并提醒隐私风险。这是新增说明资源，不是禁止使用AI或新的租务立法。",
  "wendyNote": "经纪协助整理欠租时间线、租约或交接资料时，可用AI做初稿，但涉及LTB的法律主张与证据需由适当专业人士复核。行动：把原件页码、日期及官方出处附在整理表中，提交前逐项核实，不让AI自行补造证据或案例。",
  "points": [
    "11月24日新增官方资源",
    "AI可辅助准备，使用者负责核实",
    "核对事实、日期及引用来源"
  ],
  "url": "https://tribunalsontario.ca/2026/11/24/to-operational-update-tribunals-ontario-launches-new-resource-on-using-ai-in-a-tribunal-case/",
  "image": "/summaries/tribunals-ai-resource-nov24-2026-nov30.svg"
},
{
  "date": "2026-11-30",
  "time": "08:30",
  "firstHand": true,
  "id": "cloudflare-workers-redirect-error-nov28-2026",
  "heat": 43,
  "tags": [
    "网站技术",
    "新闻采集",
    "API"
  ],
  "title": "近期网站技术：Cloudflare Workers新增拒绝意外重定向的fetch模式",
  "source": "Cloudflare官方 · 11月28日更新",
  "summary": "Cloudflare 11月28日宣布Workers支持fetch和Request的redirect:\"error\"模式：收到301/302/303/307/308时拒绝请求，不继续访问重定向目标；304等非重定向响应正常处理。该能力按兼容日期或兼容标志启用，并不把所有默认请求改成拒绝跳转。",
  "wendyNote": "若新闻采集或网站API采用Workers，此功能可让意外跳到登录页、未知地址等情况及时显现，也有助于控制敏感请求的跳转。行动：先确认实际技术栈；若适用，在测试环境分别验证正常原文链接、正常跳转和API异常，避免一律拒绝后丢失可靠来源。本次不改配置、凭证或访问设置。",
  "points": [
    "11月28日Workers更新",
    "可拒绝意外重定向",
    "须按实际请求类型测试"
  ],
  "url": "https://developers.cloudflare.com/changelog/post/2026-11-28-fetch-redirect-error/",
  "image": "/summaries/cloudflare-workers-redirect-error-nov28-2026-nov30.svg"
},
{
  "id": "vercel-ai-gateway-mcp-nov24-2026",
  "date": "2026-11-29",
  "time": "08:25",
  "firstHand": true,
  "heat": 45,
  "tags": [
    "AI工具",
    "网站技术",
    "费用管理"
  ],
  "source": "Vercel官方 · 11月24日（近期技术进展）",
  "title": "近期AI网站技术：Vercel MCP可管理模型路由及AI Gateway预算",
  "summary": "Vercel于11月24日宣布，AI代理可经Vercel MCP管理AI Gateway虚拟模型、路由规则及团队、项目、成员预算；虚拟模型可保存可复用设置，修改其模型或设置后，客户端可继续使用同一模型ID而无需重新部署应用。仍须具备相应团队权限。仅托管在Vercel不代表网站已经使用AI Gateway。",
  "wendyNote": "若Amy或网站问答后续采用AI Gateway，可评估集中管理模型和支出；不能据公告认定现有语音费用已经降低。行动：先由维护方确认实际调用链、现有模型和费用，再评估是否适用；本次只报道功能，不修改预算、模型、凭证或访问权限。",
  "points": [
    "11月24日Vercel功能更新",
    "虚拟模型、路由及预算管理",
    "先确认网站是否使用AI Gateway"
  ],
  "url": "https://vercel.com/changelog/agents-can-now-manage-ai-gateway-through-vercel-mcp",
  "image": "/summaries/vercel-ai-gateway-mcp-nov24-2026-nov29.svg"
},
{
  "date": "2026-11-29",
  "time": "07:00",
  "firstHand": true,
  "id": "cmhc-condo-rental-shift-nov26-2026",
  "heat": 85,
  "tags": [
    "Condo市场",
    "租赁供给",
    "CMHC分析"
  ],
  "points": [
    "11月26日CMHC分析",
    "转售与新建价格指数分化",
    "2031年竣工减少47%为预测"
  ],
  "title": "CMHC：多伦多转售Condo较峰值跌26%，新盘仅跌8%，竣工量到2031年或少47%",
  "summary": "CMHC于11月26日分析：2022年一季度至2026年二季度，多伦多转售公寓基准价格下降26%，新建公寓价格指数下降8%，两者为不同指数，并非每套物业实际跌幅。CMHC预测2031年多伦多公寓年度竣工量较2024年峰值减少47%；目的建造租赁正在缓冲公寓建设下滑带来的租赁供给影响。预测不能当作确定交付量或房价走势。",
  "wendyNote": "新建与转售价格分化值得比较，但指数跌幅不能直接推算某盘议价幅度。行动：给买家并列同区转售成交、新盘净价、交付及持有成本，给投资者另测现金流；不把中期供给预测作为租金必涨的保证。",
  "source": "CMHC官方 · 11月26日分析",
  "url": "https://www.cmhc-schl.gc.ca/professionals/housing-markets-data-and-research/housing-research/research-reports/accelerate-supply/purpose-built-rental-sustains-supply-as-condominium-construction-slows",
  "image": "/summaries/cmhc-condo-rental-shift-nov26-2026-nov29.svg"
},
{
  "date": "2026-11-29",
  "time": "07:00",
  "firstHand": true,
  "id": "cmhc-q3-2026-rental-insurance",
  "heat": 72,
  "tags": [
    "CMHC季报",
    "租赁供给",
    "按揭保险"
  ],
  "points": [
    "11月27日CMHC季报",
    "承保新建租赁84,372套",
    "承保不等于已竣工可租"
  ],
  "title": "CMHC三季度：前九个月承保租赁210,105套，新建部分增10.2%",
  "summary": "CMHC 11月27日发布三季度季报：2026年前9个月为210,105套租赁住房提供按揭贷款保险，其中新建84,372套、同比增10.2%；自住交易按揭保险48,049套、同比基本持平。CMHC承保贷款拖欠率9月底为0.34%，较2025年底0.32%微升，仍低于历史水平。",
  "wendyNote": "承保数量是融资支持口径，不等于新增竣工、立即可租或全国所有房贷规模。行动：对多单元投资物业核查项目实际建设和出租情况，并请贷款顾问按具体物业评估融资；不据全国承保量推断Toronto租金或购房需求方向。当前央行政策利率2.50%与银行房贷报价不同，下次议息为12月9日。",
  "source": "CMHC官方 · 11月27日季报",
  "url": "https://www.cmhc-schl.gc.ca/media-newsroom/news-releases/2026/cmhc-releases-results-third-quarter-2026",
  "image": "/summaries/cmhc-q3-2026-rental-insurance-nov29.svg"
},
{
  "date": "2026-11-29",
  "time": "07:00",
  "firstHand": false,
  "id": "dec-hike-odds-nov29-2026",
  "heat": 70,
  "tags": [
    "央行议息",
    "利率",
    "加息概率"
  ],
  "points": [
    "Polymarket加息84%",
    "Kalshi加息82%",
    "4位经济学家3人押不变"
  ],
  "title": "12月加息概率再升：Polymarket 84%、Kalshi 82%，经济学家仍3比1押按兵不动",
  "summary": "bips 11月29日追踪：12月9日议息，Polymarket加息概率84%、按兵不动16%（28日为83%/17%），Kalshi加息82%、按兵不动16%、降息2%（28日为80%/19%/1%）；4位已表态经济学家仍3人押按兵不动、1人押加息。Desjardins称12月是“coin flip”，CIBC料12月按兵不动、明年1月再加。",
  "wendyNote": "市场押注加息的比例又抬了一点，但经济学家多数仍看按兵不动，分歧未解。行动：浮动利率与续贷客户按两种情景做月供测算，11月30日三季度GDP与12月4日就业数据出炉后再定。",
  "source": "bips 12月议息预测追踪 · 11月29日",
  "url": "https://bips.ca/resources/bank-of-canada-forecasting",
  "image": "/summaries/dec-hike-odds-nov29-2026.jpg"
},
{
  "date": "2026-11-29",
  "time": "07:00",
  "firstHand": false,
  "id": "enterhome-nov29-2026-pulse",
  "heat": 60,
  "tags": [
    "GTA成交",
    "中位价",
    "月度快照"
  ],
  "points": [
    "11月1–29日售出5,172套",
    "中位价$861,500同比跌4.8%",
    "中位售期70天同比快2天"
  ],
  "title": "11月至今GTA售出5,172套：同比多75套，中位价$861,500跌4.8%",
  "summary": "EnterHome 11月29日快照：11月1–29日GTA售出5,172套，同比多75套（去年同期5,097套）、环比10月同期多480套；中位成交价$861,500，同比跌4.8%、环比跌0.5%；中位售期70天，同比快2天、环比快6天。注意：较昨日快照的4,450套单日增加722套，幅度异常，原因未独立核实，不能将累计快照变化视为当日成交量。",
  "wendyNote": "第三方滚动快照可能修订，单日累计数大幅跳升不足以判断市场企稳、反转或成交爆发。行动：保留抓取日期和统计窗口，以完整TRREB月报及同社区近期可比成交校验，再调整客户报价；不根据该差值推断补录原因。",
  "source": "EnterHome GTA快照（11月29日更新）",
  "url": "https://www.enterhome.ca/research/gta",
  "image": "/summaries/enterhome-nov29-2026-pulse.jpg"
},
{
  "date": "2026-11-29",
  "time": "07:00",
  "firstHand": false,
  "id": "toronto-rent-summitly-nov2026",
  "heat": 58,
  "tags": [
    "多伦多租金",
    "租赁市场",
    "MLS租约"
  ],
  "points": [
    "11月28日第三方租约快照",
    "12个月一房中位$2,300",
    "同楼可比租约才适合定价"
  ],
  "title": "多伦多租金快照：中位租金$2,500，一房$2,300、两房$2,900",
  "summary": "Summitly于11月28日更新、声称按TRREB MLS过去12个月71,061宗已签租约汇总：多伦多月租中位数$2,500，一房$2,300、两房$2,900；近90天整体中位数$2,550。这是第三方整理的已签租约样本，非TRREB官方新月报，也不是当前单一楼盘的挂牌价；抓取时点不同，样本量可能修订。",
  "wendyNote": "全市中位数适合初步预算，不能当成某套房的谈判底线或估价。行动：为租赁客户另取同楼或同社区、同户型、相近成交日期的租约，核对停车、家具和水电范围后定价。",
  "source": "Summitly 多伦多租金报告 · 11月28日更新",
  "url": "https://www.summitly.ca/on/toronto/average-rent",
  "image": "/summaries/toronto-rent-summitly-nov2026-nov29.svg"
},
{
  "date": "2026-11-28",
  "time": "08:30",
  "firstHand": true,
  "id": "cmhc-1117-danforth-funding-nov27-2026",
  "heat": 78,
  "tags": [
    "416租赁",
    "Danforth",
    "住房供给"
  ],
  "points": [
    "11月27日公布住房资金",
    "1117 Danforth拟提供108套租屋",
    "资金公告不等于已经交付"
  ],
  "title": "Danforth新增租赁供给：CMHC公布约$3,500万资金支持108套住房",
  "summary": "CMHC于11月27日宣布，通过Affordable Housing Fund向1117 Danforth Avenue项目提供资金，帮助建设108套租赁住房；公告正文称超过$3,500万、资金明细列示$3,500万。项目为14层混合用途建筑，户型从单间至四卧。此为资金支持公告，不证明已竣工、开始招租或所有住房均可按市场方式申请。",
  "wendyNote": "对Danforth沿线家庭及租赁客户，这是需要跟踪的供给项目；不能据单一项目推断整个416租金将下跌。行动：把项目加入社区介绍中的“规划及建设中住房”，另核查预计交付、实际租金和申请资格后再给客户推荐，不标成现有可租房源。",
  "source": "CMHC官方 · 11月27日资金公告",
  "url": "https://www.cmhc-schl.gc.ca/media-newsroom/news-releases/2026/minister-julie-dabrusin-announces-more-affordable-housing-toronto-danforth",
  "image": "/summaries/cmhc-1117-danforth-funding-nov27-2026-nov28.svg"
},
{
  "date": "2026-11-28",
  "time": "08:30",
  "firstHand": true,
  "id": "boc-housing-transmission-research-nov2026",
  "heat": 60,
  "tags": [
    "央行研究",
    "购房需求",
    "住房供给"
  ],
  "points": [
    "本月研究解读，不是利率决定",
    "利率对需求的作用较快",
    "新增住房供给调整较慢"
  ],
  "title": "本月研究：央行研究人员解释，利率影响需求快，住房供给反应较慢",
  "summary": "央行网站11月Sparks at Bank研究解读指出，较高利率可较快压低购房需求和房价，住房开工及许可也受影响，但对未来住房总存量的作用较慢、较有限；利率无法持续解决分区、审批等结构性供给障碍。页面只标明2026年11月，不将其写成昨日发布。文章为作者观点，独立于央行管理委员会，并非新的政策决定。",
  "wendyNote": "为GTA客户解释房价和借贷成本时，应区分短期购买力与长期供应，不能把“利率下降”机械等同所有社区房价立即上升。行动：向买家同时列出月供测算、同社区近期成交和未来项目交付，按持有期限及现金流决策。",
  "source": "Bank of Canada · Sparks at Bank · 2026年11月研究解读",
  "url": "https://www.bankofcanada.ca/2026/11/sparks-at-bank-article-2026-26/",
  "image": "/summaries/boc-housing-transmission-research-nov2026-nov28.svg"
},
{
  "date": "2026-11-28",
  "time": "08:30",
  "firstHand": true,
  "id": "google-hfe-reliability-nov24-2026",
  "heat": 52,
  "tags": [
    "AI工具",
    "可靠性",
    "资料核对"
  ],
  "points": [
    "11月24日公布可靠性基准",
    "544个基础文字与图片问题",
    "检验反复回答是否稳定正确"
  ],
  "title": "近期AI进展：Google用日常问题检验模型可靠性，地产工作应重复核对",
  "summary": "Google DeepMind于11月24日公布Humanity’s First Exam基准，以544个文字及图片提示、20项基础能力，测试模型能否在简单问题及细微变体中持续给出正确答案。配套Kaggle活动截至12月15日。这是可靠性评测进展，不是新地产软件，也不证明某模型可独立审核交易文件。",
  "wendyNote": "金额、日期、户型图数字和条款整理即使看起来简单，也值得核对原件；一次答对不代表稳定可靠。行动：用匿名样本把同一租约或交接问题换三种问法测试，再逐项对照原文；涉及金额、期限及法律含义的结论由经纪和相关专业人士复核。",
  "source": "Google DeepMind官方 · 11月24日（近期技术进展）",
  "url": "https://blog.google/innovation-and-ai/models-and-research/google-deepmind/humanitys-first-exam/",
  "image": "/summaries/google-hfe-reliability-nov24-2026-nov28.svg"
},
{
  "date": "2026-11-28",
  "time": "08:30",
  "firstHand": true,
  "id": "vercel-workflow-sdk58-nov25-2026",
  "heat": 44,
  "tags": [
    "网站技术",
    "AI工作流",
    "SDK更新"
  ],
  "points": [
    "11月25日：Workflow SDK 5.8",
    "厂商测试：步骤切换开销下降",
    "发布流程先检查重复执行"
  ],
  "title": "近期网站技术：Vercel Workflow SDK 5.8降低多步骤执行开销",
  "summary": "Vercel于11月25日宣布Workflow SDK 5.8的新执行引擎。其对比5.2.0与5.8.0的测试中，p75步骤切换开销由85ms降至7ms；这些是厂商测试、不是Wendy网站的实测速度。新运行默认使用新引擎，已开始的旧版本运行继续使用原版本。部分优化涉及可重试步骤的推测执行，需确保重复执行不会造成重复副作用。",
  "wendyNote": "对新闻抓取、审核、去重、发布这类多步骤网站流程，值得维护方评估；仅部署在Vercel并不代表已使用此SDK。行动：先确认实际依赖，若适用，在测试环境检查同一故事或提交重复运行时不会重复发布，再比较延迟与费用；本次不升级运行库或改网站架构。",
  "source": "Vercel官方 · 11月25日（近期技术变化）",
  "url": "https://vercel.com/changelog/workflows-speculative-execution",
  "image": "/summaries/vercel-workflow-sdk58-nov25-2026-nov28.svg"
},
{
  "id": "dec-hike-odds-nov28-2026",
  "date": "2026-11-28",
  "time": "07:00",
  "firstHand": false,
  "source": "bips 12月议息预测追踪 · 11月28日",
  "heat": 70,
  "tags": [
    "央行议息",
    "加息概率",
    "12月9日"
  ],
  "points": [
    "Polymarket加息83%微升",
    "Kalshi加息80%微降",
    "经济学家仍3人押按兵不动"
  ],
  "title": "12月加息概率高位横盘：Polymarket 83%、Kalshi 80%",
  "summary": "bips 11月28日追踪：12月9日加息概率 Polymarket 83%、Kalshi 80%，较27日的82%/81%一升一降、基本横盘；4位已表态经济学家仍3人押按兵不动、1人押加息，Desjardins称12月是“coin flip”，CIBC料12月按兵不动、明年1月再加。Macklem称议息前将参考11月30日三季度GDP与12月4日就业数据。",
  "wendyNote": "加息押注连续四天站在八成上下，但两家平台一升一降、经济学家阵营纹丝不动——分歧本身就是信号。预测市场概率是会波动的预期，不是央行决定，也不是银行房贷报价；浮动利率、固定月供浮息贷款及HELOC的调整方式各异，留预算要让贷款顾问按实际余额、摊还期与合同类型分别测算。11月30日GDP和12月4日就业数据是下一个变数，之前不必押注单边。",
  "url": "https://bips.ca/resources/bank-of-canada-forecasting",
  "image": "/summaries/dec-hike-odds-nov28-2026.jpg"
},
{
  "id": "enterhome-nov28-2026-pulse",
  "date": "2026-11-28",
  "time": "07:00",
  "firstHand": false,
  "source": "EnterHome GTA快照 · 11月28日更新",
  "heat": 60,
  "tags": [
    "11月成交",
    "月中快照",
    "中位价"
  ],
  "points": [
    "11月至今售出4,450套",
    "同比-635套落后持平",
    "中位价$860,000同比-5.0%"
  ],
  "title": "11月至今GTA售出4,450套：同比落后-635套，中位价跌5.0%",
  "summary": "EnterHome 11月28日快照：11月1–28日GTA售出4,450套，同比-635套（去年同期5,085套）、环比10月同期+355套；中位成交价$860,000，同比-5.0%、环比-1.1%；中位售期70天，比去年同期快2天。累计数较昨日快照再微降2套，具体修订原因尚未独立核实；此为第三方滚动快照，非TRREB完整月报。",
  "wendyNote": "同比-635与昨日-632基本持平，仍是去年11月下旬单日高基数在作怪——单日快照别当趋势读。真正稳定的信号还是中位价同比跌5%、售期70天。买家继续按“可挑、可谈”操作；卖家定价仍贴市场。注意这是抽样快照、非完整MLS统计。",
  "url": "https://www.enterhome.ca/research/gta",
  "image": "/summaries/enterhome-nov28-2026-pulse.jpg"
},
{
  "id": "vercel-standard-build-billing-nov25-2026",
  "date": "2026-11-27",
  "time": "08:20",
  "firstHand": true,
  "source": "Vercel官方 · 11月25日（近期技术变化）",
  "heat": 60,
  "tags": [
    "网站成本",
    "构建计费",
    "内容更新"
  ],
  "points": [
    "现有Pro团队Standard构建计费改变",
    "每构建分钟$0.014（平台报价）",
    "月度用量抵扣适用于构建"
  ],
  "title": "网站成本：Vercel现有Pro团队Standard构建改按用量计费",
  "summary": "Vercel 11月25日公告，现有Pro团队不再包含Standard构建槽位，Standard构建进入按用量计费，平台报价每构建分钟$0.014；月度usage credit可用于抵扣构建用量，计费覆盖团队下所有项目。公告针对Pro团队，不能据此认定Wendy的套餐、实际账单或已经产生额外费用。",
  "wendyNote": "每日新闻、行情及折扣若每次写入都触发完整构建，可能增加用量；实际影响须先看团队套餐、构建分钟与抵扣。行动：由维护方核对Usage/Billing，并评估把高频内容改为读取现有数据库、缓存及定时更新；这是后续架构建议，本次仅发布新闻并合并一次生产构建。",
  "url": "https://vercel.com/changelog/standard-builds-for-existing-pro-teams-have-moved-to-usage-based-billing",
  "image": "/summaries/vercel-standard-build-billing-nov25-2026-brief.svg"
},
{
  "id": "copilot-sourced-field-assistant-nov26-2026",
  "date": "2026-11-27",
  "time": "08:20",
  "firstHand": true,
  "source": "Microsoft UK Stories · 11月26日案例",
  "heat": 48,
  "tags": [
    "AI工具",
    "带来源回答",
    "知识库"
  ],
  "points": [
    "Copilot Studio案例11月26日公布",
    "检索至少1,200份内部资料",
    "回答链接回原始SharePoint文件"
  ],
  "title": "AI案例：Openreach用可追溯原文的手机助手查现场资料",
  "summary": "微软11月26日介绍Openreach的Engineer Buddy：以Copilot Studio构建，从至少1,200份内部政策和操作资料中用自然语言寻找答案，并提供原始SharePoint文件链接供核查。这是英国电信企业案例，并非加拿大地产专用新产品或普遍效率保证。",
  "wendyNote": "可借鉴到经纪团队查交接清单、物业管理流程及公开FAQ：答案附来源、日期，资料不足时转人工。本案例不代表Amy已具备这些能力。行动：先用十个不含客户隐私的真实问题和已核准资料做小范围测试，检查回答、原文链接与过期资料处理，再决定是否接入网站。",
  "url": "https://ukstories.microsoft.com/features/how-ai-is-helping-bt-group-openreach-engineers-in-the-field/",
  "image": "/summaries/copilot-sourced-field-assistant-nov26-2026-brief.svg"
},
{
  "date": "2026-11-27",
  "firstHand": true,
  "heat": 70,
  "id": "bild-newhome-oct2026",
  "image": "/summaries/bild-newhome-oct2026-brief.svg",
  "points": [
    "10月新房售1,340套",
    "低层958套超十年均值21%",
    "高层库存44个月"
  ],
  "source": "BILD 11月26日官方发布（Altus Group 数据）",
  "summary": "BILD于11月26日公布Altus Group的10月GTA新房数据：总销量1,340套，仍比十年均值低51%。低层958套，比十年均值高21%；高层382套，同比少28%，包括公寓及叠拼联排。低层库存约11个月、高层约44个月，按过去12个月平均销售速度计算。新低层基准价$1,259,190、高层$1,053,085，均为未扣除HST退税的价格。BILD将销售改善部分归因于退税，属行业协会判断。",
  "tags": [
    "新房销量",
    "HST退税",
    "低层领跑"
  ],
  "time": "07:00",
  "title": "BILD：10月GTA新房售1,340套，三年最佳10月、低层领跑",
  "url": "https://www.bildgta.ca/gta-new-homes-sales-rise-in-october-as-temporary-hst-rebate-continues-to-provide-relief-for-new-home-purchasers/",
  "wendyNote": "新房数据不能代替TRREB转售市场数据，高低层分化也不能直接套到每个社区或楼盘。行动：为买家比较具体项目的净合同价、退税资格、交付时间及转售可比成交；为转售卖家核对周边新房竞争。退税资格及适用截止日应以政府现行规则和律师核查为准，不仅凭行业协会倡议决定签约。"
},
{
  "date": "2026-11-27",
  "firstHand": false,
  "heat": 72,
  "id": "dec-hike-odds-nov27-2026",
  "image": "/summaries/dec-hike-odds-nov27-2026.jpg",
  "points": [
    "Polymarket加息82%再升",
    "Kalshi加息81%跟进",
    "经济学家仍3人押按兵不动"
  ],
  "source": "bips 12月议息预测追踪 · 11月27日",
  "summary": "bips 11月27日追踪：12月9日加息概率 Polymarket 82%、Kalshi 81%，较26日的78%/74%继续上行；4位已表态经济学家仍3人押按兵不动、1人押加息，Desjardins称12月是“coin flip”，CIBC料12月按兵不动、明年1月再加。11月26日统计局9月数据显示职位空缺回升、工资同比+3.3%，劳动市场未明显走弱。Macklem称议息前将参考11月30日三季度GDP与12月4日就业数据。",
  "tags": [
    "央行议息",
    "加息概率",
    "12月9日"
  ],
  "time": "07:00",
  "title": "12月加息概率再升：Polymarket 82%、Kalshi 81%",
  "url": "https://bips.ca/resources/bank-of-canada-forecasting",
  "wendyNote": "加息押注三天连涨：76%→78%→82%，市场几乎一边倒，但经济学家阵营纹丝不动——分歧本身就是信号。预测市场概率是会波动的预期，不是央行决定，也不是银行房贷报价；浮动利率、固定月供浮息贷款及HELOC的调整方式各异，留预算要让贷款顾问按实际余额、摊还期与合同类型分别测算。11月30日GDP和12月4日就业数据是下一个变数，之前不必押注单边。"
},
{
  "date": "2026-11-27",
  "firstHand": false,
  "heat": 60,
  "id": "enterhome-nov27-2026-pulse",
  "image": "/summaries/enterhome-nov27-2026-pulse.jpg",
  "points": [
    "11月至今售出4,452套",
    "同比-632套落后扩大",
    "中位价$860,000同比-5.0%"
  ],
  "source": "EnterHome GTA快照 · 11月27日更新",
  "summary": "EnterHome 11月27日快照：11月1–27日GTA售出4,452套，同比-632套（去年同期5,084套）、环比10月同期+860套；中位成交价$860,000，同比-5.0%、环比-1.1%；中位售期69天，比去年同期快3天。同比落后扩大主因是去年11月27日单日基数高达593套；累计数较昨日快照微降2套，具体修订原因尚未独立核实；此为第三方滚动快照，非TRREB完整月报。",
  "tags": [
    "11月成交",
    "月中快照",
    "中位价"
  ],
  "time": "07:00",
  "title": "11月至今GTA售出4,452套：同比落后扩大至-632套，中位价跌5.0%",
  "url": "https://www.enterhome.ca/research/gta",
  "wendyNote": "同比-632看着吓人，其实是去年11月27日单日593套的基数在作怪——单日快照别当趋势读。真正稳定的信号还是中位价同比跌5%、售期69天。买家继续按“可挑、可谈”操作；卖家定价仍贴市场。注意这是抽样快照、非完整MLS统计。"
},
{
  "date": "2026-11-27",
  "firstHand": true,
  "heat": 70,
  "id": "equifax-negative-equity-q3-2026",
  "image": "/summaries/equifax-negative-equity-q3-2026-brief.svg",
  "points": [
    "11月24日报告：模型估计",
    "年轻安省借款人更集中",
    "负资产不等于拖欠供款"
  ],
  "source": "Equifax Canada官方Q3报告摘要 · 11月24日（近期重点）",
  "summary": "Equifax 11月24日Q3报告估计，安省26–35岁借款人所持房贷约四分之一可能处于负资产，即房贷余额高于估计物业价值；安省整体约5%的房贷涉及负资产，全国公寓房贷约7.2%，freehold house房贷约2.7%。这些是模型估计，不是全部物业的实际成交或即时估价，负资产也不等于已拖欠供款。",
  "tags": [
    "负资产",
    "年轻买家",
    "Condo风险"
  ],
  "time": "07:00",
  "title": "近期重点：Equifax估计安省26–35岁借款人约四分之一房贷存在负资产风险",
  "url": "https://www.equifax.ca/business/blog/all-news/-/story/rising-interest-rates-could-put-nearly-1-in-4-mortgage-holders-at-risk-of-added-financial-stress-as-mortgage-delinquencies-reach-13-year-high/",
  "wendyNote": "对2022年前后买入、准备换房或再融资的客户，先核算出售净额与还款差额更重要。行动：取得贷款余额及可能的解约费用，配合近期可比成交估价，测算交割资金，再谈下一套预算。央行政策利率2.50%与客户银行房贷报价不同；下次议息为12月9日，不据预测市场概率断言将加息。"
},
{
  "date": "2026-11-27",
  "firstHand": true,
  "heat": 58,
  "id": "kennedy-danforth-decision-nov25-2026",
  "image": "/summaries/kennedy-danforth-decision-nov25-2026-brief.svg",
  "points": [
    "11月25日通过社区议会建议",
    "替代8套租屋至少维持20年",
    "12月9–10日交市议会审议"
  ],
  "source": "多伦多市府议项2027.SC1.1 · 11月25日社区议会决定",
  "summary": "Scarborough社区议会11月25日建议市议会批准411/415 Kennedy Road与636–646 Danforth Road的拆租申请：拆除8套出租单位，在23层、276户新楼中建8套替代租赁单位，须维持出租至少20年；其中6套一房与1套单间须以不高于市均租金的“可负担租金”出租至少10年，另1套单间为中档租金。业主须提供租户援助计划，替代单位须配独立洗衣与中央空调、不另收费。最终决定待市议会审议。",
  "tags": [
    "Scarborough",
    "租赁拆建",
    "社区议会"
  ],
  "time": "07:00",
  "title": "Scarborough社区议会建议批准拆8套租屋：替代单位限租20年",
  "url": "https://secure.toronto.ca/council/agenda-item.do?item=2027.SC1.1",
  "wendyNote": "这是社区议会向市议会提出的建议，并非最终拆除许可；市府记录列明将于12月9–10日提交市议会。行动：附近买家、房东与租客将申请20 211505 ESC 20 RH及租户援助条件加入尽调，追踪最终决定，不把建议写成项目已经全面获批。"
},
{
  "id": "statcan-september-payroll-vacancies-nov26-2026",
  "date": "2026-11-26",
  "time": "08:30",
  "source": "Statistics Canada · 11月26日08:30发布（9月数据）",
  "firstHand": true,
  "tags": [
    "就业收入",
    "租赁审核",
    "利率背景"
  ],
  "heat": 76,
  "points": [
    "9月全国受薪就业基本持平",
    "安省平均周薪同比增3.2%",
    "全国职位空缺环比增3.4%"
  ],
  "image": "/summaries/statcan-september-payroll-vacancies-nov26-2026.svg",
  "title": "今早数据：9月受薪就业基本持平，安省平均周薪同比增3.2%",
  "summary": "统计局11月26日08:30发布9月数据：全国受薪就业增加9,700（+0.1%），属基本持平；全国平均周薪同比增3.3%至$1,357.92，安省增3.2%至$1,393.46。全国职位空缺528,100个，环比增3.4%，为2025年12月以来首次增加；安省职位空缺小幅增加5,200（+3.0%）。这是9月统计，不是11月即时就业或个人工资保证。",
  "wendyNote": "收入与招聘数据为购房预算、租客支付能力及央行评估经济提供背景，不能据此断定下一次议息方向；当前政策利率2.50%也不是客户的房贷报价。行动：对近期买家及租赁申请继续核实实际收入、工作持续性与贷款资格；如评估利率变化影响，请贷款顾问按客户余额、摊还期和合同类型重算月供。",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261126/dq261126a-eng.htm"
},
{
  "id": "microsoft-agent-framework-advisory-nov25-2026",
  "date": "2026-11-26",
  "time": "08:30",
  "source": "Microsoft Dev Blogs · 11月25日",
  "firstHand": true,
  "tags": [
    "AI工具",
    "开发组件",
    "安全通告"
  ],
  "heat": 66,
  "points": [
    "涉及Python版本1.26.1及1.26.2",
    "微软11月25日公布处置指引",
    "先核查开发商依赖清单"
  ],
  "image": "/summaries/microsoft-agent-framework-advisory-nov25-2026.svg",
  "title": "AI工作流：微软披露两版Agent Framework Python组件含窃密代码",
  "summary": "微软11月25日确认，11月17日未经授权上传到PyPI的agent-framework Python元包1.26.1及1.26.2包含窃取凭证的代码，已被移除。1.26.0及以前版本、其他Agent Framework Python包、.NET及Semantic Kernel不受此次事件影响。微软给出版本核查及受影响环境的处置指引；框架并未停止开发。",
  "wendyNote": "若Amy语音助理或网站自动化由外包开发，此通告值得先做适用性核查；不能仅因使用AI就认定受影响。行动：请维护方核查锁定文件及11月17日以来构建记录是否出现这两个版本，如确认使用，再按微软指引处置。",
  "url": "https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-repository-update/"
},
{
  "id": "cloudflare-d1-index-recommendations-nov25-2026",
  "date": "2026-11-26",
  "time": "08:30",
  "source": "Cloudflare 官方更新 · 11月25日",
  "firstHand": true,
  "tags": [
    "网站技术",
    "数据库",
    "性能"
  ],
  "heat": 42,
  "points": [
    "D1 Insights新增索引建议",
    "展示受益查询及使用指标",
    "先测试查询速度与写入成本"
  ],
  "image": "/summaries/cloudflare-d1-index-recommendations-nov25-2026.svg",
  "title": "网站技术：Cloudflare D1新增索引建议，可辅助排查社区查询慢的问题",
  "summary": "Cloudflare于11月25日宣布D1 Insights可为D1数据库提供索引建议，包括CREATE INDEX语句、预期受益的查询及这些查询的使用指标；可从控制台、CLI或API开启或关闭建议。功能针对D1，不代表其他数据库也自动获得相同能力。",
  "wendyNote": "如果未来社区、学校或交通查询模块采用D1，这可帮助开发人员定位慢查询，改善访客体验；目前不能据此认定Wendy网站正使用D1或性能已经改善。行动：先确认模块实际数据库，只有使用D1时才用测试数据评估建议及写入成本，再决定是否采用。",
  "url": "https://developers.cloudflare.com/changelog/post/2026-11-25-d1-index-recommendations/"
},
{
  "date": "2026-11-26",
  "firstHand": false,
  "heat": 72,
  "id": "dec-hike-odds-nov26-2026",
  "image": "/summaries/dec-hike-odds-nov26-2026.jpg",
  "points": [
    "Polymarket加息78%再升",
    "Kalshi加息74%跟进",
    "经济学家仍3人押按兵不动"
  ],
  "source": "bips 12月议息预测追踪 · 11月26日",
  "summary": "bips 11月26日追踪：12月9日加息概率 Polymarket 78%、Kalshi 74%，较25日的76%/71%继续上行；LSEG数据显示市场定价加息概率约79%–80%。4位已表态经济学家仍3人押按兵不动、1人押加息，Desjardins称12月是“coin flip”，CIBC料12月按兵不动、明年1月再加。Macklem称议息前将参考11月30日三季度GDP与12月4日就业数据。",
  "tags": [
    "央行议息",
    "加息概率",
    "12月9日"
  ],
  "time": "07:00",
  "title": "12月加息概率再升：Polymarket 78%、Kalshi 74%",
  "url": "https://bips.ca/resources/bank-of-canada-forecasting",
  "wendyNote": "预测市场概率是会波动的预期，不是央行决定，也不是银行房贷报价。浮动利率、固定月供浮息贷款及HELOC的调整方式各异；不能统一写成每50万元贷款加息25基点后月供多$104。行动：让贷款顾问按客户实际余额、摊还期、合同类型分别测算利率上行情景，再决定预算与融资安排。"
},
{
  "date": "2026-11-26",
  "firstHand": false,
  "heat": 68,
  "id": "gta-standoff-nov25-2026",
  "image": "/summaries/gta-standoff-nov25-2026-verified.svg",
  "points": [
    "买卖双方年底僵持",
    "降价房源重获买家关注",
    "1月重挂未必更划算"
  ],
  "source": "The Globe and Mail 11月25日 · Starke Group 整理",
  "summary": "Starke Group于11月25日整理《环球邮报》当天的GTA市场报道：部分经纪观察到买卖双方观望，定价合理的房源仍吸引买家，偏高房源则较难成交。其对比的2025年12月与2026年1月TRREB数据中，新挂牌从5,299增至10,774套，成交从3,697降至3,082套；这是一个冬季的历史比较，不能预测今年年底及明年1月走势。",
  "tags": [
    "买卖僵持",
    "年底策略",
    "降价"
  ],
  "time": "07:00",
  "title": "Globe：GTA买卖双方年底僵持，降价、撤牌还是等1月？",
  "url": "https://raph.thestarkegroup.com/blog/selling-a-toronto-home-before-year-end-cut-the-price-pull-the-listing-or-relist-in-january",
  "wendyNote": "年底是否降价或撤牌，应按同社区、同户型近期成交和持续持有成本测算。报道对比的是2025年12月与2026年1月：新挂牌由5,299增至10,774、成交由3,697降至3,082；一个冬季的数据不能预测2027年1月必然重复。行动：给卖家同时列出现价继续营销、调整价格、等候重挂三种净收益情景。"
},
{
  "date": "2026-11-26",
  "firstHand": false,
  "heat": 60,
  "id": "enterhome-nov26-2026-pulse",
  "image": "/summaries/enterhome-nov26-2026-pulse.jpg",
  "points": [
    "11月至今售出4,454套",
    "同比由+351转为-37套",
    "中位价$860,000同比-5.0%"
  ],
  "source": "EnterHome GTA快照 · 11月26日更新",
  "summary": "EnterHome 11月26日快照：11月1–26日GTA售出4,454套，同比-37套（去年同期4,491套），一天前还是+351套领先；环比10月同期+1,185套。中位成交价$860,000，同比-5.0%、环比-0.6%；中位售期69天，比去年同期快2天。本条为第三方滚动快照，并非TRREB完整月报。",
  "tags": [
    "11月成交",
    "月中快照",
    "中位价"
  ],
  "time": "07:00",
  "title": "11月至今GTA售出4,454套：同比领先一日翻转为-37套，中位价跌5.0%",
  "url": "https://www.enterhome.ca/research/gta",
  "wendyNote": "同比领先一天翻转为小幅落后，别把单日快照当趋势——去年11月26日单日基数高达628套，基数效应就能翻转数字。真正稳定的信号是中位价同比仍跌5%、售期69天。买家继续按“可挑、可谈”操作；卖家定价仍贴市场。注意这是抽样快照、非完整MLS统计。"
},
{
  "date": "2026-11-26",
  "firstHand": true,
  "heat": 64,
  "id": "alto-expropriation-nov24-2026",
  "image": "/summaries/alto-expropriation-nov24-2026-verified.svg",
  "points": [
    "11月20日联邦动议草案",
    "拟设书面异议及处理程序",
    "优先购买权不等于禁止出售"
  ],
  "source": "加拿大财政部 · 11月20日动议草案 Division 44",
  "summary": "11月20日公布的预算实施动议草案Division 44拟修改High-Speed Rail Network Act。拟议第21条规定，在征地意向公告后30天内提出书面异议，第22条规定部长考虑异议汇总报告后在180天内确认或放弃征地意向；草案也调整优先购买权、禁建通知等条款。这是拟议文本，不能当作新条款已经生效。",
  "tags": [
    "政策草案",
    "高铁征地",
    "产权尽调"
  ],
  "time": "07:00",
  "title": "政策观察：Alto高铁征地程序拟调整，须区分草案与现行法",
  "url": "https://www.canada.ca/en/department-finance/corporate/laws-regulations/draft-legislation/2026/11-nwmm-amvm.html",
  "wendyNote": "对可能涉及高铁走廊的交易，核查具体物业上的登记、通知、拟征权益及适用期限，比按笼统的走廊地图推断更重要。优先购买权不等于八年禁止出售，也不能据草案判断所有沿线物业已被冻结。行动：将任何具体Alto通知或产权登记交由客户律师核查，并跟进正式法案进度。"
},
{
  "id": "durham-coownership-fraud-nov24-2026",
  "heat": 70,
  "tags": [
    "GTA交易",
    "合资投资",
    "警方通报"
  ],
  "title": "Durham警方公布地产合资诈骗指控：涉$70,000，称未购入物业",
  "summary": "Durham警方11月24日通报，一宗8月开始调查的案件涉嫌以共同持有投资物业、出售后分润为由取得受害人$70,000；警方称资金未被投资，也未购买物业。两名Oshawa居民于11月17日被捕，各被控一项超过$5,000诈骗罪；指控尚未经法院证实。公布日期与拘捕日期不同，不应写成昨日才发生拘捕。",
  "wendyNote": "对地产共同投资客户，漂亮的回报安排不能替代产权、资金流与合同核查。行动：付款前请独立律师核验拟购物业、产权持有结构、书面协议及资金接收安排，不仅凭投资人截图或口头承诺。",
  "source": "Durham Regional Police官方11月24日通报；示意图：本简报依据警方资料制作",
  "url": "https://www.drps.ca/news/posts/two-arrested-following-real-estate-investment-fraud-investigation/",
  "points": [
    "警方11月24日公布",
    "涉嫌合资投资取得$70,000",
    "两人被控；指控未获法院证实"
  ],
  "date": "2026-11-25",
  "time": "08:45",
  "firstHand": true,
  "image": "/summaries/durham-coownership-fraud-nov24-2026.svg"
},
{
  "id": "wynford-heritage-council-nov2026-update",
  "heat": 62,
  "tags": [
    "416规划",
    "文保",
    "近期决定"
  ],
  "title": "39 Wynford文保议项获议会通过，改建尽调须另核对受保护范围",
  "summary": "市府最新议项记录显示，议会于11月18–19日无修订通过39 Wynford Drive文保事项，维持拟指定决定，并授权引入依据Ontario Heritage Act的指定条例；记录列示By-law 10-2027。11月24日媒体再次报道此事。本条描述议会记录中的决定，不据此声称地产重建方案获批；涉及修改、搬移或拆除时仍应核查最终条例、受保护属性及所需许可。",
  "wendyNote": "对Don Mills一带拟改建或投资物业，分区容量与文保要求需要同时审查。行动：把市府议项2027.CC1.5及最终条例交规划专业人士或律师核对，再评估成本和开发时间，不将文保简单理解为完全不能开发。",
  "source": "多伦多市议会11月18–19日决定记录；11月24日媒体跟进；示意图：本简报依据官方记录制作",
  "url": "https://secure.toronto.ca/council/agenda-item.do?item=2027.CC1.5",
  "points": [
    "议会11月18–19日通过议项",
    "39 Wynford拟指定文保决定维持",
    "重建方案和文保许可分开核查"
  ],
  "date": "2026-11-25",
  "time": "08:45",
  "firstHand": true,
  "image": "/summaries/wynford-heritage-council-nov2026-update.svg"
},
{
  "id": "google-core-complete-dec-preview-nov24-2026",
  "heat": 60,
  "tags": [
    "网站获客",
    "SEO",
    "实质更新"
  ],
  "title": "Google确认11月核心更新结束；12月下一轮仅作预告，尚未推出",
  "summary": "Google官方状态页11月24日确认11月核心更新完成，改变了此前“仍在推出”的状态；同日预告12月核心更新，计划12月发布，涉及理解复杂问题、内容相关性及个性化结果。这是预告，不能写作12月更新已于11月24日启动。官方通用指引建议核心更新完成后至少等一整周，再评估Search Console表现。",
  "wendyNote": "Insights及社区页面现在可以准备前后对照，但不应将短期波动直接归因于内容优劣。行动：以11月24日为完成节点，12月1日或之后比较查询、页面及点击表现，并将下一轮更新单独标注。",
  "source": "Google Search官方11月24日状态更新；示意图：本简报依据官方时间线制作",
  "url": "https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X",
  "points": [
    "11月更新于11月24日完成",
    "12月更新仅预告，未开始",
    "至少等待一整周再评估"
  ],
  "date": "2026-11-25",
  "time": "08:45",
  "firstHand": true,
  "image": "/summaries/google-core-complete-dec-preview-nov24-2026.svg"
},
{
  "id": "cloudflare-search-for-agents-nov25-2026",
  "heat": 56,
  "tags": [
    "AI工具",
    "网站检索",
    "Beta"
  ],
  "title": "Cloudflare推出Search for Agents，让AI助手检索网站公开内容",
  "summary": "Cloudflare 11月25日推出Search for Agents，控制台示例标为Beta；启用后会创建AI Search实例、索引网站内容，并提供域名下的搜索端点及发现元数据。它返回相关Markdown内容，不是替网站生成AI答案。所有计划可用，但受AI Search计费及额度限制；并不保证Google排名提升或AI推荐。",
  "wendyNote": "社区介绍、房源FAQ和Insights可评估作为可检索资料，但不应默认索引客户私人文件或受限房源数据。行动：先在测试环境列出公开内容范围、过期内容处理和费用上限，再决定是否接入；本次不修改网站访问设置。",
  "source": "Cloudflare官方11月25日发布；示意图：本简报依据官方功能制作",
  "url": "https://developers.cloudflare.com/changelog/post/2026-11-25-search-for-agents/",
  "points": [
    "创建AI Search索引及搜索端点",
    "返回Markdown相关内容而非AI答案",
    "Beta；适用计费与额度"
  ],
  "date": "2026-11-25",
  "time": "08:45",
  "firstHand": true,
  "image": "/summaries/cloudflare-search-for-agents-nov25-2026.svg"
},
{
  "date": "2026-11-25",
  "firstHand": false,
  "heat": 72,
  "id": "dec-hike-odds-nov25-2026",
  "image": "https://www.bankofcanada.ca/wp-content/uploads/2022/01/default-og-image.jpg",
  "points": [
    "2%总CPI目标不变",
    "更重视CPI-trim及CPIX并推仪表板",
    "市场报价76%/71%，非央行决定"
  ],
  "source": "加拿大央行11月24日讲话；bips 11月25日市场报价汇总；图：加拿大央行",
  "summary": "Macklem 11月24日在多伦多讲话：2%目标针对总CPI，核心通胀仅是判断依据；央行将更重视CPI-trim及CPIX，并上线更广泛的通胀仪表板。若通胀过高持续太久，需要提高政策利率，但这不是12月9日的加息承诺。bips 11月25日早间汇总的预测市场加息报价为Polymarket 76%、Kalshi 71%，高于24日52%及49%；这些是平台价格信号，不是央行预测或保证的概率。",
  "tags": [
    "央行议息",
    "加息概率",
    "12月9日"
  ],
  "time": "07:00",
  "title": "Macklem讲话实质更新：更重视CPI-trim与CPIX，市场加息报价上升",
  "url": "https://www.bankofcanada.ca/2026/11/canadas-monetary-policy-framework-a-trusted-anchor-in-uncertain-waters/",
  "wendyNote": "对买家及续贷客户，不能把讲话、市场报价或通胀目标当作个人贷款报价。行动：向贷款经纪索取当前书面条款及有效期，分别测算利率不变和增加0.25个百分点；实际月供变化取决于本金、摊销期及付款类型，不能把仅利息增量当作月供增量。"
},
{
  "date": "2026-11-25",
  "firstHand": false,
  "heat": 60,
  "id": "enterhome-nov25-2026-pulse",
  "image": "/summaries/enterhome-nov25-2026-pulse.jpg",
  "points": [
    "11月至今售出4,214套",
    "同比+351套领先扩大",
    "中位价$864,000同比-5.1%"
  ],
  "source": "EnterHome GTA快照 · 11月25日更新",
  "summary": "EnterHome 11月25日快照：11月1–25日GTA售出4,214套，同比+351套、环比10月同期+1,106套，领先幅度较24日的+174套翻倍；中位成交价$864,000，同比-5.1%、环比-0.7%；中位售期69天，比去年同期快2天。量升价跌，仍是买方市场。",
  "tags": [
    "11月成交",
    "月中快照",
    "中位价"
  ],
  "time": "07:00",
  "title": "11月至今GTA售出4,214套：同比领先扩大至+351套，中位价跌5.1%",
  "url": "https://www.enterhome.ca/research/gta",
  "wendyNote": "销量领先幅度一天翻倍到+351套，是11月以来最强的量能信号，但中位价同比跌幅仍在5%以上——买家在挑、也在谈，价格还没跟上量。买家继续按“可挑、可谈”操作；卖家别被销量数字带偏，定价仍贴市场。注意这是抽样快照、非完整MLS统计。"
},
{
  "date": "2026-11-25",
  "firstHand": true,
  "heat": 62,
  "id": "td-ontario-arrears-nov2026",
  "image": "/summaries/td-ontario-arrears-nov2026.jpg",
  "points": [
    "安省拖欠率0.34%近峰值",
    "约为疫前0.12%的三倍",
    "TD料明年中企稳回落"
  ],
  "source": "TD Economics 11月19日报告（补录）",
  "summary": "TD Economics 11月19日报告《Canadian Consumers: Bending, Not Breaking》：安省房贷拖欠率8月升至0.34%，约为疫前常态0.12%的三倍，逼近2008–09年金融危机峰值0.43%，约每300户就有一户断供90天以上；最脆弱的是2021–22年高点入市的买家。TD预计拖欠率明年年中企稳、下半年逐步回落。",
  "tags": [
    "房贷拖欠",
    "安省",
    "续贷压力"
  ],
  "time": "07:00",
  "title": "安省房贷拖欠率0.34%逼近金融危机峰值，TD料明年中企稳",
  "url": "https://economics.td.com/can-consumers-2026",
  "wendyNote": "0.34%听着小，但已是疫前三倍、离金融危机峰值只差0.09个百分点——压力真实存在，只是还没到系统性层面。对2021–22年高点买入、明年续贷的屋主，现在就该和贷款经纪算好新月供；对买家，这意味着明年可能有更多急售房源出现，但别指望大面积抛售，TD判断明年中企稳。"
},
{
  "id": "arbo-phase2-3160-application-nov20-2026",
  "heat": 71,
  "tags": [
    "North York",
    "住房规划",
    "近期更新"
  ],
  "title": "North York Arbo二期申请约3,160户：学校和配套仍属规划",
  "summary": "多伦多市府11月20日通知收到1350 Sheppard Avenue West的Arbo Phase 2分区修订及分割规划申请：拟建6至35层建筑，约3,160户住宅及10,000平方米非住宅空间，包括零售、社区空间、潜在小学和托儿所，并拟提供1.54公顷公园用地及0.96公顷开放空间。现阶段是申请，不是已获批供应或确定学校；不可将此前一期批准视为本次二期批准。",
  "wendyNote": "对Downsview附近买卖与租赁客户，这是未来密度及配套的尽调线索，不足以保证升值、学校建成或确定学区。行动：将申请26 257236 NNY 06 OZ及26 257298 NNY 06 SB加入社区资料，清楚标注“拟议”。",
  "url": "https://secure.toronto.ca/nm/api/individual/notice/8046.do",
  "source": "多伦多市府11月20日公告 · 近期规划；示意图：本简报依据官方数据制作",
  "points": [
    "Arbo二期拟约3,160户",
    "拟6至35层；含社区及商业空间",
    "申请非批准；小学为潜在配套"
  ],
  "date": "2026-11-24",
  "time": "08:40",
  "firstHand": true,
  "image": "/summaries/arbo-phase2-3160-application-nov20-2026.svg"
},
{
  "id": "gemini-file-slicing-nov23-2026",
  "heat": 58,
  "tags": [
    "AI工具",
    "地产文件"
  ],
  "title": "Gemini API新增文件分段读取，可只检查指定页或表格区域",
  "summary": "Google 11月23日发布Gemini API原生文件切片控制，并增加Office及OpenDocument文件上传支持。开发者可指定PDF或文档页码、工作表区域及音视频片段，只为模型实际检查的部分计入相应token；原文件大小和页数限制仍适用。功能面向API及开发流程，不代表所有聊天界面都已具备相同控件。",
  "wendyNote": "对于Status Certificate附件、楼盘资料及费用表，可先定位章节再精读，减少不相关内容。行动：用公开或虚构文件测试指定页提取，并要求输出原页码、复核遗漏条款；正式法律判断仍由律师完成。",
  "url": "https://blog.google/innovation-and-ai/technology/developers-tools/file-slicing-controls/",
  "source": "Google官方11月23日发布；示意图：本简报依据官方功能制作",
  "points": [
    "可选页码、单元格及媒体片段",
    "支持Office/OpenDocument上传",
    "API功能，原上传限制仍适用"
  ],
  "date": "2026-11-24",
  "time": "08:40",
  "firstHand": true,
  "image": "/summaries/gemini-file-slicing-nov23-2026.svg"
},
{
  "id": "cloudflare-image-metadata-nov23-2026",
  "heat": 54,
  "tags": [
    "网站图片",
    "版权资料",
    "数字营销"
  ],
  "title": "Cloudflare图片优化扩展元数据保留，可携带版权署名",
  "summary": "Cloudflare 11月23日扩展Images的EXIF、XMP及部分IPTC-IIM元数据保留能力，可在支持的输入与输出格式之间保留摄影版权及署名等信息，例如JPEG转WebP。支持范围按格式不同；此更新并未改变原有Content Credentials功能，普通元数据本身不能证明照片真实或未使用AI。",
  "wendyNote": "房源图片压缩及格式转换时，摄影师署名与使用权资料可能需要保留，但必须同时审查隐私字段。行动：在测试图上检查版权署名是否保留、是否包含不应公开的GPS等信息，再决定设置；不假定现网站已采用该服务。",
  "url": "https://developers.cloudflare.com/changelog/post/2026-11-23-expanded-metadata-preservation/",
  "source": "Cloudflare官方11月23日更新；示意图：本简报依据官方格式说明制作",
  "points": [
    "扩展EXIF及XMP格式支持",
    "可保留部分IPTC版权署名",
    "普通元数据不是照片真实性认证"
  ],
  "date": "2026-11-24",
  "time": "08:40",
  "firstHand": true,
  "image": "/summaries/cloudflare-image-metadata-nov23-2026.svg"
},
{
  "id": "statcan-assessment-values-2025-nov23-2026",
  "heat": 49,
  "tags": [
    "地产数据",
    "评估口径",
    "近期发布"
  ],
  "title": "统计局开放2025课税年度物业评估值数据，不是新成交价报告",
  "summary": "统计局11月23日宣布，各省及地区2025课税年度住宅和非住宅物业评估值数据现可按要求索取，并修订2023及2024年数据。简短公告没有列出多伦多房价、成交或租金涨跌，也没有宣布安省住宅重新评估。本条是新数据可用性消息，不应据此推断当前市场价格方向。",
  "wendyNote": "实务上应把课税评估资料与当前可比成交证据分开解释，避免客户把统计发布当成个别住宅最新估价。行动：在买卖或投资分析表分别注明评估年份、地税账单与可比成交日期；需要研究数据时再向统计局索取。",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261123/dq261123d-eng.htm",
  "source": "加拿大统计局11月23日发布；示意图：本简报依据官方数据说明制作",
  "points": [
    "2025课税年度评估值可索取",
    "2023及2024数据修订",
    "并非今日成交价格或安省重估"
  ],
  "date": "2026-11-24",
  "time": "08:40",
  "firstHand": true,
  "image": "/summaries/statcan-assessment-values-2025-nov23-2026.svg"
},
{
  "date": "2026-11-24",
  "firstHand": false,
  "heat": 60,
  "id": "dec-hike-odds-nov24-2026",
  "image": "https://www.bankofcanada.ca/wp-content/uploads/2022/01/default-og-image.jpg",
  "points": [
    "Polymarket加息52%；Kalshi49%",
    "今日12:25稿件、12:40讲话",
    "市场价格信号不是央行决定"
  ],
  "source": "bips 11月24日报价汇总；加拿大央行最新讲话通知；图：加拿大央行",
  "summary": "bips 11月24日早间汇总的12月9日议息预测市场报价为：Polymarket加息52%、按兵不动48%；Kalshi加息49%、按兵不动50%、降息1%。这只是不同平台当时的价格信号，不是央行预测或可保证的统计概率。央行最新通知将今天12:40讲话题目列为“Canada’s monetary policy framework: A trusted anchor in uncertain waters”，稿件12:25公开；早间不能预写内容。这是讲话主题及报价快照更新，不是利率决定。",
  "tags": [
    "央行议息",
    "加息概率",
    "12月9日"
  ],
  "time": "07:00",
  "title": "今日利率观察：预测市场报价分歧，Macklem午间谈货币政策框架",
  "url": "https://bips.ca/resources/bank-of-canada-forecasting",
  "wendyNote": "浮动房贷客户应关注政策风险，但市场报价不能替代贷款机构报价，固定利率也可能随债券市场变化。行动：对当前书面贷款报价做不变及加息0.25个百分点两种预算，讲话后只跟进实际公布的信息。"
},
{
  "date": "2026-11-24",
  "firstHand": false,
  "heat": 56,
  "id": "enterhome-nov24-2026-pulse",
  "image": "/summaries/enterhome-nov24-2026-pulse.jpg",
  "points": [
    "11月至今售出3,785套",
    "同比+174套继续领先",
    "中位价$865,000同比-5.5%"
  ],
  "source": "EnterHome GTA快照 · 11月24日更新",
  "summary": "EnterHome 11月24日快照：11月1–24日GTA售出3,785套，同比+174套、环比10月同期+846套，领先幅度较23日的+91套扩大；中位成交价$865,000，同比-5.5%、环比-0.2%；中位售期69天，比去年同期快2天。量升价跌，仍是买方市场。",
  "tags": [
    "11月成交",
    "月中快照",
    "中位价"
  ],
  "time": "07:00",
  "title": "11月至今GTA售出3,785套：领先去年幅度扩大，中位价同比跌5.5%",
  "url": "https://www.enterhome.ca/research/gta",
  "wendyNote": "销量连续两天跑赢去年，领先幅度从+91扩大到+174，是个实在的积极信号，但中位价同比跌幅也从-4.9%扩大到-5.5%——量回暖不等于价格反转。买家继续按“可挑、可谈”操作；卖家别被销量数字带偏，定价仍贴市场。注意这是抽样快照、非完整MLS统计。"
},
{
  "date": "2026-11-23",
  "firstHand": false,
  "heat": 66,
  "id": "benjamin-tal-eighth-inning-nov2026",
  "image": "/summaries/benjamin-tal-eighth-inning-nov2026.jpg",
  "points": [
    "楼市调整进入第八局",
    "高层Condo仍处衰退",
    "低层住宅已在改善"
  ],
  "source": "CIBC副首席经济学家Benjamin Tal 11月17日演讲 · Storey Team 11月18日刊出",
  "summary": "CIBC副首席经济学家Benjamin Tal 11月17日对多伦多经纪人演讲：楼市调整进入“第八局”，未来3–6个月是过渡期，2027下半年至2028年市场将转忙；高层Condo明确处于衰退，低层住宅已在改善；预计央行再加一次息后暂停，利率不会回到疫情低位；转售Condo售价已低于重建成本，新供应正在悄悄断流。",
  "tags": [
    "专家展望",
    "Condo市场",
    "2027展望"
  ],
  "time": "07:00",
  "title": "CIBC副首席经济学家Tal：楼市调整进入第八局，低层已改善、Condo仍衰退",
  "url": "https://storeyteam.ca/what-benjamin-tal-just-told-toronto-realtors-about-where-the-market-is-headed/",
  "wendyNote": "Tal的判断和我们的盘面一致：Condo买家现在有议价窗口，因为转售价低于重建成本、卖家肯谈，但这个窗口不会一直开——新建供应断流两年后会反过来推高价格。低层卖家可以开始收紧议价空间，Condo卖家未来3–6个月仍须按实价定价、好好呈现。"
},
{
  "date": "2026-11-23",
  "firstHand": false,
  "heat": 63,
  "id": "dec-hike-odds-nov23-2026",
  "image": "/summaries/dec-hike-odds-nov23-2026.jpg",
  "points": [
    "Polymarket加息概率49%",
    "Kalshi仅41%押注加息",
    "4位经济学家3人押按兵不动"
  ],
  "source": "bips 12月议息预测追踪 · 11月23日",
  "summary": "bips 11月23日追踪：12月9日议息，Polymarket加息概率49%、按兵不动51%，Kalshi加息仅41%；4位已表态的经济学家中3人押按兵不动、仅1人押加息。与11月19日约64%的加息概率相比，市场预期已翻转为按兵不动占优；11月24日行长Macklem在多伦多经济俱乐部讲话或是下一个变数。",
  "tags": [
    "央行议息",
    "加息概率",
    "12月9日"
  ],
  "time": "07:00",
  "title": "12月加息概率跌破五成：预测市场转押央行按兵不动",
  "url": "https://bips.ca/resources/bank-of-canada-forecasting",
  "wendyNote": "加息概率翻转对浮动利率客户是喘息信号，但49%对41%仍是五五开，绝不是“不会加”。12月9日之前，12月4日就业数据和明天Macklem讲话都可能再翻盘——浮动利率客户按“可能再加一次”留预算，续贷别赌单边。"
},
{
  "date": "2026-11-23",
  "firstHand": false,
  "heat": 55,
  "id": "enterhome-nov23-2026-pulse",
  "image": "/summaries/enterhome-nov23-2026-pulse.jpg",
  "points": [
    "11月至今售出3,515套",
    "同比+91套反超去年",
    "中位价$865,000同比-4.9%"
  ],
  "source": "EnterHome GTA快照 · 11月23日更新",
  "summary": "EnterHome 11月23日快照：11月1–23日GTA售出3,515套，同比+91套、环比10月同期+577套；中位成交价$865,000，同比-4.9%、环比基本持平；中位售期68天，比去年同期快3天。销量跑赢去年但价格仍在跌，量价组合仍是买方市场。",
  "tags": [
    "11月成交",
    "月中快照",
    "中位价"
  ],
  "time": "07:00",
  "title": "11月至今GTA售出3,515套：销量反超去年同期，中位价同比跌4.9%",
  "url": "https://www.enterhome.ca/research/gta",
  "wendyNote": "11月销量反超去年是积极信号，但要冷静：这是成交量，不是价格反转——中位价同比仍跌近5%。对买家，现在是挑房窗口，议价空间还在；对卖家，别把销量回暖当成可以抬价的理由，定价仍要贴着市场走。注意这是抽样快照、非完整MLS统计。"
},
{
  "id": "kennedy-danforth-rental-hearing-nov25-2026",
  "heat": 72,
  "tags": [
    "Scarborough",
    "租赁拆建",
    "本周观察"
  ],
  "title": "Scarborough拆租房听证11月25日举行：拟建276户，含8户替代租赁单位",
  "summary": "市府11月3日通知已安排11月25日9:30起，由Scarborough Community Council审议411及415 Kennedy Road、636–646 Danforth Road的出租住房拆除申请。方案拟拆8户租赁单位，建设23层、276户混合用途建筑，包含8户替代租赁单位。相关分区申请虽已获OLT批准，但本次租赁拆除程序仍须审议，不能写作已获拆除许可或即将招租。直接发言登记截止11月24日中午12:00。",
  "wendyNote": "附近买家、房东及租客需关注租赁替代、搬迁安排与未来施工，而非只看总户数。行动：将申请20 211505 ESC 20 RH加入社区尽调清单；如客户需要参与，按公告自行登记，核对会后正式决定。",
  "url": "https://secure.toronto.ca/nm/api/individual/notice/8007.do",
  "source": "多伦多市府11月3日公告 · 11月24–25日程序观察；示意图：本简报依据官方资料制作",
  "date": "2026-11-23",
  "time": "08:25",
  "firstHand": true,
  "image": "/summaries/kennedy-danforth-rental-hearing-nov25-2026.svg",
  "points": [
    "11月25日9:30拆租房听证",
    "拟276户，含8户替代租赁",
    "发言登记11月24日中午截止"
  ]
},
{
  "id": "statcan-payroll-gdp-nov2026-watch",
  "heat": 69,
  "tags": [
    "经济日程",
    "房贷预算",
    "观察事项"
  ],
  "title": "经济日程更新：GDP与11月就业已公布，12月9日议息待定",
  "summary": "11月30日GDP和12月4日08:30的11月劳动力调查均已公布，实际结果见对应独立条目，本观察项的两项预告已兑现。下一次央行利率公告为12月9日09:45，决定尚未公布；不预报其结果。",
  "wendyNote": "已公布经济数据与贷款方实际报价需要分开。行动：本周出价及续贷客户确认当前书面报价、锁息期限与融资条件日期，再按客户预算与当地可比成交决定，不把央行政策利率当作房贷报价。",
  "url": "https://www150.statcan.gc.ca/n1/dai-quo/cal2-eng.htm",
  "source": "统计局及央行官方日程 · 12月4日状态复核",
  "date": "2026-11-23",
  "time": "08:25",
  "firstHand": true,
  "image": "/summaries/statcan-payroll-gdp-nov2026-watch-dec2.svg",
  "points": [
    "11月30日GDP已公布",
    "12月4日11月就业已公布",
    "12月9日09:45：央行议息"
  ]
},
{
  "id": "toronto-tax-rent-reduction-dec2026-watch",
  "heat": 77,
  "tags": [
    "租务规则",
    "年末核查",
    "期限观察"
  ],
  "title": "年末租务核查：符合地税降幅条件的物业，留意12月15日租金减免通知",
  "summary": "多伦多市府现行指引说明，符合条件的出租物业若年度地税降幅超过2.49%，可触发RTA第131条下的自动减租；市府向租客发通知的年度期限为12月15日，减租通常12月31日生效。租金降幅并不等于地税降幅，须按物业税类乘15%或20%计算并核对适用条件。这是既有规则的年末观察，不是今日新政策，也不是所有出租屋统一减租。",
  "wendyNote": "租赁续约、出租物业买卖及收益估算，应核对合法租金有没有受税务通知影响。行动：请房东核对2025及2026地税单和市府通知，将适用变动交专业人士确认后更新租金记录。",
  "url": "https://www.toronto.ca/services-payments/property-taxes-utilities/property-tax/rent-reduction/",
  "source": "多伦多市府现行指引 · 12月5日复核；12月15日/31日期限观察；示意图：Hot Radar",
  "date": "2026-11-23",
  "time": "08:25",
  "firstHand": true,
  "image": "/summaries/brief-dec5-rent.svg",
  "points": [
    "有条件：地税降幅超过2.49%",
    "12月15日通知；12月31日生效",
    "租金降幅须按税类计算"
  ]
},
{
  "id": "cloudflare-pi16-agent-wait-nov20-2026",
  "heat": 53,
  "tags": [
    "AI工作流程",
    "近期工具更新"
  ],
  "title": "近期AI工具：Cloudflare助手可暂停等待人工答复，再恢复执行",
  "summary": "Cloudflare 11月20日发布Agents SDK v0.34.0对Pi 1.6的支持。工具可等待人工答复、信号或期限，等待期间不保持Durable Object调用运行；beforeTool可用于执行前人工确认。它是开发者能力，不会自动为现有网站增加审批功能。官方提示升级后Pi 1.5无法继续运行新版会话，需评估兼容性。",
  "wendyNote": "地产AI处理报价草稿、交接安排或待审核文案时，可让流程真正等待人工决定，而非持续运行。行动：只在测试环境用虚构资料验证“生成草稿—等待确认—恢复”的流程，评估成本和兼容性后再决定是否采用。",
  "url": "https://developers.cloudflare.com/changelog/post/2026-11-20-pi-harness-pi-1-6/",
  "source": "Cloudflare官方11月20日更新 · 开发者工具；示意图：本简报依据官方流程制作",
  "date": "2026-11-23",
  "time": "08:25",
  "firstHand": true,
  "image": "/summaries/cloudflare-pi16-agent-wait-nov20-2026.svg",
  "points": [
    "Pi 1.6工具可暂停等待信号",
    "可在执行前等待人工确认",
    "开发者配置；须评估兼容性"
  ]
},
{
  "id": "cloudflare-hosted-images-analytics-nov20-2026",
  "heat": 51,
  "tags": [
    "网站技术",
    "图片数据",
    "近期更新"
  ],
  "title": "网站技术：Cloudflare Images新增图片请求分析，能查错误和来源",
  "summary": "Cloudflare 11月20日推出Hosted Images Analytics，可查看最多30天的托管图片传输数据，按来源、国家、状态码等筛选，并查看最常请求的图片及变体。适用范围是存储在Cloudflare Images的资产；图片请求数不是独立访客数、阅读人数或客户线索，也不代表现有网站已接入该服务。",
  "wendyNote": "对于房源图库和社区页面，可帮助定位图片失效、异常请求与常用尺寸，但不能独立衡量获客成效。行动：先确认网站实际图片托管方式；若使用该服务，再结合页面访问与咨询转化数据评估。",
  "url": "https://developers.cloudflare.com/changelog/post/2026-11-20-hosted-image-delivery-analytics/",
  "source": "Cloudflare官方11月20日更新；示意图：本简报依据官方功能资料制作",
  "date": "2026-11-23",
  "time": "08:25",
  "firstHand": true,
  "image": "/summaries/cloudflare-hosted-images-analytics-nov20-2026.svg",
  "points": [
    "最多30天托管图片请求数据",
    "支持来源及状态码筛选",
    "请求数不是独立访客或线索"
  ]
},
{
  "id": "cosburn-agi-application-nov21-2026",
  "heat": 66,
  "source": "TorontoToday · 11月21日报道；LTB现行指引；示意图：本简报",
  "firstHand": false,
  "tags": [
    "416租赁",
    "AGI申请"
  ],
  "points": [
    "50 Cosburn申请额6.67%",
    "租客提出争议；非已批准",
    "资本支出申请受LTB审核"
  ],
  "image": "/summaries/cosburn-agi-nov21-2026.svg",
  "title": "50 Cosburn涨租争议：6.67%是AGI申请，不是已批准涨幅",
  "summary": "TorontoToday 11月21日报道，50 Cosburn Avenue房东提出6.67%的超指导线涨租（AGI）申请，以阳台及车库工程为依据，租客组织正提出争议。报道所述为申请，并无已批准裁决。LTB现行指引要求资本支出申请接受审核，并说明仅有申请或通知不等于额外涨幅已获批准；本案不代表安省出台新租金规则。",
  "wendyNote": "对出租物业估值及房东建议，应把当前合法租金与尚待审批的收入分开。行动：尽调时索取L5申请、租金通知及LTB命令，不把待批AGI计作确定收入。",
  "url": "https://www.torontotoday.ca/local/real-estate-housing/toronto-tenants-fourth-unjustified-above-guideline-rent-increase-less-than-10-years-13043824",
  "date": "2026-11-22",
  "time": "08:45"
},
{
  "id": "apps-script-gemini-ga-nov16-2026",
  "heat": 54,
  "source": "Google Workspace官方 · 11月16日近期更新；图：Google开发者文档",
  "firstHand": true,
  "tags": [
    "AI工具",
    "地产工作流程"
  ],
  "points": [
    "Apps Script内生成修改调试代码",
    "可逐项接受或拒绝建议",
    "需要合资格许可及设置"
  ],
  "image": "https://developers.google.com/static/apps-script/images/gemini-accept-reject.gif",
  "title": "近期AI工具：Apps Script的Gemini侧栏正式开放，支持逐项审阅代码",
  "summary": "Google 11月16日发布说明，Apps Script编辑器的Gemini侧栏已正式开放，可生成、修改与调试代码，并逐项接受或拒绝建议。官方文档列有合资格Google Workspace或Google AI许可及管理员设置要求，不是所有免费账户自动可用。这是近期功能补充，不是11月22日新发布。",
  "wendyNote": "可帮助整理看房反馈、表格及文档，但不是开箱即用的地产系统。行动：先用虚构看房反馈测试一个仅生成汇总文档、不发邮件的脚本，逐项检查代码和所需权限。",
  "url": "https://developers.google.com/apps-script/guides/gemini",
  "date": "2026-11-22",
  "time": "08:45"
},
{
  "id": "google-core-nov2026-rollout-watch",
  "heat": 52,
  "source": "Google Search官方状态及指引 · 11月22日核查；持续观察；示意图：本简报",
  "firstHand": true,
  "tags": [
    "网站获客",
    "SEO观察"
  ],
  "points": [
    "11月10日启动全球核心更新",
    "截至核查未见结束公告",
    "结束后至少一周再评估"
  ],
  "image": "/summaries/google-core-nov22-2026-watch.svg",
  "title": "网站获客观察：Google 11月核心更新仍未公布结束",
  "summary": "截至11月22日早间核查，Google官方状态页仍只显示11月10日启动的全球、全语言核心更新，原预计最多约两周，未显示结束公告；不应把约两周视为确定结束日。这是持续观察事项，不是今日新算法发布。Google建议完成后至少等待一整周，再比较Search Console数据。",
  "wendyNote": "Insights和社区页面的搜索表现需与更新窗口分开分析，不能仅凭短期波动判断改版效果。行动：记录更新前的曝光、点击和查询基线，待官方确认结束后一周再评估，避免因短期波动批量改写页面。",
  "url": "https://status.search.google.com/incidents/WLxcJyC6jMWMfryxsKMc",
  "date": "2026-11-22",
  "time": "08:45"
},
{
  "date": "2026-11-22",
  "firstHand": true,
  "heat": 70,
  "id": "ratehub-affordability-oct2026",
  "image": "/summaries/ratehub-oct2026-verified.svg",
  "points": [
    "13城负担能力全线恶化",
    "5年固定均值4.99% +43基点",
    "多伦多月供增约$200"
  ],
  "source": "Ratehub.ca原始报告 · 11月19日；11月20日媒体跟进；示意图：本简报依据报告数据制作",
  "summary": "Ratehub.ca 11月19日发布10月负担能力报告：13个研究城市的负担能力均恶化。研究采用的大行五年固定平均利率由9月4.56%升至10月4.99%；多伦多模型所需年收入增加$6,680，月供增加约$200。模型假设首付10%、25年摊销、年地税$4,000、月暖气$150；这不是今日最优惠利率或个人贷款报价。",
  "tags": [
    "负担能力",
    "固定利率",
    "10月数据"
  ],
  "time": "07:00",
  "title": "10月负担能力13城全线恶化：多伦多买房所需收入增$6,680",
  "url": "https://www.ratehub.ca/blog/home-affordability-canada-october-2026/",
  "wendyNote": "对416及GTA买卖，房价降低不保证月供同步下降；城市模型也不能代替具体房源预算。行动：按客户最新书面贷款报价、实际首付、地税与管理费重算购买上限，再安排出价。"
},
{
  "date": "2026-11-22",
  "firstHand": true,
  "heat": 68,
  "id": "td-variable-mortgages-35pct-nov2026",
  "image": "https://economics.td.com/domains/economics.td.com/images/reports/ms/can-consumers-2026/chart4.png",
  "points": [
    "浮动按揭占存量35%创新高",
    "TD预计1月再加息",
    "安省拖欠率0.34%逼近危机峰值"
  ],
  "source": "TD Economics原始研究 · 11月19日；11月20日媒体跟进；图表：TD Economics",
  "summary": "TD 11月19日研究称，浮动利率占加拿大存量按揭35%；安省8月按揭拖欠率0.34%，高于疫前0.12%，但仍低于金融危机峰值0.43%。浮动且付款额调整的借款人更快感受利率变动，固定付款额者主要先受利息占比影响。TD预计1月再加息、安省拖欠率于2027年中趋稳，均为预测，不是央行决定。",
  "tags": [
    "浮动按揭",
    "拖欠率",
    "利率展望"
  ],
  "time": "07:00",
  "title": "TD：浮动按揭占35%，安省8月按揭拖欠率升至0.34%",
  "url": "https://economics.td.com/can-consumers-2026",
  "wendyNote": "拖欠率上升值得做现金流核查，但不能据此推断GTA将出现大量急售。行动：与续贷或高杠杆客户分别测算当前报价及加息0.25个百分点的现金流，核实付款类型与备用资金。"
},
{
  "id": "boc-slos-q3-nov20-2026",
  "heat": 77,
  "source": "加拿大央行 · 11月20日发布安排及Q3调查表；图：加拿大央行",
  "tags": [
    "贷款调查",
    "房贷议价"
  ],
  "points": [
    "Q3房贷条件净值 -26.27",
    "价格条件 -52.55；非价格 0",
    "调查净值不是贷款利率"
  ],
  "image": "https://www.bankofcanada.ca/wp-content/uploads/2022/01/default-og-image.jpg",
  "title": "央行Q3贷款调查：房贷价格条件趋松，审批条件未同步放宽",
  "summary": "央行11月20日安排发布Senior Loan Officer Survey。当前Q3表格中，房贷总体条件意见净值为-26.27（Q2为0.64），价格条件-52.55，非价格条件0；负值表示净宽松，0表示净不变。它反映第三季度受访机构意见，并非房贷利率或降息幅度，也不是新的央行政策利率决定。",
  "wendyNote": "对安省买家和续贷客户，价格竞争与资格审批要分开理解；季度调查不能替代今天的书面报价。行动：请贷款经纪同时核实利率、费用、审批材料和报价有效期，再更新客户预算。",
  "url": "https://www.bankofcanada.ca/publications/slos/",
  "date": "2026-11-21",
  "time": "09:00",
  "firstHand": true
},
{
  "id": "king-west-construction-nov23-2026",
  "heat": 74,
  "source": "多伦多市府及TTC · 11月20日公告；示意图：本简报依据官方日程制作",
  "tags": [
    "416社区",
    "交通与带看"
  ],
  "points": [
    "Dufferin至Close：11月23日起",
    "King部分工程延续至2027年",
    "504/304将改道Queen"
  ],
  "image": "/summaries/king-west-nov23-2026.svg",
  "title": "下周一开始：King Street West多年工程影响通勤和带看",
  "summary": "市府11月20日公布King Street West供水管及街车轨道更新：Dufferin至Close段11月23日开始，预计至2027年秋；Spadina至Portland段最早12月开始。11月23日起504/304 King街车在Shaw至Roncesvalles之间改行Queen Street West；工程日程可能调整。",
  "wendyNote": "King West及Parkdale买卖、出租客户的通勤与搬家安排需按实际改道核实，不能继续套用旧路线用时。行动：为附近看房和交接预约重新规划路线，并把市府施工链接加入客户社区资料。",
  "url": "https://www.toronto.ca/news/city-of-toronto-and-ttc-begin-major-infrastructure-improvements-on-king-street-west/",
  "date": "2026-11-21",
  "time": "09:00",
  "firstHand": true
},
{
  "id": "parkdale-92-affordable-start-nov20-2026",
  "heat": 70,
  "source": "多伦多市府 · 11月20日；示意图：本简报依据官方数据制作",
  "tags": [
    "出租供应",
    "住房政策落实"
  ],
  "points": [
    "1337–1339 King St W",
    "92户含10户租赁替代单位",
    "已开工；未公布招租日期"
  ],
  "image": "/summaries/parkdale-92-nov20-2026.svg",
  "title": "Parkdale 92户可负担出租房开工：包含10户租赁替代单位",
  "summary": "市府与联邦政府11月20日宣布1337至1339 King St. W.的10层、92户可负担出租住房开始施工，项目由Parkdale United Church Foundation主导，面向低收入个人和家庭。92户包含10户租赁替代单位，不能全部称为净新增供应；公告没有公布入住或招租时间。市府资本支持超过$1,550万，另有$200万房产税豁免，联邦支持$2,900万。",
  "wendyNote": "这是既有住房支持计划落地的施工进展，并非新租金法规或即时可租房源，也不足以推断周边市场租金会下降。行动：在社区资料中标注为在建项目，只在正式公布后向租客提供申请条件与渠道。",
  "url": "https://www.toronto.ca/news/city-of-toronto-and-government-of-canada-begin-construction-on-92-affordable-rental-homes-in-parkdale/",
  "date": "2026-11-21",
  "time": "09:00",
  "firstHand": true
},
{
  "id": "microsoft-ai-ad-transparency-nov19-2026",
  "heat": 58,
  "source": "Microsoft Advertising官方 · 11月19日近期更新；图：Microsoft",
  "tags": [
    "数字营销",
    "AI图片"
  ],
  "points": [
    "AI图片与视频申报控件已普遍开放",
    "可见水印视格式支持",
    "广告主仍负责申报准确性"
  ],
  "image": "https://about.ads.microsoft.com/content/dam/sites/msa-about/global/common/content-lib/blogs/blog/2026/11/pub_NewHero_90713_844x315.png",
  "title": "近期营销更新：Microsoft广告开放AI图片与视频透明度控件",
  "summary": "Microsoft 11月19日宣布AI内容透明度控件已普遍开放，允许广告主申报AI生成图片及视频，并在支持的格式中选择可见水印。控件覆盖多种广告格式，实际功能因格式与工作流程而异；平台检测信号仅供参考，申报责任仍由广告主承担。这是平台功能，不代表安省新增了同名法规。",
  "wendyNote": "使用AI布置或生成房源宣传图时，应让客户清楚区分实拍与生成内容，并核实适用平台要求。行动：保留原图，为AI素材做清楚标注，在投放前检查广告资产申报设置。",
  "url": "https://about.ads.microsoft.com/en/blog/post/november-2026/put-ai-to-work-engaging-customers-in-more-places-whats-new-in-microsoft-advertising-this-november",
  "date": "2026-11-21",
  "time": "09:00",
  "firstHand": true
},
{
  "id": "google-semantic-governance-nov20-2026",
  "heat": 55,
  "source": "Google Developers官方 · 11月20日；开发者预览；图：Google",
  "tags": [
    "地产AI工具",
    "客户资料"
  ],
  "points": [
    "工具调用执行前检查",
    "对照用户意图与业务规则",
    "预览功能；先做dry run"
  ],
  "image": "https://storage.googleapis.com/gweb-developer-goog-blog-assets/images/header_2.2e16d0ba.fill-1200x600.png",
  "title": "Google预览AI执行前规则检查：适用于有发信或文件权限的助手",
  "summary": "Google 11月20日推出Gemini platform Semantic governance policies预览，经Agent Gateway在工具调用执行前，检查用户意图与自然语言业务规则。判定和理由可记入Cloud Logging；纯文字回复不在检查范围，流式模型回复目前不评估。判定具有概率性，官方建议先dry run测试，与其他控制共同使用。",
  "wendyNote": "对地产AI助手，发送租客资料和修改客户文件比生成文案更需要明确操作边界；这不是现成的地产插件。行动：先用虚构资料测试“未获人工审核不得向外部发送客户文件”等规则，再考虑由开发者接入。",
  "url": "https://developers.googleblog.com/check-what-your-ai-agents-do-before-they-do-it-with-semantic-governance-policies/",
  "date": "2026-11-21",
  "time": "09:00",
  "firstHand": true
},
{
  "id": "reco-luxury-homes-suspension-nov2026",
  "heat": 80,
  "source": "RECO官方注册记录 · 决定日期11月17日；近期实质更新；示意图：本简报",
  "tags": [
    "监管进展",
    "定金安全"
  ],
  "points": [
    "11月17日即时暂停注册",
    "撤销注册仍为提案",
    "有权要求听证"
  ],
  "image": "/summaries/reco-suspension-nov17-2026-update.svg",
  "title": "RECO暂停Luxury Homes World注册，拟撤销注册仍待程序",
  "summary": "相较11月10日账户冻结，RECO记录新增实质进展：11月17日对Luxury Homes World Inc.及其Broker of Record Inthiran Swamy即时暂停注册，并提出撤销注册。提案涉及消费者定金处理及配合检查等指控；当事人有权要求听证，不能写作最终撤销或法院定罪。",
  "wendyNote": "对416和GTA买卖或租赁合作，注册状态与收款主体需及时核实。行动：若在办交易涉及该公司，立即与自己的Broker of Record及律师确认后续安排，并独立核验付款指示。",
  "url": "https://registrantsearch.reco.on.ca/RegistrarProposals",
  "date": "2026-11-20",
  "time": "08:10",
  "firstHand": true
},
{
  "id": "boc-macklem-nov24-2026-watch",
  "heat": 64,
  "source": "加拿大央行官方活动通知 · 11月24日观察事项；图：加拿大央行",
  "tags": [
    "央行观察",
    "房贷沟通"
  ],
  "points": [
    "11月24日多伦多讲话",
    "12:25公布稿件；12:40讲话",
    "不是议息决定"
  ],
  "image": "https://www.bankofcanada.ca/wp-content/uploads/2022/01/default-og-image.jpg",
  "title": "央行观察：Macklem 11月24日在多伦多谈经济与货币政策挑战",
  "summary": "央行已安排Macklem于11月24日12:40（多伦多时间）向Economic Club of Canada讲话，主题是加拿大经济展望与货币政策面临的挑战；稿件预计12:25公布。这是未来观察事项，不是新的利率决定，不能预先推断讲话结果或客户房贷报价变化。",
  "wendyNote": "年底续贷和交割客户可留意风险表述变化，但政策利率与贷款机构实际报价不同。行动：先取得书面贷款报价及有效期，讲话后只对实质信息更新预算。",
  "url": "https://www.bankofcanada.ca/2026/11/speech-tiff-macklem-governor-bank-canada-2026-11-24/",
  "date": "2026-11-20",
  "time": "08:10",
  "firstHand": true
},
{
  "id": "ellesmere-holding-nov27-2026-watch",
  "heat": 61,
  "source": "多伦多市府 · 11月13日通知；11月27日期限观察；示意图：本简报",
  "tags": [
    "Scarborough",
    "规划期限"
  ],
  "points": [
    "3307及3313 Ellesmere",
    "拟11层166户",
    "11月27日书面意见截止"
  ],
  "image": "/summaries/ellesmere-nov27-2026-watch.svg",
  "title": "Scarborough规划观察：Ellesmere拟建166户项目，11月27日意见截止",
  "summary": "市府11月13日通知，3307及3313 Ellesmere Road申请移除分区Holding Symbol，以允许11层、166个住宅单位及底层168平方米商业空间。书面意见须在11月27日前提交，决定不早于12月15日作出。本项为已公布程序期限，申请不等于已获施工许可。",
  "wendyNote": "对附近买家、卖家及出租客户，可用作社区未来建设的尽调线索，不能直接推断物业升值或近期新增可租房。行动：把该地址和申请编号26 216092 ESC 25 OZ加入附近房源的社区核查清单。",
  "url": "https://secure.toronto.ca/nm/api/individual/notice/8023.do",
  "date": "2026-11-20",
  "time": "08:10",
  "firstHand": true
},
{
  "id": "gemini-api-tool-retrieval-nov19-2026",
  "heat": 52,
  "source": "Google官方 · 11月19日；图：Google",
  "tags": [
    "AI工具",
    "开发者预览"
  ],
  "points": [
    "按需加载工具参数",
    "Interactions API预览",
    "不等于网站自动升级"
  ],
  "image": "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/Tool_retrieval_hero.width-1300.png",
  "title": "Gemini API新增工具检索预览，供复杂地产AI助手评估",
  "summary": "Google11月19日宣布Tool Retrieval进入Gemini Interactions API预览。工具较多时，可按任务需要加载参数定义，减少每次请求都传送完整工具说明的开销。它是开发者API能力，不是普通Gemini应用按钮，也不会自动改变现有网站。",
  "wendyNote": "如果未来AI问答同时连接社区查询、房源与预约工具，可以评估速度和成本收益。行动：先统计现有助手的工具数量、响应时间和输入用量，再决定是否值得测试，保留人工核对。",
  "url": "https://blog.google/innovation-and-ai/technology/developers-tools/gemini-api-tool-retrieval/",
  "date": "2026-11-20",
  "time": "08:10",
  "firstHand": true
},
{
  "id": "cloudflare-snapshot-formats-nov19-2026",
  "heat": 47,
  "source": "Cloudflare官方 · 11月19日；技术流程示意图：本简报",
  "tags": [
    "网站技术",
    "资料核验"
  ],
  "points": [
    "单次加载支持更多输出",
    "新增PDF、链接、元素和JSON",
    "JSON提取涉及Workers AI用量"
  ],
  "image": "/summaries/cloudflare-snapshot-nov19-2026.svg",
  "title": "Cloudflare快照新增PDF和结构化输出，可评估用于新闻来源留档",
  "summary": "Cloudflare11月19日更新Browser Run的/snapshot接口，新增PDF、链接、抓取元素及JSON格式，可在单次页面加载中获取多种输出；JSON提取涉及Workers AI用量。它是另行使用的开发能力，使用Cloudflare域名或DNS不会自动启用。",
  "wendyNote": "对Hot Radar和Insights，可评估同时保存来源页面和提取结果，方便核对日期与原文；技术提取仍可能有错。行动：先以一条官方公告测试PDF与链接核对，确认成本和准确性后再考虑接入。",
  "url": "https://developers.cloudflare.com/changelog/post/2026-11-19-snapshot-all-formats/",
  "date": "2026-11-20",
  "time": "08:10",
  "firstHand": true
},
{
  "id": "macklem-step-down-jun2027",
  "heat": 64,
  "source": "加拿大央行 · 11月16日宣布",
  "tags": [
    "央行行长",
    "利率前景",
    "换届"
  ],
  "points": [
    "任期2027年6月2日结束",
    "继任遴选明春完成",
    "12月议息仍由他主持"
  ],
  "image": "/summaries/macklem-step-down-jun2027.jpg",
  "title": "央行行长 Macklem 明年6月卸任，继任者明春揭晓",
  "summary": "加拿大央行11月16日宣布，行长 Tiff Macklem 不寻求连任，七年任期将于2027年6月2日结束；董事会已成立遴选委员会并委托 Egon Zehnder 寻访继任者，遴选预计2027年春季完成，新行长任期七年、自2027年6月3日起。换届期间 Macklem 继续履职，12月9日议息仍由他主持。",
  "wendyNote": "行长换人本身不改变12月议息：Macklem 仍主持12月9日决策，市场定价的约60%加息概率不受影响。真正的变量在明春——新行长的政策倾向要到人选揭晓才明朗，2027年续贷或长锁固定利率的客户，别把远期利率路径当成已定局。",
  "url": "https://www.bankofcanada.ca/2026/11/bank-of-canada-governor-tiff-macklem-to-step-down-in-june-2027/",
  "date": "2026-11-20",
  "time": "07:00",
  "firstHand": true
},
{
  "id": "movesmartly-oct2026-over-asking",
  "heat": 58,
  "source": "Move Smartly 10月月报",
  "tags": [
    "议价空间",
    "416独立屋",
    "10月成交"
  ],
  "points": [
    "416独立屋30%超挂牌成交",
    "郊区仅19% 库存3.4个月",
    "GTA独立屋销量低23%"
  ],
  "image": "/summaries/movesmartly-oct2026-over-asking.jpg",
  "title": "416独立屋30%超挂牌价成交，郊区仅19%",
  "summary": "Move Smartly 10月月报：多伦多市低层独立屋销量同比微增1%、均价仅跌1%，库存3.4个月、远低于郊区的4.3个月，10月有30%的市内独立屋以高于挂牌价成交，郊区仅19%。全GTA独立屋销量同比跌6%、较十年10月均值低23%，Condo销量跌10%、较十年均值低32%，两类库存均较去年收紧。",
  "wendyNote": "市内好房仍在抢：30%超挂牌成交说明定价准的416独立屋不缺买家，卖家别因大盘疲软就自降身价。郊区与Condo买家议价空间更大，但要盯紧库存——独立屋3.4个月已近平衡，拖久了选择只会更少。",
  "url": "https://insights.movesmartly.com/articles/higher-rates-keep-toronto-area-buyers-on-the-sidelines-in-october",
  "date": "2026-11-20",
  "time": "07:00",
  "firstHand": false
},
{
  "id": "enterhome-nov2026-midmonth-pulse",
  "heat": 56,
  "source": "EnterHome 月中快照 · 11月20日",
  "tags": [
    "11月成交",
    "月中快照",
    "成交价"
  ],
  "points": [
    "11月前20天售出3,132套",
    "中位价$865,500 同比-5%",
    "售期68天 比10月快8天"
  ],
  "image": "/summaries/enterhome-nov2026-midmonth-pulse.jpg",
  "title": "11月前20天GTA售出3,132套，中位价$865,500",
  "summary": "EnterHome 11月20日月中快照：GTA 11月前20天售出3,132套，较10月同期多616套、较去年同期少112套；中位成交价$865,500，较10月同期低1.1%、同比低5.0%；中位售期68天，较10月快8天、较去年快3天。注意：该统计为经纪机构索引样本、非全市场普查，仅作11月走势的月中参考。",
  "wendyNote": "11月成交节奏跑赢了10月、基本追平去年同期，售期还在缩短——市场没有在入冬后熄火。但中位价同比仍低5%，买家手里仍有议价空间；这组数字是抽样快照，TRREB 12月初的11月全月官方数才是定论。",
  "url": "https://www.enterhome.ca/research/gta",
  "date": "2026-11-20",
  "time": "07:00",
  "firstHand": false
},
{
  "id": "ltb-nov30-forms-2026-watch",
  "date": "2026-11-19",
  "time": "08:45",
  "firstHand": true,
  "heat": 82,
  "source": "Tribunals Ontario · 9月21日公告；11月30日执行期限复核",
  "tags": [
    "租赁政策",
    "11月30日期限"
  ],
  "points": [
    "今日起指定旧版表格不再接受",
    "涉及N5/N6/N8/N12/N13等",
    "新事项从官方渠道取最新版"
  ],
  "image": "/summaries/ltb-nov30-forms-2026-watch-nov30.svg",
  "title": "期限已到：11月30日起，LTB指定旧版表格不再接受",
  "summary": "LTB9月21日已更新多项表格，指定旧版自2026年11月30日起不再接受，包括N5、N6、N8、N12、N13、L1、L2、L9、L10和T5。这是已公布期限提醒，不能写成今天通过的新法规。",
  "wendyNote": "这是已公布的版本接受期限到来，不是今天通过的新法规，也不能据此断定以前已送达的通知自动无效。行动：本周新准备或提交租务文件前，核对LTB当前表格及说明，替换团队本地旧模板；具体送达、申请和时限问题请合资格法律服务人员核查。",
  "url": "https://tribunalsontario.ca/2026/09/21/ltb-operational-update-legislative-changes-at-the-landlord-and-tenant-board-effective-september-21-2026/"
},
{
  "id": "microsoft-unified-plans-nov18-2026",
  "date": "2026-11-19",
  "time": "08:45",
  "firstHand": true,
  "heat": 51,
  "source": "Microsoft官方 · 11月18日；图：Microsoft",
  "tags": [
    "AI工作流",
    "任务管理"
  ],
  "points": [
    "统一任务与计划平台",
    "Copilot可结合计划处理任务",
    "To Do计划2027年6月30日退役"
  ],
  "image": "https://techcommunity.microsoft.com/t5/s/gxcuf89792/images/bS00NTczOTU4LWt6QjNIbA?revision=19",
  "title": "Microsoft统一任务与计划：Copilot工作流整合，To Do公布退役日期",
  "summary": "Microsoft11月18日介绍统一计划平台，将个人与团队任务整合到Planner及Copilot体验。部分功能已开放、部分逐步推出，付费功能仍取决于许可。To Do应用计划2027年6月30日退役，现有任务不会自动迁入新的私人计划。",
  "wendyNote": "四人团队可先试一个挂牌准备清单，明确负责人、日期与完成条件。行动：若使用Microsoft To Do，盘点个人与工作账户的清单及整合，先测试迁移，不急着更换全部工具。",
  "url": "https://techcommunity.microsoft.com/blog/plannerblog/introducing-unified-tasks-and-plans-for-copilot-and-microsoft-365/4573958"
},
{
  "id": "google-marketing-platform-nov18-2026",
  "date": "2026-11-19",
  "time": "08:45",
  "firstHand": true,
  "heat": 43,
  "source": "Google官方 · 11月18日；图：Google",
  "tags": [
    "数字营销",
    "广告渠道"
  ],
  "points": [
    "DV360新增Pinterest库存",
    "加拿大Loblaw媒体整合",
    "不等于普通Google Ads自动开放"
  ],
  "image": "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/ss_0108-GMP_Drop_November___Design_Frame01_.max-1440x810.png",
  "title": "Google营销平台新增Pinterest与加拿大Loblaw整合，小型地产业务先核对适用性",
  "summary": "Google11月18日公布Marketing Platform更新：Display & Video 360可访问Pinterest广告库存，并新增加拿大Loblaw Advance受众与销售衡量整合。Spotify相关Google受众功能则注明美国和印度；这些不是所有普通Google Ads账户都自动获得的功能。",
  "wendyNote": "大型零售媒体工具未必适合本地地产获客。行动：先核对广告平台与住房广告限制，把预算评估落到实际咨询和预约，不凭新功能或曝光量就增加支出。",
  "url": "https://blog.google/products/marketingplatform/360/google-marketing-platform-drop-november/"
},
{
  "id": "teranet-hpi-oct2026",
  "heat": 72,
  "source": "Teranet–National Bank官方 · 11月18日；示意图：本简报依官方数据绘制",
  "tags": [
    "房价指数",
    "转售市场",
    "多伦多"
  ],
  "points": [
    "多伦多季调环比+0.6%",
    "多伦多同比-5.2%",
    "综合季调+0.2%；未季调-0.6%"
  ],
  "image": "/summaries/teranet-oct2026-verified.svg",
  "title": "Teranet 10月：多伦多房价指数季调环比升0.6%，同比仍跌5.2%",
  "summary": "Teranet–National Bank11月18日发布10月指数：多伦多季调环比+0.6%，同比-5.2%；11个都会区综合指数季调环比+0.2%，未季调环比则为-0.6%，同比-3.5%。该指数采用土地登记资料的重复销售法，不等于TRREB当月平均成交价，也不是Toronto 416每个社区的表现。",
  "wendyNote": "单月回升不能作为某套房升值的依据。行动：为正在谈价的416房源，更新同楼或同街近期成交与直接竞争盘；向客户同时展示月度和年度口径。",
  "url": "https://housepriceindex.ca/2026/11/october2026/",
  "date": "2026-11-19",
  "time": "07:00",
  "firstHand": true
},
{
  "id": "gravelle-scenarios-dec-odds-nov2026",
  "heat": 66,
  "source": "加拿大央行讲话；市场定价补充：CMT / Bloomberg（11月18日）",
  "tags": [
    "央行",
    "加息预期",
    "12月议息"
  ],
  "points": [
    "高油价情景风险已部分实现",
    "政策利率2.50%并非房贷报价",
    "下次12月9日决定尚未发生"
  ],
  "image": "/summaries/gravelle-scenarios-dec-odds-nov2026.jpg",
  "title": "央行11月18日讲话强调情景分析：风险提示不等于确定利率路径",
  "summary": "Gravelle11月18日说明，4月高油价情景与随后实际情况较接近，该情景涉及通胀更持久和进一步加息。情景用于说明条件变化下的可能反应，并不承诺某次会议结果。CMT转载Bloomberg所引隔夜掉期约60%加息概率属于市场定价，不能直接与其他预测平台概率混用或视为央行承诺。",
  "wendyNote": "政策利率与贷款机构实际报价不同。行动：给年底续贷或交割客户比较当前方案与利率再上升0.25个百分点的月供，实际影响让贷款经纪按合同核实。",
  "url": "https://www.bankofcanada.ca/2026/11/setting-the-scenario-monetary-policy-communications-in-uncertain-times/",
  "date": "2026-11-19",
  "time": "07:00",
  "firstHand": false
},
{
  "id": "statcan-nhpi-oct2026",
  "heat": 64,
  "source": "加拿大统计局 · 11月18日发布",
  "tags": [
    "新房价格",
    "统计局",
    "多伦多"
  ],
  "points": [
    "全国环比-0.2%",
    "安省环比-0.1%",
    "仅新独立屋、半独立屋、联排"
  ],
  "image": "/summaries/statcan-nhpi-oct2026.jpg",
  "title": "统计局10月新住房指数：全国环比跌0.2%，安省跌0.1%",
  "summary": "统计局11月18日发布10月新住房价格指数：全国环比-0.2%，安省环比-0.1%。调查覆盖新建独立屋、半独立屋和联排屋，按开发商与买家签约价格、扣除增值税跟踪变化；不含二手转售，也不能直接当作高层公寓楼花价格指标。",
  "wendyNote": "新房市场走势可作背景，但具体项目要比较净价、优惠、交付风险及同类竞品。行动：不要把这份低层新房指数套用于高层Condo楼花。",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261118/dq261118d-eng.htm",
  "date": "2026-11-19",
  "time": "07:00",
  "firstHand": true
},
{
  "id": "urbanation-oct2026-entry-condo",
  "heat": 60,
  "source": "近期报告补充：Urbanation 10月报告经经纪博客解读；TRREB月报交叉核对",
  "tags": [
    "Condo市场",
    "首置买家",
    "入门价位"
  ],
  "points": [
    "Condo均价$621,400",
    "50万以下销量+28%",
    "在售8,100套 供应5.8个月"
  ],
  "image": "/summaries/urbanation-oct2026-entry-condo.jpg",
  "title": "10月Condo：50万以下销量大涨28%、占成交42%，低价盘带回买家",
  "summary": "近期Urbanation10月GTA报告的经纪解读指出，50万加元以下Condo成交占比42%，该价位成交同比+28%。TRREB10月月报列全部Condo成交1,385套、均价$621,400、在售8,100套。这里是10月统计与近期解读，并非11月19日新成交；数字不代表所有416大楼。",
  "wendyNote": "低总价不是唯一筛选条件。行动：对入门Condo比较同楼成交、管理费、储备基金及贷款预算，不根据某价位成交比例推断即将涨价。",
  "url": "https://www.antonymalfara.com/blog/gta-housing-market-october-2026-urbanation",
  "date": "2026-11-19",
  "time": "07:00",
  "firstHand": false
},
{
  "id": "foreign-buyer-legislation-nov2026-update",
  "heat": 76,
  "source": "加拿大财政部 · 11月16日立法进展；资料图：CTBUH / Terri Meyer Boake",
  "tags": [
    "立法提案",
    "购房资格"
  ],
  "points": [
    "拟延长既有住宅禁购至2029年",
    "新房豁免仍待监管程序",
    "不可按已生效招揽买家"
  ],
  "image": "https://images.skyscrapercenter.com/building/gibson-square-north_terri-meyer-boake9.jpg",
  "title": "联邦推进外国买家禁令延期立法，新房豁免仍待监管程序",
  "summary": "财政部11月16日表示，已推进预算中的立法提案，拟将外国买家购买既有住宅的禁令延长两年至2029年1月1日；新建住宅豁免另需启动监管程序。这是预算公布后的程序进展，不能视为新房豁免已生效。",
  "wendyNote": "对Toronto 416与GTA买卖业务，先核实买家身份及现行豁免，不能承诺新房现在已向所有外国买家开放。行动：更新买家咨询清单，交易前让律师核对资格。",
  "url": "https://www.canada.ca/en/department-finance/news/2026/11/government-of-canada-tables-plan-to-ease-grocery-costs-support-homeownership-and-encourage-new-home-construction.html",
  "date": "2026-11-18",
  "time": "08:05",
  "firstHand": true
},
{
  "id": "bank-posted-rates-nov18-2026-watch",
  "heat": 66,
  "source": "加拿大央行官方周表 · 截至11月11日；图：加拿大央行",
  "tags": [
    "观察事项",
    "房贷报价"
  ],
  "points": [
    "最新可见周表日期11月11日",
    "Prime 4.70%",
    "五年固定挂牌6.19%非实际报价"
  ],
  "image": "https://www.bankofcanada.ca/wp-content/uploads/2022/01/default-og-image.jpg",
  "title": "本周房贷报价观察：最新央行银行周表仍为11月11日",
  "summary": "11月18日晨核实，央行银行挂牌利率表最新可见一期为11月11日：Prime 4.70%、五年期传统按揭挂牌利率6.19%。这是银行挂牌统计，并非央行政策利率，也不是客户实际优惠报价；本项为本周数据更新观察，不是今日调息消息。",
  "wendyNote": "年底交割或续贷客户应按书面报价做预算。行动：向贷款经纪索取同一贷款金额、期限与摊销期的固定/浮动报价，并注明报价日期和锁息有效期。",
  "url": "https://www.bankofcanada.ca/rates/banking-and-financial-statistics/posted-interest-rates-offered-by-chartered-banks/",
  "date": "2026-11-18",
  "time": "08:05",
  "firstHand": true
},
{
  "id": "ontario-rent-guideline-2027-watch",
  "heat": 64,
  "source": "Ontario.ca · 已公布2027指引；示意图：本简报依官方数据绘制",
  "tags": [
    "观察事项",
    "出租管理"
  ],
  "points": [
    "2027年指引1.9%",
    "通常须相隔12个月",
    "至少90天正确通知"
  ],
  "image": "/summaries/ontario-rent-guideline-2027-watch.svg",
  "title": "2027租金计划观察：安省已公布1.9%指引，先核对通知期限",
  "summary": "这不是今日新政：安省已公布2027年1月1日至12月31日租金涨幅指引1.9%，适用于多数受租金管制的租约。通常还需距上次涨租或起租满12个月，并提前至少90天以正确表格通知；新租约及部分豁免单位规则不同。",
  "wendyNote": "对416和GTA房东，2027现金流不能简单套用今年比例。行动：逐套核对租控状态、上次调整日期和送达日期，避免把续租当成可以重新定市场租金。",
  "url": "https://www.ontario.ca/page/residential-rent-increases",
  "date": "2026-11-18",
  "time": "08:05",
  "firstHand": true
},
{
  "id": "gemini-tasks-canada-nov17-2026",
  "heat": 54,
  "source": "Google官方 · 11月17日；图：Google",
  "tags": [
    "AI工具",
    "逐步开放"
  ],
  "points": [
    "免费更新涵盖加拿大",
    "可连接Google应用处理任务",
    "高级功能先从美国开始"
  ],
  "image": "https://storage.googleapis.com/gweb-uniblog-publish-prod/images/Hero_2784_x_1566_1.width-1300.png",
  "title": "Gemini任务功能免费扩展至加拿大，地产行政流程可小范围试用",
  "summary": "Google11月17日宣布，新版任务功能开始免费向包括加拿大在内的市场逐步开放，可利用已连接的Google应用处理日常任务；部分高级功能先从美国推出，不能假定所有演示功能都已在加拿大账户可用。",
  "wendyNote": "对常用Gmail和日历的地产工作，可先尝试整理公开活动或无客户资料的待办。行动：检查账户是否开放，以一项无敏感资料的测试核对结果，再决定是否用于日常行政。",
  "url": "https://blog.google/innovation-and-ai/products/gemini-app/tasks-in-gemini-free-new-features/",
  "date": "2026-11-18",
  "time": "08:05",
  "firstHand": true
},
{
  "id": "edge-business-remix-nov17-2026",
  "heat": 48,
  "source": "Microsoft官方 · 11月17日；流程示意图：本简报绘制",
  "tags": [
    "网站技术",
    "已开放与预览"
  ],
  "points": [
    "Remix可调整个人网页视图",
    "本地保存不修改原网站",
    "录制技能预计年底前预览"
  ],
  "image": "/summaries/edge-remix-workflow-2026-11-18.svg",
  "title": "Edge新增网页工作功能：Remix已开放，流程录制仍待预览",
  "summary": "Microsoft11月17日公布Edge for Business更新：Remix可用自然语言调整个人浏览器里的网页外观并本地保存，已正式开放；跨标签互动简报和流程录制工具预计年底前进入预览，后两者还涉及Copilot许可与按使用量计费。",
  "wendyNote": "可用来改善自己查看后台页面的方式，但不会替你修改公开网站，也不是SEO更新。行动：选一项固定的网站内容核验流程做试用，比较是否省时，再考虑付费功能。",
  "url": "https://blogs.windows.com/msedgedev/2026/11/17/edge-for-business-ignite-2026-innovations/",
  "date": "2026-11-18",
  "time": "08:05",
  "firstHand": true
},
  {
    "id": "trreb-q3-2026-condo",
    "date": "2026-11-18",
    "time": "07:00",
    "source": "TRREB Q3 2026 Condo报告（11月16日发布）",
    "firstHand": true,
    "tags": [
      "Condo季报",
      "供应收紧"
    ],
    "heat": 68,
    "points": [
      "Q3成交4,205套 同比-3.5%",
      "新挂牌-15.4% 库存约6个月",
      "均价$620,662 同比-4.2%"
    ],
    "image": "/summaries/trreb-q3-2026-condo.jpg",
    "title": "TRREB Q3：Condo成交微跌3.5%，新挂牌大减15.4%收紧市场",
    "summary": "TRREB 11月16日发布Q3 Condo季报：成交4,205套，同比-3.5%；新挂牌12,301套，同比大减15.4%，季末在售8,226套，同比-9.6%；售挂比升至34%，库存约6个月，成交价为挂牌价97%、平均41天售出。均价$620,662，同比-4.2%，跌幅较Q2的-7.5%明显收窄。",
    "wendyNote": "Condo市场最值得看的不是成交跌了多少，而是卖家退场比买家更快：新挂牌少了15.4%，库存只剩6个月，价格跌幅已经从Q2的-7.5%收窄到-4.2%。TRREB自己预计跌幅会继续收窄、明年晚些时候重回上涨。自住买家现在仍有议价空间，但别指望价格再深跌；卖家也别恐慌抛售，急着降价等于把收窄的跌幅拱手让人。",
    "url": "http://TRREB.ca/market-data/condo-market-report/"
  },
  {
    "id": "trreb-q3-2026-rental",
    "date": "2026-11-18",
    "time": "07:00",
    "source": "TRREB Q3 2026 租赁报告（11月16日发布）",
    "firstHand": true,
    "tags": [
      "租赁市场",
      "Q3季报"
    ],
    "heat": 62,
    "points": [
      "Q3租约21,526宗 同比-4.2%",
      "一房$2,341 同比-0.6%",
      "挂牌-5.7% 市场收紧"
    ],
    "image": "/summaries/trreb-q3-2026-rental.jpg",
    "title": "TRREB Q3租赁：租约跌4.2%，一房租金$2,341跌幅收窄至0.6%",
    "summary": "TRREB 11月16日发布Q3租赁季报：Condo租约21,526宗，同比-4.2%（Q2为同比增长）；出租挂牌26,996套，同比-5.7%，降幅大于租约，租赁市场较去年收紧。一房平均租金$2,341，同比仅-0.6%，二房$3,069，同比-1%，跌幅均较Q2（-2.3%、-1.7%）明显收窄。",
    "wendyNote": "租金跌势正在见底：一房只跌0.6%、二房跌1%，比Q2收窄一大半，而且挂牌减少的速度比租约更快，说明房源在收紧。租客现在仍能谈到优惠和免租期，但别拖太久等租金反弹；房东也别急着降租抢客，空置压力正在减轻，合理定价、谈好租期更划算。",
    "url": "https://trreb.ca/market-data/rental-market-report/"
  },
{
  "id": "ontario-hst-rebate-deadline-mar2027",
  "date": "2026-11-18",
  "time": "07:00",
  "source": "安省秋季财政说明10月29日；CRA现行指引 · 11月29日核实",
  "firstHand": true,
  "tags": [
    "HST退税",
    "新房购买"
  ],
  "heat": 90,
  "points": [
    "原有最高$24,000退税拟退出新交易",
    "符合条件旧约保留过渡安排",
    "首次置业方案须另核资格"
  ],
  "image": "/summaries/ontario-hst-rebate-deadline-mar2027-nov29.svg",
  "title": "政策核实：2027年新房HST退税退出含旧约过渡，不能概括为全部取消",
  "summary": "安省10月29日秋季财政说明列明：原有最高$24,000的NHR/NRRPR一般将不再适用于2027年4月1日起开始的新交易；2027年3月31日前签订的合资格建商合同可保留，且须满足税款不迟于2035年底到期等条件。Assignment还要求原合同及转让合同均不迟于2027年3月31日签订。临时增强退税与首次置业方案须分别核查，不能写成所有退税在同日一刀切取消。本条核实官方政策说明，不将未来安排写成今天已失效，也不以财政文件代替适用法规及个案资格判断。",
  "wendyNote": "旧条目“不延期、过期不候”的笼统标题已更正。行动：逐宗列出签约、assignment、开工及交割日期，请律师或税务人士核对适用退税；首次置业还应查CRA独立方案。对客户营销时说明政策来源和过渡条件，不把财政说明发布于10月29日写成11月新法律。",
  "url": "https://budget.ontario.ca/2026/fallstatement/annex.html"
},
  {
    "id": "valery-condo-dual-listing-nov2026",
    "date": "2026-11-18",
    "time": "07:00",
    "source": "Valery Research（11月16日，TRREB MLS数据）",
    "firstHand": false,
    "tags": [
      "Condo投资",
      "租售两挂"
    ],
    "heat": 58,
    "points": [
      "18.3%待售Condo同时招租",
      "2019年仅3.8% 占比翻近五倍",
      "其中三分之二最终租出"
    ],
    "image": "/summaries/valery-condo-dual-listing-nov2026.jpg",
    "title": "五套待售Condo就有一套同时招租：2019年仅3.8%",
    "summary": "Valery 11月16日研究（TRREB MLS数据）：过去一年GTA待售Condo中有18.3%（6,615套）同时挂牌招租，2019年同期仅3.8%；一房最高达20.9%，多伦多市18.7%。其中66.5%最终租出、仅13.4%售出；占比已较上年19.3%的高点略有回落。",
    "wendyNote": "卖不掉就改租，是这两年Condo业主最真实的退路：五套里就有一套两边挂牌，最后三分之二租出去了、只有一成多卖掉。对买家这是议价信号——挂着租约的卖家心态更急，谈价空间更大；对投资者则是提醒：先算好出租回报再接手，别指望短期转手。好消息是占比已从去年高点回落，市场正在慢慢消化。",
    "url": "https://valery.ca/research/gta-condos-for-sale-and-rent/"
  },
  {
    "id": "cmhc-starts-oct2026-toronto-down10",
    "date": "2026-11-17",
    "time": "08:45",
    "source": "CMHC 10月开工数据（11月17日发布）",
    "firstHand": true,
    "tags": [
      "开工数据",
      "多伦多供应"
    ],
    "heat": 62,
    "points": [
      "全国SAAR 244,558 降2%",
      "多伦多趋势跌10%",
      "竣工21,621 环比+24%"
    ],
    "image": "/summaries/cmhc-starts-oct2026-toronto-down10.jpg",
    "title": "CMHC 10月开工：全国年化24.5万套，多伦多趋势跌10%",
    "summary": "CMHC 11月17日发布10月开工数据：全国季调年化开工244,558套，环比-2%；六个月趋势246,231套，环比-1.7%；实际开工21,059套，同比+6%，年初至今192,023套、同比-3%。多伦多趋势22,299套，环比-10%，独栋与多户齐跌；但当月实际开工1,900套，同比+31%。",
    "wendyNote": "多伦多开工趋势一个月跌10%，是今天最值得留意的供给信号：独栋和多户同时缩，说明开发商还在踩刹车，2028年以后的新房会更少。但当月实际开工同比+31%，在建量也还稳在37万套，短期不缺房。买家看远期：供应收紧会托住中长期价格；卖家别急着降价抢跑，库存消化需要时间。",
    "url": "https://www.cmhc-schl.gc.ca/media-newsroom/news-releases/2026/housing-starts-construction-data-october-2026"
  },
  {
    "id": "crea-oct2026-sales-steady",
    "date": "2026-11-17",
    "time": "07:00",
    "source": "CREA 10月官方月报（11月17日发布）",
    "firstHand": true,
    "tags": [
      "CREA月报",
      "成交企稳"
    ],
    "heat": 72,
    "points": [
      "全国成交环比+0.3%",
      "HPI环比+0.1% 两年最大",
      "均价$678,584 同比-1.6%"
    ],
    "image": "/summaries/crea-oct2026-sales-steady.jpg",
    "title": "CREA 10月：全国成交环比微升0.3%，房价指数两年最大月涨幅",
    "summary": "CREA 11月17日发布10月数据：全国MLS成交环比+0.3%，实际成交同比-10.6%；新挂牌环比+0.8%，售挂比48.7%仍低于54.7%的长期均值；MLS房价指数环比+0.1%（两年最大单月涨幅）、同比-3.1%；全国均价$678,584，同比-1.6%；在售约19.7万套，库存5个月，处均衡区间。",
    "wendyNote": "数字看着平淡，信号在环比里：成交和房价指数双双微升，指数还是两年最大单月涨幅，说明加息后的市场没有继续往下掉。但售挂比48.7%仍低于均衡线，买家议价权还在；卖家别把单月企稳当反转，定价仍要按今天的市场来。",
    "url": "https://www.globenewswire.com/news-release/2026/11/17/3404363/0/en/canadian-home-sales-and-prices-hold-steady-in-october.html"
  },
  {
    "id": "cpi-oct2026-31-dec-odds-ease",
    "date": "2026-11-17",
    "time": "07:00",
    "source": "加拿大统计局10月CPI（11月16日发布）",
    "firstHand": false,
    "tags": [
      "通胀",
      "12月议息"
    ],
    "heat": 68,
    "points": [
      "10月CPI同比3.1% 持平",
      "核心trim降至1.8%",
      "加息概率回落至约四成"
    ],
    "image": "/summaries/cpi-oct2026-31-dec-odds-ease.jpg",
    "title": "10月通胀持稳3.1%、核心降温：12月加息概率回落",
    "summary": "统计局11月16日发布：10月CPI同比3.1%，与9月持平、低於预期的3.2%，环比+0.2%；剔除能源后通胀降至2.0%，央行核心指标trim 1.8%、median 2.0%；汽油同比+30.9%仍是推高主因。数据公布后，预测市场对12月9日加息的定价回落至41–45%（11月17日，Polymarket/Kalshi）。",
    "wendyNote": "标题3.1%看着还烫，但全是汽油在撑：剔除能源只剩2.0%，核心指标也在往2%靠，市场立刻把12月加息的定价砍了下来。浮动利率的买家可以松半口气，但别当成降息信号——央行自己预计年底通胀冲3.5%，12月4日就业数据才是最后一锤。",
    "url": "https://www.morningstar.com/news/dow-jones/202611166754/canada-inflation-holds-steady-at-31-in-october-2nd-update"
  },
  {
    "id": "toronto-pbr-phase2-9667-nov2026",
    "date": "2026-11-17",
    "time": "07:00",
    "source": "多伦多市政府新闻稿（11月16日）",
    "firstHand": true,
    "tags": [
      "租赁供给",
      "市政政策"
    ],
    "heat": 66,
    "points": [
      "19个项目 9,667套出租房",
      "其中2,059套可负担限租",
      "两期激励共$8.94亿"
    ],
    "image": "/summaries/toronto-pbr-phase2-9667-nov2026.jpg",
    "title": "多伦多敲定近万套出租房：19个项目、2,059套可负担限租",
    "summary": "市政府11月16日公布目的性租赁激励第二期结果：58份申请（约2.7万套）中选出19个可快速开工项目，覆盖12个选区，提供9,667套出租房，其中2,059套可负担限租；两期合计约$8.94亿激励支持34个租赁项目，另有联邦与省$15亿开发费减免资金托底；入选项目须12个月内开工，否则失去激励资格。",
    "wendyNote": "这是实打实的租赁供给，而且是能12个月内开工的项目：近万套出租房进场，市中心租客的选择面会继续变宽，租金上涨的空间被压住。房东别指望租金快速反弹；租客明年续租或换租时议价底气更足。注意：这是获批项目不是竣工房，真正入市还要等建设周期。",
    "url": "https://www.toronto.ca/news/toronto-moves-nearly-10000-new-rental-homes-closer-to-construction-including-more-than-2000-affordable-homes/"
  },
  {
    "id": "valery-condo-price-rent-nov2026",
    "date": "2026-11-17",
    "time": "07:00",
    "source": "Valery Research（11月6日，TRREB MLS数据）",
    "firstHand": false,
    "tags": [
      "Condo性价比",
      "租售比"
    ],
    "heat": 58,
    "points": [
      "一房售价=17.6年租金",
      "十年最低 低于2019年",
      "多伦多一房17.8年"
    ],
    "image": "/summaries/valery-condo-price-rent-nov2026.jpg",
    "title": "GTA一房Condo售价只值17.6年租金：十年最低",
    "summary": "Valery 11月6日研究：过去12个月GTA一房Condo中位售价$475,000、中位月租$2,250，售价相当于17.6年租金，为十年最低，低于2019年的19.0年与2021年峰值25.4年；全部Condo为18.4年，同样十年最低；多伦多一房17.8年，Brampton最低15.5年。",
    "wendyNote": "房价跌得比租金快，买房相对租房十年最划算——但这只是售价和租金的比值，不算按揭、管理费和地税，现金流还是负的。自住买家可以把这个当作议价参考：现在入手一房的相对成本是十年最低；投资客先算清月供缺口，别只看比值便宜就冲。",
    "url": "https://valery.ca/research/gta-condo-price-to-rent/"
  },
  {
    "id": "dec-hike-odds-64-nov2026",
    "date": "2026-11-16",
    "time": "07:00",
    "source": "True North Mortgage 利率展望（11月12日数据）",
    "firstHand": false,
    "tags": [
      "12月议息",
      "加息概率"
    ],
    "heat": 66,
    "points": [
      "12月加息概率64% 一周前39%",
      "5年期国债收益率升至3.5%",
      "大行多料2027年初再加至2.75%"
    ],
    "image": "/summaries/dec-hike-odds-64-nov2026.jpg",
    "title": "12月加息概率一周翻到64%：5年期国债收益率升至3.5%",
    "summary": "True North 11月12日更新：市场预计央行12月9日加息25基点的概率升至64%，11月6日仅为39%，不加息概率36%；5年期国债收益率已升至3.5%，固定利率承压。大行多预计政策利率2026年底维持2.50%、2027年初再加至2.75%，2027年底预测中位2.75%。",
    "wendyNote": "一周之内加息概率从39%跳到64%，市场对12月9日的定价已经翻了面：浮动利率的买家别再按“大概率不加”做预算，按Prime 4.70%再加一次留余地；固定利率的注意，5年期国债收益率已到3.5%，谈固定报价先锁hold期，别等12月9日当天。",
    "url": "https://www.truenorthmortgage.ca/blog/mortgage-rate-forecast"
  },
  {
    "id": "gta-rental-vacancy-133-nov2026",
    "date": "2026-11-16",
    "time": "07:00",
    "source": "Better Dwelling × Urbanation Q3报告（11月12日）",
    "firstHand": false,
    "tags": [
      "出租空置",
      "租赁供给"
    ],
    "heat": 64,
    "points": [
      "计入新盘空置率13.3%",
      "Q3竣工2,704套创纪录",
      "在建34,545套 占全加近半"
    ],
    "image": "/summaries/gta-rental-vacancy-133-nov2026.jpg",
    "title": "GTA出租房空置真相：计入新盘达13.3%，八套里有一套空着",
    "summary": "Urbanation Q3报告（Better Dwelling 11月12日）：已稳定出租楼空置率从5.4%降至3.0%，但计入仍在招租的新楼后，GTA目的性租赁空置率达13.3%（去年12.1%）。Q3竣工2,704套创纪录、超过新增入住1,911套；在建34,545套、占全加在建近半；扣优惠后租金仍同比-1.5%。",
    "wendyNote": "只看“稳定楼3%空置”会被骗：新楼招租期的空房才是租客真正的选择面，八套里有一套空着，租金谈判空间比 headline 大得多。租客谈两房以上的新楼可以大胆压价、要免租期；房东别再按去年的涨幅续租，新楼入市会分流租客，空置一个月比降租更贵。",
    "url": "https://betterdwelling.com/over-1-in-8-greater-toronto-rental-units-sit-vacant-as-completions-hit-a-record/"
  },
  {
    "id": "ontario-tax-arrears-nov2026",
    "date": "2026-11-16",
    "time": "07:00",
    "source": "Better Dwelling × 安省市政申报（11月13日）",
    "firstHand": false,
    "tags": [
      "欠缴地税",
      "业主压力"
    ],
    "heat": 62,
    "points": [
      "欠税率7.2% 涉$24.3亿",
      "Brampton 11.9% 全省最高",
      "多伦多6.6% 亦为25年高位"
    ],
    "image": "/summaries/ontario-tax-arrears-nov2026.jpg",
    "title": "安省欠缴地税创24年新高：Brampton 11.9%领跑，多伦多6.6%",
    "summary": "Better Dwelling 11月13日引安省市政申报：2025年全省欠缴地税率达7.2%、涉及$24.3亿（总征收$341亿），为2001年以来最高，较2024年升48基点、较2019年升246基点。Brampton 11.9%全省最高，Vaughan 9.9%、Kitchener 8.9%；多伦多6.6%，亦为该市25年高位。",
    "wendyNote": "欠税是最实在的业主压力表：利率、地税齐涨，现金流先扛不住的业主会先出现在欠税名单上，再出现在急售盘里。Brampton、Vaughan的买家可以多留意这类房源的议价空间；卖家则要算清持有成本，别让地税欠款拖成法拍前的被动局面。",
    "url": "https://betterdwelling.com/ontario-property-tax-arrears-hit-24-year-high-brampton-leads-at-11-9/"
  },
  {
    "id": "bmo-immigration-population-nov2026",
    "date": "2026-11-16",
    "time": "07:00",
    "source": "Better Dwelling × BMO（11月10日）",
    "firstHand": false,
    "tags": [
      "移民政策",
      "住房需求"
    ],
    "heat": 50,
    "points": [
      "2027年PR实际或达66万",
      "人口增速料近1% 翻倍",
      "留境内转身份 减少空置释放"
    ],
    "image": "/summaries/bmo-immigration-population-nov2026.jpg",
    "title": "BMO：移民实际规模或达66万，人口增速翻倍、住房需求预期上调",
    "summary": "BMO 11月10日分析：联邦2027–29年移民计划名义目标为每年38万永居，但2025、2026预算的特殊措施使2027年约28万境内临时居民转永居，实际总数接近66万。BMO据此将2027年人口增速预测从0.5%上调至近1%，接近翻倍；留境内转身份虽不直接新增需求，但减少离境等于减少空置房源释放。",
    "wendyNote": "数字看着是移民政策，落点是住房需求：人口增速从0.5%回到近1%，意味着租赁与首套需求的底比之前想的厚。别按“移民收紧、需求见顶”去判断租金拐点——在建租赁盘虽多，但需求端也在上调；买家看长期，人口回升会先托住租金、再托住房价。",
    "url": "https://betterdwelling.com/canadian-immigration-changes-to-double-population-growth-rate-bmo/"
  },
  {
    "id": "toronto-laneway-garden-suites-nov2026",
    "date": "2026-11-15",
    "time": "07:00",
    "source": "CBC Toronto（11月15日）",
    "firstHand": false,
    "tags": [
      "后院小屋",
      "住房供应"
    ],
    "heat": 52,
    "points": [
      "755套后院小屋在建中",
      "627张许可证已结案",
      "审批慢、融资难仍卡脖子"
    ],
    "image": "/summaries/toronto-laneway-garden-suites-nov2026.jpg",
    "title": "多伦多后院小屋破局难：755套在建，业主要求减审批、给补贴",
    "summary": "CBC多伦多11月15日报道：多伦多市称目前有755套后院小屋（laneway / garden suite）正在建设、627张许可证已结案；但业主与预制建筑商反映，审批流程与新型预制工艺不匹配、融资也难，呼吁市府简化流程并提供补贴。市府称已有免费预审设计图、可免开发费或缓缴，但省与联邦对是否设专项补贴均未正面回应。",
    "wendyNote": "后院小屋是多伦多“缺失中段”里最现实的一块增量：独立屋业主多一套可租单位，等于多一份租金收入、也多一个家庭安置方案。但别只看数字——755套在建相对全市需求仍是九牛一毛，审批周期与融资才是真门槛；想在自家后院加建的客户，先找贷款经纪算好额外借款额度，再拿市府免费预审图纸去报建，能省设计费和返工。",
    "url": "https://www.europesays.com/canada/293558/"
  },
  {
    "id": "toronto-sixplex-60-applications-nov2026",
    "date": "2026-11-15",
    "time": "07:00",
    "source": "多伦多星报（11月12日，Starke Group 梳理）",
    "firstHand": false,
    "tags": [
      "六拼屋",
      "多户住宅"
    ],
    "heat": 58,
    "points": [
      "六拼申请已超60宗",
      "仅9个选区可直接建",
      "2027年2月起可投保90%"
    ],
    "image": "/summaries/toronto-sixplex-60-applications-nov2026.jpg",
    "title": "多伦多六拼屋申请破60宗：仅9区可直接建，2027年2月起享新按揭保险",
    "summary": "多伦多星报11月12日引市府数据：自去年允许六拼屋以来，多伦多已收到逾60宗六拼屋申请，申请最多的三个选区为Toronto-Danforth（15宗）、Davenport（14宗）与Toronto-St. Paul's（12宗）。五拼、六拼仅在旧多伦多—东约克8个选区及士嘉堡北23选区的独立屋地块可直接获批；联邦针对5–50套“缺失中段”物业的新按揭保险将于2027年2月1日起受理，新建最高可贷90%、摊销最长50年。",
    "wendyNote": "六拼屋是多伦多低密度社区里最实在的密度增量：独立屋业主的地块价值逻辑变了，能改六套的地块会吸引更多投资者与开发商。但申请不等于建成，60宗里能走完审批、算得过账的才是真供给；买家看中这类地块要先确认分区与层高，卖家也别把“可改六拼”直接折进要价——市价仍由具体地块的审批可行性决定。",
    "url": "https://larisa.thestarkegroup.com/blog/toronto-sixplexes-pass-60-applications-where-six-unit-homes-are-allowed-and-what-it-means"
  },
  {
    "id": "boc-deliberations-nov2026",
    "date": "2026-11-14",
    "time": "07:00",
    "source": "加拿大央行议息纪要（11月10日）",
    "firstHand": true,
    "tags": [
      "央行纪要",
      "12月议息"
    ],
    "heat": 68,
    "points": [
      "加息本是险胜：维持与加息二选一",
      "通胀年底冲3.5%，2027大部超3%",
      "市场料3月利率升至2.75%"
    ],
    "image": "/summaries/boc-deliberations-nov2026.jpg",
    "title": "央行纪要：10月加息本是险胜，再加息的门没关上",
    "summary": "加拿大央行11月10日公布10月28日议息纪要：管委会曾在维持2.25%与加息至2.50%之间二选一，最终认定加息是险胜之举；成员一致认为「可能需要进一步加息」，但会逐会决策、谨慎行事。央行预计通胀年底升至3.5%、2027年大部仍在3%以上，2028年中才回落至2%；三季度市场参与者调查中位预期为12月2.50%、2027年3月2.75%。",
    "wendyNote": "纪要把12月9日写成了真正的悬念：加息派的理由是能源价格外溢，维持派的理由是经济已有闲置、核心通胀接近2%。浮动利率的买家别再按「很快降息」做预算，按Prime 4.70%再加一次留余地；谈固定利率的注意，5年期国债收益率已回升到3.46%，固定报价的松动窗口在收窄，锁利率先问hold期。",
    "url": "https://www.bankofcanada.ca/2026/11/summary-of-governing-council-deliberations-fixed-announcement-date-of-october-28-2026/"
  },
  {
    "id": "fpt-housing-ministers-nov2026",
    "date": "2026-11-14",
    "time": "07:00",
    "source": "联邦—省—地区住房部长论坛联合公报（11月13日）",
    "firstHand": true,
    "tags": [
      "住房政策",
      "联邦预算"
    ],
    "heat": 52,
    "points": [
      "预算447亿住房投入，补贴续签在谈",
      "双边住房协议2027–28年到期",
      "明春经济报告前谈妥新协议"
    ],
    "image": "/summaries/fpt-housing-ministers-nov2026.jpg",
    "title": "住房部长多伦多会商：447亿预算落地，双边住房协议明春前重谈",
    "summary": "联邦与各省、地区住房部长11月13日在多伦多会商并发布联合公报：落实2026年联邦预算447亿加元、11年住房投入，重点包括续签加拿大住房补贴（56亿/10年）与Reaching Home无家可归者计划（65亿/10年），以及50亿综合支持基金与100亿支持性住房投入。各方承诺在2027–28年双边住房协议到期前重谈新协议，谈判须在2027年春季经济报告前推进，部长们明春再会。",
    "wendyNote": "这份公报没有新钱、也没有新政，主要是把预算里的447亿落到执行时间表上：真正的节点是2027年春季经济报告前的双边协议谈判。对GTA买家最直接的仍是预算已定的150万保险上限与30年摊销，生效时间未定前别按已落地算；非市场住房投入加码，长期会缓解租赁供给压力，但短期内租金拐点主要还是看现有库存。",
    "url": "https://www.canada.ca/en/housing-infrastructure-communities/news/2026/11/fpt-forum-on-housing-and-homelessness-2026-ministers-meeting--joint-communique.html"
  },
  {
    "id": "nbc-affordability-q3-2026",
    "date": "2026-11-13",
    "time": "07:00",
    "source": "加拿大国家银行《住房负担能力监测》Q3（11月10日）",
    "firstHand": true,
    "tags": [
      "负担能力",
      "房贷利率"
    ],
    "heat": 64,
    "points": [
      "多伦多月供占收入68.3%",
      "负担能力连升11季",
      "10月利率跳升38基点"
    ],
    "image": "/summaries/nbc-affordability-q3-2026.jpg",
    "title": "负担能力连升11季创新纪录，但10月利率跳升38基点、Q4恐逆转",
    "summary": "加拿大国家银行11月10日发布Q3负担能力监测：全国月供占收入比降0.7个百分点至50.9%，连续第11个季度改善、为有记录以来最长；多伦多中位房价$1,033,382、月供占收入68.3%，季度改善0.8个百分点。但10月房贷利率跳升38个基点、为四年来最大单月涨幅，按10月利率测算全国比率将回升至53.1%。",
    "wendyNote": "数字看着是变好了，但全是三季度的旧账：10月加息后利率已经跳升，Q4的负担能力大概率掉头。对买家来说，房价跌、收入涨的窗口还在，但别按今天的利率算月供——锁定利率前先留出上浮空间；对卖家来说，想等利率回落再挂牌的人会越来越多，年底是抢在供应回升前出手的时机。",
    "url": "https://www.nbc.ca/content/dam/bnc/taux-analyses/analyse-eco/logement/housing-affordability.pdf"
  },
  {
    "id": "statcan-permits-sep2026",
    "date": "2026-11-13",
    "time": "07:00",
    "source": "加拿大统计局9月建筑许可（11月12日，道琼斯）",
    "firstHand": false,
    "tags": [
      "建筑许可",
      "新房供应"
    ],
    "heat": 58,
    "points": [
      "9月许可总值$128.8亿",
      "住宅许可环比-5.8%",
      "多户住宅许可-9.4%"
    ],
    "image": "/summaries/statcan-permits-sep2026.jpg",
    "title": "9月建筑许可环比-4.1%：多户住宅意向大跌9.4%，新房供应管线再收紧",
    "summary": "加拿大统计局11月12日公布：9月建筑许可总值128.8亿加元，环比-4.1%、同比+5.7%；住宅许可77.9亿、环比-5.8%，其中多户住宅-9.4%、独栋+2%。住宅许可今年以来累计已跌5.2%，三季度许可总值388亿、环比-3.6%。",
    "wendyNote": "许可就是未来的开工：多户住宅许可大跌，意味着两三年后新房、尤其是Condo的供应还会更紧。手里有现房的卖家不用急着降价；买家要明白，楼花越往后越少，现在能谈的竣工盘和现房就是未来几年的主要选择。",
    "url": "https://www.morningstar.com/news/dow-jones/202611129798/canada-building-permits-weaken-in-september-with-41-drop"
  },
  {
    "id": "pwc-uli-equity-2027-nov2026",
    "date": "2026-11-12",
    "time": "07:00",
    "source": "STOREYS × PwC/ULI《2027房地产新兴趋势》（11月11日）",
    "firstHand": false,
    "tags": [
      "开发融资",
      "新房供应"
    ],
    "heat": 58,
    "points": [
      "63%受访者料开发股本短缺",
      "多伦多开工一年少31%",
      "Q2商业地产成交$162亿"
    ],
    "image": "/summaries/pwc-uli-equity-2027-nov2026.jpg",
    "title": "开发商缺的不是贷款，是股本：63%业内人士料2027开发资金短缺",
    "summary": "PwC与ULI《2027房地产新兴趋势》11月11日发布：63%的加拿大受访者预计2027年开发与再开发股本供应不足（债务为46%）；多伦多CMA新屋开工从2024年37,718套跌至2025年26,087套、少31%（CMHC数据）；加拿大商业地产二季度成交162亿加元，为2022年初以来最强季度。",
    "wendyNote": "贷款能谈下来不等于楼能盖起来——缺股本，项目照样搁置。多伦多开工一年少三成，意味着两三年后新房供应更紧；对买家来说，现房和接近完工的楼花会更抢手，开发商手里的现房库存可以大胆谈价。",
    "url": "https://storeys.com/developers-equity-canada-2026/"
  },
  {
    "id": "budget2026-toronto-foreign-buyer-nov2026",
    "date": "2026-11-12",
    "time": "07:00",
    "source": "The Starke Group 预算解读（11月11日）",
    "firstHand": false,
    "tags": [
      "联邦预算",
      "外国买家"
    ],
    "heat": 55,
    "points": [
      "禁令延至2029年1月1日",
      "新房豁免但25%省税照收",
      "多伦多另加10%市级投机税"
    ],
    "image": "/summaries/budget2026-toronto-foreign-buyer-nov2026.jpg",
    "title": "预算新房豁免≠多伦多便宜：外国买家仍要交25%省税+10%市税",
    "summary": "11月11日解读指出，联邦预算2026拟将外国买家禁令延至2029年1月1日、新房豁免，但多伦多外国买家仍须交安省25%非居民投机税和多伦多市10%市级投机税，合计约35%；150万房贷保险上限与30年摊还的生效时间预算未定，相关措施仍须立法。",
    "wendyNote": "新房豁免是真利好，但只免了联邦禁令这一层——多伦多35%的税还在，外国买家买楼花并不便宜。真正能动本地市场的是150万保险上限和30年摊还，可惜生效时间还没定；有海外客户问楼花，先把税算清再谈。",
    "url": "https://taylor.thestarkegroup.com/blog/budget-2026-and-toronto-real-estate-foreign-buyer-ban-extended-new-homes-exempted"
  },
  {
    "id": "nhii-housing-report-nov2026",
    "date": "2026-11-11",
    "time": "07:00",
    "source": "BILD × NHII 报告（11月10日发布）",
    "firstHand": false,
    "tags": [
      "住房政策",
      "新房供应"
    ],
    "heat": 62,
    "points": [
      "建筑业+大银行29条建议",
      "HST退税永久化 开发费改革",
      "外国买家禁令拟豁免新房"
    ],
    "image": "/summaries/nhii-housing-report-nov2026.jpg",
    "title": "建筑业联手大银行献策：29条建议促新房供应，HST退税拟永久化",
    "summary": "BILD与加拿大最大银行组成的国家住房与投资倡议（NHII）11月10日发布《可持续加拿大住房市场建议》报告，提出29条建议，5项优先：安省新房HST退税永久化、摆脱对开发费的依赖、出租楼资本利得递延、外国买家禁令豁免新建住房与待开发空地、推出自住Condo建设贷款计划。",
    "wendyNote": "这是行业和银行一起向联邦喊话，方向很明确：降开发成本、放开融资，新房才有量。HST退税永久化若落地，低层新房会继续跑赢高层；外国买家禁令豁免新建盘，楼花市场会多一条需求通道。但这只是建议书、不是政策，买房别按已落地算，先盯联邦怎么接招。",
    "url": "https://www.bildgta.ca/building-industry-and-major-canadian-banks-collaborate-on-new-sustainable-housing-market-report/"
  },
  {
    "id": "valery-neighbourhoods-nov2026",
    "date": "2026-11-11",
    "time": "07:00",
    "source": "Valery 多伦多社区榜（11月10日更新）",
    "firstHand": false,
    "tags": [
      "社区房价",
      "多伦多"
    ],
    "heat": 52,
    "points": [
      "143社区中位价$45.1万–$263万",
      "最贵Bridle Path $263万",
      "全市中位$82万 多数社区下跌"
    ],
    "image": "/summaries/valery-neighbourhoods-nov2026.jpg",
    "title": "多伦多143社区房价榜：最贵$263万，最便宜$45.1万",
    "summary": "Valery 11月10日更新的多伦多143个社区房价榜（过去12个月成交中位价）：最贵Bridle Path-Sunnybrook-York Mills $2,630,000，最便宜Flemingdon Park $451,000，全市中位$820,000；前五名中有Forest Hill North $2,310,000（同比+7.1%）、Bedford Park-Nortown $2,300,000，多数社区一年跌幅在5%–15%之间。",
    "wendyNote": "同一座城市、完全不同的市场：豪宅区还在涨，普通社区一年跌一成多。买家别只看全市均价，先锁定目标社区的榜单价和成交天数再出价；卖家更要看自己社区的跌幅，挂牌价脱离社区中位价就是陪跑。",
    "url": "https://staging.valery.ca/toronto-real-estate/neighbourhoods/"
  },
  {
    "id": "groundbreak-permits-nov2026",
    "date": "2026-11-11",
    "time": "07:00",
    "source": "Groundbreak 建筑许可统计（11月11日）",
    "firstHand": false,
    "tags": [
      "建筑许可",
      "新房供应"
    ],
    "heat": 46,
    "points": [
      "11月最大23张许可总值$2.01亿",
      "65 Raglan Ave $1亿建320套",
      "多户改建许可频现"
    ],
    "image": "/summaries/groundbreak-permits-nov2026.jpg",
    "title": "11月多伦多最大建筑许可：65 Raglan Ave $1亿建28层320套",
    "summary": "Groundbreak 11月11日统计：本月迄今多伦多发出的最大23张建筑许可申报总值$2.01亿，最大一张是65 Raglan Ave、$1亿新建28层住宅320套（11月3日发证）；另有多宗独栋改5–6户的多户改建许可，显示小型出租物业供给在增加。",
    "wendyNote": "大项目还在拿证，说明开发商没完全停手，但320套新盘从拿证到入市还要几年，短期供应压力不变。值得留意的是独栋改5–6户的小许可越来越多——小型出租房正在悄悄增加，投资客可以留意这类多户改建的房源和租金回报。",
    "url": "https://pro.groundbreak.city/toronto/stats/largest-permits-this-month"
  },
  {
    "id": "mortgage-rates-easing-nov2026",
    "date": "2026-11-10",
    "time": "07:00",
    "source": "Cashsembly 加拿大房贷利率周报（11月9日）",
    "firstHand": false,
    "tags": [
      "房贷利率",
      "固定利率"
    ],
    "heat": 64,
    "points": [
      "最优5年固定4.39% 浮动3.50%",
      "5年国债收益率回落至3.36%",
      "下次议息12月9日 CPI 9月3.1%"
    ],
    "image": "/summaries/mortgage-rates-easing-nov2026.jpg",
    "title": "加息后固定利率不升反降：最优5年固定4.39%，浮动3.50%",
    "summary": "Cashsembly 11月9日房贷利率周报：政策利率2.50%、prime 4.70%不变，但最优5年固定利率4.39%、5年浮动3.50%，5年期国债收益率已回落至3.36%（11月6日）；9月CPI 3.1%仍高于央行2%目标，下次议息12月9日。",
    "wendyNote": "加息加的是浮动利率的成本，固定利率看的是国债收益率——现在两条线在往不同方向走。浮动利率的买家要按4.70% prime重算月供；要锁定固定利率的，这波收益率回落就是谈价窗口，多比两家银行和broker，别等12月9日议息。",
    "url": "https://cashsembly.com/rate-report/2026-11-09"
  },
  {
    "id": "manga-king-rental-nov2026",
    "date": "2026-11-10",
    "time": "07:00",
    "source": "Connect CRE（11月9日）",
    "firstHand": false,
    "tags": [
      "目的性租赁",
      "市中心开发"
    ],
    "heat": 62,
    "points": [
      "689 King St W新增160套租赁",
      "30层混合用途 251间酒店套房",
      "租赁开工超Condo 1994年首见"
    ],
    "image": "/summaries/manga-king-rental-nov2026.jpg",
    "title": "市中心酒店改租赁：689 King St W新增160套出租公寓",
    "summary": "Manga Hotel Group 11月9日向市府提交修订方案：市中心689 King St W原批酒店-only方案改为30层混合用途大楼，1–13层保留251间酒店套房与餐厅，14–30层改160套目的性租赁公寓。背景是多伦多租赁开工上半年同比+82%，1994年以来首次超过Condo开工。",
    "wendyNote": "开发商都在往租赁转，信号很清楚：Condo卖不动、租赁才是现金流。市中心租赁供应上来，租客选择会变多、租金涨幅受压；手里有市中心Condo出租的房东要留意，新租赁盘入市会分流租客，续租定价别再按去年的涨幅算。",
    "url": "https://www.connectcre.ca/stories/manga-adds-160-rental-apartments-to-toronto-hotel-development/"
  },
  {
    "id": "bside-minto-westside-nov2026",
    "date": "2026-11-10",
    "time": "07:00",
    "source": "NewInHomes / Minto（11月14日VIP预览）",
    "firstHand": false,
    "tags": [
      "新盘预售",
      "King West"
    ],
    "heat": 54,
    "points": [
      "11月14日VIP预览 二期323套",
      "买带充电桩车位送Nissan LEAF",
      "两房以上交房返$15,000"
    ],
    "image": "/summaries/bside-minto-westside-nov2026.jpg",
    "title": "买Condo送车：Minto Bside二期11月14日预览，送Nissan LEAF",
    "summary": "Minto 11月14日（周六）举行 Bside at Minto Westside 二期VIP预览：King West 25 Bathurst，20层323套、501–950平方呎；买带电车充电桩车位送全新Nissan LEAF一辆（或选$25,000交房抵扣），两房及以上另有$15,000交房返现。一期今夏销售强劲，二期需求已排队。",
    "wendyNote": "开发商开始拿真金白银抢买家了——送车、返现、抵扣全上，说明新盘去化压力还在。送LEAF听着划算，但先算总价：车位加价多少、单价比周边二手贵多少，羊毛别算进房价里。真想住King West的可以去预览拿价单比价，投资客先看租金能不能覆盖月供。",
    "url": "https://www.newinhomes.com/blog/register-for-the-vip-preview-of-bside-at-minto-westside"
  },
  {
    "id": "durham-market-nov2026",
    "date": "2026-11-10",
    "time": "07:00",
    "source": "RE/MAX Impact John Owen 杜咸日报（11月9日）",
    "firstHand": false,
    "tags": [
      "杜咸区",
      "905市场"
    ],
    "heat": 52,
    "points": [
      "11月均价$778,080同比-7.2%",
      "成交量同比-23.9% 库存6.0个月",
      "售价/挂牌价97.0% 平均35.3天"
    ],
    "image": "/summaries/durham-market-nov2026.jpg",
    "title": "杜咸区11月：均价$778,080同比-7.2%，成交量跌23.9%",
    "summary": "RE/MAX Impact John Owen 11月9日杜咸日报：11月迄今全屋型均价$778,080，环比-2.0%、同比-7.2%，售价/挂牌价97.0%、平均35.3天成交；库存6.0个月，日均成交15.4宗、同比-23.9%。杜咸仍是GTA均价最低、售价/挂牌比最高的区域。",
    "wendyNote": "杜咸是GTA的价格洼地，$778,080的均价比多伦多低近$30万，但成交量也在跌——便宜不等于好卖。预算有限的买家可以往东看，同样预算在杜咸能买到独立屋；卖家注意，6个月库存意味着定价必须贴近市场，挂高了就是陪跑。",
    "url": "https://johnowen.realtor/blog.html/durham-region-real-estate-market-report-daily-5105338"
  },
  {
    "id": "remax-luxury-fall2026",
    "date": "2026-11-09",
    "time": "07:00",
    "source": "RE/MAX Canada 豪宅报告（11月9日发布）",
    "firstHand": false,
    "tags": [
      "豪宅市场",
      "超高端成交"
    ],
    "heat": 66,
    "points": [
      "GTA豪宅成交841套同比-9.4%",
      "$750万以上成交+17.6%",
      "多伦多15宗$1000万+十年最多"
    ],
    "image": "/summaries/remax-luxury-fall2026.jpg",
    "title": "GTA豪宅两极分化：$300万以上成交-9.4%，$750万以上反涨17.6%",
    "summary": "RE/MAX Canada 11月9日发布的2026秋冬豪宅报告：1–9月GTA $300万以上豪宅成交841套、同比-9.4%，但$750万以上成交反涨17.6%，多伦多市15宗超$1000万交易创十年最多，Forest Hill一栋新建豪宅逾$2300万成交。全国13个豪宅市场7个上涨，伯灵顿+26.3%、卡尔加里+20.6%领涨，大温-17%跌最深。",
    "wendyNote": "豪宅市场是K形的：普通豪宅在跌，顶端却在抢——$750万以上的买家不靠贷款、靠资产，价格对他们不是障碍。$300万–$750万区间的卖家别等豪宅整体回暖，盯着自己那一档的成交走；想换大房的倒是机会，上下价差收窄了，置换成本比高峰时低。",
    "url": "https://stockhouse.com/news/press-releases/2026/11/09/luxury-home-sales-rise-in-seven-of-13-canadian-markets-as-regional-strength"
  },
  {
    "id": "macklem-testimony-nov2026",
    "date": "2026-11-09",
    "time": "07:00",
    "source": "加拿大央行行长Macklem国会证词（11月3日众议院、11月5日参议院）",
    "firstHand": true,
    "tags": [
      "央行证词",
      "通胀路径"
    ],
    "heat": 66,
    "points": [
      "通胀年底料升至3.5%",
      "3%以上贯穿2027大部",
      "再加息可能但会谨慎行事"
    ],
    "image": "/summaries/macklem-testimony-nov2026.jpg",
    "title": "Macklem国会证词：通胀年底冲3.5%，2027年大部仍在3%以上",
    "summary": "央行行长Macklem 11月3日、5日先后在国会两院作证：CPI通胀自4月以来一直在3%附近，预计年底升至约3.5%，2027年大部仍在3%或以上，2028年中才回落至2%目标。加息是为防能源价格外溢成全面通胀，进一步加息仍有可能，但央行会谨慎、逐会决策；财政支出目前未被视为通胀推手。",
    "wendyNote": "行长亲口把通胀路径画出来了：3.5%不是猜测，是央行自己的预测——12月9日再加一次的门没关上。浮动利率的买家别再按“很快降息”做预算；固定利率的注意，5年期国债收益率已回落到3.3%附近，谈固定利率可以趁这波窗口多比几家，但别把松动当成趋势反转。",
    "url": "https://www.bankofcanada.ca/wp-content/uploads/2026/11/opening-statement-051126.pdf"
  },
  {
    "id": "c21-ipsos-buying-intent-nov2026",
    "date": "2026-11-09",
    "time": "07:00",
    "source": "CENTURY 21 Canada × Ipsos 置业调查（11月3日）",
    "firstHand": false,
    "tags": [
      "买家意向",
      "首套买家"
    ],
    "heat": 60,
    "points": [
      "23%加拿大人明年可能买房",
      "意向买家中55%是首套",
      "预期房价$655,725降$21,000"
    ],
    "image": "/summaries/c21-ipsos-buying-intent-nov2026.jpg",
    "title": "买家意向回升：23%加拿大人明年可能买房，55%是首套买家",
    "summary": "CENTURY 21 Canada委托Ipsos于10月2–12日调查2,295名加拿大人（11月3日发布）：79%认为拥有住房很重要，23%表示明年可能买房、高于春季的19%，近三分之一年轻人有此意向；意向买家中55%是首套买家，预期购价平均$655,725、比春季低$21,000，44%称近期房价下跌让他们更乐观，73%愿为置业妥协（小户型、近交通、需翻新房或合买）。",
    "wendyNote": "意向回升不等于成交回升——23%说可能买，但真下单要看利率和信心。首套买家占意向买家一半以上，说明复苏真来了会先从首套和$65万价位启动；多伦多买家注意，这个全国均价在GTA只够买Condo，盯着自己价位的房源和月供算，别被全国数字误导。",
    "url": "https://www.globenewswire.com/news-release/2026/11/03/3394066/0/en/the-great-housing-adaptation-canadians-are-adapting-not-abandoning-homeownership-goals.html"
  },
  {
    "id": "foxmarin-buyers-frozen-nov2026",
    "date": "2026-11-09",
    "time": "07:00",
    "source": "Fox Marin × Prime Properties TO 买家情绪对谈（11月3日）",
    "firstHand": false,
    "tags": [
      "买家情绪",
      "多伦多市内"
    ],
    "heat": 56,
    "points": [
      "9月成交同比-9% 情绪是主因",
      "价格较峰值跌20–25%仍难卖",
      "拎包入住低层房仍抢多套报价"
    ],
    "image": "/summaries/foxmarin-buyers-frozen-nov2026.jpg",
    "title": "多伦多买家为何“冻住”：不是买不起，是不敢买——好房仍抢手",
    "summary": "Fox Marin与Prime Properties TO两位经纪11月3日的对谈：多伦多9月成交同比-9%，价格较峰值跌20–25%，但高利率下月供几乎没降，买家是“情绪问题、不是负担问题”——有能力的买家也在等。分化明显：市中心与东区拎包入住的低层房、Loft仍抢多套报价（一栋东区房25次看房、6个报价），小Condo与需翻新房最难卖；两人预计市场横盘至少一两年。",
    "wendyNote": "这篇对谈说透了现在的多伦多：买家不是没钱，是没信心——$80万的Condo放60天没人写报价，同一时间好地段的房子6个报价抢。卖家别再赌“降价就有人买”，房子要么做到拎包入住、要么价格一步到位；买家要分清，你等的“再跌一点”可能只发生在小Condo和需翻新的房子上，好房子不会等你。",
    "url": "https://foxmarin.ca/toronto-buyers-sentiment-outlook/"
  },
  {
    "id": "valery-gta-detached-oct2026",
    "date": "2026-11-08",
    "time": "07:00",
    "source": "Valery 11月GTA独立屋报告（TRREB MLS数据，11月7日更新）",
    "firstHand": false,
    "tags": [
      "独立屋",
      "10月成交"
    ],
    "heat": 64,
    "points": [
      "GTA独立屋均价$1,310,627",
      "成交2,693套同比-6%",
      "要价中位比成交高23%"
    ],
    "image": "/summaries/valery-gta-detached-oct2026.jpg",
    "title": "GTA独立屋10月：均价$1,310,627同比-3%，要价比成交高23%",
    "summary": "Valery 11月7日更新的TRREB MLS数据：GTA 10月独立屋均价$1,310,627、同比-3%，中位$1,110,000、同比-5%，较2022年2月峰值低27%；成交2,693套、同比-6%，新挂牌6,687套、同比-12%，在售11,721套、同比-9%，平均29天售出、成交价为要价97%。在售房源要价中位$1.39M，比近三个月成交中位高23%，17%的房源已降价、中位降幅$70,000。",
    "wendyNote": "独立屋是10月最抗跌的房型，但别被均价只跌3%骗了：要价中位比实际成交高23%，说明卖家还在按去年的价挂、买家只按今天的价买。17%的房源已经降价，中位降了$70,000——买家盯着降价盘谈，卖家定价贴着$1.31M的成交均价走才卖得动。",
    "url": "https://valery.ca/market/gta/detached-homes/"
  },
  {
    "id": "truenorth-rate-odds-nov2026",
    "date": "2026-11-08",
    "time": "07:00",
    "source": "True North Mortgage 利率展望（11月6日更新）",
    "firstHand": false,
    "tags": [
      "利率展望",
      "12月议息"
    ],
    "heat": 62,
    "points": [
      "12月加息概率39% 不加61%",
      "5年期国债收益率约3.3%",
      "多数预测2027年底2.75%"
    ],
    "image": "/summaries/truenorth-rate-odds-nov2026.jpg",
    "title": "12月加息概率仅39%：5年期国债收益率回落至3.3%，固定利率略松",
    "summary": "True North 11月6日更新的利率展望：市场预计央行12月9日加息25基点的概率为39%、按兵不动61%；5年期加拿大国债收益率在美国中期选举与油价回落后降至约3.3%，固定利率略有松动。多数大行预测政策利率2026年底维持2.50%、2027年初再加，2027年底预测中位2.75%、区间2.25%–3.25%。",
    "wendyNote": "浮动和固定现在是两条线：12月加不加还是五五开，浮动利率的先别急着锁；但固定利率已经跟着国债收益率松了一点，正在谈固定利率的可以多比两家、趁这波窗口谈。True North老板自己还看至少再加两次到3.00%，所以固定利率的松动别当成趋势反转——锁利率先问hold期，谈房价先按Prime 4.70%留余地。",
    "url": "https://www.truenorthmortgage.ca/blog/mortgage-rate-forecast"
  },
  {
    "id": "toronto-fall-closings-micro-nov2026",
    "date": "2026-11-08",
    "time": "07:00",
    "source": "Urban Realty Toronto 秋季成交盘点（11月1日，MLS 8–10月数据）",
    "firstHand": false,
    "tags": [
      "秋季成交",
      "微观市场"
    ],
    "heat": 58,
    "points": [
      "秋季成交5,835套 Condo占52%",
      "半独立屋22天最快售出",
      "滨水C1区322套成交居首"
    ],
    "image": "/summaries/toronto-fall-closings-micro-nov2026.jpg",
    "title": "多伦多秋季成交盘点：5,835套成交Condo占一半，半独立屋22天最快",
    "summary": "Urban Realty Toronto 11月1日发布的MLS秋季盘点：8月1日至10月31日多伦多共成交5,835套，Condo类3,019套（52%）、均价$657,000、中位$561,000、平均39天售出；独立屋类2,816套、均价$1.46M、中位$1.16M、26天售出。半独立屋最快、平均22天；成交量最大的微观市场是滨水C1区Condo（322套、中位$608,000），中城区Yonge–Eglinton一带100套、31天售出最快。",
    "wendyNote": "秋季的钱流向了两个极端：Condo做量、半独立屋拼速度。$53万–$70万的Condo是成交最深的价格带，首套买家就盯这个区间；半独立屋22天就卖掉，说明好户型、好地段的自由产权房根本不愁卖，看到合适的别拖。C1区322套看着多，但平均40天才卖掉，市中心Condo卖家定价还是要贴着中位$608,000走。",
    "url": "https://urbanrealtytoronto.com/where-toronto-is-selling-sales-volume-2026/"
  },
  {
    "id": "rbc-oct2026-minimal-momentum",
    "date": "2026-11-07",
    "time": "07:00",
    "source": "RBC Economics 10月市场分析（11月6日）",
    "firstHand": true,
    "tags": [
      "10月复盘",
      "复苏乏力"
    ],
    "heat": 70,
    "points": [
      "多伦多成交环比+1.2%仍乏力",
      "Condo指数同比-7.3%领跌",
      "RBC仍看复苏终将到来"
    ],
    "image": "/summaries/rbc-oct2026-minimal-momentum.jpg",
    "title": "RBC：全加楼市秋季复苏乏力，多伦多Condo指数同比-7.3%领跌",
    "summary": "RBC Economics 11月6日分析：加拿大秋季楼市复苏步履蹒跚，多数城市10月成交与房价几无动能。多伦多季调成交环比+1.2%、房价指数环比+0.1%，但同比仍低7.9%与4.3%；Condo指数同比-7.3%，跌幅远超独立屋的-4.4%；在售库存同比-10%，RBC仍认为复苏终将到来。",
    "wendyNote": "环比回升别当反转：成交量只比9月多一点点，同比还差近8%，Condo跌得比独立屋深得多，说明买家只敢挑便宜的下手。卖家别因单月数据抬价，买家继续按今天的价格谈——RBC说复苏会来，但没说这个冬天会来。",
    "url": "https://www.rbc.com/en/economics/canadian-analysis/canadian-housing/local-real-estate-markets/canadas-housing-markets-carry-minimal-momentum-through-fall/"
  },
  {
    "id": "statcan-jobs-oct2026",
    "date": "2026-11-07",
    "time": "07:00",
    "source": "加拿大统计局10月劳动力调查（11月6日，加通社）",
    "firstHand": false,
    "tags": [
      "就业数据",
      "12月议息"
    ],
    "heat": 68,
    "points": [
      "失业率升至6.7%半年新高",
      "10月减4,700岗连跌三月",
      "私企减53,000青年失业13.7%"
    ],
    "image": "/summaries/statcan-jobs-oct2026.jpg",
    "title": "10月失业率升至6.7%半年新高：连减三月，12月加息悬念再起",
    "summary": "统计局11月6日公布10月劳动力调查：失业率从6.5%升至6.7%，为半年新高；就业减少4,700人，连续第三个月下滑，8–9月累计已减11万。私营部门减53,000人，为2月以来首降；青年失业率升至13.7%，时薪同比+2.2%。",
    "wendyNote": "就业连跌三月，央行12月9日再加息的底气变弱了：通胀还在3%以上，加息理由在；但私企在裁人，硬加息会伤就业。浮动利率的先别慌——12月加不加现在是真悬念；正在谈固定利率的，盯着5年期国债收益率，它已回落到3.3%附近，固定报价有松动的空间。",
    "url": "https://www.wingsmagazine.com/unemployment-rate-rose-to-6-7-in-october-statcan-says/"
  },
  {
    "id": "toronto-pbr-next-round-nov2026",
    "date": "2026-11-07",
    "time": "07:00",
    "source": "TorontoToday 11月4日报道 × 多伦多市政府文件",
    "firstHand": false,
    "tags": [
      "出租房激励",
      "市政政策"
    ],
    "heat": 60,
    "points": [
      "市长推下一轮1万套出租房",
      "含2,000套平价房+8,000套市价",
      "首轮32,000套申请仅批8,000套"
    ],
    "image": "/summaries/toronto-pbr-next-round-nov2026.jpg",
    "title": "多伦多拟推下一轮出租房激励：1万套目标，5个Condo项目已转出租",
    "summary": "TorontoToday 11月4日报道：市长Olivia Chow新任期伊始推动下一轮Purpose-Built Rental激励计划，目标再支持1万套出租房（至少2,000套平价房、至多8,000套市价房），仍须市议会进一步批准。首轮吸引超32,000套申请、约8,000套获批（17个项目），已有5个规划中的Condo项目转为专业出租楼。",
    "wendyNote": "这是出租供给的长期利好、不是明天就能租到的房：激励要先过市议会，项目从获批到入住还要几年，短期内租金拐点主要还是靠现有库存。对Condo卖家是提醒——开发商把楼花转出租，说明新盘卖不动；对租客则是好消息，未来几年专业出租楼会越来越多，谈租时多一个选择。",
    "url": "https://jason-wodlinger-mortgages.ca/toronto-rental-incentives-condo-market/"
  },
  {
    "id": "federal-budget-2026-housing",
    "date": "2026-11-06",
    "time": "07:00",
    "source": "Canadian Mortgage Trends 预算解析（11月5日）× 财政部官方预算文本",
    "firstHand": false,
    "tags": [
      "联邦预算",
      "房贷新政"
    ],
    "heat": 88,
    "points": [
      "保险房贷上限100万→150万",
      "30年摊销开放首套与新房",
      "外国买家禁令延至2029年"
    ],
    "image": "/summaries/federal-budget-2026-housing.jpg",
    "title": "2026联邦预算落地：保险房贷上限提至150万，30年摊销开放首套买家",
    "summary": "财政部11月5日公布2026年预算：拟将可选房贷保险房价上限从100万提至150万，首套买家或新房可享30年摊销；外国买家禁令延至2029年1月1日，但新房豁免；2027年2月1日起三、四户住宅可获最高90%保险建筑贷款，5–50户物业引入私人保险公司；Build Canada Homes追加130亿至450亿，住房总投入447亿。",
    "wendyNote": "对多伦多买家最直接的是150万上限加30年摊销：100–150万价位的房子月供能下来，首套买家选择面变宽，但措施多为提案、须立法落地，别按已生效算预算。外国买家禁令延两年但新房豁免，楼花市场反而多了一条需求通道；三、四户保险放开后，小型出租物业融资会变容易，留意2027年2月1日这个生效日。",
    "url": "https://www.canadianmortgagetrends.com/2026/11/budget-2026-explained-12-changes-for-housing-mortgages-and-banking/"
  },
  {
    "id": "rentals-ca-nov2026-rent-turn",
    "date": "2026-11-06",
    "time": "07:00",
    "source": "Rentals.ca × Urbanation 11月全国租金报告（11月5日发布）",
    "firstHand": false,
    "tags": [
      "租金拐点",
      "租赁市场"
    ],
    "heat": 80,
    "points": [
      "多伦多租金$2,590同比+1.6%",
      "终结连续32个月同比下跌",
      "两房租金同比+4.0%至$2,965"
    ],
    "image": "/summaries/rentals-ca-nov2026-rent-turn.jpg",
    "title": "多伦多租金32个月来首涨：10月均租$2,590同比+1.6%，两房涨4%",
    "summary": "Rentals.ca与Urbanation 11月5日发布的全国租金报告：多伦多10月公寓与Condo平均要价租金$2,590、同比+1.6%，终结连续32个月同比下跌，单月涨幅1.4%为六大市场最大；两房租金同比+4.0%至$2,965、三房+4.3%。全国平均租金$2,036、同比-3.2%，为连续25个月下跌中最小跌幅。",
    "wendyNote": "租金拐点先出现在大户型：两房、三房先涨，说明家庭租客回来了，Condo租金整体仍同比-5.5%，一房租客谈判空间还在。房东别急着普涨——涨的是大户型；租客看两房以上的要抓紧，好房源会先走；投资客算账时注意，租金止跌不等于马上大涨，按今天的租金重算回报。",
    "url": "https://rentals.ca/national-rent-report"
  },
  {
    "id": "meridian-presale-70pct-nov2026",
    "date": "2026-11-06",
    "time": "07:00",
    "source": "money.ca × Urbanation Q3数据（11月4日）",
    "firstHand": false,
    "tags": [
      "楼花融资",
      "Condo新盘"
    ],
    "heat": 72,
    "points": [
      "Q3新Condo仅售760套，楼花60套",
      "楼花销量同比-61%连跌12季",
      "竣工未售5,127套，仍高40%"
    ],
    "image": "/summaries/meridian-presale-70pct-nov2026.jpg",
    "title": "楼花融资卡死70%预售线：Q3楼花仅售60套，开发商拿不到建筑贷款",
    "summary": "money.ca 11月4日报道：Meridian信用社坚持开发商须预售70%才能获建筑贷款，而Urbanation Q3数据显示GTHA新Condo销量760套、同比翻倍，但85%来自竣工楼盘，楼花仅售60套、同比-61%，连续12个季度下跌；竣工未售库存5,127套、环比-7%但同比仍高40%，批量买家以低于原价40%的均价扫走339套。",
    "wendyNote": "数字分化要看清：新Condo销量翻倍是批量买家在抄底竣工盘，不是楼花回暖——楼花一个季度全区只卖60套，开发商拿不到贷款就开不了工，未来几年新盘只会更少。想买楼花的别等“新盘大降价”，好地段的新盘根本没开工；想捡竣工盘的，批量买家40%的折扣就是谈判参照。",
    "url": "https://money.ca/real-estate/ontario-condo-construction-lending-presale-threshold"
  },
  {
    "id": "gta-condo-oct2026-deep-dive",
    "date": "2026-11-05",
    "time": "07:00",
    "source": "Canadian Mortgage Professional × TRREB（11月4日）",
    "firstHand": false,
    "tags": [
      "Condo",
      "10月成交"
    ],
    "heat": 76,
    "points": [
      "GTA Condo均价$621,400同比-5.8%",
      "成交1,385套同比-10.4%",
      "基准价-7.3%至$521,600"
    ],
    "image": "/summaries/gta-condo-oct2026-deep-dive.jpg",
    "title": "10月Condo再探底：GTA成交1,385套同比-10.4%，905区均价跌8.8%",
    "summary": "TRREB 10月数据（Canadian Mortgage Professional 11月4日、HousingPortal整理）：GTA Condo成交1,385套、同比-10.4%，均价$621,400、同比-5.8%；市中心均价跌6%、905区跌8.8%，MLS基准价同比-7.3%至$521,600，为各房型跌幅最深。独立屋是唯一成交回升的房型，市中心+1.1%、905区+0.3%。",
    "wendyNote": "Condo仍是全场最弱的一环：价格跌得最深、成交还在缩，905区跌8.8%说明跌势已不限于市中心。买家现在挑Condo有得谈，尤其看2021–2022年高位买入的急售盘；卖家别等反弹——新落成项目还在往租赁和二手市场加供应，定价贴着今天的成交走才卖得动。",
    "url": "https://www.mpamag.com/ca/mortgage-industry/market-updates/buyers-still-arent-biting-in-torontos-slumping-housing-market/596209"
  },
  {
    "id": "mortgage-rates-post-hike-nov2026",
    "date": "2026-11-05",
    "time": "07:00",
    "source": "rates.ca 加拿大房贷利率报告（11月4日数据）",
    "firstHand": false,
    "tags": [
      "房贷利率",
      "加息之后"
    ],
    "heat": 72,
    "points": [
      "最优5年固定4.34% 浮动3.50%",
      "Prime 4.70% 加息一周已落地",
      "固定利率30天内涨约20基点"
    ],
    "image": "/summaries/mortgage-rates-post-hike-nov2026.jpg",
    "title": "加息一周后：最优5年固定4.34%、浮动3.50%，Prime已升至4.70%",
    "summary": "rates.ca 11月4日数据：央行10月28日加息至2.50%后，六大行Prime已升至4.70%，最优5年固定（有保险）4.34%、浮动3.50%，浮动仍比固定低约0.8个百分点。11月2日贷款利率调查显示最优5年固定30天内涨了20个基点，尽管5年期国债收益率同期回落；央行下次议息为12月9日，六大行均预计至少再加一次。",
    "wendyNote": "浮动仍比固定便宜，但便宜的逻辑变了：不再是等降息，而是赌12月不再加。续贷或新买的，先锁一个利率hold再慢慢挑房——固定利率30天涨了20个基点，等的成本看得见。算月供时按Prime 4.70%和可能再加一次来留余地，别按最低报价卡预算。",
    "url": "https://rates.ca/mortgage-report"
  },
  {
    "id": "valery-toronto-townhouse-nov2026",
    "date": "2026-11-05",
    "time": "07:00",
    "source": "Valery 11月多伦多镇屋报告（TRREB MLS数据，11月5日更新）",
    "firstHand": false,
    "tags": [
      "镇屋",
      "10月成交"
    ],
    "heat": 68,
    "points": [
      "10月镇屋中位$787,000同比+1%",
      "211套成交同比-10% 卖98.7%",
      "4.3个月库存 两房中位$713,000"
    ],
    "image": "/summaries/valery-toronto-townhouse-nov2026.jpg",
    "title": "多伦多镇屋10月：中位$787,000同比微涨1%，211套成交同比-10%",
    "summary": "Valery 11月5日更新的TRREB MLS数据：多伦多10月镇屋成交中位价$787,000、同比+1%，平均$942,000、同比+6%；当月成交211套、同比-10%，中位23天售出、成交价为要价98.7%。在售904套、中位要价$770,000，按10月 pace 需4.3个月消化；近12个月中位$795,000、同比-5%。",
    "wendyNote": "镇屋是10月少数价格没跌的房型，但别误读：中位只涨1%、成交量却少了一成，是卖得少、不是抢得凶。两房中位$713,000仍是Condo买家往上换房最现实的跳板，谈价时盯着98.7%这个成交比——好房源基本不打折，挂高价的19%已降价房源才是谈判空间。",
    "url": "https://staging.valery.ca/market/toronto/townhouses/"
  },
  {
    "id": "trreb-oct2026-gta-sales",
    "date": "2026-11-04",
    "time": "07:00",
    "source": "TRREB 10月 Market Watch 官方通稿（11月4日，GlobeNewswire）",
    "firstHand": true,
    "tags": [
      "10月成交",
      "GTA均价"
    ],
    "heat": 88,
    "points": [
      "10月成交5,603套同比-7.9%",
      "均价$1,024,108同比-2.7%",
      "季调成交环比+1.2%止跌"
    ],
    "image": "/summaries/trreb-oct2026-gta-sales.jpg",
    "title": "TRREB 10月月报：GTA成交5,603套同比-7.9%，均价$1,024,108同比-2.7%",
    "summary": "TRREB 11月4日发布10月 Market Watch：GTA成交5,603套、同比-7.9%，新挂牌14,173套、同比-11.9%，在售库存25,098套、同比-10%；均价$1,024,108、同比-2.7%，MLS房价指数同比-4.3%。季调后成交环比+1.2%至5,274套、房价指数环比+0.1%至$928,800，为三个月来首次环比回升，TRREB称通胀与借贷成本不确定性仍让许多买家观望。",
    "wendyNote": "同比仍跌、环比止跌，读法要分开：价格比去年便宜是事实，季调回升只是跌势放缓、不是反转信号。买家继续按今天的价格谈，重点看季调后连续两个月是否都回升；卖家别因单月环比就抬价——新挂牌少了11.9%，是卖家退场在托着库存，定价仍要贴着成交走。",
    "url": "https://www.globenewswire.com/news-release/2026/11/04/3395067/0/en/inflation-and-borrowing-costs-impacted-october-gta-real-estate-market.html"
  },
  {
    "id": "valery-905-precon-vs-resale-nov2026",
    "date": "2026-11-04",
    "time": "07:00",
    "source": "Valery 905楼花与二手对比研究（11月4日，TRREB MLS数据）",
    "firstHand": false,
    "tags": [
      "楼花",
      "905对比"
    ],
    "heat": 70,
    "points": [
      "905楼花独立屋每呎-3.9%",
      "同面积比二手反贵8.7%",
      "新Condo每呎贵63.7%"
    ],
    "image": "/summaries/valery-905-precon-vs-resale-nov2026.jpg",
    "title": "905楼花vs二手：独立屋每呎便宜3.9%是面积幻觉，新Condo贵63.7%",
    "summary": "Valery 11月4日对比905区在售楼花与5月1日–11月3日二手成交：楼花独立屋每呎比二手低3.9%、镇屋低1.9%，但主因是楼花更大（独立屋中位2,812呎对二手2,250呎），同面积比较反而贵8.7%、镇屋贵3.5%。新Condo是例外：每呎比二手成交贵63.7%、同面积仍贵55%，且52.6%楼花项目附赠品，实际价低于标价。",
    "wendyNote": "看楼花别只看每呎单价：独立屋、镇屋的“便宜”多半是你买了更大的房子，总价并不低；Condo楼花则是真贵，比二手贵六成以上，投资客按今天租金算不过账。近五年二手房最难卖（6.6个月库存），卖家要同时和隔壁售楼处比价，突出能马上入住、价格确定的优势。",
    "url": "https://staging.valery.ca/research/gta-905-preconstruction-vs-resale/"
  },
  {
    "id": "statcan-ncapi-q3-2026",
    "date": "2026-11-04",
    "time": "07:00",
    "source": "加拿大统计局新Condo价格指数（11月3日发布）",
    "firstHand": true,
    "tags": [
      "新Condo",
      "官方指数"
    ],
    "heat": 62,
    "points": [
      "全国新Condo指数环比-0.6%",
      "指数120.8（2017年=100）",
      "多伦多环比-0.8%领跌"
    ],
    "image": "/summaries/statcan-ncapi-q3-2026.jpg",
    "title": "统计局：Q3全国新Condo价格指数环比-0.6%，多伦多-0.8%",
    "summary": "加拿大统计局11月3日发布Q3新Condo公寓价格指数：全国综合指数环比-0.6%至120.8（2017年=100），追踪开发商对新建公寓的售价。九个大城市中多伦多环比-0.8%、维多利亚-1.8%、温哥华-1.0%，多伦多指数127.6；该指数未经季调、Q3数据在Q4发布时可修订。",
    "wendyNote": "官方指数给楼花市场又记了一笔：开发商售价还在往下走，和二手Condo跌势一致，楼花溢价更站不住脚。买新Condo的，拿这个指数去和开发商谈——售价在跌，赠品和价格都要谈；已经持有楼花的，别按开盘价估值，按今天的开发商售价重算。",
    "url": "https://haberpaper.com/en/news/statcan-new-condominium-apartment-price-index-q3-2026"
  },
  {
    "id": "ontario-youth-homeownership-nov2026",
    "date": "2026-11-04",
    "time": "07:00",
    "source": "Storeys × RESCON主席专栏（11月3日）",
    "firstHand": false,
    "tags": [
      "首套买家",
      "可负担性"
    ],
    "heat": 58,
    "points": [
      "18–38岁仅47%信能买房",
      "仅12%信5年内更可负担",
      "房价7倍于年收入"
    ],
    "image": "/summaries/ontario-youth-homeownership-nov2026.jpg",
    "title": "安省年轻人买房信心崩塌：18–38岁仅47%相信买得起房",
    "summary": "Storeys 11月3日刊登RESCON主席专栏引述的调查：安省18–38岁受访者中仅47%相信买房可实现，逾四分之一认为完全不可能；OREA展望显示仅12%安省人相信未来五年住房会更可负担，逾四分之一有志买房者认为永远买不起。自2005年以来房价涨逾一倍、通胀调整后工资仅涨16%，多伦多等地房价已超税前年收入7倍，75%受访者支持削减市政开发费。",
    "wendyNote": "信心数字比价格数字更值得首套买家看：市场现在是买方市场，但年轻人不敢进场，说明问题在首付、月供和信心，不在有没有房源。首套买家先把账算到月供层面——用今天的利率和首套退税重算，别被“永远买不起”的情绪带偏，也别因政策传闻提前透支预算。",
    "url": "https://storeys.com/homeownership-just-a-dream-ontario/"
  },
  {
    "id": "toronto-oct2026-city-sales",
    "date": "2026-11-03",
    "time": "07:00",
    "source": "TorontoLivings 10月多伦多市场更新（11月2日，MLS数据经Repliers）",
    "firstHand": false,
    "tags": [
      "10月成交",
      "Condo"
    ],
    "heat": 74,
    "points": [
      "10月成交1,967套同比-13.6%",
      "均价$1,090,449同比+1.3%",
      "Condo中位$545K同比-7.5%"
    ],
    "image": "/summaries/toronto-oct2026-city-sales.jpg",
    "title": "多伦多10月成交1,967套同比-13.6%，均价$1,090,449逆势+1.3%",
    "summary": "TorontoLivings 11月2日发布的10月多伦多市更新（MLS数据经Repliers，11月2日提取、属初步数据）：全市成交1,967套、同比-13.6%，新挂牌5,497套、同比-8.1%；均价$1,090,449、同比+1.3%，中位价$850,000、同比+0.1%。Condo公寓跌幅最深：成交836套、同比-20.5%，中位价$545,000、同比-7.5%；售出/新挂牌比35.8%，仍属买方市场。",
    "wendyNote": "量跌价稳，买家继续占上风：Condo是谈判空间最大的板块，中位价一年少了约$44,000，看到合适单位可以大胆谈价、别被挂牌价锚定。卖家则要按今天的市场定价——10月仅21%房源高于要价成交，设截标日反而可能吓跑买家；独立屋中位13–17天就走，好房源仍要果断。",
    "url": "https://www.torontolivings.com/toronto-real-estate-market-update-october-2026/"
  },
  {
    "id": "toronto-vht-declaration-2026",
    "date": "2026-11-03",
    "time": "07:00",
    "source": "多伦多市政府官方公告（11月2日）",
    "firstHand": true,
    "tags": [
      "空置税",
      "持有成本"
    ],
    "heat": 62,
    "points": [
      "2026年度申报已开放",
      "截止2027年4月30日",
      "空置税率为评估值3%"
    ],
    "image": "/summaries/toronto-vht-declaration-2026.jpg",
    "title": "多伦多2026年度空置税申报已开放：所有业主须申报，截止2027年4月30日",
    "summary": "多伦多市政府11月2日公告：2026年度空置税申报通道已开放，所有住宅业主都须为2026年1月1日至12月31日的居住情况申报，即使是自住房，截止2027年4月30日。空置满6个月且无豁免的住宅按市政评估值（CVA）3%征税；2025年度申报完成率逾99%。",
    "wendyNote": "这条是给所有多伦多业主的待办：自住房也要申报，别因漏报被按空置征税，3%的税额不是小数目。正在出租或空置的房源，申报前先核对租约与豁免条件；2027年4月30日截止，现在记下来、别拖到最后一周。",
    "url": "https://www.toronto.ca/news/city-of-toronto-opens-the-2026-vacant-home-tax-declaration-period/"
  },
  {
    "id": "downsview-arbo-phase2-rentals",
    "date": "2026-11-03",
    "time": "07:00",
    "source": "GTA Real Estate Today × UrbanToronto（11月1日）",
    "firstHand": false,
    "tags": [
      "租赁供应",
      "Downsview"
    ],
    "heat": 58,
    "points": [
      "二期约3,160套出租房",
      "17栋楼含316套平价房",
      "94%距车站800米内"
    ],
    "image": "/summaries/downsview-arbo-phase2-rentals.jpg",
    "title": "Downsview Arbo二期推进：约3,160套出租房，含316套平价房",
    "summary": "Canada Lands Company正在推进多伦多Downsview旧军事用地Arbo项目二期：在13.5公顷地块上建17栋楼、约3,160套出租房，其中市场价2,841套、平价房316套（占10%，低于该区20%目标）。项目含一所公立小学、托儿所与Keele街沿线零售，94%单位距Downsview Park车站800米内。",
    "wendyNote": "这是西北区租赁供给的大动作，但仍在方案推进阶段、没有入住时间表，别按“马上能租”做计划。对Downsview周边房东是提醒：未来几年该区出租竞争会加剧，续租定价要靠品质留人；对租客则是好消息——大型专业出租楼进场后，选择会变多。",
    "url": "https://www.realestategtatoday.ca/index.php/2026/11/01/3160-rental-units-coming-to-downsview-heres-what-it-means-for-toronto/"
  },
  {
    "id": "valery-toronto-rent-oct2026",
    "date": "2026-11-02",
    "time": "07:00",
    "source": "Valery 11月多伦多租金报告（TRREB MLS数据，11月2日更新）",
    "firstHand": false,
    "tags": [
      "租金",
      "租赁市场"
    ],
    "heat": 65,
    "points": [
      "10月成交中位租金$2,500",
      "10月租出4,332套同比-7%",
      "在租房源7,298套要价$2,600"
    ],
    "image": "/summaries/valery-toronto-rent-oct2026.jpg",
    "title": "多伦多10月租金：成交中位$2,500同比-2%，租出4,332套同比-7%",
    "summary": "Valery 11月2日更新的TRREB MLS数据：多伦多10月成交中位租金$2,500、平均$2,818，分别同比-2%与基本持平；当月租出4,332套、同比-7%。在租房源7,298套、中位要价$2,600，其中19%房源已降价、中位降幅$150，成交中位租期仅15天。",
    "wendyNote": "租客现在仍有谈判空间：近两成在租房源已经降价，看到合适房源可以谈条件、别按要价照单全收。房东则要按小区定价——成交中位15天就租出，定价贴近市场的好房源并不愁租，挂高价只会换来降价重挂。",
    "url": "https://valery.ca/market/toronto/rentals/"
  },
  {
    "id": "toronto-fall-closings-2026",
    "date": "2026-11-02",
    "time": "07:00",
    "source": "Urban Realty Toronto MLS成交快照（11月1日）",
    "firstHand": false,
    "tags": [
      "成交量",
      "Condo"
    ],
    "heat": 68,
    "points": [
      "8–10月成交5,835套",
      "Condo占52%中位$561K",
      "半独立屋22天最快售出"
    ],
    "image": "/summaries/toronto-fall-closings-2026.jpg",
    "title": "多伦多秋季成交5,835套：Condo占一半量，独立屋卖得更快",
    "summary": "Urban Realty 11月1日发布的MLS成交快照（8月1日–10月31日）：多伦多成交5,835套，Condo类3,019套占52%、中位$561K、平均39天；独立屋类2,816套、中位$1.16M、平均26天。Waterfront C1以322套居量首，半独立屋平均22天售出、为主要房型中最快。",
    "wendyNote": "量在Condo、速度在独立屋：Condo买家选择多、可以慢慢比价谈价，别被“成交量大”误读为抢手；独立屋好房源平均不到一个月就走，看到合适的要果断出价。Waterfront C1量大但平均40天，仍是定价市场而非卖方市场。",
    "url": "https://urbanrealtytoronto.com/where-toronto-is-selling-sales-volume-2026/"
  },
  {
    "id": "federal-budget-nov5-housing-watch",
    "date": "2026-11-02",
    "time": "07:00",
    "source": "加拿大财政部官方公告（10月20日）× KPMG/Money.ca前瞻",
    "firstHand": false,
    "tags": [
      "联邦预算",
      "住房政策"
    ],
    "heat": 58,
    "points": [
      "11月5日公布2026预算",
      "官方称将压低新房成本",
      "首套GST/HST退税已在实施"
    ],
    "image": "/summaries/federal-budget-nov5-housing-watch.jpg",
    "title": "11月5日联邦预算看点：住房与节能改造会不会有新招？",
    "summary": "财政部10月20日官方公告：财长将于11月5日公布2026年联邦预算，官方称预算将延续降低新房成本、帮助节能改造等行动。已在实施的首套房GST/HST退税最高可省$5万（$100万以下全额、$150万逐步归零）；节能改造细则与租客退税等仍属建议而非承诺，须等预算文本。",
    "wendyNote": "预算日之前别为传闻改预算：已确定的只有现行首套退税，算房款时按现行规则走；新措施要等11月5日文本落地再算。换暖气、做节能改造的屋主也先别赶工，等预算是否明确20亿热泵补贴的追溯规则再动手。",
    "url": "https://www.canada.ca/en/department-finance/news/2026/10/government-of-canada-to-release-budget-2026-on-november-5-2026.html"
  },
{
  "date": "2026-11-01",
  "time": "17:00",
  "firstHand": true,
  "id": "statcan-gdp-aug2026-oct30",
  "source": "加拿大统计局（2026年10月30日）",
  "tags": [
    "加拿大经济",
    "GDP"
  ],
  "heat": 62,
  "points": [
    "8月实际GDP环比持平",
    "9月初估下降0.1%",
    "正式数据11月30日发布"
  ],
  "title": "加拿大8月GDP再度持平，9月初估下降0.1%",
  "summary": "加拿大统计局10月30日公布，8月实际GDP连续第二个月基本不变，零售、制造及建筑业增长被其他行业下滑抵消。9月初步估计下降0.1%，仍有修订可能；9月及第三季度正式数据将于11月30日发布。",
  "wendyNote": "分析：经济活动疲软为观察购房需求及后续利率路径增加了新依据，但单次数据不能确定央行下一次决定。买家应按实际贷款报价和收入情况计算预算，不宜把加息或降息视为已确定。",
  "url": "https://www150.statcan.gc.ca/n1/daily-quotidien/261030/dq261030a-eng.htm",
  "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%22352%22%3E%3Crect%20width%3D%22960%22%20height%3D%22352%22%20fill%3D%22%23101d30%22%2F%3E%3Ctext%20x%3D%2240%22%20y%3D%2255%22%20fill%3D%22%23cbb079%22%20font-size%3D%2224%22%20font-family%3D%22sans-serif%22%3EWENDY'S%20HOT%20RADAR%20%C2%B7%202026-11-01%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22120%22%20fill%3D%22%23f7f5f0%22%20font-size%3D%2234%22%20font-family%3D%22sans-serif%22%3E8%E6%9C%88%E5%AE%9E%E9%99%85GDP%E7%8E%AF%E6%AF%94%E6%8C%81%E5%B9%B3%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22190%22%20fill%3D%22%23f7f5f0%22%20font-size%3D%2234%22%20font-family%3D%22sans-serif%22%3E9%E6%9C%88%E5%88%9D%E4%BC%B0%E4%B8%8B%E9%99%8D0.1%25%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22260%22%20fill%3D%22%23f7f5f0%22%20font-size%3D%2234%22%20font-family%3D%22sans-serif%22%3E%E6%AD%A3%E5%BC%8F%E6%95%B0%E6%8D%AE11%E6%9C%8830%E6%97%A5%E5%8F%91%E5%B8%83%3C%2Ftext%3E%3C%2Fsvg%3E"
},
{
  "date": "2026-11-01",
  "time": "17:00",
  "firstHand": true,
  "id": "oeb-electricity-nov2026",
  "source": "安省能源局（10月16日公告，11月1日生效）",
  "tags": [
    "持有成本",
    "安省电费"
  ],
  "heat": 55,
  "points": [
    "11月1日起启用冬季时段",
    "分时电价9.1／14.6／18.9分",
    "电费补贴比例改为15.7%"
  ],
  "title": "11月1日起安省调整电价与冬季用电时段，业主租客需看总账单",
  "summary": "安省受监管电价计划11月1日起调整：TOU低峰、中峰、高峰分别为9.1、14.6、18.9加分/度。工作日高峰为早上7至11点、下午5至7点；低峰为晚7点至早7点及周末和假日全天。Ontario Electricity Rebate补贴比例同步改为15.7%，阶梯计费住宅冬季低价额度为每月1,000度。",
  "wendyNote": "分析：租客与业主可按自己的计费计划安排用电。每度电价下降不代表总账单一定减少，还要考虑补贴、用电量、输配电费用；出租物业预算应以实际账单为准。",
  "url": "https://oeb.ca/newsroom/2026/ontario-energy-board-announces-changes-electricity-prices-households-small-businesses",
  "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%22352%22%3E%3Crect%20width%3D%22960%22%20height%3D%22352%22%20fill%3D%22%23101d30%22%2F%3E%3Ctext%20x%3D%2240%22%20y%3D%2255%22%20fill%3D%22%23cbb079%22%20font-size%3D%2224%22%20font-family%3D%22sans-serif%22%3EWENDY'S%20HOT%20RADAR%20%C2%B7%202026-11-01%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22120%22%20fill%3D%22%23f7f5f0%22%20font-size%3D%2234%22%20font-family%3D%22sans-serif%22%3E11%E6%9C%881%E6%97%A5%E8%B5%B7%E5%90%AF%E7%94%A8%E5%86%AC%E5%AD%A3%E6%97%B6%E6%AE%B5%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22190%22%20fill%3D%22%23f7f5f0%22%20font-size%3D%2234%22%20font-family%3D%22sans-serif%22%3E%E5%88%86%E6%97%B6%E7%94%B5%E4%BB%B79.1%EF%BC%8F14.6%EF%BC%8F18.9%E5%88%86%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22260%22%20fill%3D%22%23f7f5f0%22%20font-size%3D%2234%22%20font-family%3D%22sans-serif%22%3E%E7%94%B5%E8%B4%B9%E8%A1%A5%E8%B4%B4%E6%AF%94%E4%BE%8B%E6%94%B9%E4%B8%BA15.7%25%3C%2Ftext%3E%3C%2Fsvg%3E"
},
{
  "date": "2026-11-01",
  "time": "17:00",
  "firstHand": true,
  "id": "cohere-canada-equity-oct2026",
  "source": "加拿大总理办公室（2026年10月29日）",
  "tags": [
    "加拿大AI",
    "数据管理"
  ],
  "heat": 42,
  "points": [
    "联邦拟股权投资最多16亿",
    "投资分阶段实施",
    "2030年前承诺新增千个岗位"
  ],
  "title": "加拿大拟向Cohere投资最多16亿加元，支持本地企业AI与数据自主",
  "summary": "联邦政府10月29日宣布，承诺向多伦多起家的Cohere进行最多16亿加元股权投资，分阶段实施并定期报告进展。公司承诺到2030年新增至少1,000个加拿大技术岗位，并投入至少17亿加元增加加拿大计算基础设施；这些属于未来承诺，尚非已完成成果。",
  "wendyNote": "分析：这是加拿大企业AI产业的新布局。地产团队选择处理客户资料的AI工具时，可持续关注数据存储地点、权限和保留规则；此次投资本身不代表现有地产工具已获得这些能力。",
  "url": "https://www.pm.gc.ca/en/news/news-releases/2026/10/29/canada-announces-landmark-investment-cohere-scale-secure-sovereign-ai",
  "image": "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%22960%22%20height%3D%22352%22%3E%3Crect%20width%3D%22960%22%20height%3D%22352%22%20fill%3D%22%23101d30%22%2F%3E%3Ctext%20x%3D%2240%22%20y%3D%2255%22%20fill%3D%22%23cbb079%22%20font-size%3D%2224%22%20font-family%3D%22sans-serif%22%3EWENDY'S%20HOT%20RADAR%20%C2%B7%202026-11-01%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22120%22%20fill%3D%22%23f7f5f0%22%20font-size%3D%2234%22%20font-family%3D%22sans-serif%22%3E%E8%81%94%E9%82%A6%E6%8B%9F%E8%82%A1%E6%9D%83%E6%8A%95%E8%B5%84%E6%9C%80%E5%A4%9A16%E4%BA%BF%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22190%22%20fill%3D%22%23f7f5f0%22%20font-size%3D%2234%22%20font-family%3D%22sans-serif%22%3E%E6%8A%95%E8%B5%84%E5%88%86%E9%98%B6%E6%AE%B5%E5%AE%9E%E6%96%BD%3C%2Ftext%3E%3Ctext%20x%3D%2240%22%20y%3D%22260%22%20fill%3D%22%23f7f5f0%22%20font-size%3D%2234%22%20font-family%3D%22sans-serif%22%3E2030%E5%B9%B4%E5%89%8D%E6%89%BF%E8%AF%BA%E6%96%B0%E5%A2%9E%E5%8D%83%E4%B8%AA%E5%B2%97%E4%BD%8D%3C%2Ftext%3E%3C%2Fsvg%3E"
},
  {
    id: "dec-hike-odds-oct30-2026",
    date: "2026-11-01",
    time: "07:00",
    source: "True North Mortgage 利率预测（10 月 30 日更新）",
    firstHand: false,
    tags: ["12月议息", "利率前瞻"],
    heat: 62,
    points: [
      "12月9日再加息概率50%",
      "5年期国债收益率约3.5%",
      "多数机构料明年Q1升至2.75%",
    ],
    image: "/summaries/dec-hike-odds-oct30-2026.jpg",
    title: "12月议息五五开：市场押注再加息概率50%，多数机构料明年Q1升至2.75%",
    summary:
      "True North 10 月 30 日更新：按 mortgagelogic.news 定价，12 月 9 日再加 25 基点与按兵不动各占 50%；5 年期国债收益率已微降至 3.5%，固定利率或略有回落空间。各大行预测分歧：多数料政策利率年底守住 2.50%、2027 年 Q1 升至 2.75%，Scotiabank 与 RBC 则看高至 2027 年底 3.25%。",
    wendyNote:
      "12 月结果是真悬念，别提前押注方向：浮动利率持有者按“可能再加 25 基点”留好缓冲，固定利率买家则盯着 3.5% 的国债收益率——它回落时就是谈固定价的好时机。下次关键数据是 11 月 6 日就业与 11 月 16 日 CPI，出结果前别急着锁长约。",
    url: "https://www.truenorthmortgage.ca/blog/mortgage-rate-forecast",
  },
  {
    id: "bigger-condos-wahi-oct2026",
    date: "2026-11-01",
    time: "07:00",
    source: "Storeys × Wahi 分析（10 月 30 日）",
    firstHand: false,
    tags: ["Condo分化", "大户型"],
    heat: 66,
    points: [
      "一房中位价6年跌14%至48万",
      "三房涨13%至70万，四房+15%",
      "45%买家选择合并单位",
    ],
    image: "/summaries/bigger-condos-wahi-oct2026.jpg",
    title: "Condo越住越大才保值：一房6年跌14%，三房四房逆势涨13–15%",
    summary:
      "Storeys 10 月 30 日报道引述 Wahi 分析：2020 年 Q1 至 2026 年 Q1，GTA 一房 Condo 中位价跌 14% 至 48 万加元，两房涨 2% 至 63 万，三房涨 13% 至 70 万、四房以上涨 15% 至 71.5 万。中城新盘 One Ten Avenue Road 开盘半年没卖出一套 2,500 呎以下单位，约 45% 买家选择合并多个单位。",
    wendyNote:
      "这组数据把 Condo 分化说透了：小户型是给投资客准备的，投资客退潮它就跌；能住人的大户型才是自住需求在撑。买 Condo 自住，优先看两房以上、能真正住下的户型；手里有小户型想卖的，别等“市场回暖”，定价贴着今天的成交走。",
    url: "https://storeys.com/toronto-condos-more-livable-bigger/",
  },
  {
    id: "nov1-rate-snapshot-2026",
    date: "2026-11-01",
    time: "07:00",
    source: "Best Rates（11 月 1 日更新）",
    firstHand: false,
    tags: ["利率快照", "加息之后"],
    heat: 60,
    points: [
      "Prime 已升至4.70%",
      "5年固定最优4.59%",
      "5年浮动最优3.65%",
    ],
    image: "/summaries/nov1-rate-snapshot-2026.jpg",
    title: "11月首日利率快照：Prime 4.70%坐实，5年固定最优4.59%、浮动3.65%",
    summary:
      "加息后首个周末的利率比价（Best Rates 11 月 1 日更新）：六大行 prime 已坐实 4.70%，最优保险 5 年固定利率 4.59%、5 年浮动 3.65%。与 NerdWallet 同日更新的方向一致：浮动仍比固定便宜约 1 个百分点，但价差正在收窄。",
    wendyNote:
      "加息落地后的第一张完整价目表：浮动仍便宜，但别只看 3.65% 的起步价——12 月若再加一次，浮动立刻跟涨。选浮动是赌明年不加，选固定是买确定性；续约在 3 个月内的，现在就拿着这两档去找 broker 谈，别等 12 月 9 日。",
    url: "https://bestrates.ca/current-rates",
  },
  {
    id: "boc-hike-housing-blow-oct2026",
    date: "2026-10-31",
    time: "07:00",
    source: "Canadian Mortgage Trends × Bloomberg（10 月 29 日）",
    firstHand: false,
    tags: ["加息冲击", "楼市展望"],
    heat: 72,
    points: [
      "住宅对增长贡献近零至2028",
      "续约付款冲击或达50%",
      "央行称楼市前景低迷",
    ],
    image: "/summaries/boc-hike-housing-blow-oct2026.jpg",
    title: "加息重击已跌楼市：央行预计住宅对增长贡献近零至2028年",
    summary:
      "加拿大央行 10 月 28 日加息后，彭博 10 月 29 日分析指出央行最新预测显示住宅地产对经济增长几乎无贡献直至 2028 年，副行长 Carolyn Rogers 直言楼市前景低迷。Desjardins 研究警告，未提前还款或锁定利率、近期须续约的浮动利率持有者今年秋冬可能面临约 50% 的付款冲击；若按央行预测走，楼市低迷将满六年，堪比 1990 年代。能源价格推高建材与设备成本，央行预计住房服务通胀从今年底略高于 1% 升至 2027–2028 年的约 2%，但租金通胀明年有望缓解。",
    wendyNote:
      "这条是给续约人群的警钟：50% 付款冲击不是所有人，但没锁定、没提前还款、又赶上秋冬续约的人要立刻找 broker 算数，别等银行通知。买家则反向读：央行自己都说楼市低迷到 2028 年，议价窗口不会一夜关上，慢慢挑、按月供算准再出价。",
    url: "https://www.canadianmortgagetrends.com/2026/10/rate-hike-kicks-canadas-housing-market-when-its-down/",
  },
  {
    id: "yardi-rent-growth-q3-2026",
    date: "2026-10-31",
    time: "07:00",
    source: "Yardi 2026 秋季全国多户报告 × Connect CRE（10 月 30 日）",
    firstHand: false,
    tags: ["租金增速", "出租房"],
    heat: 68,
    points: [
      "全国租金增速仅1.7%",
      "新签租约租金跌0.2%",
      "多伦多新租约跌2.1%",
    ],
    image: "/summaries/yardi-rent-growth-q3-2026.jpg",
    title: "Yardi：全国出租房租金增速1.7%创2020年以来最低，多伦多新租约跌2.1%",
    summary:
      "Yardi 2026 秋季全国多户报告（10 月 30 日发布，覆盖 54.8 万套、6,200 个项目）显示，全国 purpose-built 出租房年租金增速放缓至 1.7%，为 2020 年有统计以来最低，全国平均月租 1,790 加元、环比仅涨 7 加元，空置率持平于 4.7%。新签租约租金连续第三个季度下跌（-0.2%），续租涨幅 2.1% 但已连续 10 个季度放缓；多伦多整体租金仍涨 1.7%，但新签租约租金较上一租约跌 2.1%，Yardi 归因于人口增长放缓。",
    wendyNote:
      "租客与房东要分开读：新签租金在跌，意味着新租客谈判空间大、看到合适房源可以谈条件；但续租涨幅仍有 2.1%，老租客别指望自动降租，续约前先拿周边新签价去谈。投资出租房的，租金增长引擎已经熄火，回报账必须按 1.7% 甚至更低算，别按疫情后高增长假设。",
    url: "https://www.connectcre.ca/stories/canadian-apartment-rent-growth-hits-lowest-level-since-2020/",
  },
  {
    id: "remax-gta-commercial-h1-2026",
    date: "2026-10-31",
    time: "07:00",
    source: "RE/MAX 2026 秋季商业地产报告（10 月 30 日）",
    firstHand: true,
    tags: ["商业地产", "多户投资"],
    heat: 60,
    points: [
      "上半年投资102亿涨41%",
      "多户投资暴涨逾240%",
      "工业空置率仅4.3%",
    ],
    image: "/summaries/remax-gta-commercial-h1-2026.jpg",
    title: "RE/MAX：GTA上半年商业地产投资102亿涨41%，多户投资暴涨逾240%",
    summary:
      "RE/MAX 2026 秋季商业地产报告（10 月 30 日发布）显示，GTA 上半年商业地产投资近 102 亿加元、同比涨 41%，其中多户住宅投资同比暴涨逾 240%，机构资金追逐有租金上涨空间的老混凝土出租楼，平均每户成交价逾 35.41 万加元。工业空置率 Q2 仅 4.3%、净租金 16–17 加元/呎；写字楼整体空置率降至 15.5%，金融区 AAA 级毛租金 90–105 加元/呎，C 级仅 39–45 加元/呎，分化明显。",
    wendyNote:
      "机构的钱在用脚投票：只买有现金流的出租楼和优质资产，开发用地与次级写字楼继续被冷落——这正是住宅市场的镜像。对普通买家/房东的启示是：老出租楼被机构扫货，说明长期持有优质租赁资产仍被看好；但别跟风去碰次级资产，流动性差的时候想卖都难。",
    url: "https://blog.remax.ca/toronto-commercial-real-estate-report/",
  },
  {
    id: "tuk-bayview-rental-oct2026",
    date: "2026-10-31",
    time: "07:00",
    source: "TUK Group（GlobeNewswire 官方通稿，10 月 29 日）",
    firstHand: true,
    tags: ["出租新盘", "Bridle Path"],
    heat: 55,
    points: [
      "Bayview约30套出租楼",
      "四项目总值约4000万",
      "该区仅12%家庭租房",
    ],
    image: "/summaries/tuk-bayview-rental-oct2026.jpg",
    title: "TUK 落子 Bridle Path：Bayview 约30套出租楼，四项目总值约4000万",
    summary:
      "TUK Group 10 月 29 日宣布已签下 Bayview Avenue 一处地块（近 Bridle Path），计划建约 30 套面向家庭与专业人士的 purpose-built 出租楼，户型为一房与三房，采用 ICF 建造并拟走 CMHC MLI Select 融资、部分单位平价出租。该项目加入 Lambton、Coxwell、McRoberts 后，TUK 多伦多四项目管线合计逾 60 套、完工总值约 4,000 万加元；该区 2021 年人口普查仅 12% 家庭租房、远低于全市近半数，出租选择极少。",
    wendyNote:
      "豪宅区出现 purpose-built 出租楼是稀缺信号：想住进 Bridle Path–Sunnybrook 学区又不想买的家庭，未来多了专业管理的新选择，但项目仍在规划审批阶段、没有入住时间表，别按“马上能租”做计划。房东则注意：高端出租供给在向这类地段渗透，续租定价要靠品质和服务留人，不是靠稀缺本身。",
    url: "https://www.globenewswire.com/news-release/2026/10/29/3391222/0/en/tuk-group-to-acquire-bayview-avenue-site-off-the-bridle-path-for-30-unit-rental-development-expanding-toronto-footprint.html",
  },
  {
    id: "valery-resale-losses-oct2026",
    date: "2026-10-30",
    time: "07:00",
    source: "Valery 研究 × Real Estate Magazine（10 月 29 日）",
    firstHand: false,
    tags: ["转售亏损", "Condo承压"],
    heat: 78,
    points: [
      "24.8% 转售低于上次买价",
      "多伦多 28%，Condo 38%",
      "2021–22 年买家 80% 亏本",
    ],
    image: "/summaries/valery-resale-losses-oct2026.jpg",
    title: "GTA 转售四分之一亏本，2021–22 年买家八成赔钱出局",
    summary:
      "Valery 对 TRREB MLS 数据的分析显示，过去一年 GTA 27,271 套转售中 24.8% 低于上次买价，中位亏损 11%，计入土地转让税与交易成本后亏本比例升至 32%。多伦多 10,133 套转售中 28% 亏本、计入成本后 38%，Condo 亏本率达 38%、独立屋 20%。2021–2022 年高位买入后转售的房源 80% 亏本、计入成本后 92%，其中 Condo 高达 87%；Valery 首席地产官 Daniel Foch 预计亏本转售还将持续约两年。",
    wendyNote:
      "如果你是 2021–22 年高位买入、现在想卖的业主，先算清账再挂牌：计入交易成本后九成以上同类卖家是亏本离场的，定价必须贴着今天的成交走，别按买入价加成本倒推。现在买房的人则要反向利用这个数据——亏本盘不等于捡漏，查清楚卖家是不是急售、房子有没有硬伤再出价，议价空间有，但底线是房子本身值。",
    url: "https://realestatemagazine.ca/gta-sellers-face-widespread-resale-losses-cmhc-warns-ontarios-mortgage-troubles-arent-over/",
  },
  {
    id: "prime-470-oct29-2026",
    date: "2026-10-30",
    time: "07:00",
    source: "Canadian Mortgage Professional（10 月 29 日）",
    firstHand: false,
    tags: ["Prime上调", "浮动利率"],
    heat: 74,
    points: [
      "六大行 prime 升至 4.70%",
      "TD 房贷 prime 达 4.85%",
      "最低浮动 3.70%，月供+82",
    ],
    image: "/summaries/prime-470-oct29-2026.jpg",
    title: "六大行 prime 今日生效 4.70%：浮动利率账单正式变贵",
    summary:
      "继央行 10 月 28 日加息后，加拿大六大行 10 月 29 日起将 prime 从 4.45% 上调至 4.70%，TD 的房贷 prime 更升至 4.85%。Ratehub 测算：66.65 万加元房产、10% 首付、25 年摊销，最低浮动利率从 3.45% 升至 3.70%，月供从 3,072 加元升至 3,154 加元、每月多付 82 加元。固定付款的浮动利率持有者月供不变但利息占比上升，可调付款者立即多付；Royal LePage 总裁 Phil Soper 称，买家为抢在加息前入市的提前行动并未出现，成交量走势依然持平。",
    wendyNote:
      "加息昨天是新闻，今天是账单：浮动利率和 HELOC 持有者从今天起就按 4.70% 的 prime 计息，可调付款的下个月账单就会变，固定付款的要盯着触发利率，别等银行来信才发现本金没怎么还。正在看房的，pre-approval 必须按 3.70% 的浮动起步重算；固定利率暂时不动，但 5 年期国债收益率还在 3.5% 以上，锁固定也要趁早谈。",
    url: "https://www.mpamag.com/ca/mortgage-industry/market-updates/prime-rate-hits-470-today-as-big-banks-act-on-boc-hike/595513",
  },
  {
    id: "ontario-fes-housing-starts-oct2026",
    date: "2026-10-30",
    time: "07:00",
    source: "安省 2026 秋季经济报告（10 月 29 日，加通社交叉核实）",
    firstHand: false,
    tags: ["安省开工", "住房供应"],
    heat: 70,
    points: [
      "2027 开工 65,100，下调 5,200",
      "2026 年 64,700，低于去年",
      "三年累计少 15,400 套",
    ],
    image: "/summaries/ontario-fes-housing-starts-oct2026.jpg",
    title: "安省秋季报告下调建房预期：2027 年开工仅 65,100 套",
    summary:
      "安省 10 月 29 日秋季经济报告将 2027 年新屋开工预测从 3 月预算的 70,300 套下调至 65,100 套（-5,200 套，-7.4%），2026 年为 64,700 套、低于 2025 年的 65,400 套，2028–2029 年分别回升至 71,700 与 75,400 套，三年累计比 3 月预期少 15,400 套。报告同时将 2026–27 财年赤字预期从 138 亿上调至 169 亿加元，平衡推迟至 2029–30 财年；并预测安省成屋均价 2026 年跌 2.4%、2027 年涨 1.4%，销量 2027 年增长 7.8%。",
    wendyNote:
      "官方自己都把开工预期砍下来了，等于承认未来几年新房供应还是紧——这对现在手里有房的人是中长期利好，对等新盘的买家却是提醒：2027 年开工只比今年多 400 套，想等新盘放量压价的人要失望了。好消息是报告同时预测 2027 年销量回升 7.8%、价格只涨 1.4%，量升价稳，换房、自住买家明年仍有窗口。",
    url: "https://www.hashtaginvesting.com/blog/fords-ontario-government-cuts-2027-housing-forecast-by-5200-homes-as-deficit-climbs-to-16-9-billion",
  },
  {
    id: "fraser-new-home-cost-gap-oct2026",
    date: "2026-10-30",
    time: "07:00",
    source: "Fraser Institute 研究（10 月 27 日发布）",
    firstHand: false,
    tags: ["新屋成本", "开发费"],
    heat: 62,
    points: [
      "多伦多新屋售价 2 倍成本",
      "开发费每套高达 18.03 万",
      "审批 25 个月，全国最慢档",
    ],
    image: "/summaries/fraser-new-home-cost-gap-oct2026.jpg",
    title: "Fraser 研究：多伦多新建独立屋售价近 2 倍于建造成本",
    summary:
      "Fraser Institute 10 月 27 日发布的研究对比了 2018–2025 年 33 个城市新建独立屋售价与建筑许可价值：多伦多新屋平均售价约 158 万加元、约为建造成本（约 82.6 万加元）的 2.0 倍，温哥华高达 4.7 倍。研究指出差价不全是开发商利润：多伦多低层住宅开发费每套约 18.03 万加元（温尼伯仅 9,900 加元），审批耗时 25 个月、远高于埃德蒙顿的 3.4 个月，土地、分区限制与审批成本共同推高了新屋价格。",
    wendyNote:
      "新屋贵，贵的不只是砖头水泥：18 万开发费加 25 个月审批，这些成本最后都摊进了房价里——所以买楼花、买新盘时，合同里的开发费调整条款一定要设上限，别让交房时的追加账单吃掉你的预算。反过来看，正因为新屋成本降不下来，位置好的二手房长期仍有支撑，买来自住不必等新盘降价。",
    url: "https://www.todocanada.ca/vancouver-home-prices-nearly-5-times-construction-costs-twice-in-toronto-why-do-new-homes-cost-so-much-more/",
  },
  {
    id: "boc-hike-to-250-oct28-2026",
    date: "2026-10-29",
    time: "07:00",
    source: "加拿大央行（10 月 28 日议息 + 货币政策报告，官方发布）",
    firstHand: true,
    tags: ["央行加息", "利率"],
    heat: 92,
    points: [
      "政策利率2.25%→2.50%",
      "7连hold后首加，三年多来首次",
      "通胀2027年均3%，2028年中回2%",
    ],
    image: "/summaries/boc-hike-to-250-oct28-2026.jpg",
    title: "央行靴子落地：加息25基点至2.50%，三年多来首次加息",
    summary:
      "加拿大央行 10 月 28 日上午 9:45 宣布加息 25 个基点，政策利率从 2.25% 升至 2.50%，Bank Rate 2.75%、存款利率 2.45%，为 7 次按兵不动后的首次行动、2023 年 7 月以来首次加息。同日发布的货币政策报告大幅上调通胀预期：CPI 年底约 3.5%、2027 年均 3%（较 7 月预测高 1 个百分点）、2028 年中回落至 2%；经济增长预测为 2026 年 1%、2027–2028 年各 2%，并称住房将保持相对疲软。央行称“可能需要进一步加息，但会谨慎行事”，下次议息为 12 月 9 日；prime 料随之上调至 4.70%，50 万贷款 25 年期每月约多付 66 加元。",
    wendyNote:
      "昨天的“押注”今天变成现实：浮动利率持有者这次是真的要多付钱了，50 万贷款每月约多 66 加元，固定月供的则是利息占比上升。固定利率持有者不受影响，但续约在即的要按“还可能再加”重算现金流。正在看房的，pre-approval 必须按加息后的 prime 重算额度，别拿旧额度去出价——央行同时说住房将保持相对疲软，买方议价窗口还在，加息是叫你把月供算准再出手，不是叫你停手。",
    url: "https://www.bankofcanada.ca/2026/10/fad-press-release-2026-10-28/",
  },
  {
    id: "pwc-uli-emerging-trends-2027",
    date: "2026-10-29",
    time: "07:00",
    source: "PwC Canada × ULI《Emerging Trends 2027》官方通稿",
    firstHand: true,
    tags: ["投资信心", "Condo分化"],
    heat: 68,
    points: [
      "投资意愿15年来最强",
      "Q2商业投资162亿，4年多最高",
      "多伦多楼花Q2仅售50套，同比-80%",
    ],
    image: "/summaries/pwc-uli-emerging-trends-2027.jpg",
    title: "PwC×ULI 2027趋势：投资信心15年最强，但多伦多Condo仍在谷底",
    summary:
      "PwC Canada 与城市土地学会（ULI）10 月 28 日发布《Emerging Trends in Real Estate 2027》：加拿大投资者购房意愿达 15 年来最强，2026 年第二季度商业地产投资 162 亿加元，为 2022 年初以来最高，卡尔加里、多伦多、埃德蒙顿为 2027 年最值得关注市场。但多伦多分化极端：第二季度楼花仅售 50 套、同比 -80%，竣工未售开发商库存达创纪录的 5,001 套；与此同时市中心 AAA 级写字楼空置率仅 2.6%、工业空置率 2.2% 为全国最低。报告还指出多伦多住宅开工从 2024 年 37,718 套跌至 2025 年 26,087 套，2026 年预计进一步下滑。",
    wendyNote:
      "机构的钱在回流，但只流向有稳定现金流的资产——这正是住宅买家要反着读的信号：楼花继续别碰，5,001 套竣工未售压着，开发商还得降价清货；反过来，工业与优质写字楼的低空置说明 GTA 经济底盘没垮，长期持有优质地段不必恐慌。2027 年“最值得关注市场”有 Toronto，但“值得关注”不等于“现在就涨”，自住买家继续按买方市场慢慢挑。",
    url: "https://www.newswire.ca/news-releases/real-estate-investor-sentiment-reaches-15-year-high-but-recovery-remains-uneven-pwc-canada-and-uli-822355978.html",
  },
  {
    id: "pacific-rental-junction-oct2026",
    date: "2026-10-29",
    time: "07:00",
    source: "Clifton Blake（CNW 官方通稿）",
    firstHand: true,
    tags: ["租赁供应", "Junction新盘"],
    heat: 55,
    points: [
      "Junction 8层120套出租楼开租",
      "多房型空置率已低于2%",
      "新房开工萎缩，租赁房成主力",
    ],
    image: "/summaries/pacific-rental-junction-oct2026.jpg",
    title: "Junction新出租楼The Pacific开租：120套，多房型空置率已低于2%",
    summary:
      "Clifton Blake 10 月 29 日宣布，位于多伦多 Junction 区 Dundas Street West 的 8 层、120 套精品出租住宅 The Pacific 已开始招租。公司称 GTA 正面临新房开工萎缩与库存收紧的结构性失衡，多伦多市多房型出租单位空置率已低于 2%，并预计 2027 年进一步收紧；该项目是其 8 年前开始布局的租赁住宅战略的一部分。",
    wendyNote:
      "租客注意：多房型空置率低于 2% 意味着大户型好房源会越来越抢手，看到合适的可以早定、谈长租锁定租金。房东则要反向算账——新建的全是出租楼，未来 2–3 年市中心租赁竞争在增加，续租定价别贪，留住好租客比空置一个月划算。",
    url: "https://www.cantechletter.com/newswires/clifton-blake-launches-the-pacific-rental-residence-in-torontos-junction-neighborhood-capitalizing-on-macro-shifts-in-gta-housing-market/",
  },
  {
    id: "boc-decision-day-oct28-2026",
    date: "2026-10-28",
    time: "07:00",
    source: "Insight Finance（10 月 27 日更新）× HomiesAI 交叉验证",
    firstHand: false,
    tags: ["央行议息", "利率"],
    heat: 82,
    points: [
      "今日9:45揭晓，加息与否见分晓",
      "市场押注加息概率约74%",
      "5年固定最低4.34%，浮动3.43%",
    ],
    image: "/summaries/boc-decision-day-oct28-2026.jpg",
    title: "议息日今日9:45揭晓：市场押注加息概率约74%，路透19/34经济学家料加至2.50%",
    summary:
      "加拿大央行今日（10 月 28 日）上午 9:45 公布利率决定并同日发布货币政策报告，政策利率现为 2.25%。10 月 27 日上午市场定价加息概率 73.6%，Insight Finance 梳理 10 月 25–26 日为 75%–81%；路透调查 34 位经济学家中 19 人预计加息 25 个基点至 2.50%。Ratehub 10 月 27 日最低利率：5 年固定 4.34%、5 年浮动 3.43%，5 年期国债收益率 10 月 26 日报 3.58%，一年前仅 2.62%。",
    wendyNote:
      "今天 9:45 之后就不用再猜了——但记住，加息影响的是浮动利率和 prime，固定利率早就跟着债券涨完了。浮动利率持有者今天就该问 broker 锁定方案，别等账单变了才动手；正在看房的，pre-approval 按加息后重算一遍，议息结果出来后我会再解读一次。",
    url: "https://insightfinance.ca/bank-of-canada-rate-hike-odds-renewal/",
  },
  {
    id: "cmhc-arrears-oct2026",
    date: "2026-10-28",
    time: "07:00",
    source: "CMHC 住宅按揭行业报告（2026 秋季版）",
    firstHand: true,
    tags: ["按揭拖欠", "安省风险"],
    heat: 78,
    points: [
      "安省拖欠率0.32%，一年前0.21%",
      "拖欠将升至2027年中",
      "GTHA私人贷拖欠率11.1%",
    ],
    image: "/summaries/cmhc-arrears-oct2026.jpg",
    title: "CMHC：安省按揭拖欠率0.32%将升至2027年中，GTHA私人贷款拖欠率达11.1%",
    summary:
      "CMHC 10 月 27 日发布的 2026 年秋季住宅按揭行业报告：安省按揭拖欠率（逾期 90 天以上）2026 年第二季度达 0.32%，高于一年前的 0.21%，预计持续上升至 2027 年中，为全国最大、最持久的升幅，集中在大多伦多及汉密尔顿地区与安省西南部。压力最集中在私人按揭贷款机构：GTHA 地区私人贷款拖欠余额占比从 2023 年第三季度的 3.0% 升至 2026 年第一季度的 11.1%，其中只还息贷款占 GTHA 私人贷款余额 69.7%。CMHC 强调加拿大并未面临广泛的按揭危机，压力集中于特定地区与贷款类型。",
    wendyNote:
      "别被“拖欠上升”吓到，也别完全不当回事：0.32% 仍远低于历史峰值，真正的信号在结构里——GTHA 私人贷款只还息占比近七成、拖欠率 11.1%，说明高杠杆买家最先承压。对买家这是谈价的背景音不是抄底的号角；对续约在即的屋主，现在就该找 broker 重算现金流，别等到 2027 年中压力峰值。",
    url: "https://www.newswire.ca/news-releases/ontario-mortgage-arrears-expected-to-rise-through-mid-2027-cmhc-801394159.html",
  },
  {
    id: "gta-oct-partial-oct2026",
    date: "2026-10-28",
    time: "07:00",
    source: "HomiesAI 10 月加拿大住房市场报告",
    firstHand: false,
    tags: ["GTA成交", "10月上半月"],
    heat: 72,
    points: [
      "10月前26天成交3793套-3.2%",
      "多伦多Condo库存6.02个月最松",
      "约克-7.6%、皮尔-7.4%，哈顿逆涨",
    ],
    image: "/summaries/gta-oct-partial-oct2026.jpg",
    title: "GTA 10月前26天：成交3793套同比-3.2%，多伦多Condo库存6.02个月最宽松",
    summary:
      "HomiesAI 10 月 27 日更新的加拿大住房市场报告（多伦多 MLS 经 REALM 数据，10 月 1–26 日）：GTA 成交 3793 套同比 -3.2%，新增房源 10032 套同比 -7.0%，在售库存 26743 套同比 -9.3%，库存去化 4.96 个月（去年同期 5.53 个月）。分区域：多伦多 Condo 去化 6.02 个月为最宽松、独立屋 3.75 个月最紧；均价五个区域下跌，约克 -7.6%、皮尔 -7.4% 领跌，哈顿逆势 +3.5%；含法拍/按揭关键词的挂牌 365 套，占在售 1.36%。",
    wendyNote:
      "10 月还没走完，但方向和 9 月一致：量跌、价跌、库存同比反而少了——卖家退场比买家更快。分化才是操作指南：Condo 继续慢慢谈、独立屋好房源别拖太久；约克和皮尔跌幅最深，议价从那里开始谈，哈顿是例外别当成全市信号。",
    url: "https://www.homiesai.com/research/canada-housing-market-call-october-2026",
  },
  {
    id: "nesto-rates-oct26-2026",
    date: "2026-10-27",
    time: "07:00",
    source: "nesto 利率页（10 月 26 日）",
    firstHand: false,
    tags: ["固定利率", "议息前夜"],
    heat: 74,
    points: [
      "5年固定保险利率4.59%",
      "5年浮动保险利率3.41%",
      "3年固定保险利率4.54%",
    ],
    image: "/summaries/nesto-rates-oct26-2026.jpg",
    title: "议息前夜最新报价：5年固定保险利率4.59%，浮动3.41%",
    summary:
      "nesto 10 月 26 日（周一）更新的最低保险利率：5 年固定 4.59%、5 年浮动 3.41%、3 年固定 4.54%、2 年固定 5.09%。明日（10 月 28 日）上午 9:45 央行公布利率决定并同日发布货币政策报告，是年内倒数第二次议息。",
    wendyNote:
      "固定与浮动的价差仍有 1.18 个百分点，选固定是买确定性、选浮动是赌明年降息——没有标准答案，只有现金流答案。明天议息前，先把 pre-approval 的利率锁和有效期确认一遍，别等结果出来才发现锁过期了。",
    url: "https://www.nesto.ca/mortgage-rates/?g_acctid=725-158-0052&g_adgroupid=141849939768&g_adid=595901483003&g_adtype=search&g_campaign=2022_ON_EN_New_3331-SM-0005+LeadsVsCalls&g_campaignid=17122603409&g_keyword=canada+mortgage+rates&g_keywordid=kwd-109395170&g_network=g&gclid=Cj0KCQjwpcOTBhCZARIsAEAYLuXnoOPRU-tB6CXCJJhg0Cd0QfccTYTjLEKYgxpK2V0U3LVqeqRvYSEaAnMDEALw_wcB",
  },
  {
    id: "correction-38pct-real-oct2026",
    date: "2026-10-27",
    time: "07:00",
    source: "Gord Lemon（REI Institute）× Canadian Mortgage Trends",
    firstHand: false,
    tags: ["房价修正", "买方市场"],
    heat: 70,
    points: [
      "通胀调整后较峰值跌38%",
      "名义跌28%：峰值$1,279,800",
      "CMHC：建房慢于实际需求",
    ],
    image: "/summaries/correction-38pct-real-oct2026.jpg",
    title: "通胀调整后多伦多房价较峰值跌约38%，BMO称加拿大史上最重修正",
    summary:
      "Gord Lemon 10 月 26 日文章引述 BMO 首席经济学家：本轮是加拿大史上最显著的房价修正，通胀调整后多伦多较峰值跌约 38%。Canadian Mortgage Trends 的拆解可交叉验证：TRREB 9 月综合基准价 $917,600，较 2022 年 2 月峰值 $1,279,800 名义跌约 28%，同期 CPI 上涨近 16%，折算实际跌幅约 38%。",
    wendyNote:
      "名义跌 28% 已经够吓人，通胀调整后 38% 才是买家真正的议价底气——别被'只跌了两成多'的话术带偏。反过来也别只看跌幅：CMHC 首席经济学家在上周会议上警告建房速度已慢于真实需求，3–5 年的积压需求正在形成，现在挑房是买方窗口，追涨不是。",
    url: "https://www.linkedin.com/pulse/todays-buyers-market-tomorrows-shortage-gord-lemon-xu9zc",
  },
  {
    id: "cmhc-rental-shift-oct2026",
    date: "2026-10-27",
    time: "07:00",
    source: "Storeys × CMHC 秋季住房供应报告",
    firstHand: false,
    tags: ["新房开工", "租赁供应"],
    heat: 66,
    points: [
      "多伦多上半年仅开工156套",
      "十年均值约每年7000套",
      "租赁开工反超公寓32年来首次",
    ],
    image: "/summaries/cmhc-rental-shift-oct2026.jpg",
    title: "CMHC：多伦多上半年仅开工156套公寓，租赁开工32年来首次反超",
    summary:
      "CMHC 秋季住房供应报告（Storeys 梳理）：多伦多市 2026 年上半年仅开工 156 套公寓，对照十年均值约每年 7,000 套；租赁公寓开工上半年同比 +82%，自 1994 年以来首次超过公寓开工，租赁房已占重点市场公寓开工的三分之二。CMHC 称多伦多需把年开工 pace 提高至少 50%（每年多 2.1–2.6 万套）才能回到 2019 年可负担水平。",
    wendyNote:
      "新房的引擎已经换了：建给房东的在动工，建给买家的几乎停摆。这对今天的买家是两句话——现有二手 condo 继续谈价，别为楼花付溢价；对长线持有者则是提醒，2–3 年后新 condo 供应断档，今天的买方市场不会永远在。",
    url: "https://storeys.com/cmhc-fall-housing-report-2026/",
  },
  {
    id: "rentalsca-oct2026-rent",
    date: "2026-10-27",
    time: "07:00",
    source: "Rentals.ca × Urbanation 10 月全国租金报告",
    firstHand: true,
    tags: ["租金", "租赁市场"],
    heat: 62,
    points: [
      "全国平均租金$2,034",
      "同比-4.2%，连跌24个月",
      "多伦多$2,554，同比-1.4%",
    ],
    image: "/summaries/rentalsca-oct2026-rent.jpg",
    title: "Rentals.ca 10月租金报告：多伦多$2,554同比-1.4%，创5年来9月最低",
    summary:
      "Rentals.ca × Urbanation 10 月全国租金报告（10 月 7 日发布，9 月数据）：全国所有房型平均要价租金 $2,034，同比 -4.2%，为连续第 24 个月同比下跌，较 2024 年 5 月峰值 $2,202 回落 9.2%。多伦多 $2,554，环比 -0.6%、同比 -1.4%，为连续第 32 个月同比下跌；多伦多与温哥华均为 2021 年以来最低的 9 月均值，全国 condo 租金同比跌最深（-7.8% 至 $2,052）。",
    wendyNote:
      "租金连跌两年还没见底，但跌幅在收窄、9 月已是 5 年来最低——租客谈判空间仍在，房东续租别按 2024 年的价格锚定。Condo 租金跌 7.8% 最深，说明投资 condo 的租金回报账要按今天的租金重算，别按买入时的租金假设。",
    url: "https://press.rentals.ca/473717-canadian-rents-have-fallen-for-two-straight-years",
  },
  {
    id: "chow-reelected-oct2026",
    date: "2026-10-27",
    time: "07:00",
    source: "Election Tracker × 多伦多市非官方结果",
    firstHand: false,
    tags: ["市选结果", "住房政策"],
    heat: 50,
    points: [
      "Chow 54.2%对Bradford 41.1%",
      "投票率45.8%，较上届大增",
      "110万以下免MLTT提案落空",
    ],
    image: "/summaries/chow-reelected-oct2026.jpg",
    title: "市选结果出炉：Chow 54.2%连任，110万以下免市土地转让税提案落空",
    summary:
      "10 月 26 日多伦多市选结果：现任市长 Olivia Chow 以 54.2%（约 53.2 万票）击败 Brad Bradford 的 41.1%（约 40.4 万票），赢得首个完整四年任期；投票率 45.84%，高于上届。住房政策分叉点就此定案：Bradford 的 110 万以下首套免市土地转让税、地税冻结路线落空，Chow 的租金管制房与租客保护路线继续，12 月她已承诺推动下一轮租赁住房激励动议。",
    wendyNote:
      "选前押注'免 MLTT 省 1.8 万'的买家，现在可以把这笔账从预算里划掉了——按现行税制做决定，别等一个不会来的减免。租客与房东则要反向准备：租金管制房加速、租客保护收紧是未来四年的主线，续租与合规成本按这条线算。",
    url: "https://electiontracker.eu/canada/toronto-mayoral-election-2026",
  },
  {
    id: "election-day-tracker-oct2026",
    date: "2026-10-26",
    time: "07:00",
    source: "Election Tracker 预测市场 × CP24 / Nanos",
    firstHand: false,
    tags: ["市选", "投票日"],
    heat: 85,
    points: [
      "预测市场：Chow胜率84%",
      "民调胶着：49.8%对46.6%",
      "投票10点至20点，晚8点出结果",
    ],
    image: "/summaries/election-day-tracker-oct2026.jpg",
    title: "投票日当天：预测市场给Chow开出84%胜率，民调却仍是统计平手",
    summary:
      "多伦多市选今日（10 月 26 日周一）投票，投票站 10:00–20:00 开放，非正式结果约晚 8 点起公布。Election Tracker 今晨 08:45 UTC 更新：预测市场给 Chow 开出 84% 胜率（24 小时内 +22 点）、Bradford 14%（−24 点），较昨日 63% 对 38% 大幅拉开。但 CP24 / Nanos 10 月 25 日公布的最后民调（10 月 15–18 日调查 762 人）却是 Chow 49.8% 对 Bradford 46.6%，在 ±3.6 个点误差内属统计平手；提前投票已达 22.25 万人。",
    wendyNote:
      "预测市场与民调打架到投票日当天，恰恰说明今晚 8 点后的结果才是唯一算数的数字——别提前押注任何一方的政策红利。分叉点不变：Bradford 胜选利好交易端（110 万以下免 MLTT、冻地税），Chow 连任利好租客管控路线；结果出炉后我会第一时间解读，今天先别因市场数字改价。",
    url: "https://electiontracker.eu/canada/toronto-mayoral-election-2026",
  },
  {
    id: "election-eve-prediction-oct2026",
    date: "2026-10-25",
    time: "07:00",
    source: "Election Tracker 预测市场",
    firstHand: false,
    tags: ["市选", "投票日"],
    heat: 78,
    points: [
      "预测市场：Chow胜率63%",
      "Bradford 38%，仍有悬念",
      "明日10月26日正式投票",
    ],
    image: "/summaries/election-eve-prediction-oct2026.jpg",
    title: "投票前夜：预测市场给Chow开出63%胜率，Bradford 38%",
    summary:
      "多伦多市长选举明日（10 月 26 日周一）正式投票，预测市场 Election Tracker 10 月 25 日更新：Chow 胜率 63%、Bradford 38%（市场隐含概率，非民调）。民调端仍胶着：Pollara 10 月 23 日称 Chow 55% 对 44%，Liaison 10 月 21 日则称 Bradford 49% 对 47%。提前投票已达 22.25 万人，近两倍于 2022 年的 11.59 万人。",
    wendyNote:
      "民调打架、预测市场一边倒，这种组合恰恰说明结果要看最后动员——别提前押注任何一方的政策红利。110 万以下首套买家记住分叉点：Bradford 胜选利好交易端（免 MLTT、冻地税），Chow 连任利好租客管控路线。结果出炉当天我会第一时间解读，买卖节奏跟着结果调，别今天就改价。",
    url: "https://electiontracker.eu/canada/toronto-mayoral-election-2026",
  },
  {
    id: "fixed-rates-snapshot-oct23",
    date: "2026-10-25",
    time: "07:00",
    source: "nesto 利率追踪（10 月 23 日）",
    firstHand: false,
    tags: ["固定利率", "议息前瞻"],
    heat: 72,
    points: [
      "5年固定平均5.39%",
      "六大行折扣均值5.18%",
      "最低保险利率4.59%",
    ],
    image: "/summaries/fixed-rates-snapshot-oct23.jpg",
    title: "议息前最后利率快照：5年固定平均5.39%，六大行折扣均值5.18%",
    summary:
      "nesto 10 月 23 日利率追踪：加拿大 5 年固定传统按揭平均利率 5.39%，六大行折扣均值 5.18%，经纪渠道最低保险利率 4.59%；5 年国债收益率 3.52%。这是 10 月 28 日央行议息前的最后利率快照——固定利率锚定债券而非央行，过去五周六大行已累计上调 10–50 个基点（TD 5 年固定广告价达 5.39%）。",
    wendyNote:
      "数字说明一件事：等央行结果再谈贷款已经晚了半拍，固定利率早就跟着债券涨完了。正在看房的买家，今天就把 pre-approval 的利率锁和有效期确认一遍；明年要续约的，现在找 broker 谈锁定方案，别等到 10 月 28 日议息当天才动手。",
    url: "https://www.nesto.ca/mortgage-rates/fixed/5-year/?utm_source=forbesadvisor&utm_medium=partner&utm_campaign=advisor&partner=forbesadvisor",
  },
  {
    id: "livrent-oct2026-rent",
    date: "2026-10-25",
    time: "07:00",
    source: "liv.rent 10 月安省租金报告",
    firstHand: true,
    tags: ["租金", "租赁市场"],
    heat: 55,
    points: [
      "多伦多一房无家具$1,969",
      "同比-3.7%，20区14区下跌",
      "带家具一房$1,937反涨2%",
    ],
    image: "/summaries/livrent-oct2026-rent.jpg",
    title: "liv.rent 10月租金报告：多伦多一房$1,969同比-3.7%，北约克跌最深",
    summary:
      "liv.rent 10 月安省租金报告（10 月 2 日发布，基于当月在租挂牌）：多伦多市无家具一房平均 $1,969，环比 -0.22%、同比 -3.7%（去年同期 $2,044），20 个安省地区中 14 个同比下跌，北约克跌幅最大 -9.5% 至 $1,969，万锦逆势 +5.7% 至 $2,081。带家具一房反涨 2.05% 至 $1,937，与无家具价差收窄至仅 $32。安省 2027 年租金涨幅指引为 1.9%。",
    wendyNote:
      "租金仍在阴跌，但分化很清楚：北约克、Etobicoke 在跌，万锦在涨，市中心带家具房源反而走强——说明短租/灵活租住需求还在。Condo 房东续租定价要按小区走，别全市一个价；租客现在谈判空间大，看到合适房源可以谈一个月免租或包车位。2027 年涨幅指引 1.9%，受管制单位的续租预算按这个数算。",
    url: "https://liv.rent/blog/rent-reports/october-2026-ontario-rent-report/",
  },
  {
    id: "reuters-poll-oct28-hike",
    date: "2026-10-24",
    time: "07:00",
    source: "路透社民调（Kitco 转载）",
    firstHand: false,
    tags: ["央行加息", "利率"],
    heat: 90,
    points: [
      "34位经济学家中19人押注加息",
      "10月28日或加至2.50%",
      "明年3月底前再加一次",
    ],
    image: "/summaries/reuters-poll-oct28-hike.jpg",
    title: "路透民调逆转：56%经济学家押注10月28日加息至2.50%，一年来首次行动",
    summary:
      "路透社 10 月 21–23 日调查 34 位经济学家：19 人（56%）预计央行 10 月 28 日加息 25 个基点至 2.50%，为一年来首次行动，并预计明年 3 月底前再加一次。导火索是 9 月 CPI 3.1% 与央行商业前景调查显示的通胀预期急升，以及行长 Macklem 上周六的鹰派表态。利率期货对 10 月加息的定价已从 30% 升至约四分之三；一周前多数经济学家还押注按兵不动。",
    wendyNote:
      "经济学家阵营一周内集体转向，这是本周最值得重视的信号——10 月 28 日加息已从'市场一厢情愿'变成主流预期。浮动利率持有者别再等议息结果，提前找 broker 谈锁定；正在看房的买家，pre-approval 利率锁和预算按 +25 基点重算一遍，议息当天再动手就晚了。",
    url: "https://www.kitco.com/news/off-the-wire/2026-10-23/bank-canada-raise-rates-250-october-28-and-once-again-end-march",
  },
  {
    id: "mayoral-polls-oct23-final",
    date: "2026-10-24",
    time: "07:00",
    source: "Canada Pulse Insights × CityNews / Pollara",
    firstHand: false,
    tags: ["市选", "民调"],
    heat: 72,
    points: [
      "Chow 51%对Bradford 46%",
      "Pollara：Chow 55%对44%",
      "未决定选民降至8%",
    ],
    image: "/summaries/mayoral-polls-oct23-final.jpg",
    title: "选前最后民调：Chow 51%对46%重夺领先，未决定选民仅剩8%",
    summary:
      "10 月 23 日公布的两份新民调均显示 Chow 重夺领先：Canada Pulse（CityNews 委托，10 月 16–21 日在线调查 737 人）Chow 51%、Bradford 46%；Pollara（10 月 13–19 日混合调查 1,094 人，含已提前投票者）Chow 55%、Bradford 44%。与 Liaison 10 月 21 日'Bradford 49% 对 47%'的逆转民调形成对立，但共同点是未决定选民已从 9 月的 20% 降至 8%。正式投票 10 月 26 日周一举行，胜负看最后动员。",
    wendyNote:
      "民调打架恰恰说明选情已进入'动员决胜'阶段——8% 未决定选民加提前投票率才是关键。住房政策分叉点不变：Bradford 胜选利好交易端（免 MLTT、冻地税），Chow 连任利好租客管控路线。周一结果出炉当天我会第一时间解读对买卖节奏的影响，买卖双方先别因民调摇摆改价。",
    url: "https://worldbytenews.com/3-days-to-go-chow-leads-bradford-by-5-points-in-toronto-mayoral-race-latest-poll-finds/",
  },
  {
    id: "ontario-dcrp-oct2026",
    date: "2026-10-24",
    time: "07:00",
    source: "加拿大政府（Canada.ca 官方发布）",
    firstHand: true,
    tags: ["省政策", "开发费"],
    heat: 45,
    points: [
      "温莎开发费直降70%三年",
      "联邦省府投7760万建房",
      "Sudbury减免延至2029年3月",
    ],
    image: "/summaries/ontario-dcrp-oct2026.jpg",
    title: "联邦+安省联手降开发费：温莎直降70%、Sudbury减免延至2029年",
    summary:
      "联邦与安省 10 月 23 日宣布，通过开发费减免计划（DCRP）向温莎与 Tecumseh 投入 7,760 万加元，温莎开发费未来三年直降 70%，Tecumseh Hamlet 次级规划区可新增 700 多套住房；同日 Sudbury 的开发费减免扩大至全部房型并延至 2029 年 3 月。省府称此举旨在降低建房成本、加快供应，RESCON、OHBA 与 OREA 均公开支持。",
    wendyNote:
      "这波开发费减免目前集中在温莎、Essex、Sudbury，还没轮到 GTA，但风向很清楚——省府正在全省压建房成本。GTA 开发商若跟进类似减免，新房定价才有实质下调空间；现阶段对 GTA 买家更多是'供应远期利好'，别把它当成当下议价的筹码。",
    url: "https://www.canada.ca/en/housing-infrastructure-communities/news/2026/10/canada-and-ontario-making-homes-more-affordable-in-windsor-and-tecumseh.html",
  },
  {
    id: "bild-sep2026-new-home-sales",
    date: "2026-10-23",
    time: "07:00",
    source: "BILD × Altus Group（GlobeNewswire 官方通稿）",
    firstHand: true,
    tags: ["新房销售", "BILD"],
    heat: 80,
    points: [
      "高层9月仅售129套，创9月历史最低",
      "比十年均值低90%，低层却超均值17%",
      "高层库存49个月，低层11个月",
    ],
    image: "/summaries/bild-sep2026-new-home-sales.jpg",
    title: "BILD：9月高层新房仅售129套创历史最低，低层连续6个月跑赢均值",
    summary:
      "建筑业协会 BILD 10 月 22 日公布（Altus Group 数据）：GTA 9 月新建住宅共售出 949 套，同比大幅上升但仍比十年均值低 52%。高层（含低/中/高层公寓及叠式镇屋）仅售 129 套，同比 -40%、比均值低 90%，创 9 月历史最低；低层（独立/半独立/镇屋）售出 820 套，比十年均值高 17%，连续第 6 个月跑赢均值，主要受惠于 HST 退税计划。新低层基准价 $1,246,764（同比 -13.3%），高层 $1,031,574 持平；高层库存高达 49 个月，低层 11 个月。",
    wendyNote:
      "新房市场彻底分裂：想买独立屋/镇屋的，HST 退税加价格同比 -13.3% 是实打实的窗口，但注意退税有开工与完工时间门槛，不是所有楼盘都适用。Condo 楼花继续别碰——49 个月的库存压着，开发商短期没有任何涨价底气，谈价空间只会更大。现在是买方的天下，慢慢挑。",
    url: "https://www.globenewswire.com/news-release/2026/10/22/3386135/0/en/new-high-rise-sales-in-the-gta-hit-record-low-for-september-while-low-rise-new-home-sales-outperform.html",
  },
  {
    id: "nhpi-sep2026-toronto",
    date: "2026-10-23",
    time: "07:00",
    source: "StatsCan（Canadian Mortgage Trends 报道）",
    firstHand: false,
    tags: ["新房价格", "StatsCan"],
    heat: 58,
    points: [
      "多伦多/奥沙瓦并列27城年跌幅最大",
      "新建独立/半独立/镇屋同比-4.9%",
      "环比-0.9%，全国整体环比-0.2%",
    ],
    image: "/summaries/nhpi-sep2026-toronto.jpg",
    title: "StatsCan新房价格指数：多伦多9月同比-4.9%，全国27城跌幅最深",
    summary:
      "加拿大统计局 10 月 22 日发布 9 月新房价格指数：多伦多与奥沙瓦并列全国 27 个都会区年跌幅最大，新建独立/半独立/镇屋价格同比 -4.9%（汉密尔顿 -4.0% 紧随其后）；多伦多环比 -0.9%，全国整体环比 -0.2%。该指数不含公寓。相对地，魁北克三河市年涨 3.0% 居全国之首。",
    wendyNote:
      "转售和新房价格在确认同一个方向：GTA 买方市场还在深化。对买新房的客户，这是跟开发商谈折扣的硬数据——全国跌幅最大的就是多伦多，别被'市场要反弹了'的话术带走。对卖家：新房在降价会直接拉低周边转售可比价，定价必须往前看。",
    url: "https://www.canadianmortgagetrends.com/mortgage-wire/2026/10/22/new-home-prices-fall-as-toronto-area-markets-post-steepest-declines/",
  },
  {
    id: "rate-hike-showdown-oct2026",
    date: "2026-10-23",
    time: "07:00",
    source: "C.D. Howe 研究所（官方发布）× Oxford Economics",
    firstHand: true,
    tags: ["央行加息", "利率"],
    heat: 88,
    points: [
      "市场押注10月28日加息概率85-95%",
      "影子委员会6:1投票10月按兵不动",
      "Oxford：10月+12月连加两次至2.75%",
    ],
    image: "/summaries/rate-hike-showdown-oct2026.jpg",
    title: "决战10月28日：市场85%押注加息，六大行经济学家却6:1投票按兵不动",
    summary:
      "C.D. Howe 研究所'影子央行'货币政策委员会 10 月 22 日投票：7 名出席成员中 6 人主张 10 月 28 日维持 2.25% 不变（仅 1 人主张加至 2.5%）；12 月会议 5 人主张按兵不动。成员认为核心通胀仍在 2% 附近、缺乏全面传导证据。但 Oxford Economics 同日把预测大幅提前：预计 10 月 28 日和 12 月各加 25 基点至 2.75%（比 9 月预测提前约一年），并警告房价和销量将从今秋跌至 2027 年初。市场与经济学家出现罕见分歧。",
    wendyNote:
      "市场和经济学家罕见对立，说明 10 月 28 日结果是真·悬念。但对买家真正要紧的不是那 25 个基点——固定利率看的是债券，已经提前涨了。无论周三结果如何，现在就该把 pre-approval 的利率锁好；浮动利率持有者别赌，找 broker 谈锁定方案。",
    url: "https://cdhowe.org/publication/mpcoct2026/",
  },
  {
    id: "mayoral-final-polls-oct2026",
    date: "2026-10-23",
    time: "07:00",
    source: "Liaison Strategies（官方发布）× Pollara / Mainstreet / Nanos",
    firstHand: true,
    tags: ["市选", "民调"],
    heat: 72,
    points: [
      "选情逆转：Bradford 49%反超",
      "房主挺Bradford，租客挺Chow",
      "提前投票22.2万人，近两倍于2022年",
    ],
    image: "/summaries/mayoral-final-polls-oct2026.jpg",
    title: "市长选战最后民调：Bradford 49%对Chow 47%，四家民调两两对立",
    summary:
      "10 月 21 日 Liaison Strategies 最新民调（10 月 18–19 日调查 1,000 人）：决定选民中 Bradford 49%、Chow 47%，逆转了 Chow 此前 5 个点的领先；房主 54% 挺 Bradford、租客 54% 挺 Chow，14% 仍未决定。但四家民调两两对立：Pollara（10 月 20 日）称 Chow 领先 7 个点，Mainstreet 称 Bradford 领先 1.4 个点，Nanos 称 Chow 领先 3.2 个点（统计上打平）。多伦多市府数据显示提前投票 22.25 万人，近两倍于 2022 年的 11.59 万人；10 月 26 日（周一）正式投票。",
    wendyNote:
      "选情胶着到这种程度，说明住房议题真正撬动了选票——房主和租客的投票分野就是明证。110 万以下首套房买家注意：若 Bradford 胜选，免市土地转让税+首年冻地税+取消开发费的路线直接利好交易端；若 Chow 连任，则是租金管制+空置税路线。结果出来的那周市场情绪会先动，买卖决策节奏可以跟着调。",
    url: "https://press.liaisonstrategies.ca/toronto-bradford-49-chow-47-race-too-close-to-call-october-21/",
  },
  {
    id: "urbanation-q3-2026-condo",
    date: "2026-10-22",
    time: "07:00",
    source: "Urbanation（mpamag / REMI Network 综合报道）",
    firstHand: false,
    tags: ["新Condo销量", "批量交易"],
    heat: 65,
    points: [
      "GTHA新盘Q3售760套，同比翻倍",
      "批量交易339套，均价$763/呎",
      "竣工未售5127套，环比-7%",
    ],
    image: "/summaries/urbanation-q3-2026-condo.jpg",
    title: "新Condo销量Q3翻倍至760套：投资客40%折扣扫货竣工盘",
    summary:
      "Urbanation Q3-2026新盘调查：GTHA新建condo销量760套，同比翻倍、连续两个季度增长（近两个季度合计1531套，接近2025全年1578套），但仍比Q3十年均值低78%。投资机构批量买入339套（占45%），成交均价$763/呎、比同楼原售价低约40%；竣工盘录得创纪录的648套成交（占85%）。竣工未售库存环比-7%至5127套，四年来首次季度下降，但仍比去年高40%；楼花销量同比-61%至60套，连续12个季度同比下降。",
    wendyNote:
      "投资机构在底部扫货通常是转折的领先信号——但这次扫的全是竣工盘打折货，楼花继续躺平。自住买家现在谈判空间大，但要记住：你谈到的价格空间里，有40%已经是被机构挑剩的。楼花继续避开；现有condo房东注意Hildebrand的警告——供应管道正在干涸，十年末可能缺货，续租定价可以稳住，别急着降价。",
    url: "https://www.mpamag.com/ca/mortgage-industry/market-updates/condo-sales-double-in-the-gtha-as-investors-buy-at-40-discounts/594387",
  },
  {
    id: "desjardins-ontario-2027-forecast",
    date: "2026-10-22",
    time: "07:00",
    source: "Desjardins（mpamag / BNN Bloomberg / 加拿大通讯社综合报道）",
    firstHand: false,
    tags: ["安省预测", "新房开工"],
    heat: 62,
    points: [
      "2027年开工+6%至近6.5万套",
      "成屋销量+5%，均价+2.4%",
      "预计央行2027年加息2次",
    ],
    image: "/summaries/desjardins-ontario-2027-forecast.jpg",
    title: "Desjardins：安省2027年温和复苏，但两次加息会压住反弹",
    summary:
      "Desjardins高级经济学家Kari Norman最新报告：安省住房市场2027年预计温和改善——新开工+6%至近6.5万套（仍比2021–22年低30%以上，主力是租赁房），成屋销量+5%、均衡市场下平均房价+2.4%。多伦多市2026年前9个月仅开工525套condo，而过去十年年均约1.4万套。不过她预计央行2027年加息两次，利率环境依然有挑战，会抵消降价和收入增长带来的可负担性改善；加美贸易紧张和中东油价是主要风险。",
    wendyNote:
      "这份报告给2027年定调：量价都会温和向上，但别指望V型反转。两个对买卖有直接意义的数字——开工6.5万套仍处历史低位（供应长期偏紧），加息两次（持有成本不降）。准备明年上车的买家：今年Q4到明年Q1仍是议价窗口；卖家：熬到明春，市场可能比今年底好。",
    url: "https://www.mpamag.com/ca/mortgage-industry/industry-trends/ontario-housing-recovery-faces-a-rate-hike-test-in-2027/594464",
  },
  {
    id: "teranet-hpi-sep2026",
    date: "2026-10-22",
    time: "07:00",
    source: "Teranet–加拿大国家银行 HPI（官方发布）",
    firstHand: true,
    tags: ["房价指数", "转售价格"],
    heat: 55,
    points: [
      "综合指数环比+0.1%，三个月内第二次上涨",
      "6月以来总体企稳，此前连跌近半年",
      "警告：9月后按揭利率显著上升",
    ],
    image: "/summaries/teranet-hpi-sep2026.jpg",
    title: "Teranet房价指数：9月环比+0.1%，但警告利率上升将压制涨幅",
    summary:
      "Teranet–加拿大国家银行10月20日发布9月房价指数：全国综合指数环比+0.1%，为三个月内第二次小幅上涨；自6月以来房价总体企稳，此前从2025年12月起持续下跌。但报告明确警告：美国债收益率急升推高加拿大债券收益率，9月和10月初按揭利率显著上升、且预计继续上行，这将限制购房者的借款能力、压制房价增长；同时8–9月转售交易再次下滑，就业市场复苏动能减弱。",
    wendyNote:
      "重复销售指数（比MLS平均价更能反映同房涨跌）显示全国止跌企稳，但警示在前：固定利率还会涨，借款能力会被动压缩。买家：pre-approval的利率锁赶紧行动，别拖到10月28日议息之后；卖家：企稳不等于反弹，定价还是要贴着最近的成交走，别拿'市场稳了'当加价理由。",
    url: "https://housepriceindex.ca/category/pr/",
  },
  {
    id: "boc-hike-odds-oct28",
    date: "2026-10-21",
    time: "07:00",
    source: "路透社/LSEG（Trendonomist、FXStreet 等综合报道）",
    firstHand: false,
    tags: ["央行加息", "利率"],
    heat: 88,
    points: [
      "10月28日加息概率已升至85–95%",
      "大行转押10月28日加息25bp",
      "固定利率跟债券走：已先行上调",
    ],
    image: "/summaries/boc-hike-odds-oct28.jpg",
    title: "10月28日加息概率飙至85–95%：行长Macklem放鹰，市场几乎把加息写入定价",
    summary:
      "隔夜利率掉期市场显示，10月20–21日市场对央行10月28日加息25个基点（政策利率2.25%→2.50%）的押注，已从一周前的约30%飙升至85%–95%（BlueGamma最新显示95%）。BMO、RBC、Desjardins、Scotiabank均已转向预期加息；导火索是9月CPI 3.1%、央行周一公布的消费者长期通胀预期上升，以及行长Macklem上周六在曼谷表态“油价维持100美元附近，通胀将从3%缓慢上行”。不过多数受访经济学家仍押注按兵不动，市场定价与经济学家预测罕见分歧。",
    wendyNote:
      "对GTA买家的真实冲击不在央行那一下——固定利率锚定债券收益率，已经提前涨了。正在看房的，把pre-approval的利率有效期和利率类型（固定/浮动）一起纳入决策；明年有续约的，现在就该找mortgage broker谈锁定策略，别拿“等10月28日”当借口拖延。",
    url: "https://trendonomist.com/bank-of-canada-rate-hike-odds-hit-85-as-u-s-trade-tensions-and-inflation-weigh-on-canadian-households/",
  },
  {
    id: "federal-bull-tower-370rentals",
    date: "2026-10-21",
    time: "07:00",
    source: "加拿大政府（CNW 官方通稿）",
    firstHand: true,
    tags: ["联邦政策", "租赁供应"],
    heat: 55,
    points: [
      "1.65亿低息贷款建370套出租房",
      "多伦多娱乐区128 Peter St建楼",
      "ACLP已承诺320亿支持8.2万套",
    ],
    image: "/summaries/federal-bull-tower-370rentals.jpg",
    title: "联邦1.65亿低息贷款砸向市中心：370套新出租房落地128 Peter St",
    summary:
      "联邦政府10月16日通过CNW宣布，经公寓建设贷款计划（ACLP）向多伦多娱乐区128 Peter Street的“The Bull Tower”项目提供1.65亿加元低息贷款，用于建设370套新建出租房。ACLP总规模550亿加元，目标2031-32年建成13.1万套出租房；截至今年6月，CMHC已承诺320亿、支持8.19万套。",
    wendyNote:
      "新增的全是purpose-built出租房，短期缓解市中心租客“没得选”的困境，但对房价几乎没有直接影响。反倒是对downtown condo房东的提醒：未来2–3年竞争房源在增加，续租定价别太贪，租客现在选择多了。",
    url: "https://www.newswire.ca/news-releases/canada-announces-the-groundbreaking-of-new-homes-in-toronto-865475453.html",
  },
  {
    id: "cpi-sep31-oct2026",
    date: "2026-10-20",
    time: "08:00",
    source: "StatsCan（路透社/Wealth Professional 综合报道）",
    firstHand: false,
    tags: ["通胀", "利率"],
    heat: 78,
    points: [
      "9月CPI同比3.1%：略低于市场预期的3.2%",
      "去汽油后核心仅2.2%，油价+27.8%是推手",
      "租金+2.8%，房贷利息成本反降0.2%",
    ],
    image: "/summaries/cpi-sep31-oct2026.jpg",
    title: "9月通胀3.1%尘埃落定：油价推高但核心回落，10月28日议息前最后数据",
    summary:
      "加拿大统计局10月19日公布：9月CPI同比3.1%（8月为3.0%），略低于路透调查预期的3.2%，是三个月来再次站上央行容忍区间上限。汽油同比大涨27.8%（能源整体+19%）是主因；剔除汽油后通胀仅2.2%（8月2.4%），核心指标CPI-median 1.9%、CPI-trim 1.8%均回落。居住成本+1.8%（8月1.5%），租金+2.8%，但房贷利息成本-0.2%、屋主重置成本-1.9%。",
    wendyNote:
      "这是10月28日央行议息前的最后一份关键数据，决定了年底利率走向的叙事——市场押注10月按兵不动、12月加息25bp。买家注意：固定利率看的是债券收益率（已在涨），别拿'等央行'当借口拖延预批；浮动利率持有者现在是锁定的窗口期。租金+2.8%而房价承压，'买不如租'的现金流账正在悄悄翻转。",
    url: "https://www.wealthprofessional.ca/news/industry-news/canada-cpi-revealed/393806",
  },
  {
    id: "crea-sep2026-forecast",
    date: "2026-10-20",
    time: "08:00",
    source: "CREA（路透社/Andreu Realty 综合报道）",
    firstHand: false,
    tags: ["全国市场", "预测"],
    heat: 66,
    points: [
      "9月全国销量环比-2.3%，同比（未季调）-7.7%",
      "全国均价$666,538同比-1.6%，HPI同比-3.4%",
      "CREA年内三度下调预测：全年销量-5.2%，安省房价-3%",
    ],
    image: "/summaries/crea-sep2026-forecast.jpg",
    title: "CREA：9月全国销量环比再降2.3%，年内第三次下调全年预测",
    summary:
      "加拿大地产协会（CREA）10月16日发布9月全国数据：销量环比再降2.3%（8月-0.7%），未经季调的同比-7.7%；MLS房价指数环比-0.4%、同比-3.4%，全国均价$666,538同比-1.6%。CREA年内第三次下调2026全年预测：销量44.45万套（同比-5.2%，7月时只预测-1.4%），全年均价$681,681（+0.2%），其中安省房价-3%、BC省-0.8%；预计2027年销量反弹+4.4%、均价+1.2%。首席经济学家Shaun Cathcart直指固定利率跳涨是主因。",
    wendyNote:
      "全国口径在确认GTA的观察：成交比挂牌跌得更快不是只有多伦多在发生。安省全年房价-3%的预测基本把GTA的跌幅写进了官方剧本——卖家还在按去年价格定价的就是在跟预测对赌。对买家反而是好消息：议价空间在预测里还有余量，年底前出手别怕谈价。",
    url: "https://www.andreurealty.com/post/canada-home-sales-september-2026-crea-forecast",
  },
  {
    id: "poll-affordability-oct2026",
    date: "2026-10-19",
    time: "08:20",
    source: "CityNews × Canada Pulse Insights",
    firstHand: false,
    tags: ["民调", "可负担性"],
    heat: 70,
    points: [
      "买房可负担性评'差/很差'：67%，一年前是83%",
      "非屋主73%认为这辈子买不起自己社区的房",
      "租房可负担性评差：62%，去年78%",
    ],
    image: "/summaries/poll-affordability-oct2026.jpg",
    title: "CityNews民调：67%多伦多人认为买房可负担性差，但比一年前改善",
    summary:
      "Canada Pulse Insights 受 CityNews 委托，于 9 月 14–25 日调查 510 名多伦多居民（另含 825 名 GTA 居民）。67% 的多伦多居民认为在自己社区买得起房的可及性'差或很差'，较 2025 年 10 月的 83% 明显改善；租房可及性 62% 评差（去年 78%）。非屋主中 73% 认为这辈子都无法在自己社区买房；全市 23% 的人想买但买不起，集中在 35–54 岁有娃家庭。",
    wendyNote:
      "别只看'67% 悲观'，真正重要的是结构性分化——35–54 岁刚需家庭是买意最强却最被卡住的一群，他们正是'好房源出来就出手'的力量。把这份民调和 TRREB'卖家退场更快'一起读，就是年底成交机会窗口的底层逻辑。",
    url: "https://worldbytenews.com/access-to-affordable-homes-improving-but-two-thirds-of-torontonians-believe-its-bad-or-terrible-poll/",
  },
  {
    id: "poll-talent-outflow-oct2026",
    date: "2026-10-19",
    time: "08:20",
    source: "Toronto Region Board of Trade × Ipsos",
    firstHand: false,
    tags: ["民调", "人才外流"],
    heat: 58,
    points: [
      "76% 把生活成本列为城市最大经济挑战",
      "37% 居民五年内可能搬离多伦多，65% 因'太贵'",
      "55% 认为城市繁荣走错方向，仅22%认为在前进",
    ],
    image: "/summaries/poll-talent-outflow-oct2026.jpg",
    title: "商会×Ipsos民调：37%多伦多居民五年内可能因太贵搬走",
    summary:
      "Ipsos 受多伦多地区商会委托，于 7 月 20 日–8 月 4 日调查 801 名多伦多成年人。76% 的居民把生活成本列为城市面临的最大经济挑战；55% 认为多伦多的繁荣'走错了方向'，仅 22% 认为在前进。37% 的居民表示五年内可能因可负担性问题离开多伦多，其中 65% 的理由是'太贵'，年轻人（租房和首购主力）意愿最强。",
    wendyNote:
      "人口是长期房价的底盘——年轻人正在用脚投票。对房东是预警（租客池可能被稀释），对开发商是预警（长期需求假设要打折扣）；但对自住买家反而意味着竞争放缓的窗口。短线看跌情绪，中线看政策与人口回流。",
    url: "https://www.wealthprofessional.ca/news/industry-news/toronto-residents-fear-city-losing-ground-on-affordability-and-talent/393337",
  },
  {
    id: "mayoral-housing-platforms-oct2026",
    date: "2026-10-19",
    time: "08:20",
    source: "Buildups",
    firstHand: false,
    tags: ["政策", "市选"],
    heat: 52,
    points: [
      "10月26日投票，Chow vs Bradford 民调胶着",
      "Bradford：110万以下首套免市土地转让税+首年冻地税",
      "Chow：6.5万套租金管制房，空置税/豪宅加税",
    ],
    image: "/summaries/mayoral-housing-platforms-oct2026.jpg",
    title: "选前一周：Chow与Bradford住房政见正面交锋，10月26日投票",
    summary:
      "多伦多市长选举 10 月 26 日投票，现任市长 Olivia Chow 与市议员 Brad Bradford 民调胶着，住房/可负担性是选民最关心议题。Bradford 承诺：首套房 110 万以下免市土地转让税（MLTT）、首年冻结地税、推动取消开发费；Chow 主张：2030 年前交付 6.5 万套租金管制房、支持空置税与豪宅加税、精简开发审批。",
    wendyNote:
      "这是未来四年多伦多住房政策的'路口'——Bradford 路线直接利好交易端（省掉 MLTT、开发费下降传导到新房价格），Chow 路线利好持有端管控。110 万以下的 condo/镇屋买家尤其要盯这条：选举结果出来那周，市场情绪会先动。",
    url: "https://buildups.ca/news/toronto-mayoral-candidates-housing-solutions/",
  },
  {
    id: "trreb-sep-2026",
    date: "2026-10-18",
    time: "09:30",
    source: "TRREB Market Watch",
    firstHand: true,
    tags: ["市场数据", "GTA"],
    heat: 39,
    points: [
      "成交 5,040 套，同比 -9%",
      "新增房源同比 -14.4%：卖家退场比买家更快",
      "均价 $1,006,409（同比 -5.1%），平均 51 天售出",
    ],
    image: "/summaries/trreb-sep-2026.jpg",
    title: "TRREB 9月数据：成交5040套同比-9%，新房源下滑更快",
    summary:
      "GTA 9月通过MLS成交5040套，同比下降9%；新增房源16500套，同比下降14.4%，降幅大于成交。平均成交价$1,006,409，同比-5.1%；MLS房价指数同比-4.7%。平均售出周期51天。TRREB形容买家处于“holding pattern”（观望等待），经济、通胀与借贷成本的不确定性持续压制交易。",
    wendyNote:
      "关键信号不是成交跌9%，而是卖家退场比买家更快——新房源少了14.4%。议价空间还在，但真正的好房源选择在变少。Condo依然是买方市场，独立屋要具体到小区看，不能一概而论。现在是挑房的好时机，不是追涨的时机。",
    url: "https://trreb.ca/economic-uncertainty-kept-gta-homebuyers-on-the-sidelines-in-september/",
  },
  {
    id: "boc-oct28-preview",
    date: "2026-10-18",
    time: "08:15",
    source: "nesto / Mortgage Squad",
    firstHand: false,
    tags: ["利率", "贷款"],
    heat: 35,
    points: [
      "政策利率 2.25%，连续 7 次按兵不动",
      "10 月 28 日议息：市场押注加息概率约 1/3",
      "5 年固定最低 4.14%，反而高于浮动 3.44%",
    ],
    image: "/summaries/boc-oct28-preview.jpg",
    title: "10月28日央行议息前瞻：政策利率2.25%已连7次按兵不动",
    summary:
      "加拿大央行政策利率维持2.25%，商业银行最优惠利率（prime）4.45%。市场对10月28日加息的押注约三分之一，主流银行经济学家预计首次加息落在2027年。值得注意的是5年期固定利率最低约4.14%，反而高于5年浮动利率最低约3.44%——固定利率锚定国债收益率（3.53%），9月底曾触及3.73%的52周高点，lender已上调固定利率10-20个基点。",
    wendyNote:
      "别只盯着央行那一下：固定利率跟着债券走，已经在悄悄涨了。10月28日（还有货币政策报告）和12月9日是年内最后两个议息日。有renewal在明年到期的，现在就该找mortgage broker锁方案谈策略，而不是等到最后一刻。",
    url: "https://www.nesto.ca/mortgage-basics/mortgage-rates-forecast-canada/",
  },
  {
    id: "condo-buyers-market",
    date: "2026-10-18",
    time: "07:40",
    source: "Mortgage Sandbox / Urbanation",
    firstHand: false,
    tags: ["Condo", "买方市场"],
    heat: 32,
    points: [
      "库存去化 6.3 个月：明确的买方市场",
      "基准价 $527,200，同比 -6%",
      "Q1 零新盘开盘，已建成未售 4,295 套",
    ],
    image: "/summaries/condo-buyers-market.jpg",
    title: "Condo去化6.3个月：GTA唯一明确的买方市场",
    summary:
      "Condo公寓库存去化周期6.3个月，远超6个月的买方市场分界线。基准价跌至$527,200，三个月-2%、同比-6%。更极端的是新房端：2026年Q1整个GTHA零新盘开盘（至少30年首次），已建成未售新condo达4295套，按过去12个月销量算够卖92个月。未售新condo叫价$1,189/平方英尺，而近三年内建成的二手同类单位仅$859/平方英尺，价差38%创纪录。",
    wendyNote:
      "自住型condo买家现在是全场最有议价权的人：选择多、不着急、可以慢慢挑。但楼花（预售）要极度谨慎——新盘$1,189/尺 vs 二手$859/尺，买楼花等于为期房溢价38%买单。我的建议：除非是特别稀缺的地段和户型，否则二手现房是更聪明的选择。",
    url: "https://www.mortgagesandbox.com/news/metro-toronto-real-estate-market-update-september-2026",
  },
  {
    id: "rlp-q3-2026",
    date: "2026-10-17",
    time: "16:20",
    source: "Royal LePage House Price Survey",
    firstHand: true,
    tags: ["房价调查", "Q3"],
    heat: 24,
    points: [
      "GTA 独立屋中位 $1,364,400（同比 -2.8%）",
      "Condo 中位 $641,500（同比 -4.1%）",
      "预测 Q4 再跌 2%，明春或温和回升",
    ],
    image: "/summaries/rlp-q3-2026.jpg",
    title: "Royal LePage Q3：独立屋中位$1,364,400，预测Q4再跌2%",
    summary:
      "Q3 GTA独立屋价格中位数同比-2.8%至$1,364,400，condo中位-4.1%至$641,500。多伦多市内综合房价同比仅-0.5%至$1,071,500，但环比-4.4%。Royal LePage预测2026年Q4 GTA综合房价同比再跌2.0%，并预计随着库存收紧，销售会在年底至明春温和回升，但价格涨幅仍将温和且分化。",
    wendyNote:
      "注意这个分化：家庭型物业（独立屋系）需求坚挺，condo持续疲软。Q4再跌2%的预测意味着年底前买家仍有窗口，但“库存收紧→明春回升”的判断也提醒卖家：熬过冬天，春天可能更好。买卖时机从来不是一个答案，要看你的物业类型。",
    url: "https://www.newswire.ca/news-releases/conditions-support-a-housing-market-recovery-but-uncertainty-stalls-momentum-858225265.html",
  },
  {
    id: "to-municipal-election",
    date: "2026-10-17",
    time: "11:05",
    source: "TRREB",
    firstHand: true,
    tags: ["政策", "市选"],
    heat: 18,
    points: [
      "10 月多伦多市政选举临近",
      "住房是选民最关心议题之一",
      "未来四年住房政策走向看这次",
    ],
    image: "/summaries/to-municipal-election.jpg",
    title: "多伦多市选临近：住房政策成选民最关心议题之一",
    summary:
      "TRREB主席Daniel Steinfeld表示，住房是选民心中最重要议题之一，10月的市政选举将决定GTA及Simcoe地区未来四年的住房政策——可负担性、住房供应、购房相关成本都可能影响买家需求与信心。",
    wendyNote:
      "政策是影响房价的慢变量，但方向一旦确定影响深远。这次市选值得关注的：空置税、短租限制、开发审批速度。买房是长决策，把政策风向也放进你的checklist里，我会持续跟踪并解读。",
    url: "https://trreb.ca/economic-uncertainty-kept-gta-homebuyers-on-the-sidelines-in-september/",
  },
  {
    id: "416-detached-rebound",
    date: "2026-10-17",
    time: "09:50",
    source: "Toronto Livings / TRREB",
    firstHand: false,
    tags: ["独立屋", "416"],
    heat: 20,
    points: [
      "半独立屋销量环比 +32.7%",
      "镇屋均价环比 +15.6%",
      "唯独 condo 缺席反弹：销量环比 -0.1%",
    ],
    image: "/summaries/416-detached-rebound.jpg",
    title: "416区9月：半独立屋销量环比+32.7%，镇屋均价环比+15.6%",
    summary:
      "多伦多市（416）9月各房型环比出现分化回升：独立屋销量640套环比+16.4%、均价$1,562,966环比+2.4%；半独立屋销量环比+32.7%、均价$1,207,884环比+8.8%；镇屋均价$922,445环比+15.6%。唯独condo公寓销量884套环比-0.1%、均价$640,248环比-1.8%，是唯一没有9月反弹的房型。",
    wendyNote:
      "秋季行情在独立屋系（detached/semi/townhouse）身上出现了，但condo完全缺席。这印证了市场分化：刚需家庭型物业一有合适房源就出手，投资型condo继续观望。卖独立屋的屋主，定价贴近近期可比成交仍能走得动；卖condo的，要有更现实的价格预期。",
    url: "https://www.torontolivings.com/toronto-real-estate-in-september-2026-more-listings-more-choice-more-patience/",
  },
  {
    id: "fixed-rates-climb",
    date: "2026-10-16",
    time: "15:30",
    source: "nesto",
    firstHand: false,
    tags: ["利率", "固定利率"],
    heat: 22,
    points: [
      "固定利率跟国债收益率走，不跟央行走",
      "5 年期收益率 9 月底触及 3.73% 高点",
      "lender 已上调固定利率 10–20 个基点",
    ],
    image: "/summaries/fixed-rates-climb.jpg",
    title: "央行没动，固定利率却在涨：5年期国债收益率逼近3.73%",
    summary:
      "固定按揭利率跟着加拿大国债收益率走，而非央行政策利率。5年期国债收益率9月28日触及3.73%的52周高点（能源驱动的通胀担忧引发全球债市抛售），lender随之上调固定利率约10-20个基点。目前3年固定约4.54%、5年固定约4.59%（broker渠道价）。",
    wendyNote:
      "这是很多买家误解最深的一点：等央行降息再买，可能等来的是固定利率先涨。你的pre-approval利率有有效期，过期重做可能按更高利率批。正在看房的买家，把贷款预批的有效期和利率类型（固定/浮动）一起纳入决策，别只看房价。",
    url: "https://www.nesto.ca/mortgage-basics/mortgage-rates-forecast-canada/",
  },
  {
    id: "precon-gap-38pct",
    date: "2026-10-16",
    time: "10:15",
    source: "Urbanation via BigCityRealty",
    firstHand: false,
    tags: ["楼花", "新房"],
    heat: 26,
    points: [
      "未售新盘 $1,189/尺 vs 二手 $859/尺",
      "38% 价差创纪录",
      "开发商：不开新盘，取消的转长租",
    ],
    image: "/summaries/precon-gap-38pct.jpg",
    title: "楼花vs二手价差38%创纪录：开发商干脆不开了",
    summary:
      "Urbanation Q1 2026调查：GTHA新建condo销量246套创35年新低；零新盘开盘，至少30年首次；已建成未售4295套，按过去12个月销量够卖92个月；963个单位被取消，全部转为长租公寓。自2024年初以来，取消已从供应管道净移除7360个单位。",
    wendyNote:
      "供应端在自我出清：取消的转长租、不开新盘，意味着2-3年后新房供应会断档。现在买楼花是逆势接飞刀——除非开发商信誉极强、价格真有折扣。反过来想：等这批库存消化完，稀缺性会回来。长线投资者可以开始做功课，但动手前务必算清持有成本。",
    url: "https://bigcityrealty.ca/blog/not-a-single-new-condo-launched-in-toronto-in-q1/",
  },
  {
    id: "sa-september-weaker",
    date: "2026-10-16",
    time: "08:00",
    source: "HomiesAI / TRREB",
    firstHand: false,
    tags: ["市场数据", "解读"],
    heat: 21,
    points: [
      "季调销量环比 -5.2%，一年第二大跌幅",
      "销售/新房源比 40.0%，卡在分界线上",
      "headline 会骗人：季调后市场更弱",
    ],
    image: "/summaries/sa-september-weaker.jpg",
    title: "剔除季节因素后，9月其实更弱：季调销量环比-5.2%",
    summary:
      "9月历来是暑期后的上架潮，直接看环比会被日历骗。季调后：9月销量环比-5.2%至5174套，为过去一年第二大单月跌幅；新房源环比-3.8%；季调房价指数环比-0.5%至$924,600，回吐6-7月的小幅涨幅。季调销售/新房源比40.0%，恰好卡在买方市场分界线上。",
    wendyNote:
      "headline数字会骗人，季调后的才是真相：市场并没有迎来秋季反弹，而是在40%这条买方/卖方分界线上横盘。对买家这是好消息——时间站在你这边；对卖家则是提醒——定价必须基于最近90天的可比成交，而不是去年的高点，更不是2022年的峰值。",
    url: "https://www.homiesai.com/research/trreb-market-watch-september-2026",
  },
];

export const radarStats = [
  { label: "已入库情报", value: "128" },
  { label: "跟踪信源", value: "24" },
  { label: "覆盖城市", value: "GTA 全域" },
  { label: "更新频率", value: "每日" },
];

// 按日期分组，供首页渲染
export function groupByDate(items: RadarItem[]) {
  const map = new Map<string, RadarItem[]>();
  for (const item of items) {
    const list = map.get(item.date) ?? [];
    list.push(item);
    map.set(item.date, list);
  }
  return [...map.entries()].sort((a, b) => (a[0] < b[0] ? 1 : -1));
}

export function formatDateCN(dateStr: string) {
  const d = new Date(dateStr + "T12:00:00");
  const week = ["周日", "周一", "周二", "周三", "周四", "周五", "周六"][d.getDay()];
  const [y, m, day] = dateStr.split("-");
  return `${y}年${Number(m)}月${Number(day)}日 ${week}`;
}
