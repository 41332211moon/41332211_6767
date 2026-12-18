// 《薑餅人王國》58 位官方角色塔羅牌組資料
// 分類：major (22 張大阿爾克那 0-XXI)、star (25 張星辰特別牌)、collab (11 張聯動限定牌)

const TAROT_CARDS = [
  // ==================== 22 張大阿爾克那 (MAJOR ARCANA 0 - XXI) ====================
  {
    id: 'major_00', group: 'major', numeral: '0', arcanaZh: '愚者', arcanaEn: 'THE FOOL',
    name: '索尼克餅乾', img: '索尼克餅乾.png',
    persona: '疾風冒險派', accent: '#3b82f6', glow: 'rgba(59, 130, 246, 0.45)',
    pos: '前排・突擊', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '塔爾斯餅乾',
    tags: ['#無畏啟程', '#自由如風', '#行動力MAX'],
    oracle: '命運的風正吹向未知的新大陸！別再猶豫，現在就是放手衝刺、開啟嶄新冒險的最好時機。',
    reversed: '逆位提醒：偶爾放慢腳步看看身邊風景，別因為太急著往前衝而漏掉藏在轉角的好運喔！',
    playstyle: '超高速突擊聯動角，主打高速連擊與爽快衝刺，最適合收藏與娛樂推圖！',
    lucky: '晴空藍・嘗試一件沒做過的新鮮事',
    vec: [10, 5, 8, 5]
  },
  {
    id: 'major_01', group: 'major', numeral: 'I', arcanaZh: '魔術師', arcanaEn: 'THE MAGICIAN',
    name: '黑影牛奶餅乾', img: '黑影牛奶餅乾.png',
    persona: '古靈精怪派', accent: '#6366f1', glow: 'rgba(99, 102, 241, 0.5)',
    pos: '中排・魔法', topping: '🟣 紫・巧克力（減冷卻）', partner: '蘋果糖餅乾',
    tags: ['#幻術大師', '#鬼點子王', '#顛覆全場'],
    oracle: '你手裡早已握齊創造奇蹟的所有籌碼！善用靈活機智與創意，今天就能用奇招扭轉局勢。',
    reversed: '逆位提醒：點子太多反而容易分心，先挑一個最讓你興奮的舞台全力演出吧！',
    playstyle: '野獸級控場爆發核心！塞滿紫色冷卻配料，開大操弄幻境輕鬆主宰競技場。',
    lucky: '星幻藍紫・用幽默化解一個小難題',
    vec: [7, 2, 10, 8]
  },
  {
    id: 'major_02', group: 'major', numeral: 'II', arcanaZh: '女祭司', arcanaEn: 'THE HIGH PRIESTESS',
    name: '幻彩麵粉餅乾', img: '幻彩麵粉餅乾.png',
    persona: '靜心澄澈派', accent: '#e2e8f0', glow: 'rgba(226, 232, 240, 0.45)',
    pos: '後排・恢復', topping: '🟣 紫・巧克力（減冷卻）', partner: '白雲靈獸餅乾',
    tags: ['#超然洞察', '#外冷內穩', '#直覺超準'],
    oracle: '喧囂之外自有答案。靜下心傾聽內在直覺，你比任何人都更早看透事情真正的脈絡。',
    reversed: '逆位提醒：別把心事全藏在心底，偶爾向信任的夥伴傾訴會讓內心輕盈許多。',
    playstyle: '頂級野獸補師，兼具強力減傷與續航，裝滿紫色冷卻配料讓全隊穩如磐石。',
    lucky: '月牙白・給自己 15 分鐘安靜獨處喝杯茶',
    vec: [2, 8, 4, 6]
  },
  {
    id: 'major_03', group: 'major', numeral: 'III', arcanaZh: '皇后', arcanaEn: 'THE EMPRESS',
    name: '聖莓果餅乾(先鋒大將)', img: '聖莓果餅乾(先鋒大將).png',
    persona: '熱情守護派', accent: '#e11d48', glow: 'rgba(225, 29, 72, 0.48)',
    pos: '前排・防禦（覺醒遠古）', topping: '🟤 棕・杏仁（減傷）', partner: '純香草餅乾(知曉者)',
    tags: ['#熱情豐盛', '#可靠大姐頭', '#全場守護盾'],
    oracle: '豐沛的熱情與包容力正是你的超能力！只要敞開心胸擁抱生活，好運與夥伴都會自然向你靠攏。',
    reversed: '逆位提醒：總是忙著照顧大家，今天也別忘了好好犒賞最辛苦的自己！',
    playstyle: '覺醒先鋒大將坦度破表，全棕色杏仁減傷配料扛下全隊傷害，開荒後期都必練。',
    lucky: '莓果紅・吃一頓豐盛美味的大餐',
    vec: [8, 9, 3, 9]
  },
  {
    id: 'major_04', group: 'major', numeral: 'IV', arcanaZh: '皇帝', arcanaEn: 'THE EMPEROR',
    name: '黑可可餅乾(龍之君主)', img: '黑可可餅乾(龍之君主).png',
    persona: '沉穩王者派', accent: '#7c3aed', glow: 'rgba(124, 58, 237, 0.5)',
    pos: '前排・突擊（覺醒遠古）', topping: '🟣 紫・巧克力（減冷卻）', partner: '純香草餅乾(知曉者)',
    tags: ['#外冷內熱', '#自律王者', '#說到做到'],
    oracle: '秩序、決心與執行力會為你築起堅不可摧的王國。定下明確目標並一步步推進，勝利必然屬於你。',
    reversed: '逆位提醒：偶爾允許計劃留點彈性空間，不必把所有重擔都一個人扛在肩上。',
    playstyle: '覺醒龍之君主兼具破盾與高爆發！搭冷卻配料＋傷害抵抗副詞條，前線壓制力一流。',
    lucky: '暗夜紫・列下今日最重要的 3 件事逐一攻破',
    vec: [8, 4, 2, 10]
  },
  {
    id: 'major_05', group: 'major', numeral: 'V', arcanaZh: '教皇', arcanaEn: 'THE HIEROPHANT',
    name: '純香草餅乾(知曉者)', img: '純香草餅乾(知曉者).png',
    persona: '溫柔真理派', accent: '#f59e0b', glow: 'rgba(245, 158, 11, 0.48)',
    pos: '後排・恢復（覺醒遠古）', topping: '🟣 紫・巧克力（減冷卻）', partner: '聖莓果餅乾(先鋒大將)',
    tags: ['#溫柔指引', '#療癒靠山', '#堅守初心'],
    oracle: '真誠與善意是最強大的魔法。保持你的溫暖與原則，你將成為身邊人最安心的燈塔。',
    reversed: '逆位提醒：別被過時的規則束縛，勇敢用自己的方式寫下新的章節！',
    playstyle: '覺醒知曉者擁有超強全體大補、護盾與復活保護，裝冷卻配料穩坐隊伍核心。',
    lucky: '奶油金・傳一則關心訊息給好久不見的朋友',
    vec: [3, 10, 2, 7]
  },
  {
    id: 'major_06', group: 'major', numeral: 'VI', arcanaZh: '戀人', arcanaEn: 'THE LOVERS',
    name: '帕夫洛娃蛋糕餅乾', img: '帕夫洛娃蛋糕餅乾.png',
    persona: '浪漫心動派', accent: '#fb7185', glow: 'rgba(251, 113, 133, 0.48)',
    pos: '中排・射擊', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '永恆糖餅乾',
    tags: ['#心動訊號', '#重感情', '#直球浪漫'],
    oracle: '美好的緣分與默契正在靠近！忠於內心真正喜歡的人事物，跟隨心動做出的選擇不會讓你後悔。',
    reversed: '逆位提醒：面對兩個都很棒的選項時，問問自己「哪個會讓我微笑」就對了！',
    playstyle: '手持愛神弓箭的甜蜜輸出，堆高攻擊與爆擊配料能替隊友帶來亮眼增益與火力。',
    lucky: '玫瑰粉・換上讓你心情變好的穿搭或桌布',
    vec: [6, 9, 6, 4]
  },
  {
    id: 'major_07', group: 'major', numeral: 'VII', arcanaZh: '戰車', arcanaEn: 'THE CHARIOT',
    name: '烈焰香料餅乾', img: '烈焰香料餅乾.png',
    persona: '熱血突破派', accent: '#ef4444', glow: 'rgba(239, 68, 68, 0.5)',
    pos: '前排・突擊（野獸）', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '黃金起司餅乾',
    tags: ['#勢不可擋', '#燃燒鬥志', '#正面破局'],
    oracle: '全速前進的號角已響起！只要鎖定目標全力出擊，眼前所有障礙都將被你的氣勢徹底粉碎。',
    reversed: '逆位提醒：火力全開前先確認方向盤握穩了沒，把熱血用在最值得的戰場上！',
    playstyle: '暴力近戰毀滅者！越戰越勇且自帶狂暴免死，裝覆盆莓攻擊配料前排直接碾壓。',
    lucky: '烈焰紅・一口氣完成拖延最久的那項任務',
    vec: [10, 2, 6, 9]
  },
  {
    id: 'major_08', group: 'major', numeral: 'VIII', arcanaZh: '力量', arcanaEn: 'STRENGTH',
    name: '風箭手餅乾', img: '風箭手餅乾.png',
    persona: '沉靜銳利派', accent: '#22c55e', glow: 'rgba(34, 197, 94, 0.45)',
    pos: '後排・射擊（傳奇）', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '千年古樹餅乾',
    tags: ['#剛柔並濟', '#專注精準', '#溫柔而強大'],
    oracle: '真正的強大不需要聲嘶力竭。以冷靜的專注與溫柔的韌性，你足以馴服生命中任何風浪。',
    reversed: '逆位提醒：別過度懷疑自己的實力，你其實比想像中還要厲害得多！',
    playstyle: '傳奇級高速連射核心！搭覆盆莓配料與攻速增益，單體與群體清場都極度強勢。',
    lucky: '翠風綠・打開窗戶深呼吸或到戶外散步',
    vec: [7, 7, 3, 7]
  },
  {
    id: 'major_09', group: 'major', numeral: 'IX', arcanaZh: '隱者', arcanaEn: 'THE HERMIT',
    name: '千年古樹餅乾', img: '千年古樹餅乾.png',
    persona: '深思智者派', accent: '#10b981', glow: 'rgba(16, 185, 129, 0.45)',
    pos: '中排・支援（傳奇）', topping: '🟣 紫・巧克力（減冷卻）', partner: '風箭手餅乾',
    tags: ['#洞悉世事', '#慢熱深沉', '#自有步調'],
    oracle: '沉澱是為了走得更遠。不必跟隨別人的時鐘奔跑，在自己的節奏裡累積智慧，你終將枝繁葉茂。',
    reversed: '逆位提醒：獨處充電很棒，但充飽電後也記得出來和好朋友分享你的收穫！',
    playstyle: '傳奇自然守護者，裝備紫色冷卻配料能穩定觸發強力守護與全隊祝福。',
    lucky: '森林綠・閱讀一篇有深度的文章或聽純音樂',
    vec: [2, 7, 3, 8]
  },
  {
    id: 'major_10', group: 'major', numeral: 'X', arcanaZh: '命運之輪', arcanaEn: 'WHEEL OF FORTUNE',
    name: '銀河餅乾', img: '銀河餅乾.png',
    persona: '隨性旅人派', accent: '#a78bfa', glow: 'rgba(167, 139, 250, 0.48)',
    pos: '前排・突擊', topping: '🟣 紫・巧克力（減冷卻）', partner: '月光魔法師餅乾',
    tags: ['#好運列車長', '#轉機降臨', '#可愛反差萌'],
    oracle: '幸運的齒輪已經開始轉動！一場意想不到的驚喜或好機會正搭著夢幻列車朝你駛來。',
    reversed: '逆位提醒：就算遇到小延誤也別慌張，往往換個班次反而能遇見更美的星海！',
    playstyle: '開著星際列車撞擊敵陣並替全隊上護盾減防，公會戰與推圖都非常實用的可愛前排。',
    lucky: '星雲紫・隨興換一條沒走過的路線回家',
    vec: [6, 7, 8, 3]
  },
  {
    id: 'major_11', group: 'major', numeral: 'XI', arcanaZh: '正義', arcanaEn: 'JUSTICE',
    name: '妖精王餅乾', img: '妖精王餅乾.png',
    persona: '高潔騎士派', accent: '#93c5fd', glow: 'rgba(147, 197, 253, 0.48)',
    pos: '前排・防禦（超級稀有+）', topping: '🟤 棕・杏仁（減傷）', partner: '聖百合餅乾',
    tags: ['#信守承諾', '#公正無私', '#優雅守護者'],
    oracle: '你的付出與正直正被世界默默記著。保持清晰理性與坦蕩立場，公平且甜美的回報正在路上。',
    reversed: '逆位提醒：對別人和對自己都不必太嚴苛，偶爾原諒不完美也是一種智慧。',
    playstyle: '超強守護防禦型前排！裝棕色杏仁配料疊滿減傷與血量，替隊友架起堅實防線。',
    lucky: '銀月藍・整理桌面或清單，找回內心秩序',
    vec: [6, 8, 2, 9]
  },
  {
    id: 'major_12', group: 'major', numeral: 'XII', arcanaZh: '倒吊人', arcanaEn: 'THE HANGED MAN',
    name: '寧靜鹽餅乾', img: '寧靜鹽餅乾.png',
    persona: '冷峻洞察派', accent: '#64748b', glow: 'rgba(148, 163, 184, 0.45)',
    pos: '前排・奇襲（野獸）', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '聖百合餅乾',
    tags: ['#沉默蓄勢', '#換位思考', '#一擊定勝負'],
    oracle: '暫時的停頓不是退步，而是為了看清破綻。換個角度觀察眼前的難題，你會瞬間發現突破口！',
    reversed: '逆位提醒：等待的時刻已經結束，現在就把累積已久的實力果斷展現出來！',
    playstyle: '冷峻神祕的野獸奇襲角，主打沉默封鎖與致命斬擊，覆盆莓配料補減傷副詞條最強。',
    lucky: '暮霧銀・先停下來思考 3 分鐘再做決定',
    vec: [4, 3, 6, 9]
  },
  {
    id: 'major_13', group: 'major', numeral: 'XIII', arcanaZh: '死神・蛻變', arcanaEn: 'DEATH',
    name: '暗黑魔女餅乾', img: '暗黑魔女餅乾.png',
    persona: '叛逆革新派', accent: '#be123c', glow: 'rgba(190, 18, 60, 0.5)',
    pos: '中排・魔法', topping: '🟣 紫・巧克力（減冷卻）', partner: '霉變麵團餅乾',
    tags: ['#破舊立新', '#氣場全開', '#華麗蛻變'],
    oracle: '舊階段的結束正預告著更強大的重生！勇敢告別消耗你的習慣與包袱，迎接煥然一新的自己。',
    reversed: '逆位提醒：別害怕改變帶來的陌生感，跨出那一步後你會愛上更自由的自己！',
    playstyle: '主線最傳奇的暗黑核心，搭配麵團實驗體陣容與冷卻配料能打出壓倒性暗黑魔法！',
    lucky: '深緋紅・斷捨離一件不再需要的舊物品',
    vec: [8, 1, 9, 10]
  },
  {
    id: 'major_14', group: 'major', numeral: 'XIV', arcanaZh: '節制', arcanaEn: 'TEMPERANCE',
    name: '糖天鵝餅乾', img: '糖天鵝餅乾.png',
    persona: '純粹美學派', accent: '#f0abfc', glow: 'rgba(240, 171, 252, 0.48)',
    pos: '後排・支援', topping: '🟣 紫・巧克力（減冷卻）', partner: '月光魔法師餅乾',
    tags: ['#優雅平衡', '#療癒之羽', '#質感生活家'],
    oracle: '把工作與休息、理性與感性調和成剛剛好的甜度，平靜而美好的奇蹟會在日常中悄然綻放。',
    reversed: '逆位提醒：最近是不是太拚命了？今晚早點休息，讓身心回到最舒服的平衡點。',
    playstyle: '象徵純淨與復活的夢幻神鳥，搭冷卻配料能提供極佳的團隊續航與祝福！',
    lucky: '珍珠粉紫・點一首最放鬆的歌泡杯熱飲',
    vec: [3, 9, 5, 6]
  },
  {
    id: 'major_15', group: 'major', numeral: 'XV', arcanaZh: '惡魔・誘惑', arcanaEn: 'THE DEVIL',
    name: '永恆糖餅乾', img: '永恆糖餅乾.png',
    persona: '夢幻慵懶派', accent: '#ec4899', glow: 'rgba(236, 72, 153, 0.5)',
    pos: '中排・爆破（野獸）', topping: '🟣 紫・巧克力（減冷卻）', partner: '糖蝶餅乾',
    tags: ['#甜蜜陷阱', '#享樂主義', '#魅力爆棚'],
    oracle: '懂得享受當下、寵愛自己絕不是罪過！你自帶讓人無法抗拒的甜美氣場，大膽展現你的魅力吧。',
    reversed: '逆位提醒：小心過度放縱或沉迷滑手機喔，享受完甜點後記得回到現實追夢！',
    playstyle: '甜美外表下藏著強力干擾與群控的野獸核心，裝冷卻或攻擊配料皆有極強壓制力。',
    lucky: '草莓粉・買一份精緻小甜點犒賞自己',
    vec: [3, 5, 9, 7]
  },
  {
    id: 'major_16', group: 'major', numeral: 'XVI', arcanaZh: '高塔', arcanaEn: 'THE TOWER',
    name: '黑珍珠餅乾', img: '黑珍珠餅乾.png',
    persona: '狂傲不羈派', accent: '#38bdf8', glow: 'rgba(56, 189, 248, 0.48)',
    pos: '中排・奇襲（傳奇）', topping: '🟣 紫・巧克力（減冷卻）', partner: '緋紅珊瑚餅乾',
    tags: ['#深海霸主', '#打破框架', '#霸氣反差'],
    oracle: '突如其來的變化其實是宇宙幫你拆掉舊圍牆！擁抱這場震撼，你將在風暴過後站上更高處。',
    reversed: '逆位提醒：別把不開心悶在心裡，適度宣洩情緒後反而能看得更清楚！',
    playstyle: '經典傳奇奇襲輸出，搭配水晶果醬與冷卻配料能捲起巨浪重創敵方全體。',
    lucky: '深海藍・打破一個平常不敢挑戰的慣例',
    vec: [9, 2, 9, 9]
  },
  {
    id: 'major_17', group: 'major', numeral: 'XVII', arcanaZh: '星星', arcanaEn: 'THE STAR',
    name: '月光魔法師餅乾', img: '月光魔法師餅乾.png',
    persona: '星夢浪漫派', accent: '#818cf8', glow: 'rgba(129, 140, 248, 0.5)',
    pos: '中排・魔法（傳奇）', topping: '🟣 紫・巧克力（減冷卻）', partner: '銀河餅乾',
    tags: ['#希望之星', '#靈感爆棚', '#溫柔造夢者'],
    oracle: '黑夜中永遠有一顆星專屬於你。保持對未來的憧憬與靈感，你許下的願望正在悄悄實現中！',
    reversed: '逆位提醒：即使暫時看不到成果也別灰心，你正在走一條閃閃發光的路。',
    playstyle: '夢境星光大範圍控場兼輸出！裝備紫色巧克力配料可讓敵人陷入沉睡並持續降傷。',
    lucky: '星空靛藍・寫下一個今年最想達成的願望',
    vec: [4, 8, 8, 5]
  },
  {
    id: 'major_18', group: 'major', numeral: 'XVIII', arcanaZh: '月亮', arcanaEn: 'THE MOON',
    name: '冰霜女王餅乾', img: '冰霜女王餅乾.png',
    persona: '清冷高雅派', accent: '#67e8f9', glow: 'rgba(103, 232, 249, 0.48)',
    pos: '中排・魔法（傳奇）', topping: '🟣 紫・巧克力（減冷卻）', partner: '雪酪餅乾',
    tags: ['#神秘氣質', '#敏銳直覺', '#冰霜美學'],
    oracle: '迷霧裡藏著別人看不見的細節。相信你敏銳的第六感，冷靜觀察局勢就能優雅避開所有陷阱。',
    reversed: '逆位提醒：別被腦中過度腦補的擔憂嚇到，很多事情其實比你想的還要單純順利！',
    playstyle: '冰霜隊核心傳奇法師，配合水晶果醬與冷卻配料，全場凍結控場與破冰爆發超痛！',
    lucky: '冰晶青・喝一杯冰涼氣泡飲清醒思緒',
    vec: [4, 5, 6, 8]
  },
  {
    id: 'major_19', group: 'major', numeral: 'XIX', arcanaZh: '太陽', arcanaEn: 'THE SUN',
    name: '黃金起司餅乾', img: '黃金起司餅乾.png',
    persona: '霸氣閃耀派', accent: '#f59e0b', glow: 'rgba(245, 158, 11, 0.55)',
    pos: '中排・射擊（遠古）', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '黑可可餅乾(龍之君主)',
    tags: ['#自帶主角光環', '#自信果決', '#超護短'],
    oracle: '最耀眼的太陽牌降臨！無論工作、學業或人際都迎來高光時刻，大方站上 C 位迎接掌聲吧！',
    reversed: '逆位提醒：偶爾烏雲遮住陽光也沒關係，你的光芒從來沒有減少過一分！',
    playstyle: '全套紅色覆盆莓攻擊配料！高爆發範圍光矛加上免死石棺復活，新手推圖最強主力。',
    lucky: '耀眼金・大膽說出你的想法，今天特別有說服力',
    vec: [9, 6, 5, 10]
  },
  {
    id: 'major_20', group: 'major', numeral: 'XX', arcanaZh: '審判', arcanaEn: 'JUDGEMENT',
    name: '聖百合餅乾', img: '聖百合餅乾.png',
    persona: '純真理想派', accent: '#34d399', glow: 'rgba(52, 211, 153, 0.48)',
    pos: '中排・爆破（遠古）', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '妖精王餅乾',
    tags: ['#追尋自由', '#覺醒蛻變', '#溫柔堅毅'],
    oracle: '內心真正的呼喚正邀請你邁向更高舞台！別再為過去自責，勇敢回應夢想，迎來屬於你的高光覺醒。',
    reversed: '逆位提醒：傾聽自己真正想走的路，不必為了迎合外界期待而委屈自己。',
    playstyle: '大範圍藤蔓定身＋爆發清場神角，覆盆莓配料補一點冷卻即可橫掃主線關卡！',
    lucky: '百合白綠・回顧一件自己近期最棒的進步',
    vec: [6, 9, 5, 7]
  },
  {
    id: 'major_21', group: 'major', numeral: 'XXI', arcanaZh: '世界', arcanaEn: 'THE WORLD',
    name: '鮮奶油貂餅乾', img: '鮮奶油貂餅乾.png',
    persona: '可愛貼心派', accent: '#fbbf24', glow: 'rgba(251, 191, 36, 0.5)',
    pos: '後排・支援（特殊）', topping: '🟣 紫・巧克力（減冷卻）', partner: '黃金起司餅乾',
    tags: ['#圓滿祝福', '#軟萌神隊友', '#奇蹟治癒'],
    oracle: '恭喜抽中象徵圓滿與大豐收的「世界」牌！所有的努力正匯聚成甜美果實，你值得全世界的溫柔。',
    reversed: '逆位提醒：距離終點只差最後一小步啦！再堅持一下就能開心收成！',
    playstyle: '應許聖殿免費培養的神級特殊輔助！全塞紫色巧克力配料，替主力送上無敵級祝福。',
    lucky: '香草奶油色・分享一件小確幸給身邊的人',
    vec: [5, 10, 7, 4]
  },

  // ==================== 25 張星辰／人氣特別牌 (STAR ARCANA) ====================
  {
    id: 'star_01', group: 'star', numeral: '✦ 權杖', arcanaZh: '烈陽星火', arcanaEn: 'WANDS OF FLAME',
    name: '火精靈餅乾', img: '火精靈餅乾.png',
    persona: '熾熱自信派', accent: '#f97316', glow: 'rgba(249, 115, 22, 0.5)',
    pos: '中排・魔法（傳奇）', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '烈焰香料餅乾',
    tags: ['#火元素霸主', '#自信張揚', '#燃燒全場'],
    oracle: '你的點子就像火花一樣極具感染力！趁著靈感最旺的時候大膽出手，將收穫驚人回響。',
    reversed: '逆位提醒：熱情高漲時別忘了多喝水降降火氣，冷靜一點勝率更高！',
    playstyle: '傳奇級火系大砲！堆滿紅色覆盆莓攻擊配料，一招火海清場超爽快。',
    lucky: '炙熱橘紅・主動主導今天的一場討論'
  },
  {
    id: 'star_02', group: 'star', numeral: '✦ 聖杯', arcanaZh: '奇蹟幼龍', arcanaEn: 'CUPS OF BLOOM',
    name: '花小龍餅乾', img: '花小龍餅乾.png',
    persona: '元氣治癒派', accent: '#f472b6', glow: 'rgba(244, 114, 182, 0.48)',
    pos: '後排・支援（特殊）', topping: '🟣 紫・巧克力（減冷卻）', partner: '鮮奶油貂餅乾',
    tags: ['#無敵神輔', '#古靈萌龍', '#CP值之王'],
    oracle: '純真的笑容能融化一切冰霜！保持好奇心與赤子之心，好運會像花朵一樣沿路綻放。',
    reversed: '逆位提醒：別小看自己微小的一份力量，你其實是大家最可靠的秘密武器！',
    playstyle: '應許聖殿免費孵化，全程無法被鎖定攻擊，全裝紫色冷卻配料百搭任何隊伍。',
    lucky: '櫻花粉・看一張可愛動物圖片療癒一下'
  },
  {
    id: 'star_03', group: 'star', numeral: '✦ 星幣', arcanaZh: '雪原小怪', arcanaEn: 'COINS OF FROST',
    name: '冰錐雪怪餅乾', img: '冰錐雪怪餅乾.png',
    persona: '純真陪伴派', accent: '#38bdf8', glow: 'rgba(56, 189, 248, 0.48)',
    pos: '前排・恢復（特殊）', topping: '🟣 紫・巧克力（減冷卻）', partner: '冰霜女王餅乾',
    tags: ['#交朋友專家', '#無敵前排補', '#軟萌冰晶'],
    oracle: '真誠想交朋友的心意總會被溫柔回應！主動釋出善意，今天會遇見很合拍的好夥伴。',
    reversed: '逆位提醒：不用急著討好所有人，珍惜真正懂你的朋友就足夠溫暖！',
    playstyle: '應許聖殿免費培養！自帶無敵免疫機制的前排護盾補師，全塞冷卻配料超省心。',
    lucky: '冰河藍・稱讚身邊一位朋友的優點'
  },
  {
    id: 'star_04', group: 'star', numeral: '✦ 聖杯', arcanaZh: '暖燈牧羊', arcanaEn: 'CUPS OF WARMTH',
    name: '棉花餅乾', img: '棉花餅乾.png',
    persona: '暖心燈火派', accent: '#fde68a', glow: 'rgba(253, 230, 138, 0.48)',
    pos: '後排・支援', topping: '🟣 紫・巧克力（減冷卻）', partner: '雪酪餅乾',
    tags: ['#冬日暖陽', '#細水長流', '#召喚師好友'],
    oracle: '你就像雪夜裡的一盞小提燈，雖不刺眼卻能溫暖整個世界。溫柔堅持下去，終會迎來晴朗！',
    reversed: '逆位提醒：別總是一個人在寒風中撐著，記得讓別人也為你提一盞燈。',
    playstyle: '召喚綿羊暈眩兼全體緩補的經典輔助，裝滿紫色巧克力配料讓小羊源源不絕！',
    lucky: '暖燈米白・泡一杯熱可可或熱牛奶'
  },
  {
    id: 'star_05', group: 'star', numeral: '✦ 聖杯', arcanaZh: '熱飲甜心', arcanaEn: 'CUPS OF COCOA',
    name: '可可餅乾', img: '可可餅乾.png',
    persona: '療癒吃貨派', accent: '#b45309', glow: 'rgba(180, 83, 9, 0.48)',
    pos: '前排・防禦', topping: '🟤 棕・杏仁（減傷）', partner: '棉花餅乾',
    tags: ['#可可狂熱', '#防暈盾牌', '#幸福哲學'],
    oracle: '生活裡沒有什麼煩惱是一杯熱可可解決不了的！用最單純的快樂治癒自己，好心情就會吸引好事。',
    reversed: '逆位提醒：累的時候就先暫停一下，補充完能量再出發效率反而加倍！',
    playstyle: '可愛的防暈眩前排坦克，能替隊友免疫暈眩並回血，搭杏仁減傷配料最穩。',
    lucky: '可可棕・今天一定要喝一杯喜歡的飲料'
  },
  {
    id: 'star_06', group: 'star', numeral: '✦ 權杖', arcanaZh: '萬聖人偶', arcanaEn: 'WANDS OF PUMPKIN',
    name: '南瓜派餅乾', img: '南瓜派餅乾.png',
    persona: '奇幻少女派', accent: '#ea580c', glow: 'rgba(234, 88, 12, 0.48)',
    pos: '中排・魔法', topping: '🟤 棕・杏仁（減傷）', partner: '黑森林蛋糕餅乾',
    tags: ['#哥德可愛', '#召喚大布偶', '#反差萌'],
    oracle: '別具一格的審美正是你的招牌！大膽擁抱你獨特的小怪癖，那是別人模仿不來的魅力。',
    reversed: '逆位提醒：有點任性也沒關係，但記得給身邊人一點小台階下喔！',
    playstyle: '開局立刻召喚巨大「皮皮」扛前排，本體裝棕色杏仁撐坦度讓皮皮站更久！',
    lucky: '南瓜橘・挑一個可愛的小吊飾或配件帶出門'
  },
  {
    id: 'star_07', group: 'star', numeral: '✦ 寶劍', arcanaZh: '霜風旅人', arcanaEn: 'SWORDS OF SHERBET',
    name: '雪酪餅乾', img: '雪酪餅乾.png',
    persona: '純淨逐夢派', accent: '#60a5fa', glow: 'rgba(96, 165, 250, 0.48)',
    pos: '中排・射擊（超級稀有+）', topping: '🟣 紫・巧克力（減冷卻）', partner: '棉花餅乾',
    tags: ['#清澈少年感', '#冰霜連擊', '#自由靈魂'],
    oracle: '懷抱夢想的人永遠不會老去。就算前路覆滿白雪，你輕盈的腳步也能踏出耀眼星塵！',
    reversed: '逆位提醒：別忘記最初讓你眼睛發亮的那件事，今天抽空回味一下吧！',
    playstyle: '冰霜系單體破冰輸出好手，裝備紫色冷卻配料能快速疊加霜凍打出高額真傷。',
    lucky: '雪酪淺藍・安排一場小小週末出遊計畫'
  },
  {
    id: 'star_08', group: 'star', numeral: '✦ 權杖', arcanaZh: '深海珊瑚', arcanaEn: 'WANDS OF CORAL',
    name: '緋紅珊瑚餅乾', img: '緋紅珊瑚餅乾.png',
    persona: '孤高領袖派', accent: '#e11d48', glow: 'rgba(225, 29, 72, 0.5)',
    pos: '前排・防禦（超級稀有+）', topping: '🟣 紫・巧克力（減冷卻）', partner: '蕾絲水母餅乾',
    tags: ['#單坦霸主', '#海國守護者', '#獨立堅強'],
    oracle: '獨當一面的時刻到了！當你挺直背脊扛起場面時，整個團隊都會因你的存在而安心無比。',
    reversed: '逆位提醒：單獨站在最前排很帥氣，但也別拒絕來自後排夥伴的支援喔！',
    playstyle: '超強單前排坦克！只要前排只放她一人就能觸發強力珊瑚護甲，裝冷卻配料最神。',
    lucky: '珊瑚紅・獨立完成一件讓自己驕傲的小挑戰'
  },
  {
    id: 'star_09', group: 'star', numeral: '✦ 聖杯', arcanaZh: '水母詠嘆', arcanaEn: 'CUPS OF JELLYFISH',
    name: '蕾絲水母餅乾', img: '蕾絲水母餅乾.png',
    persona: '柔情奉獻派', accent: '#c084fc', glow: 'rgba(192, 132, 252, 0.48)',
    pos: '後排・支援', topping: '🟣 紫・巧克力（減冷卻）', partner: '緋紅珊瑚餅乾',
    tags: ['#水系神輔', '#溫柔忠誠', '#夢幻飄逸'],
    oracle: '以柔克剛是你最迷人的力量。順應水流輕輕推動，就能把原本棘手的局面化險為夷。',
    reversed: '逆位提醒：溫柔要有界線，別為了別人委屈了自己的感受！',
    playstyle: '水屬性隊伍核心輔助，能增傷水屬性傷害並提供減傷與補血，塞滿紫色冷卻！',
    lucky: '薰衣草紫・聽一段海浪或白噪音放鬆心情'
  },
  {
    id: 'star_10', group: 'star', numeral: '✦ 星幣', arcanaZh: '祥雲靈獸', arcanaEn: 'COINS OF CLOUD',
    name: '白雲靈獸餅乾', img: '白雲靈獸餅乾.png',
    persona: '忠犬元氣派', accent: '#fde047', glow: 'rgba(253, 224, 71, 0.45)',
    pos: '前排・防禦', topping: '🟤 棕・杏仁（減傷）', partner: '幻彩麵粉餅乾',
    tags: ['#毛茸茸守護', '#忠誠小跟班', '#療癒雲朵'],
    oracle: '單純而堅定的守護能喚來最大福氣！保持一顆熱忱直率的心，貴人就在不遠處等著你。',
    reversed: '逆位提醒：別太輕易相信誇大其詞的話，多觀察一下再全心投入喔！',
    playstyle: '會變身成可愛雲獸衝撞並回復全隊的防禦前排，搭棕色杏仁配料穩健扛傷。',
    lucky: '雲朵白・摸摸可愛毛小孩或抱抱軟軟抱枕'
  },
  {
    id: 'star_11', group: 'star', numeral: '✦ 權杖', arcanaZh: '糖衣惡作劇', arcanaEn: 'WANDS OF APPLE',
    name: '蘋果糖餅乾', img: '蘋果糖餅乾.png',
    persona: '俏皮迷妹派', accent: '#f43f5e', glow: 'rgba(244, 63, 94, 0.5)',
    pos: '中排・爆破', topping: '🟣 紫・巧克力（減冷卻）', partner: '黑影牛奶餅乾',
    tags: ['#甜辣反差', '#超級粉絲魂', '#活力滿點'],
    oracle: '對喜歡的事物全力以赴的樣子最閃耀！今天不妨盡情投入你的熱愛，把這份活力感染全場。',
    reversed: '逆位提醒：小心甜言蜜語背後的小陷阱，保持一點小精明會更無敵！',
    playstyle: '可愛又帶點邪魅的爆破輔助，能破盾增傷，配黑影牛奶組隊相性極佳！',
    lucky: '糖果紅・大力支持一件你真心喜歡的作品'
  },
  {
    id: 'star_12', group: 'star', numeral: '✦ 寶劍', arcanaZh: '秘聞主播', arcanaEn: 'SWORDS OF SAPPHIRE',
    name: '黑藍寶石餅乾', img: '黑藍寶石餅乾.png',
    persona: '優雅戲精派', accent: '#7c3aed', glow: 'rgba(124, 58, 237, 0.5)',
    pos: '中排・支援', topping: '🟣 紫・巧克力（減冷卻）', partner: '黑影牛奶餅乾',
    tags: ['#情報大師', '#紳士毒舌', '#掌控話題'],
    oracle: '掌握資訊就掌握了主導權！你出色的表達力與觀察力，今天特別適合拿來說服別人或提案。',
    reversed: '逆位提醒：八卦聽聽笑笑就好，別讓流言影響了你對人的真實判斷！',
    playstyle: '毒屬性強力輔助兼公會戰好手，塞滿紫色冷卻配料能大幅拉高全隊毒傷爆發。',
    lucky: '藍寶石紫・分享一個有趣的冷知識給朋友'
  },
  {
    id: 'star_13', group: 'star', numeral: '✦ 聖杯', arcanaZh: '純白誓約', arcanaEn: 'CUPS OF WEDDING',
    name: '婚禮蛋糕餅乾', img: '婚禮蛋糕餅乾.png',
    persona: '完美儀式派', accent: '#fbcfe8', glow: 'rgba(251, 207, 232, 0.5)',
    pos: '中排・魔法', topping: '🟣 紫・巧克力（減冷卻）', partner: '黑森林蛋糕餅乾',
    tags: ['#儀式感滿分', '#細心規劃師', '#幸福製造機'],
    oracle: '把平凡日子過得像慶典一樣閃亮吧！一點點用心的儀式感，就能讓今天變成難忘的好日子。',
    reversed: '逆位提醒：別為了追求 100 分完美而累壞自己，80 分的快樂同樣很珍貴！',
    playstyle: '能強化召喚物與搭檔黑森林蛋糕的優雅法師，裝冷卻配料讓祝福常駐全場。',
    lucky: '香檳粉白・替今天安排一個小小慶祝儀式'
  },
  {
    id: 'star_14', group: 'star', numeral: '✦ 權杖', arcanaZh: '櫻桃新娘', arcanaEn: 'WANDS OF FOREST',
    name: '黑森林蛋糕餅乾', img: '黑森林蛋糕餅乾.png',
    persona: '深情執著派', accent: '#9f1239', glow: 'rgba(159, 18, 57, 0.5)',
    pos: '前排・突擊', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '婚禮蛋糕餅乾',
    tags: ['#暗黑浪漫', '#變身巨型蛋糕', '#一往情深'],
    oracle: '全心投入的執著能爆發出驚人能量！當你鎖定心之所向，連命運都會為你的熱情讓路。',
    reversed: '逆位提醒：別對結果抓得太緊，適度留白反而能收穫意料之外的美好！',
    playstyle: '會華麗變身為巨大蛋糕怪物席捲戰場，配婚禮蛋糕餅乾能觸發雙倍威力！',
    lucky: '黑櫻桃紅・聽一首戲劇感十足的華麗樂曲'
  },
  {
    id: 'star_15', group: 'star', numeral: '✦ 聖杯', arcanaZh: '透鏡鏡面', arcanaEn: 'CUPS OF AGAR',
    name: '洋菜餅乾', img: '洋菜餅乾.png',
    persona: '百變模仿派', accent: '#94a3b8', glow: 'rgba(148, 163, 184, 0.45)',
    pos: '中排・奇襲', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '火精靈餅乾',
    tags: ['#百變吸收', '#安靜觀察者', '#潛力無限'],
    oracle: '你擁有驚人的學習與適應力！像清澈的洋菜一樣吸收周遭最棒的養分，很快就能驚豔眾人。',
    reversed: '逆位提醒：學習別人優點的同時，也別忘了保留自己最獨一無二的色彩！',
    playstyle: '能模仿傳奇元素之力的有趣奇襲角，搭覆盆莓配料配合元素隊伍玩出花樣！',
    lucky: '水晶透明・向一位佩服的人偷學一個小技巧'
  },
  {
    id: 'star_16', group: 'star', numeral: '✦ 聖杯', arcanaZh: '金翼蝶舞', arcanaEn: 'CUPS OF BUTTERFLY',
    name: '糖蝶餅乾', img: '糖蝶餅乾.png',
    persona: '優雅夢幻派', accent: '#fcd34d', glow: 'rgba(252, 211, 77, 0.5)',
    pos: '後排・支援', topping: '🟣 紫・巧克力（減冷卻）', partner: '永恆糖餅乾',
    tags: ['#華麗蝶翼', '#輕盈靈動', '#追光者'],
    oracle: '破繭之後便是萬丈晴空！展開翅膀大膽飛往想去的地方，你的優雅會吸引所有美好目光。',
    reversed: '逆位提醒：別害怕短暫的迷航，每一次拍動翅膀都在讓你變得更有力量！',
    playstyle: '提供強力爆擊與治療增益的華麗輔助，裝紫色冷卻配料能替隊伍穩穩加速輸出。',
    lucky: '鎏金暖黃・抬頭看看天空或黃昏雲彩'
  },
  {
    id: 'star_17', group: 'star', numeral: '✦ 寶劍', arcanaZh: '浪花劍士', arcanaEn: 'SWORDS OF SODA',
    name: '奶油蘇打餅乾', img: '奶油蘇打餅乾.png',
    persona: '清爽優等生', accent: '#0ea5e9', glow: 'rgba(14, 165, 233, 0.48)',
    pos: '前排・突擊', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '氣泡水餅乾',
    tags: ['#清爽冒泡', '#認真模範生', '#水刃斬擊'],
    oracle: '清爽俐落的行動力會幫你掃清所有煩悶！保持這股像蘇打汽水一樣的活力，一切都會順順利利。',
    reversed: '逆位提醒：偶爾考卷不用滿分也沒關係，放鬆一下更能發揮真正實力！',
    playstyle: '爽快的水屬性突擊劍士，裝覆盆莓攻擊配料，出招流暢手感超讚！',
    lucky: '蘇打天藍・來一杯冰涼氣泡水提振精神'
  },
  {
    id: 'star_18', group: 'star', numeral: '✦ 星幣', arcanaZh: '軟綿幸運兔', arcanaEn: 'COINS OF BUNNY',
    name: '棉花糖兔餅乾', img: '棉花糖兔餅乾.png',
    persona: '軟萌甜心派', accent: '#f9a8d4', glow: 'rgba(249, 168, 212, 0.5)',
    pos: '後排・支援（特殊）', topping: '🟣 紫・巧克力（減冷卻）', partner: '鮮奶油貂餅乾',
    tags: ['#軟綿綿治癒', '#元氣兔兔', '#幸運加成'],
    oracle: '可愛就是最強的幸運護身符！今天會發生讓你忍不住微笑的小驚喜，開心接住這份甜意吧！',
    reversed: '逆位提醒：覺得累的時候就窩進軟軟的棉被裡充個電再出發！',
    playstyle: '超可愛的特殊級輔助，全塞紫色冷卻配料能持續為全隊送上護盾與增益。',
    lucky: '棉花糖粉藍・買一樣圓圓軟軟的小點心'
  },
  {
    id: 'star_19', group: 'star', numeral: '✦ 審判星', arcanaZh: '命運使徒', arcanaEn: 'ARCANUM OF FATE',
    name: '麵團爾', img: '麵團爾.png',
    persona: '神秘哲學派', accent: '#cbd5e1', glow: 'rgba(203, 213, 225, 0.48)',
    pos: '後排・恢復（超級稀有+）', topping: '🟣 紫・巧克力（減冷卻）', partner: '氣泡水餅乾',
    tags: ['#莊嚴聖潔', '#命運引導者', '#超然氣場'],
    oracle: '看似偶然的相遇其實早有伏筆。懷著敬畏與開放的心迎接新機遇，命運正在為你開啟新門扉。',
    reversed: '逆位提醒：不用執著於尋找標準答案，有時體驗過程本身就是最棒的解答！',
    playstyle: '神聖氣場十足的強勢恢復型角色，搭紫色冷卻配料能穩穩支撐全隊血線。',
    lucky: '聖潔銀白・靜心寫下今天最感謝的一件事'
  },
  {
    id: 'star_20', group: 'star', numeral: '✦ 聖杯', arcanaZh: '清泉聖詠', arcanaEn: 'CUPS OF SELTZER',
    name: '氣泡水餅乾', img: '氣泡水餅乾.png',
    persona: '清澄溫柔派', accent: '#7dd3fc', glow: 'rgba(125, 211, 252, 0.48)',
    pos: '後排・支援', topping: '🟣 紫・巧克力（減冷卻）', partner: '薄荷醇餅乾',
    tags: ['#透明純淨', '#溫柔細膩', '#水波守護'],
    oracle: '清澈的心境能映照出最真實的美好。把雜念輕輕放開，今天會有令人舒心的好消息傳來！',
    reversed: '逆位提醒：不必為了迎合大家而壓抑自己，適度冒出小氣泡表達想法吧！',
    playstyle: '水屬性隊伍的溫柔支援手，裝備紫色冷卻配料替隊友源源不絕補充續航與護盾。',
    lucky: '清泉水藍・多喝溫水或冰水讓身體輕盈起來'
  },
  {
    id: 'star_21', group: 'star', numeral: '✦ 寶劍', arcanaZh: '冷冽薄荷', arcanaEn: 'SWORDS OF MENTHOL',
    name: '薄荷醇餅乾', img: '薄荷醇餅乾.png',
    persona: '理性學霸派', accent: '#2dd4bf', glow: 'rgba(45, 212, 191, 0.48)',
    pos: '中排・射擊', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '氣泡水餅乾',
    tags: ['#思路超清晰', '#高冷眼鏡控', '#精準分析'],
    oracle: '冷靜分析是你今天的致勝關鍵！把複雜的問題拆成小步驟，你會發現一切比想像中容易解決。',
    reversed: '逆位提醒：偶爾放下邏輯計算，跟著直覺走一次也會有意想不到的樂趣！',
    playstyle: '精準俐落的水系射擊輸出，塞滿紅色覆盆莓攻擊配料可打出漂亮持續傷害。',
    lucky: '薄荷青・用條列式整理一下手邊待辦事項'
  },
  {
    id: 'star_22', group: 'star', numeral: '✦ 星幣', arcanaZh: '雙尾發明家', arcanaEn: 'COINS OF TAILS',
    name: '塔爾斯餅乾', img: '塔爾斯餅乾.png',
    persona: '聰明神隊友', accent: '#f59e0b', glow: 'rgba(245, 158, 11, 0.48)',
    pos: '前排・奇襲', topping: '🟣 紫・巧克力（減冷卻）', partner: '索尼克餅乾',
    tags: ['#天才技師', '#最佳拍檔', '#可靠腦力'],
    oracle: '動動腦筋就能找到超聰明的捷徑！善用工具與團隊合作，你能用一半力氣完成雙倍成果。',
    reversed: '逆位提醒：別總把光環讓給別人，今天也大方向大家展示你的好點子吧！',
    playstyle: '經典聯動夥伴，能與索尼克並肩作戰並替隊友上護盾，收藏價值滿分！',
    lucky: '蜂蜜橘黃・試著用新工具或快捷鍵提升效率'
  },
  {
    id: 'star_23', group: 'star', numeral: '✦ 寶劍', arcanaZh: '黑曜實驗體', arcanaEn: 'SWORDS OF MOLD',
    name: '霉變麵團餅乾', img: '霉變麵團餅乾.png',
    persona: '硬派忠衛派', accent: '#64748b', glow: 'rgba(100, 116, 139, 0.5)',
    pos: '前排・突擊', topping: '🟤 棕・杏仁（減傷）', partner: '暗黑魔女餅乾',
    tags: ['#銅牆鐵壁', '#硬派護衛', '#寶石暴走'],
    oracle: '再堅硬的考驗也壓不垮你的骨氣！咬牙撐過眼前的壓力關卡，接下來便是勢如破竹的逆襲。',
    reversed: '逆位提醒：硬扛之前先確認自己體力條夠不夠，記得適時補充能量！',
    playstyle: '暗黑魔女陣營的硬派突擊前排，進入暴走狀態後普攻極強，配杏仁減傷最穩。',
    lucky: '黑曜岩灰・做一組伸展或運動釋放壓力'
  },
  {
    id: 'star_24', group: 'star', numeral: '✦ 權杖', arcanaZh: '紫毒念力', arcanaEn: 'WANDS OF VENOM',
    name: '猛毒麵團餅乾', img: '猛毒麵團餅乾.webp',
    persona: '酷炫反骨派', accent: '#a855f7', glow: 'rgba(168, 85, 247, 0.55)',
    pos: '後排・爆破', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '暗黑魔女餅乾',
    tags: ['#念力毒液', '#暗黑潮系', '#引爆全場'],
    oracle: '與眾不同的鋒芒不需要刻意隱藏！用你的個性與實力說話，反骨魅力反而讓人印象超深刻。',
    reversed: '逆位提醒：帶刺的保護色有時會嚇跑想靠近你的好朋友，偶爾展露柔軟也不錯喔！',
    playstyle: '後排毒液爆破輸出，能賦予敵人「猛毒扭曲」並與暗黑魔女聯動爆發！',
    lucky: '霓虹紫・換上一首節奏感超強的酷炫音樂'
  },
  {
    id: 'star_25', group: 'star', numeral: '✦ 聖杯', arcanaZh: '迷幻孢子', arcanaEn: 'CUPS OF SPORE',
    name: '毛菌麵團餅乾', img: '毛菌麵團餅乾.png',
    persona: '軟萌怪奇派', accent: '#2dd4bf', glow: 'rgba(45, 212, 191, 0.48)',
    pos: '中排・支援', topping: '🟣 紫・巧克力（減冷卻）', partner: '猛毒麵團餅乾',
    tags: ['#呆萌奇趣', '#孢子魔法', '#意想不到'],
    oracle: '腦中冒出的奇妙小點子千萬別急著否定！看似怪奇的靈感，往往藏著最令人驚喜的創意寶藏。',
    reversed: '逆位提醒：發呆放空也是大腦整理靈感的方式，不用對放空感到罪惡！',
    playstyle: '可愛又神秘的孢子支援角，搭紫色冷卻配料能頻繁灑出毛菌孢子干擾敵陣。',
    lucky: '螢光薄荷綠・隨手塗鴉或記下一個奇特念頭'
  },

  // ==================== 11 張聯動限定隱藏牌 (COLLAB ARCANA) ====================
  {
    id: 'collab_01', group: 'collab', numeral: '★ 聯動', arcanaZh: '星光主唱', arcanaEn: 'HUNTR/X · RUMI',
    name: '魯米餅乾(Rumi)', img: '魯米餅乾(Rumi).png',
    persona: '閃耀舞台派', accent: '#8b5cf6', glow: 'rgba(139, 92, 246, 0.55)',
    pos: '前排・奇襲（聯動特殊）', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '米拉餅乾(Mira)',
    tags: ['#用歌聲擊倒惡魔', '#C位氣場', '#帥氣主唱'],
    oracle: '燈光已經為你打亮！自信展現你的才華與聲音，今天你就是全場最耀眼的絕對主角！',
    reversed: '逆位提醒：完美主義背後不必獨自承擔壓力，信任並肩作戰的夥伴吧！',
    playstyle: 'HUNTR/X 帥氣主唱！近戰光刃高速斬擊，搭紅色覆盆莓打出華麗舞台連招！',
    lucky: '星光霓虹紫・大聲唱出或播放你的本命神曲'
  },
  {
    id: 'collab_02', group: 'collab', numeral: '★ 聯動', arcanaZh: '靈動饒舌', arcanaEn: 'HUNTR/X · ZOEY',
    name: '佐伊餅乾(Zoey)', img: '佐伊餅乾(Zoey).png',
    persona: '天生反差派', accent: '#06b6d4', glow: 'rgba(6, 182, 212, 0.5)',
    pos: '後排・射擊（聯動特殊）', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '魯米餅乾(Rumi)',
    tags: ['#我天生就是這樣', '#元氣Rapper', '#點子製造機'],
    oracle: '不必迎合別人的模板，你天生自帶最迷人的節奏！大方做自己，快樂的能量會席捲全場。',
    reversed: '逆位提醒：偶爾覺得自己格格不入時，記得那正是你無可取代的特色！',
    playstyle: '遠距離高速射擊輸出，搭配覆盆莓攻擊配料在後排俐落點殺目標！',
    lucky: '電光青藍・用最自在的風格度過今天'
  },
  {
    id: 'collab_03', group: 'collab', numeral: '★ 聯動', arcanaZh: '烈焰主舞', arcanaEn: 'HUNTR/X · MIRA',
    name: '米拉餅乾(Mira)', img: '米拉餅乾(Mira).png',
    persona: '酷颯直爽派', accent: '#ec4899', glow: 'rgba(236, 72, 153, 0.55)',
    pos: '前排・突擊（聯動特殊）', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '佐伊餅乾(Zoey)',
    tags: ['#酷颯直球', '#長刀破陣', '#外冷內護短'],
    oracle: '乾脆俐落的魄力無人能敵！面對猶豫不決的難題，照著你的直覺一刀切開局面就對了！',
    reversed: '逆位提醒：語氣犀利時加一點點微笑，大家更會感受到你其實超暖心！',
    playstyle: '前排高壓突擊戰士，兼具爆發與破陣能力，裝攻擊＋減傷副詞條最帥氣！',
    lucky: '桃紅霓虹・果斷拒絕一件你不想做的事'
  },
  {
    id: 'collab_04', group: 'collab', numeral: '★ 聯動', arcanaZh: '粉紅泡泡魔女', arcanaEn: 'WICKED · GLINDA',
    name: '格琳達餅乾', img: '格琳達餅乾.png',
    persona: '人氣甜心派', accent: '#f472b6', glow: 'rgba(244, 114, 182, 0.52)',
    pos: '後排・支援（Wicked聯動）', topping: '🟣 紫・巧克力（減冷卻）', partner: '艾法芭餅乾',
    tags: ['#人氣焦點', '#粉紅魔法', '#閃亮樂天'],
    oracle: '人見人愛的親和力是你的秘密魔法！今天人際運超級旺，笑著向世界揮手就能收穫滿滿善意！',
    reversed: '逆位提醒：比起大家眼中的光鮮亮麗，傾聽真心好友的想法會讓你更幸福！',
    playstyle: 'Wicked 聯動人氣魔女，泡泡魔法替全隊帶來閃亮祝福，裝紫色冷卻配料最合適。',
    lucky: '泡泡糖粉・對鏡子給自己一個燦爛微笑'
  },
  {
    id: 'collab_05', group: 'collab', numeral: '★ 聯動', arcanaZh: '翡翠飛天魔女', arcanaEn: 'WICKED · ELPHABA',
    name: '艾法芭餅乾', img: '艾法芭餅乾.png',
    persona: '獨立破框派', accent: '#22c55e', glow: 'rgba(34, 197, 94, 0.52)',
    pos: '中排・魔法（Wicked聯動）', topping: '🔴 紅・覆盆莓（加攻擊）', partner: '格琳達餅乾',
    tags: ['#逆風翱翔', '#不畏眼光', '#強大內心'],
    oracle: '勇敢掙脫重力往上飛吧！即使選擇了一條與眾不同的道路，你的才華終將讓全世界仰望。',
    reversed: '逆位提醒：不需要總是獨自對抗全世界，允許真心的夥伴陪你一起飛！',
    playstyle: 'Wicked 聯動翡翠法師，施放強力魔法橫掃敵人，裝覆盆莓攻擊配料爆發驚人！',
    lucky: '翡翠祖母綠・堅持一個你深信不疑的好選擇'
  },
  {
    id: 'collab_06', group: 'collab', numeral: '★ 宮廷', arcanaZh: '驚鴻熹貴妃', arcanaEn: 'EMPRESS · ZHEN HUAN',
    name: '甄嬛餅乾', img: '甄嬛餅乾.png',
    persona: '蕙質蘭心派', accent: '#c084fc', glow: 'rgba(192, 132, 252, 0.5)',
    pos: '後排・支援（陸服聯動）', topping: '🟣 紫・巧克力（減冷卻）', partner: '沈眉莊餅乾',
    tags: ['#驚鴻一舞', '#才貌雙全', '#越挫越勇'],
    oracle: '逆風翻盤、步步生蓮！你的聰慧與韌性會帶你化解所有明槍暗箭，迎來最風光的榮耀時刻。',
    reversed: '逆位提醒：保持優雅從容的同時，也別忘了守護內心最純粹的自己！',
    playstyle: '驚鴻舞兼具全體補血、減傷與魅惑沉默敵方主力，裝滿紫色冷卻配料超強！',
    lucky: '藕荷淡紫・用高情商化解今天的小尷尬'
  },
  {
    id: 'collab_07', group: 'collab', numeral: '★ 宮廷', arcanaZh: '紫禁天子', arcanaEn: 'EMPRESS · EMPEROR',
    name: '皇上餅乾', img: '皇上餅乾.png',
    persona: '統御大局派', accent: '#eab308', glow: 'rgba(234, 179, 8, 0.5)',
    pos: '王國嘉賓（陸服聯動）', topping: '👑 專屬收藏・王國巡遊', partner: '甄嬛餅乾',
    tags: ['#運籌帷幄', '#一錘定音', '#大局觀'],
    oracle: '居高望遠便能看清全局！今天適合站在更高的視野規劃未來，做決定時拿出你的果斷魄力。',
    reversed: '逆位提醒：多疑容易錯過真心人，偶爾多給身邊夥伴一份信任吧！',
    playstyle: '後宮甄嬛傳聯動嘉賓餅乾，放在王國裡巡遊互動充滿趣味彩蛋台詞！',
    lucky: '御用明黃・做一個籌劃已久的重要決定'
  },
  {
    id: 'collab_08', group: 'collab', numeral: '★ 宮廷', arcanaZh: '傾城華妃', arcanaEn: 'EMPRESS · CONSORT HUA',
    name: '華妃餅乾', img: '華妃餅乾.png',
    persona: '明豔霸氣派', accent: '#f43f5e', glow: 'rgba(244, 63, 94, 0.52)',
    pos: '王國嘉賓（陸服聯動）', topping: '👑 專屬收藏・歡宜香韻', partner: '皇上餅乾',
    tags: ['#明豔張揚', '#絕不委屈自己', '#女王氣場'],
    oracle: '絕不委屈自己就是最棒的底氣！今天你的氣場無人能擋，想要的東西就大方去爭取！',
    reversed: '逆位提醒：傲嬌的時候別太嘴硬，對在意的人說句軟話反而更討喜喔！',
    playstyle: '經典聯動嘉賓角色，華麗點翠旗頭與經典傲嬌台詞，王國擺飾超吸睛！',
    lucky: '胭脂緋紅・大膽誇讚自己今天狀態超棒'
  },
  {
    id: 'collab_09', group: 'collab', numeral: '★ 宮廷', arcanaZh: '氣節惠妃', arcanaEn: 'EMPRESS · MEIZHUANG',
    name: '沈眉莊餅乾', img: '沈眉莊餅乾.png',
    persona: '端莊知性派', accent: '#818cf8', glow: 'rgba(129, 140, 248, 0.48)',
    pos: '王國嘉賓（陸服聯動）', topping: '👑 專屬收藏・寧折不彎', partner: '甄嬛餅乾',
    tags: ['#端莊大氣', '#最佳閨蜜', '#自有風骨'],
    oracle: '寧可枝頭抱香死，不曾吹落北風中。你優雅的格調與真誠友誼，會吸引最懂你的知音！',
    reversed: '逆位提醒：偶爾放下端莊包袱大笑一場，生活會變得更輕鬆可愛！',
    playstyle: '溫婉大氣的聯動嘉賓角色，最適合與甄嬛餅乾一起佈置在王國庭園中！',
    lucky: '丁香淡紫・約最要好的知心好友聊聊天'
  },
  {
    id: 'collab_10', group: 'collab', numeral: '★ 宮廷', arcanaZh: '冰弦調香', arcanaEn: 'EMPRESS · LINGRONG',
    name: '安陵容餅乾', img: '安陵容餅乾.png',
    persona: '細膩巧手派', accent: '#d946ef', glow: 'rgba(217, 70, 239, 0.48)',
    pos: '王國嘉賓（陸服聯動）', topping: '👑 專屬收藏・巧手制香', partner: '甄嬛餅乾',
    tags: ['#細節控', '#才藝滿分', '#敏感細膩'],
    oracle: '你在細節上的巧思與專長是獨一無二的寶藏！好好肯定自己的才華，不必總是拿自己跟別人比較。',
    reversed: '逆位提醒：別過度解讀別人的無心之言，你本身就非常值得被珍惜！',
    playstyle: '身懷調香與刺繡絕技的精緻聯動嘉賓，在王國裡靜靜漫步充滿古典韻味。',
    lucky: '海棠粉紫・挑一款讓自己放鬆的香氛或護手霜'
  },
  {
    id: 'collab_11', group: 'collab', numeral: '★ 宮廷', arcanaZh: '馴馬孤傲', arcanaEn: 'EMPRESS · LANYI',
    name: '葉瀾依餅乾', img: '葉瀾依餅乾.png',
    persona: '颯爽自由派', accent: '#14b8a6', glow: 'rgba(20, 184, 166, 0.5)',
    pos: '王國嘉賓（陸服聯動）', topping: '👑 專屬收藏・青碧颯影', partner: '甄嬛餅乾',
    tags: ['#敢愛敢恨', '#不受拘束', '#冷豔帥氣'],
    oracle: '忠於自我、不受世俗擺布的靈魂最迷人！今天照著自己的步調瀟灑前行，別管旁人碎語。',
    reversed: '逆位提醒：雖然獨來獨往很帥，但對真心待你的人不妨多露出一絲笑意！',
    playstyle: '身披碧青披風的颯爽聯動嘉賓，是後宮聯動中最具俠氣的帥氣角色！',
    lucky: '孔雀青・去吹吹風享受屬於自己的自由時光'
  }
];

// 4 題命運塔羅問答（計算 4D 靈魂向量：[action行動, empathy溫柔, chaos奇想, majesty霸氣]）
const TAROT_QUESTIONS = [
  {
    q: 'Q1. 星夜下，一扇閃著金光的餅乾王國大門在你眼前緩緩敞開，你的第一步是？',
    options: [
      { label: 'A', text: '二話不說推門衝進去，邊奔跑邊迎接未知的冒險！', add: [10, 4, 7, 6] },
      { label: 'B', text: '先回頭確認身邊夥伴是否安好，牽著大家一起踏入。', add: [4, 10, 3, 6] },
      { label: 'C', text: '站在門檻冷靜觀察門上的符文與局勢，掌握主導權再出發。', add: [7, 4, 3, 10] },
      { label: 'D', text: '笑著往門縫裡丟顆小魔術糖，看看會觸發什麼好玩機關！', add: [6, 4, 10, 7] }
    ]
  },
  {
    q: 'Q2. 占卜桌上浮現四件閃耀的命運聖物，你的直覺會先伸手觸碰哪一樣？',
    options: [
      { label: 'A', text: '⚔️ 燃燒著金色火焰的王者聖劍與盾牌', add: [9, 4, 3, 10] },
      { label: 'B', text: '🔮 映照出奇幻幻象與無限可能的星空魔鏡', add: [5, 5, 10, 6] },
      { label: 'C', text: '🕯️ 散發香草甜香、能治癒傷痛的暖光提燈', add: [3, 10, 4, 5] },
      { label: 'D', text: '🍃 隨風輕響、彷彿能聽見千年智慧的翡翠樹葉', add: [5, 8, 5, 8] }
    ]
  },
  {
    q: 'Q3. 在熱鬧的王國星空祭典上，朋友眼中的你通常扮演什麼靈魂角色？',
    options: [
      { label: 'A', text: '自帶聚光燈的主角，總能果斷帶隊衝出精彩高潮！', add: [9, 6, 5, 10] },
      { label: 'B', text: '氣氛製造機兼鬼點子王，有你在就絕不會無聊！', add: [7, 5, 10, 6] },
      { label: 'C', text: '細心又溫柔的療癒靠山，總能察覺別人的小情緒。', add: [3, 10, 5, 4] },
      { label: 'D', text: '在靜謐角落獨具氣場的智者，一開口就能切中要害。', add: [4, 5, 5, 9] }
    ]
  },
  {
    q: 'Q4. 如果魔女將一顆命運配料嵌入你的塔羅牌，你最渴望獲得哪種祝福？',
    options: [
      { label: 'A', text: '🔴 紅・覆盆莓：無人能敵的鋒芒與耀眼突破力', add: [10, 4, 6, 9] },
      { label: 'B', text: '🟣 紫・巧克力：源源不絕的靈感與優雅掌控節奏', add: [5, 7, 9, 6] },
      { label: 'C', text: '🟤 棕・杏仁：堅不可摧的內心，守護所有珍視的一切', add: [6, 9, 2, 8] }
    ]
  }
];
