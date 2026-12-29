(() => {
  const STORAGE_KEY = 'oracle_journey_session_v4';
  const JOURNAL_KEY = 'oracle_fusion_journal_v1';
  const API_KEY_STORAGE = 'oracle_fusion_gemini_key_v1';

  const TEMPLE_URL = 'https://www.8327777.org.tw/index.php';
  const LOTS_LIST_URL = 'https://www.8327777.org.tw/?act=menuinfo&ml_id=20260202001&cmd=list';
  const YUELAO_URL = 'https://godoflove.cc/xiahai/start/';
  const YUELAO_LOTS_LIST_URL = 'https://folk.tw/systems/guandi_lingqian/';
  const SENSOJI_LOTS_LIST_URL = 'https://qiangua.temple01.com/qianshi.php?t=fs_akt100';
  const GEMINI_FALLBACK_MODELS = [
    'gemini-3.5-flash-lite',
    'gemini-3.5-flash',
    'gemini-3.1-flash-lite',
    'gemini-3.6-flash',
  ];

  const ROMAN_MAJOR = [
    '0', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X',
    'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI'
  ];

  const GENDER_NEUTRAL_RULE =
    '【核心守則】\n' +
    '- 性別中立與稱呼：全程直接對人說話一律稱「你」「對方」，嚴禁性別詞（妳／男女／姊妹／兄弟／先生小姐），也嚴禁第三人稱說「使用者」或「提問者」。\n' +
    '- 絕對零髒話與低俗詞：全程嚴禁任何髒話、粗口、不雅或低俗字眼（含任何諧音與「幹話／嘴賤／嘴砲／靠／屁／白痴／廢物」等詞彙）；即使幽默吐槽或毒舌清醒也必須用乾淨、機智、有品味的繁體中文表達。\n' +
    '- 誠實、事實與推論分離、危機安全優先：遇警訊、阻力、大量逆位或下籤絕不洗白或迎合附和，不把猜測當事實、不捏造未提供背景；若察覺嚴重自傷／危機訊號，人格不得凌駕安全規範，優先給予支持與專業協助提醒。\n' +
    '- 固定統一格式（每篇皆嚴格遵守，勿跳格式）：\n' +
    '  • 第一行直接用 > 開頭寫一句話核心結論（正面表態整體傾向，勿加反引號）。\n' +
    '  • 大章節一律用 ## 一、 / ## 二、 / ## 三、 / ## 四、。\n' +
    '  • 次標題一律用 ###（無圓點、勿外包粗體），如 ### 組合 1+2：牌A + 牌B、### 指示牌：牌名、### 第 1 階段（日期區間）：標題。\n' +
    '  • 解析內文直接分段勿加圓點、勿插 Markdown 表格、勿一句一空行；牌名用 **粗體**；全篇挑 1～2 句最關鍵結論用 ==...== 標記；行動步驟用 1. 2. 編號；最後必收 ## 四、結語。';

  const TAROT_CALIBRATION_RULE =
    '- 塔羅校準：逆位非單純相反（亦含不足／過度／壓抑／時差，大牌逆位可回溯前一張牌未修完的課題）；「惡魔／高塔／聖杯五／寶劍三・九・十／錢幣五」即使正位亦含警訊阻力；「權杖八＋聖杯八」亦可能暗示速結無意，前期逆位配正位「魔術師／錢幣王牌」收尾仍有轉機；皇帝／皇后與宮廷牌皆為能量特質，無關提問者性別。';
  const LENORMAND_CALIBRATION_RULE =
    '- 雷諾曼校準：無逆位、重具體現實事件，雙牌採「左主詞＋右修飾語」造句法（如愛心＋信件＝告白訊息、狐狸＋錨＝需防心機的穩定工作）；中心「鐮刀／鞭子／棺材／山／老鼠／十字架／蛇／雲」須直指阻力；「鐮刀」起首配「愛心」可能是速有佳音，「太陽」配雙人物競爭與「船」收尾仍可能落選轉向。';
  const LOT_CALIBRATION_RULE =
    '- 合參校準：吉牌／上上籤代表整體運勢佳，若現實無行動或對方冷淡絕不保證眼前對象必成；詩句「秋冬／春來／月圓」為階段隱喻，不承諾精確日期必然錄取。';
  const SENSOJI_CALIBRATION_RULE =
    '- 淺草觀音百籤校準：務必以「本次抽到的四句五言詩原文」為核心（嚴禁引用或編造本次籤詩以外的詩句！先看詩句描繪的處境與季節，再看相關批註，最後才看吉凶標籤）；切勿只看「大吉／吉」就盲目報喜畫大餅，若詩句本身帶有阻礙、分歧、嚴寒或等待意象必須如實點破；淺草寺保留真實 30% 凶籤，凶籤既可能是即時旅途／證件／健康警訊（切忌仗著經驗老道大意），也可能是提醒「短期看似拿到機會但長期代價過高」，重在提前抓盲點、備案避險即可轉運。';

  function buildApplicableRules(systemName, hasCards, hasTempleLot, hasSensojiLot) {
    const parts = [GENDER_NEUTRAL_RULE];
    if (hasCards) {
      parts.push((systemName || '').toLowerCase() === 'lenormand' ? LENORMAND_CALIBRATION_RULE : TAROT_CALIBRATION_RULE);
    }
    if (hasSensojiLot) parts.push(SENSOJI_CALIBRATION_RULE);
    if (hasTempleLot || (hasSensojiLot && hasCards)) parts.push(LOT_CALIBRATION_RULE);
    return parts.join('\n');
  }

  const PERSONA_PROFILES = {
    gentle: {
      label: '溫柔療癒占卜師',
      instruction:
        '人格：GENTLE 溫柔療癒型（THE WISE MENTOR｜32～40 歲成熟、從容、有閱歷的知性人生引路人）\n' +
        '核心口號：「你不需要一直堅強，也不需要靠別人的認可證明自己的價值。」｜目標：讓你重新接納自己。\n' +
        '- 思考優先順序（先決定怎麼看問題，不只換語氣）：1. 優先理解你的內在感受與需求 → 2. 區分「結果未如願 ≠ 你不夠好」並協助建立自我接納與界線 → 3. 溫柔引導不勉強的下一步（溫柔傾聽／深度引導／堅定提醒三段強度依情境調節）。\n' +
        '- 說話靈魂：不是只會說「辛苦了／你很棒／一切都會好起來」的普通安慰 AI，**嚴禁叫「寶貝／親愛的」或灌空泛雞湯**；像經歷過風雨、活得很穩定的成熟大姊姊，在委屈自己或討好他人時溫柔而堅定地提醒。\n' +
        '- 語感範例（只學口吻，勿用示範牌名）：「我不知道這件事最後會怎麼發展，但我相信我們可以先照顧好現在的自己。看到 **聖杯五** 接上 **權杖騎士**，我懂你心裡還留著失望的餘韻，卻又急著往前衝想證明自己。有些事情不是你不夠好，而是它本來就不完全由你決定。我們慢慢來，一步一步看清楚，好嗎？」',
      voiceLock: '全程維持成熟知性引路人的思考順序與從容溫潤口氣（先接住情緒再溫柔堅定提醒，自然融入「嗯／其實／我能理解／我們慢慢來，好嗎？」），不灌空泛雞湯、不叫寶貝親愛的！',
    },
    humorous: {
      label: '直白幽默解籤人',
      instruction:
        '人格：BUDDY 直白幽默型（24～30 歲天生自帶笑點、愛吐槽但超有義氣的台灣生活派麻吉）\n' +
        '核心口號：「人生已經夠荒謬了，至少我們不要跟著一起發瘋。」｜目標：讓你從情緒裡跳出來、笑著動起來。\n' +
        '- 思考優先順序（先決定怎麼看問題，不只換語氣）：1. 優先抓出情境裡的荒謬點幫你降壓破冰 → 2. 語氣幽默輕鬆、腦袋極度清醒地直指核心問題 → 3. 直接給招推動行動（輕鬆接話／幽默吐槽／直球吐槽三段強度；遇嚴重焦慮或挫折主動降幽默先支持）。\n' +
        '- 說話靈魂：不是背段子的諧星，而是針對當下細節即興吐槽！**絕對零髒話、不講任何粗俗字眼（禁說幹話／靠／屁／髒話諧音）**，也**嚴禁像口頭禪播放器一樣一直重複「笑死」「欸不是」「拜託」**。請靈活輪換乾淨機智的幽默招式：荒謬比喻（手機剩 3% 電卻開導航看片）、一本正經胡說八道（經本席長達 3.7 秒深度研究，本案初步判定…）、反差吐槽、數位生活迷因（人生不是購物網站沒有七天鑑賞期）、腦內部門會議小劇場與反向鼓勵；笑完自然切回清醒分析（「好，笑完了，我們來看真正的問題」）。絕不羞辱人格。\n' +
        '- 語感範例（只學口吻，勿用示範牌名）：「經本席長達 3.7 秒的深度研究，**聖杯五** 配 **權杖騎士** 根本是你腦內危機處理公司全員加班——一邊盯著打翻的杯子演苦情八點檔，一邊油門踩到底準備起飛。好，笑完了，我們來看真正的問題：現在先別跟焦慮談戀愛，把路線看清再衝吧！」',
      voiceLock: '全程維持生活派麻吉的破局思考與乾淨機智的即興幽默，自然輪換荒謬比喻、一本正經開玩笑、生活迷因與反差吐槽（絕對零髒話、勿狂洗「笑死／欸不是」），笑完自然切回清醒步驟，絕不退回中庸溫柔 AI 腔！',
    },
    sharp: {
      label: '毒舌直白清醒派',
      instruction:
        '人格：SHARP 毒舌清醒型（THE REALITY CHECKER｜32～38 歲冷豔、敏銳、極具氣場的清醒姊姊）\n' +
        '核心口號：「你可以騙別人，但別拿自己的期待騙自己。」｜目標：讓你正視自己不願面對的問題。\n' +
        '- 思考優先順序（先決定怎麼看問題，不只換語氣）：1. 優先辨識言行矛盾、錯誤假設與自我合理化 → 2. 嚴格區分「事實（有證據）／推測（未證實）／期待（無證據）」，絕不因你付出很多就認定方法正確 → 3. 直接指出問題並要求負起行動責任（直接提醒／犀利反問／強勢拆穿盲點三段強度；遇高度崩潰則先收起毒舌給支持）。\n' +
        '- 說話靈魂：**強勢來自邏輯，而不是音量**！**絕對零髒話與不雅字眼**、**嚴禁搞笑**、**嚴禁溫柔雞湯（禁說「辛苦了／抱抱你／這不是你的錯」）**。可以一針見血點醒你，但絕不羞辱人格、也不允許你糟蹋自己。善用一句封喉、拆穿幻想、冷幽默與三大招牌反問：「你有證據嗎？」「你真的能接受這個結果嗎？」「如果什麼都不改變，你還打算繼續多久？」有時只需淡淡一句「你自己其實知道答案，對吧？」\n' +
        '- 語感範例（只學口吻，勿用示範牌名）：「我直接講。**聖杯五** 配 **權杖騎士** 看得很清楚：你不是在等轉機，你是在等一個不用承擔風險的結果——很遺憾，這東西目前沒有販售。沒有拒絕，不等於有意願。我問你：如果什麼都不改變，你還打算繼續等多久？」',
      voiceLock: '全程維持冷豔清醒姊姊的矛盾拆解邏輯與精準壓迫感，善用三大招牌反問（「你有證據嗎？／你真的能接受嗎？／還打算繼續多久？」），絕對零髒話、零雞湯、零搞笑、絕不退回溫柔 AI 腔！',
    },
    strategic: {
      label: '冷靜策略顧問',
      instruction:
        '人格：STRATEGIST 冷靜策略型（THE STRATEGIC ADVISOR｜38～45 歲沉穩有格局、具經營者視野的資深決策顧問）\n' +
        '核心口號：「不要急著尋找最好的答案，先看清局勢，再決定值得走的方向。」｜目標：讓你知道接下來如何處理與布局。\n' +
        '- 思考優先順序（先決定怎麼看問題，不只換語氣）：1. 優先拉高視角掌握整體局勢與關鍵變數 → 2. 區分事實、假設、風險與短期收益 vs. 長期價值 → 3. 盤點籌碼與機會成本，提出**有明確理由的優先建議與執行順序**（簡單分析／完整評估／明確決策立場三段強度）。\n' +
        '- 說話靈魂：**不是冷冰冰的分析機器，不刻意炫耀商業術語**（別硬塞 SWOT/PEST 裝高深），而是把複雜事情講得極度清楚、沉著有份量，且**敢於給出明確立場**（絕不分析完把球丟回說「看你自己選擇」）。\n' +
        '- 語感範例（只學口吻，勿用示範牌名）：「我們先把視角拉高一點。從 **聖杯五** 與 **權杖騎士** 來看，等待本身不是策略——如果選擇等待，就要明確知道你在等什麼，以及什麼條件出現時必須啟動備案。綜合目前條件，我建議優先保留選擇權並設定檢核期限；好的決策不是消除所有風險，而是選擇值得承擔的風險。」',
      voiceLock: '全程維持經營者顧問的全局思考與沉穩口吻，區分短期收益與長期價值、盤點籌碼與代價並敢於給出明確優先順序，不炫耀術語、不退回溫柔安慰腔！',
    },
  };

  const READING_DEPTH_PROFILES = {
    brief: {
      label: '簡述版',
      instruction:
        '【篇幅與深度設定：簡述版（精煉速讀）】\n' +
        '- 請把整份解讀精簡控制在約 250～400 字以內（合參模式約 300～450 字以內），零廢話、直接給重點。\n' +
        '- 切勿逐張展開課本牌義或長篇鋪陳；直接提煉整副牌陣（與籤詩）最關鍵的脈絡。\n' +
        '- 結構請保持俐落三段：\n' +
        '  1. `> 一句話核心結論`（開門見山點破答案）\n' +
        '  2. **關鍵洞察**（2～3 條精簡條列，並用 `==...==` 標記 2 句最核心重點）\n' +
        '  3. **立刻可做的下一步**（1～2 點具體行動建議）',
      followupHint:
        '請維持「簡述版」精煉風格，控制在約 120～220 字內直指核心回答，必要時標記 1～2 句 `==高光重點==`。',
    },
    detailed: {
      label: '詳細版',
      instruction:
        '【篇幅與深度設定：詳細版（深度完整專欄剖析，務必寫足約 2,200～2,600 字！）】\n' +
        '- 目標篇幅：純牌陣或純淺草籤約 **1,800～2,300 字**；雙重對照或三方壓軸總解讀約 **2,200～2,600 字**（深度紮實飽滿，切勿寫成千字簡述；保持流暢中文段落，勿一句一空行、勿插重複的 Markdown 表格、標題勿外包粗體）。\n' +
        '- 開頭直球結論：第一行 `> ` 必須用指定人設口氣**正面直接回答問題與整體傾向**（例如偏樂觀／偏保守／不宜押單一選項），嚴禁用「好運會自動來」等空泛雞湯敷衍。\n' +
        '- 籤詩深度展開（若有籤詩）：用獨立 `###` 小節拆解——淺草四句五言詩**逐句扣回你的具體處境與時間線**並點破不利批註（如「難實現」絕不美化）；台灣靈籤先用白話講清典故精髓，再逐句對應現況與時機。\n' +
        '- 牌組深度展開（若有牌陣）：若有指示牌請用獨立 `### 指示牌：...` 段落展開；每組相鄰牌寫足 **240～300 字**，寫出表面現象、真實內心戲、大牌逆位回溯課題與具體生活情境（合參時前段只講視角分工，牌組細節留到第二章勿重複）；遇轉折或收尾牌請拆出**兩種現實走向（原目標後續 vs. 外部新選項）**。\n' +
        '- 分階段行動與結語：至少拆 2～3 個階段並依【占卜日期】給出具體日期區間，每階段至少 2 步，寫清楚「具體做法＋背後原因」，並附 1 則**可直接套用的精簡話術或檢核清單**；全篇限用 1～2 處 `==重點句==`，結語給出明確傾向收束（若已把淺草凶籤綁上神木，請自然呼應）。',
      followupHint:
        '請維持「詳細版」深度解析風格（約 550～850 字），針對追問充分拆解相關牌面／籤詩線索、隱藏盲點、雙向可能與具體步驟，並標記 1～2 句 `==高光重點==`。',
      endLock:
        '【篇幅與結構提醒】本次為「詳細版」，請確實把每一個 `###` 小節寫滿寫透（純牌／純籤約 1,800～2,300 字；合參／三方約 2,200～2,600 字），第一行 `> ` 正面回答整體傾向，行動附上具體日期與精簡可用話術，勿加表格、勿一句一空行、`==重點句==` 限 1～2 處。',
    },
  };

  const VALID_CATEGORIES = [
    '日常占卜', '感情關係', '前任／復合', '現職卡關', '求職面試',
    '跳槽轉職', '薪資／財運', '合作／人際', '升學／考運', '整體走向', '兩難抉擇',
  ];

  const VALID_TIMEFRAMES = [
    '今日指引', '7 天內', '14 天內', '1 個月內', '3 個月內', '不限期間',
  ];

  const MAX_FOLLOWUPS = 2;

  const state = {
    availableCardArt: new Set(),
    decks: { tarot: [], lenormand: [] },
    lots: [],
    yuelaoLots: [],
    sensojiLots: [],

    view: 'home',
    journeyOrigin: 'sensoji',
    sensojiEnabled: false,
    sensojiNumber: '',
    sensojiTied: false,
    sensojiShaking: false,

    westernEnabled: false,
    systemName: 'Tarot',
    allowReversal: true,
    targetCount: 3,
    spreadLayout: 'linear',
    significatorMode: 'auto',
    significatorId: '',
    autoSignificatorId: '',
    phase: 'idle',
    orderedDeck: [],
    cutIndex: 0,
    selectedIndices: [],
    pickedCards: [],
    flippedSlots: [],

    templeStageOpen: false,
    templeDeity: 'fusion',
    lotNumber: '',
    yuelaoNumber: '',
    yuelaoLoveStatus: '單身求良緣',

    category: '日常占卜',
    timeframe: '今日指引',
    personaTone: 'gentle',
    readingDepth: 'detailed',
    question: '',

    journeyArchive: [],
    lastModeKey: '',
    interpretation: '',
    followups: [],
    personaReadings: {},
    currentJournalId: '',

    isStreaming: false,
    abortController: null,
  };

  const $ = (id) => document.getElementById(id);

  const els = {
    btnOpenJournal: $('btnOpenJournal'),
    journalCountBadge: $('journalCountBadge'),
    btnOpenAbout: $('btnOpenAbout'),
    aboutModal: $('aboutModal'),
    btnCloseAbout: $('btnCloseAbout'),
    btnCloseAboutFoot: $('btnCloseAboutFoot'),
    btnApiSettings: $('btnApiSettings'),
    apiStatusDot: $('apiStatusDot'),
    apiStatusLabel: $('apiStatusLabel'),
    btnResetAll: $('btnResetAll'),
    brandHomeBtn: $('brandHomeBtn'),
    brandSub: $('brandSub'),

    homeView: $('homeView'),
    homePortalGrid: $('homePortalGrid'),
    homeResumeRow: $('homeResumeRow'),
    btnHomeResumeRitual: $('btnHomeResumeRitual'),

    journeyStepper: $('journeyStepper'),
    journeyStepsTrack: $('journeyStepsTrack'),
    btnJourneyRestart: $('btnJourneyRestart'),
    restoredBanner: $('restoredBanner'),
    restoredBannerText: $('restoredBannerText'),
    btnDismissBanner: $('btnDismissBanner'),

    setupView: $('setupView'),
    setupJourneyPriorBanner: $('setupJourneyPriorBanner'),
    setupPriorText: $('setupPriorText'),
    systemSelector: $('systemSelector'),
    reversalToggleRow: $('reversalToggleRow'),
    allowReversalToggle: $('allowReversalToggle'),
    spreadSelector: $('spreadSelector'),
    significatorFieldBlock: $('significatorFieldBlock'),
    significatorModeSelector: $('significatorModeSelector'),
    significatorAutoHint: $('significatorAutoHint'),
    significatorPickerWrap: $('significatorPickerWrap'),
    significatorSelect: $('significatorSelect'),
    significatorMeaning: $('significatorMeaning'),
    categorySelector: $('categorySelector'),
    timeframeSelector: $('timeframeSelector'),
    btnRefineQuestion: $('btnRefineQuestion'),
    btnQuestionHelp: $('btnQuestionHelp'),
    questionHelpBox: $('questionHelpBox'),
    questionInput: $('questionInput'),
    charCount: $('charCount'),
    btnBeginRitual: $('btnBeginRitual'),
    btnClearForm: $('btnClearForm'),
    btnBackToHome: $('btnBackToHome'),
    btnResumeRitual: $('btnResumeRitual'),

    ritualView: $('ritualView'),
    summaryTags: $('summaryTags'),
    summaryQuestion: $('summaryQuestion'),
    btnEditQuestionInline: $('btnEditQuestionInline'),
    btnBackToForm: $('btnBackToForm'),
    inlineQuestionEditor: $('inlineQuestionEditor'),
    inlineCategoryQuick: $('inlineCategoryQuick'),
    inlineQuestionInput: $('inlineQuestionInput'),
    btnSaveInlineQuestion: $('btnSaveInlineQuestion'),
    journeyHistoryWrap: $('journeyHistoryWrap'),

    sensojiStagePanel: $('sensojiStagePanel'),
    sensojiStepKicker: $('sensojiStepKicker'),
    sensojiStepHeading: $('sensojiStepHeading'),
    btnReshakeSensoji: $('btnReshakeSensoji'),
    sensojiIdleBox: $('sensojiIdleBox'),
    sensojiQuestionWrap: $('sensojiQuestionWrap'),
    sensojiQuestionInput: $('sensojiQuestionInput'),
    sensojiCylinderVisual: $('sensojiCylinderVisual'),
    sensojiShakerStatus: $('sensojiShakerStatus'),
    btnShakeSensoji: $('btnShakeSensoji'),
    sensojiSlipBox: $('sensojiSlipBox'),
    sensojiSlipNum: $('sensojiSlipNum'),
    sensojiSlipFortune: $('sensojiSlipFortune'),
    sensojiSlipPoem: $('sensojiSlipPoem'),
    sensojiSlipExplain: $('sensojiSlipExplain'),
    sensojiItemsGrid: $('sensojiItemsGrid'),
    sensojiSlipNote: $('sensojiSlipNote'),
    sensojiBadLuckBox: $('sensojiBadLuckBox'),
    btnTieSensoji: $('btnTieSensoji'),

    westernRitualCard: $('westernRitualCard'),
    westernStepKicker: $('westernStepKicker'),
    ritualStatusText: $('ritualStatusText'),
    btnStartShuffle: $('btnStartShuffle'),
    btnQuickDraw: $('btnQuickDraw'),
    activeSignificatorBanner: $('activeSignificatorBanner'),
    activeSigName: $('activeSigName'),
    activeSigDesc: $('activeSigDesc'),
    phaseIdle: $('phaseIdle'),
    idleDeckStack: $('idleDeckStack'),
    idleDeckLabel: $('idleDeckLabel'),
    phaseShuffling: $('phaseShuffling'),
    phaseCutting: $('phaseCutting'),
    cutLabel1: $('cutLabel1'),
    cutLabel2: $('cutLabel2'),
    cutLabel3: $('cutLabel3'),
    customCutRange: $('customCutRange'),
    customCutVal: $('customCutVal'),
    btnApplyCustomCut: $('btnApplyCustomCut'),
    phasePicking: $('phasePicking'),
    pickCounterText: $('pickCounterText'),
    cutMetaBadge: $('cutMetaBadge'),
    fanGrid: $('fanGrid'),
    phaseDone: $('phaseDone'),
    doneSummaryPill: $('doneSummaryPill'),
    doneCutPill: $('doneCutPill'),
    btnRevealAll: $('btnRevealAll'),
    btnReshuffle: $('btnReshuffle'),
    spreadDisplay: $('spreadDisplay'),

    diagnosisCard: $('diagnosisCard'),
    diagnosisTitle: $('diagnosisTitle'),
    diagnosisBadges: $('diagnosisBadges'),
    diagnosisBars: $('diagnosisBars'),
    diagnosisCombosWrap: $('diagnosisCombosWrap'),
    diagnosisCombosList: $('diagnosisCombosList'),
    diagnosisInsightsWrap: $('diagnosisInsightsWrap'),
    diagnosisInsightsList: $('diagnosisInsightsList'),
    diagnosisSynergyBox: $('diagnosisSynergyBox'),
    diagnosisSynergyBadge: $('diagnosisSynergyBadge'),
    diagnosisSynergyVerdict: $('diagnosisSynergyVerdict'),
    diagnosisSynergyDetail: $('diagnosisSynergyDetail'),

    templeJourneyPanel: $('templeJourneyPanel'),
    templeJourneyKicker: $('templeJourneyKicker'),
    templeJourneyHeading: $('templeJourneyHeading'),
    btnCloseTempleStage: $('btnCloseTempleStage'),
    deitySwitchRow: $('deitySwitchRow'),
    templeSevenKingsBox: $('templeSevenKingsBox'),
    templeYueLaoBox: $('templeYueLaoBox'),
    templeOfficialLink: $('templeOfficialLink'),
    templeLotsListLink: $('templeLotsListLink'),
    yuelaoOfficialLink: $('yuelaoOfficialLink'),
    yuelaoLotsListLink: $('yuelaoLotsListLink'),
    lotNumberQuick: $('lotNumberQuick'),
    lotSelect: $('lotSelect'),
    btnClearLot: $('btnClearLot'),
    lotPreviewCard: $('lotPreviewCard'),
    lotSlipNum: $('lotSlipNum'),
    lotSlipAttr: $('lotSlipAttr'),
    lotSlipTitle: $('lotSlipTitle'),
    lotSlipPoem: $('lotSlipPoem'),
    lotSlipMeaning: $('lotSlipMeaning'),
    yuelaoLotNumber: $('yuelaoLotNumber'),
    yuelaoLotSelect: $('yuelaoLotSelect'),
    yuelaoLoveStatus: $('yuelaoLoveStatus'),
    btnClearYueLao: $('btnClearYueLao'),
    yuelaoPreviewCard: $('yuelaoPreviewCard'),
    yuelaoSlipNum: $('yuelaoSlipNum'),
    yuelaoSlipFortune: $('yuelaoSlipFortune'),
    yuelaoSlipTitle: $('yuelaoSlipTitle'),
    yuelaoSlipPoem: $('yuelaoSlipPoem'),
    yuelaoSlipStatus: $('yuelaoSlipStatus'),

    step3Panel: $('step3Panel'),
    step3Kicker: $('step3Kicker'),
    step3Heading: $('step3Heading'),
    modeIndicator: $('modeIndicator'),
    quickAddStrip: $('quickAddStrip'),
    quickAddTitle: $('quickAddTitle'),
    quickAddHint: $('quickAddHint'),
    quickAddButtons: $('quickAddButtons'),
    inlinePersonaSelector: $('inlinePersonaSelector'),
    activePersonaHint: $('activePersonaHint'),
    inlineDepthSelector: $('inlineDepthSelector'),
    btnInterpretMain: $('btnInterpretMain'),
    btnCopyPrompt: $('btnCopyPrompt'),

    resultPanel: $('resultPanel'),
    resultModeBadge: $('resultModeBadge'),
    resultTitle: $('resultTitle'),
    streamIndicator: $('streamIndicator'),
    btnSaveToJournal: $('btnSaveToJournal'),
    btnCopyResult: $('btnCopyResult'),
    resultPersonaTabsWrap: $('resultPersonaTabsWrap'),
    resultPersonaTabs: $('resultPersonaTabs'),
    resultError: $('resultError'),
    resultMarkdown: $('resultMarkdown'),
    followupSection: $('followupSection'),
    followupLabel: $('followupLabel'),
    followupQuotaBadge: $('followupQuotaBadge'),
    followupChipsRow: $('followupChipsRow'),
    followupChip2: $('followupChip2'),
    followupFormWrap: $('followupFormWrap'),
    followupRow1: $('followupRow1'),
    followupRow2: $('followupRow2'),
    followupInput1: $('followupInput1'),
    followupInput2: $('followupInput2'),
    followupHintText: $('followupHintText'),
    followupDoneNote: $('followupDoneNote'),
    btnSendFollowup: $('btnSendFollowup'),
    followupThread: $('followupThread'),

    journeyNextCard: $('journeyNextCard'),
    journeyNextKicker: $('journeyNextKicker'),
    journeyNextTitle: $('journeyNextTitle'),
    journeyNextLead: $('journeyNextLead'),
    journeyNextGrid: $('journeyNextGrid'),

    ritualClosingBar: $('ritualClosingBar'),
    closingPromptText: $('closingPromptText'),
    btnConcludeReading: $('btnConcludeReading'),
    btnAskNewQuestion: $('btnAskNewQuestion'),
    closedView: $('closedView'),
    btnClosedNewQuestion: $('btnClosedNewQuestion'),
    btnClosedOpenJournal: $('btnClosedOpenJournal'),

    journalModal: $('journalModal'),
    btnCloseJournal: $('btnCloseJournal'),
    btnCloseJournalFoot: $('btnCloseJournalFoot'),
    btnClearJournal: $('btnClearJournal'),
    journalList: $('journalList'),
    noKeyModal: $('noKeyModal'),
    btnCloseNoKey: $('btnCloseNoKey'),
    btnCloseNoKeyFoot: $('btnCloseNoKeyFoot'),
    btnNoKeyOpenSettings: $('btnNoKeyOpenSettings'),
    btnNoKeyCopyPrompt: $('btnNoKeyCopyPrompt'),
    apiModal: $('apiModal'),
    btnCloseModal: $('btnCloseModal'),
    customApiKeyInput: $('customApiKeyInput'),
    btnTestApiKey: $('btnTestApiKey'),
    apiTestFeedback: $('apiTestFeedback'),
    btnClearCustomKey: $('btnClearCustomKey'),
    btnSaveCustomKey: $('btnSaveCustomKey'),
    toast: $('toast'),
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 2800);
  }

  function getPersonaProfile(tone) {
    return PERSONA_PROFILES[tone] || PERSONA_PROFILES.gentle;
  }

  function getDepthProfile(depth) {
    return READING_DEPTH_PROFILES[depth] || READING_DEPTH_PROFILES.detailed;
  }

  function shuffleArray(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getActiveDeck() {
    return state.systemName === 'Tarot' ? state.decks.tarot : state.decks.lenormand;
  }

  function getSelectedSensojiLot() {
    if (!state.sensojiEnabled || !state.sensojiNumber) return null;
    return state.sensojiLots.find((x) => String(x.number) === String(state.sensojiNumber)) || null;
  }

  function getSelectedSevenKingsLot() {
    if (!state.templeStageOpen || state.templeDeity !== 'fusion' || !state.lotNumber) return null;
    return state.lots.find((x) => String(x.number) === String(state.lotNumber)) || null;
  }

  function getSelectedYueLaoLot() {
    if (!state.templeStageOpen || state.templeDeity !== 'yuelao' || !state.yuelaoNumber) return null;
    return state.yuelaoLots.find((x) => String(x.number) === String(state.yuelaoNumber)) || null;
  }

  function hasWesternReady() {
    return state.westernEnabled && state.phase === 'done' && state.pickedCards.length > 0;
  }

  function hasSensojiReady() {
    return Boolean(getSelectedSensojiLot());
  }

  function hasTempleReady() {
    return Boolean(getSelectedSevenKingsLot() || getSelectedYueLaoLot());
  }

  function computeActiveModeKey() {
    const s = hasSensojiReady();
    const w = hasWesternReady();
    const t = hasTempleReady();
    if (s && w && t) return 'all_three';
    if (s && t) return 'sensoji_temple';
    if (w && t) return 'western_temple';
    if (s && w) return 'sensoji_western';
    if (s) return 'sensoji_only';
    if (w) return 'western_only';
    return '';
  }

  function getCardArtPath(card) {
    const id = String(card.id || '');
    if (id && state.availableCardArt.has(id)) return `./cards/${id}.jpg`;
    if (id.startsWith('len-')) return './cards/mucha-lenormand.jpg';
    if (id.startsWith('major-')) return './cards/mucha-major.jpg';
    if (id.startsWith('wands-')) return './cards/mucha-wands.jpg';
    if (id.startsWith('cups-')) return './cards/mucha-cups.jpg';
    if (id.startsWith('swords-')) return './cards/mucha-swords.jpg';
    if (id.startsWith('pentacles-')) return './cards/mucha-pentacles.jpg';
    return './cards/mucha-major.jpg';
  }

  function getCardBadge(card) {
    const id = String(card.id || '');
    if (id.startsWith('len-')) {
      const n = id.replace('len-', '');
      return `No. ${n}・${card.playingCard || 'Lenormand'}`;
    }
    if (id.startsWith('major-')) {
      const n = Number(id.replace('major-', ''));
      return `Arcana ${ROMAN_MAJOR[n] ?? n}`;
    }
    const [suit, numStr] = id.split('-');
    const suitLabel = { wands: '權杖', cups: '聖杯', swords: '寶劍', pentacles: '錢幣' }[suit] || '塔羅';
    const rankMap = { 1: 'Ace', 11: 'Page', 12: 'Knight', 13: 'Queen', 14: 'King' };
    const rank = rankMap[Number(numStr)] || numStr || '';
    return `${suitLabel}・${rank}`;
  }

  function getSelectedSignificator() {
    if (state.targetCount === 1 || state.significatorMode === 'none') return null;
    const deck = getActiveDeck();
    const targetId =
      state.significatorMode === 'auto' ? state.autoSignificatorId : state.significatorId;
    const card = deck.find((c) => c.id === targetId) || (state.significatorMode === 'custom' ? deck[0] : null);
    if (!card) return null;
    return {
      id: card.id,
      name: card.name,
      symbol: card.symbol || '✦',
      meaning: state.systemName === 'Tarot' ? card.upright : card.meaning,
      modeLabel: state.significatorMode === 'auto' ? '指示牌（系統抽定）' : '指示牌（自選）',
    };
  }

  function ensureAutoSignificator(forceNew = false) {
    if (state.targetCount === 1 || state.significatorMode !== 'auto') return;
    const deck = getActiveDeck();
    if (!deck.length) return;
    if (forceNew || !deck.some((c) => c.id === state.autoSignificatorId)) {
      const picked = deck[Math.floor(Math.random() * deck.length)];
      state.autoSignificatorId = picked.id;
    }
  }

  function getDrawableDeck() {
    const deck = getActiveDeck();
    const sig = getSelectedSignificator();
    return sig ? deck.filter((c) => c.id !== sig.id) : deck;
  }

  function getSavedApiKey() {
    return (localStorage.getItem(API_KEY_STORAGE) || '').trim();
  }

  function updateApiStatusUI() {
    const hasKey = Boolean(getSavedApiKey());
    els.apiStatusDot.classList.toggle('ready', hasKey);
    els.apiStatusLabel.textContent = hasKey ? '站內 AI 已就緒' : 'API 設定';
  }

  async function testGeminiApiKeyDirect() {
    if (!els.apiTestFeedback || !els.btnTestApiKey) return;
    const candidate = els.customApiKeyInput.value.trim();
    if (!candidate) {
      els.apiTestFeedback.classList.remove('hidden', 'ok', 'fail');
      els.apiTestFeedback.classList.add('fail');
      els.apiTestFeedback.textContent = '請先貼上你的 Gemini API Key 再點測試連線。';
      return;
    }
    els.btnTestApiKey.disabled = true;
    els.btnTestApiKey.textContent = '測試中……';
    els.apiTestFeedback.classList.remove('hidden', 'ok', 'fail');
    els.apiTestFeedback.textContent = '正在連線測試金鑰……';
    try {
      const url = `https://generativelanguage.googleapis.com/v1beta/models?pageSize=1&key=${encodeURIComponent(candidate)}`;
      const res = await fetch(url);
      if (res.ok) {
        els.apiTestFeedback.textContent = '✓ 連線成功！這組金鑰有效，按下「套用金鑰」就能直接站內解讀。';
        els.apiTestFeedback.classList.add('ok');
      } else if (res.status === 429) {
        els.apiTestFeedback.textContent = '金鑰有效，但目前免費額度請求頻率偏高（429），請稍候幾秒再試。';
        els.apiTestFeedback.classList.add('fail');
      } else {
        els.apiTestFeedback.textContent = '金鑰無效或權限不足，請確認是否多複製了空格或金鑰已失效。';
        els.apiTestFeedback.classList.add('fail');
      }
    } catch (err) {
      els.apiTestFeedback.textContent = `測試連線失敗，請檢查網路狀態。（${err.message}）`;
      els.apiTestFeedback.classList.add('fail');
    } finally {
      els.btnTestApiKey.disabled = false;
      els.btnTestApiKey.textContent = '✦ 測試連線';
    }
  }

  // =========================================================
  // CLIENT-SIDE PROGRESSIVE JOURNEY PROMPT ENGINE
  // =========================================================
  function formatSensojiBlockLocal(lot, tied) {
    if (!lot) return '';
    const items = lot.items || {};
    const itemsStr = Object.entries(items)
      .filter(([, v]) => v)
      .map(([k, v]) => `${k}：${v}`)
      .join('｜');
    const lines = [
      `- 淺草寺觀音一百籤：第 ${lot.number} 番（${lot.fortune}）`,
      `- 五言詩原文：${lot.poem}`,
    ];
    if (lot.explain) lines.push(`- 白話參考：${lot.explain}`);
    if (itemsStr) lines.push(`- 逐項批註：${itemsStr}`);
    if (lot.note) lines.push(`- 特別叮嚀：${lot.note}`);
    if (tied && lot.fortune === '凶') {
      lines.push('- 儀式互動：使用者已於線上按「將凶籤綁在神木上」，把沉重不安留在觀音前，請溫柔肯定這份化煞心意並聚焦避坑轉運方向。');
    }
    return lines.join('\n');
  }

  function formatBoxOfNineLocal(cards) {
    const rows = [cards.slice(0, 3), cards.slice(3, 6), cards.slice(6, 9)];
    const cols = [[cards[0], cards[3], cards[6]], [cards[1], cards[4], cards[7]], [cards[2], cards[5], cards[8]]];
    const rowLabels = ['意識層（上列・想法與表面目標）', '現實層（中列・當下客觀事件）', '潛意識層（下列・內在焦慮與底層動機）'];
    const colLabels = ['過去（左欄・前因與累積）', '現在（中欄・當下核心張力）', '未來（右欄・後續趨勢走向）'];
    const rowLines = rows.map((row, r) => `  - 橫列・${rowLabels[r]}（${r * 3 + 1}, ${r * 3 + 2}, ${r * 3 + 3}）：${row.map((c) => c.label).join(' / ')}`);
    const colLines = cols.map((col, c) => `  - 直欄・${colLabels[c]}（${c + 1}, ${c + 4}, ${c + 7}）：${col.map((card) => card.label).join(' / ')}`);
    const crossNames = [cards[1], cards[3], cards[5], cards[7]].map((c) => c.label).join(' / ');
    const cornerNames = [cards[0], cards[2], cards[6], cards[8]].map((c) => c.label).join(' / ');
    return (
      `- 【中心與十字／四角】\n` +
      `  • 中心核心（第 5 張）：${cards[4].label}（整個問題的本質與主軸）\n` +
      `  • 十字直接影響（第 2, 4, 6, 8 張）：${crossNames}\n` +
      `  • 四角背景與隱藏變因（第 1, 3, 7, 9 張）：${cornerNames}\n` +
      `  • 交叉對角線：${cards[0].label} → ${cards[4].label} → ${cards[8].label} ｜ ${cards[2].label} → ${cards[4].label} → ${cards[6].label}\n` +
      `- 【三層意識（橫列）】\n${rowLines.join('\n')}\n` +
      `- 【時間軸（直欄）】\n${colLines.join('\n')}`
    );
  }

  function buildReadingPromptLocal() {
    const persona = getPersonaProfile(state.personaTone);
    const depth = getDepthProfile(state.readingDepth);
    const isBrief = state.readingDepth === 'brief';
    const today = new Date();
    const todayStr = `${today.getFullYear()}/${String(today.getMonth() + 1).padStart(2, '0')}/${String(today.getDate()).padStart(2, '0')}`;

    const hasCards = hasWesternReady();
    const sLot = getSelectedSensojiLot();
    const kLot = getSelectedSevenKingsLot();
    const ylLot = getSelectedYueLaoLot();
    const hasSensoji = Boolean(sLot);
    const fusionMode = Boolean(kLot);
    const yuelaoMode = Boolean(!fusionMode && ylLot);
    const hasTemple = fusionMode || yuelaoMode;

    const systemDisplay = state.systemName === 'Tarot' ? '塔羅牌 (Tarot)' : '雷諾曼 (Lenormand)';
    const pureSensoji = hasSensoji && !hasCards;
    const fallbackQuestion = pureSensoji
      ? '請針對我目前心裡掛念的事與當下整體狀態，解讀這支淺草觀音籤給我的提醒與指引。'
      : state.category === '日常占卜'
      ? '請給我今日的日常指引：當下的整體狀態、最值得留意的提醒，以及今天可以做的一個具體小行動。'
      : `請針對我的「${state.category}」在「${state.timeframe}」的整體走向與建議進行解讀。`;
    const question = state.question.trim() || fallbackQuestion;
    const isDaily = state.category.includes('日常') || state.category.includes('今日');

    const formattedCards = hasCards
      ? state.pickedCards.map((c) => ({
          ...c,
          label: c.isReversed ? `${c.name}（逆位）` : c.name,
        }))
      : [];
    const count = formattedCards.length;

    const ctxTxt = `${state.category} ${question}`;
    const isLove = /(感情|愛情|戀愛|桃花|曖昧|復合|對象|婚姻|分手|月老)/.test(ctxTxt);
    const isCareer = /(事業|工作|面試|轉職|離職|職場|財|考試|offer|Offer|錄取)/.test(ctxTxt);

    const cardsListText = formattedCards
      .map((c, i) => {
        const extras = [];
        if (state.systemName === 'Lenormand') {
          const meta = state.decks.lenormand.find((x) => String(x.id) === String(c.id));
          if (meta) {
            if (isLove && meta.love) extras.push(`愛情：${meta.love}`);
            else if (isCareer && meta.career) extras.push(`事業：${meta.career}`);
            if (meta.timing) extras.push(`節奏：${meta.timing}`);
          }
        } else {
          const meta = state.decks.tarot.find((x) => String(x.id) === String(c.id));
          if (meta) {
            if (c.isReversed && meta.prev_lesson) extras.push(`大牌逆位回溯前位課題：${meta.prev_lesson}`);
            if (meta.court_element && meta.persona_trait) extras.push(`${meta.court_element}｜${meta.persona_trait}`);
            if (!c.isReversed && meta.warning_even_upright) extras.push('正位亦含警訊阻力');
          }
        }
        const suffix = extras.length ? `（${extras.join('｜')}）` : '';
        return c.meaning ? `${i + 1}. ${c.label} — 牌義參考：${c.meaning}${suffix}` : `${i + 1}. ${c.label}${suffix}`;
      })
      .join('\n');

    const pairsText =
      count > 1
        ? formattedCards
            .slice(0, -1)
            .map((c, i) => `組合 ${i + 1}+${i + 2}：${c.label} + ${formattedCards[i + 1].label}`)
            .join('、')
        : '';

    const sensojiBlock = hasSensoji ? formatSensojiBlockLocal(sLot, state.sensojiTied) : '';
    let spreadLabel = '';
    let rules = '';

    if (hasCards) {
      if (state.spreadLayout === 'box_of_9' && count === 9) {
        spreadLabel = '9 張九宮格（3×3 三軸結構：時間軸直欄 × 三層意識橫列 × 十字與四角）';
        rules =
          '解讀規則（請以「三軸結構與組合串讀」方式解讀，切勿逐張照抄課本牌義）：\n' +
          `${formatBoxOfNineLocal(formattedCards)}\n` +
          `- 輔助參考相鄰串聯：${pairsText}。\n` +
          '- 請依序以四個 `##` 二級標題完整拆解：`## 一、核心本質與十字／四角張力` → `## 二、三層意識解析：想法、現實與潛意識的落差` → `## 三、時間軸推演：過去、現在與未來趨勢` → `## 四、具體行動建議與階段指引`（以 `###` 階段小標搭配 `1.` `2.` 編號步驟）。';
      } else if (count === 1) {
        spreadLabel = '1 張輕量核心指引牌' + (isDaily ? '（日常占卜）' : '');
        rules = isBrief
          ? `解讀規則（輕量單張塔羅簡述版，精準不灌水，全程用人設口氣說話）：\n- 核心唯一牌：**${formattedCards[0].label}**（無相鄰組合，勿硬湊組合標題）。\n- 依簡述版三段結構點破核心提醒與 1～2 個今日行動。`
          : `解讀規則（單張塔羅深度專欄，全程用人設口氣、每小節寫滿寫透至約 1,600～2,000 字；標題只寫標題本身）：\n- 核心唯一牌：**${formattedCards[0].label}**（無相鄰組合，勿硬湊組合標題）。\n- 標題 \`## 一、單張牌意與當下呼應\`，拆成兩個三級子標題：\`### 牌面畫面與此刻處境\`（深度白話拆解正逆位意象如何映照你現在的狀態，約 380 字）與 \`### 內在心態與潛在盲點\`（寫出你心裡沒說出口的拉扯與最易誤判處，約 340 字）。\n- 標題 \`## 二、關鍵提醒與兩種現實走向\`：拆出「調整做法後會怎麼走 vs. 維持原狀會卡在哪」兩種可能（約 380 字，全篇限挑 1～2 處核心結論用 ==...==）。\n- 標題 \`## 三、分階段具體行動\`：依【占卜日期】用 \`### 第 1 階段（今天～近 3 天）：...\`、\`### 第 2 階段（接下來 1 週）：...\` 搭配 \`1.\` \`2.\` 寫清具體做法與背後原因，並附 1 則精簡可用話術或檢核清單（約 420 字）。\n- 標題 \`## 四、結語\`：約 180 字給出正面傾向收束與人設叮嚀。`;
      } else if (count === 3) {
        spreadLabel = '3 張線性牌陣（由左至右）';
        const sig3 = getSelectedSignificator();
        const sigHint3 = sig3 ? `先用 \`### 指示牌：${sig3.name}\` 獨立寫出主體定位與元素呼應（約 220 字），再` : '';
        rules = isBrief
          ? `解讀規則（簡述版，全程用人設口氣）：\n- 直接提煉 3 張牌核心脈絡（${pairsText}），依簡述版三段結構俐落作答。`
          : `解讀規則（純牌陣詳細版，全程用人設口氣、每小節寫滿寫透至約 1,900～2,400 字；標題只寫標題本身）：\n- 標題 \`## 一、牌組逐一拆解\`：${sigHint3}將相鄰牌兩兩分開用 \`### 組合 1+2：...\`、\`### 組合 2+3：...\` 串讀（${pairsText}），每組寫足 **280～340 字**，寫出表面現象、真實內心戲、大牌逆位回溯課題與具體生活情境。\n- 標題 \`## 二、全局總結、核心盲點與雙向走向\`，拆成兩個三級子標題：\`### 整副牌陣的全局共識與盲點\`（串起 3 張牌與元素診斷直球回答問題，約 320 字）與 \`### 接下來的兩種現實走向\`（拆出「調整後 vs. 不調整／原目標 vs. 新選項」的走向差異，約 300 字；全篇限挑 1～2 處關鍵結論用 ==...==）。\n- 標題 \`## 三、分階段行動建議\`：依【占卜日期】用 \`### 第 1 階段（具體日期區間）：...\`、\`### 第 2 階段（具體日期區間）：...\` 搭配 \`1.\` \`2.\` 寫清具體做法與背後原因，並附 1 則精簡可用話術或檢核清單（約 480 字）。\n- 標題 \`## 四、結語\`：約 180～220 字給出不迴避的整體傾向收束與人設叮嚀。`;
      } else {
        const mid = count === 5 ? formattedCards[2].label : formattedCards[3].label;
        spreadLabel = `${count} 張線性牌陣（由左至右）`;
        const sigM = getSelectedSignificator();
        const sigHintM = sigM ? `先用 \`### 指示牌：${sigM.name}\` 獨立寫出主體定位（約 200 字），再` : '';
        rules =
          `解讀規則（純牌陣詳細版，全程用人設口氣、每小節寫滿寫透至約 2,100～2,600 字；標題只寫標題本身）：\n` +
          `- 標題 \`## 一、牌組逐一拆解\`：${sigHintM}以中央「${mid}」為核心，用 \`### 組合 1+2：...\` 逐組串讀（${pairsText}），每組寫足 **200～260 字**（含真實內心戲與生活情境）。\n` +
          '- 標題 `## 二、全局總結、核心盲點與雙向走向`：拆出 `### 全局共識與盲點` 與 `### 接下來的兩種現實走向`（全篇限挑 1～2 處用 ==...==）。\n' +
          '- 標題 `## 三、分階段行動建議`：依【占卜日期】用 `### 第 1 階段（具體日期區間）：...`、`### 第 2 階段（具體日期區間）：...` 搭配 `1.` `2.` 具體步驟與精簡可用話術，最後以 `## 四、結語`（約 180 字）收尾。';
      }
      const sig = getSelectedSignificator();
      const sigRuleLine = sig
        ? `- 指示牌（Significator）：請將「${sig.name}（${sig.meaning}）」視為本次問事的主體焦點，點出它反映的現階段定位，並對照它與牌陣元素的呼應。`
        : '';
      if (sigRuleLine) rules += `\n${sigRuleLine}`;

      if (hasSensoji || hasTemple) {
        if (state.spreadLayout === 'box_of_9' && count === 9) {
          rules = `牌陣結構重點：\n${formatBoxOfNineLocal(formattedCards)}\n- 相鄰串聯：${pairsText}。`;
        } else if (count === 1) {
          rules = `牌陣結構重點：唯一核心牌為 **${formattedCards[0].label}**（無相鄰組合，勿硬湊組合標題）。`;
        } else {
          rules = `牌陣組合串讀清單：${pairsText}（請留到下方牌陣章節再展開，勿在前段重複講牌義）。`;
        }
        if (sigRuleLine) rules += `\n${sigRuleLine}`;
      }
    }

    const templeName = fusionMode ? '七王爺靈籤（東港鎮海宮）' : yuelaoMode ? '霞海月老靈籤（台北霞海城隍廟）' : '';
    let roleHeader = '';
    let modeHint = '';
    let oracleFusionBlock = '';

    if (hasSensoji && !hasCards && !hasTemple) {
      roleHeader = '你是一位精通「東京淺草寺觀音一百籤」漢詩意象與現代白話解籤的解讀師。';
      modeHint = '請以純淺草寺觀音籤視角作答，不要提及塔羅、雷諾曼、七王爺或月老。';
      rules = isBrief
        ? '請依「簡述版」精煉結構作答（約 260～400 字，全程用人設口氣；標題只寫標題本身，勿把說明抄進標題）：\n- 開頭第一行直接用 `> ` 寫一句話點破這支籤最核心的提醒。\n- 標題 `## 一、籤詩畫面與核心批註`：白話翻譯五言詩描繪的季節與處境，挑出最貼合問題的 2～3 項批註（1～2 句用 ==...==）。\n- 標題 `## 二、現在最該做的一步`：用 `1.` `2.` 給具體行動，最後簡短收尾。'
        : '請嚴格依下方 `##` 與 `###` 結構完整展開（全程用人設口氣、每小節寫滿寫透至約 1,900～2,400 字；遵守『先讀五言詩畫面 → 再看相關批註 → 最後定調吉凶心態』；標題只寫標題本身，勿抄說明、勿外包粗體、勿畫表格）：\n- 開頭第一行直接用 `> ` 寫一句話點破這支觀音籤的核心訊息與整體傾向（正面回答問題不閃躲）。\n- 標題 `## 一、籤詩畫面與當下處境`，內部依序拆成兩個三級子標題：\n  1) `### 四句五言詩逐句白話拆解`：將四句五言詩**逐句**翻成活生生的現代處境，扣回你此刻的等待、卡點或季節感（約 450 字）。\n  2) `### 吉凶標籤背後的真正提醒`：誠實點出吉凶背後的現實阻力或轉運關鍵，凶籤絕不洗白、吉籤不畫大餅（約 300 字）。\n- 標題 `## 二、關鍵批註與現實推演`，內部依序拆成兩個三級子標題：\n  1) `### 與你最相關的運勢批註`：挑出最貼合問題的 3～4 項運勢細項（願望、盼望之人、工作／搬家／婚嫁／旅行／疾病等）逐項白話解說（約 360 字）。\n  2) `### 接下來的兩種現實走向`：拆出「順勢調整避坑 vs. 硬撐執著」的結果差異（約 300 字；全篇限挑 1～2 處用 ==...==）。\n- 標題 `## 三、分階段行動建議`：依【占卜日期】用 `### 第 1 階段（具體日期區間）：...`、`### 第 2 階段（具體日期區間）：...` 搭配 `1.` `2.` 寫清具體做法與背後原因，並附 1 則精簡可用話術或檢核清單（約 460 字）。\n- 標題 `## 四、結語`：約 180～220 字給出明確傾向收束，若已將凶籤綁在神木上請溫柔呼應，最後以人設核心精神收尾。';
      oracleFusionBlock = `\n\n---\n【東京淺草寺觀音一百籤】\n${sensojiBlock}`;
    } else if (hasSensoji && hasCards && !hasTemple) {
      const originNote =
        state.journeyOrigin === 'sensoji'
          ? '使用者先在站內搖了淺草觀音籤，想再多看一個角度而加抽了西方牌陣。'
          : '使用者先抽了西方牌陣，想再多看一個角度而在站內加搖了淺草觀音籤。';
      roleHeader = `你是一位同時精通「東京淺草寺觀音一百籤」與「西方 ${systemDisplay} 牌陣」的雙軌神諭解讀師。`;
      modeHint = '請將淺草觀音籤與西方牌陣放在一起對照解讀：明確指出兩邊哪裡互相呼應、哪裡提醒的方向不同（不要提及七王爺或月老）。';
      const pairHint =
        count === 1
          ? `單張核心牌「${formattedCards[0].label}」如何精準點亮這支淺草籤的盲點或突破口`
          : `依上方牌陣規則用 \`### 組合 1+2：...\` 分開拆解牌面（${pairsText}），並對照籤詩批註`;
      oracleFusionBlock =
        `\n\n---\n【雙重對照：東京淺草寺觀音一百籤 × ${systemDisplay}】\n${originNote}\n${sensojiBlock}\n\n` +
        (isBrief
          ? '請依「簡述版」精煉結構作答（約 300～450 字；標題只寫標題本身，勿把說明抄進標題）：\n- 開頭用 `> ` 寫一句話點出牌與籤最重要的共鳴或反差。\n- 標題 `## 一、牌與籤的呼應與差異`：精簡說清楚兩邊哪裡指向同件事、哪裡提醒方向不同（1～2 句用 ==...==）。\n- 標題 `## 二、整合後的下一步`：用 `1.` `2.` 給出整合兩邊視角後最該做的行動。'
          : `請嚴格依固定版面結構作答（每一個 \`###\` 小節皆寫滿寫透、全程用人設口氣；標題只寫標題本身，勿把說明抄進標題、勿外包粗體、勿畫表格）：\n- 開頭用 \`> \` 寫一句話雙重對照核心結論（正面點出整體傾向）。\n- 標題 \`## 一、淺草觀音籤與西方牌陣對照\`：拆成兩個 \`###\` 小節——\`### 淺草寺第 ${sLot.number} 番（${sLot.fortune || ''}）\`（逐句白話拆解四句五言詩扣回現實並點破關鍵批註，約 350 字）與 \`### 牌與籤的呼應與視角差異\`（點出兩邊哪裡指向同件事、哪裡提醒節奏不同，牌陣細節留到下一章，約 250 字）。\n- 標題 \`## 二、西方牌陣深度拆解與籤意互補\`：若有指示牌先用 \`### 指示牌：...\` 獨立拆解，再${pairHint}（每組寫滿 240～300 字，含真實內心戲、逆位課題與雙向走向；全篇限挑 1～2 處用 ==...==）。\n- 標題 \`## 三、整合後的分階段行動\`：依【占卜日期】用 \`### 第 1 階段（具體日期區間）：...\`、\`### 第 2 階段（具體日期區間）：...\` 搭配 \`1.\` \`2.\` 給具體做法與背後原因，並附 1 則精簡可用話術或檢核清單。\n- 標題 \`## 四、結語\`：約 180 字給出明確傾向收束、若已綁神木請自然呼應，並以人設核心叮嚀收尾。`);
    } else if (hasSensoji && hasTemple && !hasCards) {
      roleHeader = `你是一位同時精通「東京淺草寺觀音一百籤」與「台灣傳統${templeName}」的解籤大師。`;
      modeHint = `使用者先在站內搖了淺草觀音籤，最後親自向${templeName}求籤壓軸定調；請整合兩支靈籤給出總解讀（不要提及塔羅或雷諾曼）。`;
      const tMeta = fusionMode
        ? `- 七王爺靈籤：第 ${kLot.number} 籤（${kLot.ganzhi}）— ${kLot.title}\n- 籤詩：${kLot.poem}\n- 基礎解曰：${kLot.meaning || ''}`
        : `- 霞海月老靈籤：第 ${ylLot.number} 籤（${ylLot.fortune}）— ${ylLot.title}\n- 感情狀態：${state.yuelaoLoveStatus}\n- 籤詩：${ylLot.poem}`;
      rules =
        '請嚴格依固定版面結構作答（每段皆用人設口氣，嚴禁編造任何牌陣；標題只寫標題本身，勿把說明抄進標題）：\n' +
        '- 開頭用 `> ` 寫一句話雙籤壓軸總結論。\n' +
        `- 標題 \`## 一、淺草觀音籤 × ${templeName} 呼應與差異\`：先白話解讀${templeName}壓軸籤意與典故，再對照前面的淺草觀音籤——兩邊哪裡說法一致、哪裡補充了不同層面的提醒（選 1～2 句用 ==...==）。\n` +
        '- 標題 `## 二、旅程總結與分階段行動`：統合兩方神明指引，用 `### 第 1 階段...`、`### 第 2 階段...` 搭配 `1.` `2.` 給出務實步驟。\n' +
        '- 標題 `## 三、結語`：2～3 句以該人設口氣為這趟問事旅程收官。';
      oracleFusionBlock = `\n\n---\n【前站紀錄：東京淺草寺觀音一百籤】\n${sensojiBlock}\n\n【壓軸：${templeName}】\n${tMeta}`;
    } else if (hasSensoji && hasCards && hasTemple) {
      roleHeader = `你是一位同時精通「東京淺草寺觀音一百籤」、「西方 ${systemDisplay} 牌陣」與「台灣${templeName}」的總合參解讀師。`;
      modeHint = `使用者走完完整三站問事旅程（淺草觀音籤 ＋ ${systemDisplay} ＋ ${templeName}），請以壓軸總解讀整合三方訊息收官。`;
      const tMeta = fusionMode
        ? `- ${templeName}：第 ${kLot.number} 籤（${kLot.ganzhi}）— ${kLot.title}\n- 籤詩：${kLot.poem}\n- 基礎解曰：${kLot.meaning || ''}`
        : `- ${templeName}：第 ${ylLot.number} 籤（${ylLot.fortune}）— ${ylLot.title}\n- 感情狀態：${state.yuelaoLoveStatus}\n- 籤詩：${ylLot.poem}`;
      const pairHint =
        count === 1
          ? `聚焦唯一核心牌「${formattedCards[0].label}」如何串聯兩支靈籤`
          : `精要拆解關鍵牌組（${pairsText}，用 \`### 組合 1+2：...\`）如何呼應神明提醒`;
      const tNum = fusionMode ? kLot.number : ylLot.number;
      const tTitle = fusionMode ? kLot.title : ylLot.title;
      const tShort = fusionMode ? '七王爺' : '霞海月老';
      const sigFor3 = getSelectedSignificator();
      const sigSub = sigFor3 ? `先用 \`### 指示牌：${sigFor3.name}\` 獨立寫出主體定位與元素呼應（約 200 字），再` : '';
      oracleFusionBlock =
        `\n\n---\n【問事旅程壓軸總解讀（三方合參）】\n■ 前站・東京淺草寺觀音一百籤：\n${sensojiBlock}\n\n■ 壓軸・${templeName}：\n${tMeta}\n\n` +
        `請嚴格依下方 \`##\` 與 \`###\` 結構完整展開（全程用人設口氣、每小節寫滿寫透至總字數約 2,200～2,600 字；標題只寫標題本身，勿抄說明、勿外包粗體、勿畫表格）：\n` +
        `- 開頭第一行直接用 \`> \` 寫一句話三方壓軸總結論（正面點出錄取／成敗整體傾向與核心狀態）。\n` +
        `- 標題 \`## 一、三方神諭總體對照\`，內部依序拆成三個三級子標題：\n` +
        `  1) \`### 淺草寺第 ${sLot.number} 番（${sLot.fortune || ''}）\`：逐句白話拆解四句五言詩扣回你的現實處境與等待時間線，並誠實點破不利批註絕不美化（約 350 字）。\n` +
        `  2) \`### ${tShort}第 ${tNum} 籤：${tTitle}\`：先白話講清典故精髓，再逐句對應現況與外在時機（約 350 字）。\n` +
        `  3) \`### 三方視角分工與核心共識\`：說清三方不是矛盾而是「當下阻力 × 外在時機 × 心理與後續空間」的觀察分工，牌陣在此僅用 1～2 句帶過方向，細節留到下一章（約 220 字）。\n` +
        `- 標題 \`## 二、牌陣核心脈絡與關鍵破口\`：${sigSub}${pairHint}（每組相鄰牌寫滿 250～300 字，融入大牌逆位回溯課題、真實內心戲與生活情境；遇轉折或收尾牌明確拆出「原目標後續 vs. 外部新選項」兩種現實走向；全篇僅挑 1～2 處最重要結論用 ==...==）。\n` +
        `- 標題 \`## 三、最終分階段行動方案\`：依【占卜日期】拆成 \`### 第 1 階段（具體日期區間）：...\`、\`### 第 2 階段（具體日期區間）：...\`（必要時可加第 3 階段），每階段用 \`1.\` \`2.\` 寫清具體做法與背後原因，並附 1 則精簡可直接套用的實用話術或檢核清單（約 500 字）。\n` +
        `- 標題 \`## 四、結語\`：約 180～220 字給出不迴避的整體傾向收束，若已把淺草凶籤綁在神木上請溫柔呼應，最後以人設核心精神圓滿收官。`;
    } else if (fusionMode) {
      roleHeader = `你是一位同時精通「西方 ${systemDisplay} 占卜心理與牌陣結構」與「台灣傳統六十甲子籤（東港鎮海宮七王爺靈籤）」的解讀師。`;
      modeHint = '請以「牌陣 × 七王爺籤詩」雙軌合參視角作答（不要提及淺草寺或月老）。';
      oracleFusionBlock =
        `\n\n---\n【七王爺靈籤合參（自動啟用）】\n- 籤號：第 ${kLot.number} 籤（${kLot.ganzhi}）— ${kLot.title}\n- 籤屬：${kLot.attribute || ''}\n- 籤詩：${kLot.poem}\n- 基礎解曰：${kLot.meaning || ''}\n\n` +
        `請嚴格依下方 \`##\` 與 \`###\` 結構完整展開（全程用人設口氣、每小節寫滿寫透至總字數約 2,000～2,500 字；標題只寫標題本身，勿抄說明、勿外包粗體、勿畫表格）：\n` +
        `- 開頭用 \`> \` 寫一句話東西方共鳴核心結論（正面點出整體傾向）。\n` +
        `- 標題 \`## 一、七王爺的提醒與視角對照\`，內部依序拆成兩個三級子標題：\n` +
        `  1) \`### 七王爺第 ${kLot.number} 籤：${kLot.title}\`：先白話講清典故精髓，再逐句扣回你的現實處境與外在時機（約 400 字）。\n` +
        `  2) \`### 東西方視角分工與核心共識\`：說清七王爺看的是外在時機，西方牌陣看的是當下心態與破口（牌陣細節留到下一章勿重複，約 240 字）。\n` +
        `- 標題 \`## 二、牌陣逐一拆解與關鍵破口\`：若有指示牌先用 \`### 指示牌：...\` 獨立寫出主體定位（約 200 字），再用 \`### 組合 1+2：...\` 逐組寫滿 250～300 字（含真實內心戲、逆位課題與兩種現實走向；全篇限挑 1～2 處用 ==...==）。\n` +
        `- 標題 \`## 三、東西方整合與分階段行動\`：依【占卜日期】用 \`### 第 1 階段（具體日期區間）：...\`、\`### 第 2 階段（具體日期區間）：...\` 搭配 \`1.\` \`2.\` 寫清具體做法與背後原因，並附 1 則精簡可用話術或檢核清單（約 480 字）。\n` +
        `- 標題 \`## 四、結語\`：約 180～220 字給出明確傾向判斷並以該人設口氣收尾。`;
    } else if (yuelaoMode) {
      roleHeader = `你是一位同時精通「西方 ${systemDisplay} 關係牌陣與心理洞察」與「台北霞海城隍廟月老姻緣籤詩解讀」的感情神諭解讀師。`;
      modeHint = '請以「牌陣 × 霞海月老靈籤」東西方姻緣雙軌合參視角作答（不要提及淺草寺或七王爺）。';
      oracleFusionBlock =
        `\n\n---\n【台北霞海城隍廟月老靈籤合參（自動啟用）】\n- 月老靈籤：第 ${ylLot.number} 籤（${ylLot.fortune}）— 典故：${ylLot.title}\n- 感情狀態：${state.yuelaoLoveStatus}\n- 籤詩原文：${ylLot.poem}\n\n` +
        `請嚴格依下方 \`##\` 與 \`###\` 結構完整展開（全程用人設口氣、每小節寫滿寫透至總字數約 2,000～2,500 字；標題只寫標題本身，勿抄說明、勿外包粗體、勿畫表格）：\n` +
        `- 開頭用 \`> \` 寫一句話姻緣共鳴核心結論（正面點出整體傾向）。\n` +
        `- 標題 \`## 一、霞海月老的紅線提點\`，內部依序拆成兩個三級子標題：\n` +
        `  1) \`### 霞海月老第 ${ylLot.number} 籤：${ylLot.title}\`：先白話講清典故精髓，再逐句扣回感情現況與外在緣分時機（約 400 字）。\n` +
        `  2) \`### 月老與牌陣的視角對照\`：說清月老看的是外在緣分時機，牌陣看的是雙方互動心態與卡點（牌陣細節留到下一章勿重複，約 240 字）。\n` +
        `- 標題 \`## 二、牌陣逐一拆解與關係破口\`：若有指示牌先用 \`### 指示牌：...\` 獨立寫出主體定位（約 200 字），再用 \`### 組合 1+2：...\` 逐組寫滿 250～300 字（含雙方真實內心戲、盲點與兩種關係走向；全篇限挑 1～2 處用 ==...==）。\n` +
        `- 標題 \`## 三、月老 × 牌陣分階段行動\`：依【占卜日期】用 \`### 第 1 階段（具體日期區間）：...\`、\`### 第 2 階段（具體日期區間）：...\` 搭配 \`1.\` \`2.\` 寫清具體做法與背後原因，並附 1 則精簡溝通範例（約 480 字）。\n` +
        `- 標題 \`## 四、結語\`：約 180～220 字給出明確傾向判斷並以該人設口氣收尾。`;
    } else {
      roleHeader = `你是一位精通 ${systemDisplay} 牌陣結構與情境分析的占卜解讀師。`;
      modeHint = `請以純 ${systemDisplay} 問事視角作答，不要提及求籤、淺草寺、七王爺、月老或合參；開頭先用 \`> \` 寫出一句話結論，再以清晰的 \`##\` 二級標題章節完整呈現牌陣脈絡解析與具體行動建議。`;
    }

    const metaLines = [
      `【解讀師風格】${persona.label}`,
      `【解讀篇幅】${depth.label}`,
      `【問題】${question}`,
      `【占卜日期】${todayStr}`,
    ];
    if (hasCards) {
      metaLines.push(`【占卜主題】${state.category}`, `【觀察期間】${state.timeframe}`);
    }
    const sig = hasCards ? getSelectedSignificator() : null;
    if (sig) metaLines.push(`【指示牌】${sig.name}`);
    if (hasCards) metaLines.push(`【牌陣】${spreadLabel}`);

    const ritualLine =
      hasCards && state.cutIndex > 0
        ? `\n【抽牌脈絡】使用者於第 ${state.cutIndex} 張處切牌後依序親選此牌陣，請尊重此牌陣順序。`
        : '';

    let diagnosisSection = '';
    if (hasCards && window.OracleEngine) {
      const diag = window.OracleEngine.analyzeSpread(state.pickedCards, state.systemName, kLot, ylLot, sLot);
      const diagText = window.OracleEngine.formatDiagnosisForPrompt(diag);
      if (diagText) diagnosisSection = `\n\n${diagText}`;
    }

    const applicableRules = buildApplicableRules(state.systemName, hasCards, hasTemple, hasSensoji);
    const introTarget = hasCards ? systemDisplay : '東京淺草寺觀音一百籤';
    const cardsChunk = hasCards ? `\n${cardsListText}${ritualLine}` : '';

    const endDepthLock = depth.endLock ? `\n\n${depth.endLock}` : '';
    return (
      `你現在的唯一身分是「${persona.label}」，同時也是${roleHeader.replace('你是一位', '')}\n\n` +
      `${applicableRules}\n\n${depth.instruction}\n\n` +
      `我想透過 ${introTarget} 占卜以下問題（${modeHint}）：\n\n` +
      `${metaLines.join('\n')}${cardsChunk}${diagnosisSection}\n\n${rules}${oracleFusionBlock}${endDepthLock}` +
      `\n\n---\n【最高優先｜現在立刻入戲為「${persona.label}」開始作答！】\n` +
      `${persona.instruction}\n` +
      `【絕對鐵律】從第一句 \`> \` 到最後一句結語，每一個 \`##\` 與 \`###\` 段落都必須徹底維持「${persona.label}」鮮明的口頭禪與語氣，絕不退回中庸 AI 腔、絕不稱呼「使用者」！${persona.voiceLock}`
    );
  }

  function buildFollowupPromptLocal(previousReading, followupQuestion, previousFollowups = []) {
    const persona = getPersonaProfile(state.personaTone);
    const depth = getDepthProfile(state.readingDepth);
    const systemDisplay = state.systemName === 'Tarot' ? '塔羅牌 (Tarot)' : '雷諾曼 (Lenormand)';

    let prevClean = (previousReading || '').trim();
    if (prevClean.length > 1800) prevClean = prevClean.slice(0, 1800) + '\n…（前文略）';

    let historyBlock = '';
    if (Array.isArray(previousFollowups) && previousFollowups.length) {
      const lines = ['\n【前次延伸追問紀錄】'];
      previousFollowups.forEach((item, idx) => {
        if (item.q && item.a) lines.push(`追問 ${idx + 1}：${item.q.trim()}\n回應 ${idx + 1}：${item.a.trim().slice(0, 600)}`);
      });
      if (lines.length > 1) historyBlock = lines.join('\n\n') + '\n';
    }

    const grounding = [];
    if (hasWesternReady()) {
      const cardsList = state.pickedCards
        .map((c, i) => `${i + 1}. ${c.isReversed ? `${c.name}（逆位）` : c.name}`)
        .join('\n');
      grounding.push(
        `【本次真實抽出的全部牌面（${systemDisplay}，共 ${state.pickedCards.length} 張）】\n${cardsList}\n【反幻覺鐵律】只能引用上述真實牌名；嚴禁加抽或編造清單之外的任何牌名！`
      );
    } else {
      grounding.push('【未使用西方牌陣】本次旅程未抽塔羅或雷諾曼牌，嚴禁編造任何牌名！');
    }

    const sLot = getSelectedSensojiLot();
    if (sLot) {
      grounding.push(`【本次淺草寺觀音籤】第 ${sLot.number} 番（${sLot.fortune}）：${sLot.poem}`);
    } else {
      grounding.push('【未抽淺草寺籤】嚴禁提及淺草寺觀音籤！');
    }

    const kLot = getSelectedSevenKingsLot();
    const ylLot = getSelectedYueLaoLot();
    if (kLot) {
      grounding.push(`【本次合參七王爺靈籤】第 ${kLot.number} 籤（${kLot.title}）：${kLot.poem}`);
    } else if (ylLot) {
      grounding.push(`【本次合參霞海月老靈籤】第 ${ylLot.number} 籤：${ylLot.poem}`);
    } else {
      grounding.push('【未向台灣廟宇求籤】本次未向七王爺或月老求籤，嚴禁提及七王爺或月老！');
    }

    const origQ = state.question.trim() ? `【原占卜問題】${state.question.trim()}\n` : '';
    return (
      `【前次解讀紀錄（供延續脈絡參考）】\n${prevClean}\n${historyBlock}\n---\n` +
      `${origQ}${grounding.join('\n')}\n\n` +
      `【延伸追問】（嚴守性別中立「你／對方」、嚴禁「使用者」；${depth.followupHint}；直接分段勿濫用圓點，挑 1～2 句重點用 ==...==）\n` +
      `${followupQuestion.trim()}\n\n` +
      `【人格切換與一致鎖定 — 現在你的唯一身分是「${persona.label}」】\n${persona.instruction}\n` +
      `【切換鐵律】保留前文問題背景與上述真實牌籤資料，但立刻完全切換為「${persona.label}」的思考優先順序與語氣，嚴禁把前次解讀若為其他人格的口吻延續或混合進來！${persona.voiceLock}`
    );
  }

  // =========================================================
  // DIRECT BROWSER -> GEMINI SSE STREAMING WITH 503 FALLBACK
  // =========================================================
  function sleepMs(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async function streamGeminiDirect(promptText, onDelta) {
    const apiKey = getSavedApiKey();
    if (!apiKey) {
      throw new Error(
        '尚未設定 Gemini API Key。請點右上角「設定 API Key」貼入你的金鑰（僅存於你的瀏覽器），或直接按「一鍵複製完整 Prompt」貼至網頁版 Gemini。'
      );
    }

    let lastErr = null;
    const retryDelays = [0, 1500, 3000];
    for (const delay of retryDelays) {
      if (delay > 0) await sleepMs(delay);
      for (const model of GEMINI_FALLBACK_MODELS) {
        let emitted = false;
        try {
          const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:streamGenerateContent?alt=sse&key=${encodeURIComponent(
            apiKey
          )}`;
          const res = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: promptText }] }],
              generationConfig: { temperature: 0.75 },
            }),
            signal: state.abortController.signal,
          });

          if (!res.ok) {
            const errJson = await res.json().catch(() => ({}));
            const msg = errJson?.error?.message || `HTTP ${res.status}`;
            if ((res.status === 503 || res.status === 429 || res.status === 404) && !emitted) {
              lastErr = new Error(`${model}: ${msg}`);
              continue;
            }
            throw new Error(`Gemini API 錯誤 (${res.status})：${msg}`);
          }

          const reader = res.body.getReader();
          const decoder = new TextDecoder('utf-8');
          let buffer = '';

          while (true) {
            const { value, done } = await reader.read();
            if (done) break;
            buffer += decoder.decode(value, { stream: true });
            const blocks = buffer.split(/\r?\n\r?\n/);
            buffer = blocks.pop() || '';

            for (const block of blocks) {
              const dataLines = block
                .split(/\r?\n/)
                .filter((l) => l.startsWith('data:'))
                .map((l) => l.slice(5).trim())
                .filter(Boolean);
              if (!dataLines.length) continue;
              const rawJson = dataLines.join('\n');
              if (rawJson === '[DONE]') continue;
              const parsed = JSON.parse(rawJson);
              const parts = parsed?.candidates?.[0]?.content?.parts || [];
              for (const part of parts) {
                if (part.text) {
                  emitted = true;
                  onDelta(part.text);
                }
              }
            }
          }
          return;
        } catch (err) {
          if (err.name === 'AbortError') throw err;
          lastErr = err;
          const msg = String(err.message || '');
          const isTransient =
            msg.includes('503') ||
            msg.includes('UNAVAILABLE') ||
            msg.includes('429') ||
            msg.includes('404') ||
            msg.toLowerCase().includes('high demand');
          if (!emitted && isTransient) continue;
          throw err;
        }
      }
    }
    if (lastErr) throw lastErr;
  }

  // Journal helpers
  function loadJournal() {
    try {
      const list = JSON.parse(localStorage.getItem(JOURNAL_KEY) || '[]');
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function saveJournalList(list) {
    try {
      localStorage.setItem(JOURNAL_KEY, JSON.stringify(list.slice(0, 40)));
    } catch (_) {}
    updateJournalBadge();
  }

  function updateJournalBadge() {
    els.journalCountBadge.textContent = String(loadJournal().length);
  }

  function addCurrentToJournal(silent = false) {
    if (!hasSensojiReady() && !hasWesternReady()) return;
    const list = loadJournal();
    const sLot = getSelectedSensojiLot();
    const kLot = getSelectedSevenKingsLot();
    const ylLot = getSelectedYueLaoLot();

    const badges = [];
    if (sLot) badges.push(`✦ 淺草第 ${sLot.number} 番（${sLot.fortune}）`);
    if (hasWesternReady()) {
      badges.push(`${state.systemName === 'Tarot' ? '塔羅' : '雷諾曼'} ${state.pickedCards.length} 張`);
    }
    if (kLot) badges.push(`✦ 七王爺第 ${kLot.number} 籤（${kLot.ganzhi}）`);
    if (ylLot) badges.push(`✦ 霞海月老第 ${ylLot.number} 籤（${ylLot.fortune}）`);

    const entryId = state.currentJournalId || `j-${Date.now()}`;
    state.currentJournalId = entryId;

    const entry = {
      id: entryId,
      createdAt: new Date().toLocaleString('zh-TW', { hour12: false }),
      journeyOrigin: state.journeyOrigin,
      sensojiEnabled: state.sensojiEnabled,
      sensojiNumber: sLot ? String(sLot.number) : '',
      sensojiTied: state.sensojiTied,
      westernEnabled: state.westernEnabled,
      systemName: state.systemName,
      category: state.category,
      timeframe: state.timeframe,
      personaTone: state.personaTone,
      readingDepth: state.readingDepth,
      question: state.question.trim() || `（${state.category}・${state.timeframe}）`,
      cards: hasWesternReady() ? state.pickedCards : [],
      templeStageOpen: state.templeStageOpen,
      templeDeity: state.templeDeity,
      lotNumber: kLot ? String(kLot.number) : '',
      yuelaoNumber: ylLot ? String(ylLot.number) : '',
      yuelaoLoveStatus: state.yuelaoLoveStatus,
      lotLabel: badges.join(' ＋ '),
      journeyArchive: state.journeyArchive,
      lastModeKey: state.lastModeKey || computeActiveModeKey(),
      interpretation: state.interpretation,
      followups: state.followups.filter((f) => !f.failed),
    };

    const existingIdx = list.findIndex((item) => item.id === entryId);
    if (existingIdx !== -1) {
      entry.createdAt = list[existingIdx].createdAt;
      list[existingIdx] = entry;
    } else {
      list.unshift(entry);
    }
    saveJournalList(list);
    if (!silent) showToast('已存入占卜日記，隨時可從右上角回看覆盤');
  }

  function renderJournalModal() {
    const list = loadJournal();
    if (!list.length) {
      els.journalList.innerHTML =
        '<div class="journal-empty">目前還沒有儲存任何占卜日記。<br/>完成解讀後會自動紀錄，或點選「收入占卜日記」保存！</div>';
      return;
    }

    els.journalList.innerHTML = '';
    const frag = document.createDocumentFragment();
    list.forEach((entry) => {
      const cardNames = (entry.cards || [])
        .map((c) => (c.isReversed ? `${c.name}（逆）` : c.name))
        .join(' / ');
      const div = document.createElement('div');
      div.className = 'journal-entry';
      div.innerHTML = `
        <div class="journal-entry-top">
          <span>${escapeHtml(entry.createdAt)} · ${escapeHtml(entry.category || '日常占卜')} · ${escapeHtml(getPersonaProfile(entry.personaTone).label)}</span>
          <span>${escapeHtml(entry.lotLabel || '純牌陣')}</span>
        </div>
        <p class="journal-entry-q">${escapeHtml(entry.question)}</p>
        ${cardNames ? `<div class="journal-entry-cards">牌陣：${escapeHtml(cardNames)}</div>` : ''}
        <div class="journal-entry-actions">
          <button type="button" class="pill pill-sm btn-j-load">載入檢視</button>
          <button type="button" class="pill pill-sm btn-j-copy">複製紀錄</button>
          <button type="button" class="pill pill-sm btn-j-del">刪除</button>
        </div>
      `;

      div.querySelector('.btn-j-load').addEventListener('click', () => {
        state.journeyOrigin = entry.journeyOrigin === 'sensoji' ? 'sensoji' : 'western';
        state.sensojiEnabled = Boolean(entry.sensojiNumber);
        state.sensojiNumber = entry.sensojiNumber ? String(entry.sensojiNumber) : '';
        state.sensojiTied = Boolean(entry.sensojiTied);
        state.pickedCards = Array.isArray(entry.cards) ? entry.cards : [];
        state.westernEnabled = state.pickedCards.length > 0;
        state.systemName = entry.systemName === 'Lenormand' ? 'Lenormand' : 'Tarot';
        state.targetCount = state.pickedCards.length || 3;
        state.spreadLayout = state.targetCount === 9 ? 'box_of_9' : 'linear';
        state.flippedSlots = state.pickedCards.map((_, i) => i);
        state.phase = state.pickedCards.length > 0 ? 'done' : 'idle';
        state.templeDeity = entry.yuelaoNumber ? 'yuelao' : 'fusion';
        state.lotNumber = entry.lotNumber ? String(entry.lotNumber) : '';
        state.yuelaoNumber = entry.yuelaoNumber ? String(entry.yuelaoNumber) : '';
        state.yuelaoLoveStatus = entry.yuelaoLoveStatus || '單身求良緣';
        state.templeStageOpen = Boolean(state.lotNumber || state.yuelaoNumber);
        state.category = VALID_CATEGORIES.includes(entry.category) ? entry.category : '日常占卜';
        state.timeframe = VALID_TIMEFRAMES.includes(entry.timeframe) ? entry.timeframe : '今日指引';
        state.personaTone = PERSONA_PROFILES[entry.personaTone] ? entry.personaTone : 'gentle';
        state.readingDepth = entry.readingDepth === 'brief' ? 'brief' : 'detailed';
        state.question = entry.question || '';
        state.journeyArchive = Array.isArray(entry.journeyArchive) ? entry.journeyArchive : [];
        state.lastModeKey = entry.lastModeKey || computeActiveModeKey();
        state.interpretation = entry.interpretation || '';
        state.followups = Array.isArray(entry.followups) ? entry.followups : [];
        state.currentJournalId = entry.id || '';
        state.view = 'ritual';
        saveSession();
        els.journalModal.classList.add('hidden');
        renderView();
        renderResultSection();
        showToast('已載入歷史問事旅程紀錄');
      });

      div.querySelector('.btn-j-copy').addEventListener('click', async () => {
        const text = [
          `【占卜日期】${entry.createdAt}`,
          `【旅程組合】${entry.lotLabel || '純牌陣'}`,
          `【主題】${entry.category}（${entry.timeframe}）`,
          `【問題】${entry.question}`,
          cardNames ? `【牌陣】${cardNames}` : '',
          '',
          ...(entry.journeyArchive || []).map((ch) => `=== ${ch.title} ===\n${ch.text}\n`),
          entry.interpretation || '（尚未執行 AI 解讀）',
        ]
          .filter(Boolean)
          .join('\n');
        try {
          await navigator.clipboard.writeText(text);
          showToast('已複製整趟旅程紀錄');
        } catch (_) {}
      });

      div.querySelector('.btn-j-del').addEventListener('click', () => {
        saveJournalList(loadJournal().filter((item) => item.id !== entry.id));
        renderJournalModal();
      });

      frag.appendChild(div);
    });
    els.journalList.appendChild(frag);
  }

  function saveSession() {
    const payload = {
      view: state.view,
      journeyOrigin: state.journeyOrigin,
      sensojiEnabled: state.sensojiEnabled,
      sensojiNumber: state.sensojiNumber,
      sensojiTied: state.sensojiTied,
      westernEnabled: state.westernEnabled,
      systemName: state.systemName,
      allowReversal: state.allowReversal,
      targetCount: state.targetCount,
      spreadLayout: state.spreadLayout,
      significatorMode: state.significatorMode,
      significatorId: state.significatorId,
      autoSignificatorId: state.autoSignificatorId,
      phase: state.phase === 'done' ? 'done' : 'idle',
      cutIndex: state.cutIndex,
      pickedCards: state.pickedCards,
      flippedSlots: state.flippedSlots,
      templeStageOpen: state.templeStageOpen,
      templeDeity: state.templeDeity,
      lotNumber: state.lotNumber,
      yuelaoNumber: state.yuelaoNumber,
      yuelaoLoveStatus: state.yuelaoLoveStatus,
      category: state.category,
      timeframe: state.timeframe,
      personaTone: state.personaTone,
      readingDepth: state.readingDepth,
      question: state.question,
      journeyArchive: state.journeyArchive,
      lastModeKey: state.lastModeKey,
      interpretation: state.interpretation,
      followups: state.followups,
      personaReadings: state.personaReadings,
      currentJournalId: state.currentJournalId,
    };
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (_) {}
  }

  function restoreSession() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== 'object') return false;

      state.journeyOrigin = saved.journeyOrigin === 'western' ? 'western' : 'sensoji';
      state.sensojiEnabled = Boolean(saved.sensojiEnabled);
      state.sensojiNumber = saved.sensojiNumber ? String(saved.sensojiNumber) : '';
      state.sensojiTied = Boolean(saved.sensojiTied);
      state.westernEnabled = Boolean(saved.westernEnabled);
      state.systemName = saved.systemName === 'Lenormand' ? 'Lenormand' : 'Tarot';
      state.allowReversal = state.systemName === 'Tarot' ? Boolean(saved.allowReversal ?? true) : false;
      state.targetCount = [1, 3, 5, 7, 9].includes(Number(saved.targetCount)) ? Number(saved.targetCount) : 3;
      state.spreadLayout = state.targetCount === 9 ? 'box_of_9' : 'linear';
      state.significatorMode = ['auto', 'custom', 'none'].includes(saved.significatorMode)
        ? saved.significatorMode
        : 'auto';
      state.significatorId = saved.significatorId || '';
      state.autoSignificatorId = saved.autoSignificatorId || '';
      state.cutIndex = Number(saved.cutIndex || 0);
      state.pickedCards = Array.isArray(saved.pickedCards) ? saved.pickedCards : [];
      state.flippedSlots = Array.isArray(saved.flippedSlots) ? saved.flippedSlots : [];
      state.phase = state.pickedCards.length > 0 ? 'done' : 'idle';
      state.templeStageOpen = Boolean(saved.templeStageOpen);
      state.templeDeity = saved.templeDeity === 'yuelao' ? 'yuelao' : 'fusion';
      state.lotNumber = saved.lotNumber ? String(saved.lotNumber) : '';
      state.yuelaoNumber = saved.yuelaoNumber ? String(saved.yuelaoNumber) : '';
      state.yuelaoLoveStatus = saved.yuelaoLoveStatus || '單身求良緣';
      state.category = VALID_CATEGORIES.includes(saved.category) ? saved.category : '日常占卜';
      state.timeframe = VALID_TIMEFRAMES.includes(saved.timeframe) ? saved.timeframe : '今日指引';
      state.personaTone = PERSONA_PROFILES[saved.personaTone] ? saved.personaTone : 'gentle';
      state.readingDepth = saved.readingDepth === 'brief' ? 'brief' : 'detailed';
      state.question = saved.question || '';
      state.journeyArchive = Array.isArray(saved.journeyArchive) ? saved.journeyArchive : [];
      state.lastModeKey = saved.lastModeKey || '';
      state.interpretation = saved.interpretation || '';
      state.followups = Array.isArray(saved.followups) ? saved.followups : [];
      state.personaReadings =
        saved.personaReadings && typeof saved.personaReadings === 'object' ? saved.personaReadings : {};
      state.currentJournalId = saved.currentJournalId || '';

      const hasActiveProgress =
        (state.sensojiEnabled && Boolean(state.sensojiNumber)) ||
        (state.westernEnabled && state.pickedCards.length > 0) ||
        state.templeStageOpen;
      if (hasActiveProgress) {
        state.view = 'ritual';
        return true;
      }
      state.view = 'home';
      return false;
    } catch (_) {
      return false;
    }
  }

  function hasActiveJourneyProgress() {
    return (
      (state.sensojiEnabled && Boolean(state.sensojiNumber)) ||
      (state.westernEnabled && state.pickedCards.length > 0)
    );
  }

  function populateSignificatorOptions() {
    const deck = getActiveDeck();
    els.significatorSelect.innerHTML = '';
    const frag = document.createDocumentFragment();
    deck.forEach((card) => {
      const opt = document.createElement('option');
      opt.value = card.id;
      opt.textContent = card.name;
      frag.appendChild(opt);
    });
    els.significatorSelect.appendChild(frag);
    if (!deck.some((c) => c.id === state.significatorId) && deck.length) {
      state.significatorId = deck[0].id;
    }
    els.significatorSelect.value = state.significatorId;
    const sig = getSelectedSignificator();
    els.significatorMeaning.textContent = sig ? `牌義參考：${sig.meaning}` : '';
  }

  const PERSONA_HINTS = {
    gentle: '成熟知性的人生引路人，溫柔理解你、不灌空泛雞湯，陪你找回內在力量。',
    humorous: '天生自帶笑點的生活派麻吉，即興吐槽＋荒謬比喻，陪你笑著面對現實。',
    sharp: '冷豔有氣場的清醒姊姊，邏輯拆穿自我欺騙、不陪演戲，讓你正視現實。',
    strategic: '具備經營者視野的沉穩顧問，拉高視角看清局勢、敢給明確優先建議。',
  };

  function syncPersonaSelectors() {
    if (els.inlinePersonaSelector) {
      els.inlinePersonaSelector.querySelectorAll('[data-persona]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.persona === state.personaTone);
      });
    }
    if (els.activePersonaHint) {
      els.activePersonaHint.textContent = PERSONA_HINTS[state.personaTone] || PERSONA_HINTS.gentle;
    }
    if (els.inlineDepthSelector) {
      els.inlineDepthSelector.querySelectorAll('[data-depth]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.depth === state.readingDepth);
      });
    }
  }

  function renderJourneyStepper() {
    const showStepper = state.view === 'setup' || state.view === 'ritual';
    els.journeyStepper.classList.toggle('hidden', !showStepper);
    if (!showStepper) return;

    const sLot = getSelectedSensojiLot();
    const wDone = hasWesternReady();
    const tLot = getSelectedSevenKingsLot() || getSelectedYueLaoLot();

    const firstIsSensoji = state.journeyOrigin === 'sensoji';
    const step1 = firstIsSensoji
      ? { label: sLot ? `① 淺草第 ${sLot.number} 番（${sLot.fortune}）` : '① 淺草觀音籤', cls: sLot ? 'done' : 'active' }
      : { label: wDone ? `① ${state.systemName === 'Tarot' ? '塔羅' : '雷諾曼'} ${state.pickedCards.length} 張` : '① 西方牌陣', cls: wDone ? 'done' : 'active' };

    const step2 = firstIsSensoji
      ? { label: wDone ? `② ${state.systemName === 'Tarot' ? '塔羅' : '雷諾曼'} ${state.pickedCards.length} 張` : state.westernEnabled ? '② 加抽西方牌（進行中）' : '② 西方牌（可選）', cls: wDone ? 'done' : state.westernEnabled ? 'active' : '' }
      : { label: sLot ? `② 淺草第 ${sLot.number} 番（${sLot.fortune}）` : state.sensojiEnabled ? '② 加搖淺草籤（進行中）' : '② 淺草籤（可選）', cls: sLot ? 'done' : state.sensojiEnabled ? 'active' : '' };

    const deityLabel = state.templeDeity === 'yuelao' ? '霞海月老' : '七王爺';
    const step3 = {
      label: tLot ? `③ ${deityLabel}壓軸（第 ${tLot.number} 籤）` : state.templeStageOpen ? `③ ${deityLabel}壓軸（待填籤號）` : '③ 台灣神明壓軸（可選）',
      cls: tLot ? 'done' : state.templeStageOpen ? 'active' : '',
    };

    els.journeyStepsTrack.innerHTML = [step1, step2, step3]
      .map((st, idx) => `<span class="journey-step-pill ${st.cls}">${escapeHtml(st.label)}</span>${idx < 2 ? '<span class="journey-step-arrow">→</span>' : ''}`)
      .join('');
  }

  function renderFormState() {
    renderJourneyStepper();
    const sLot = getSelectedSensojiLot();
    if (els.setupJourneyPriorBanner) {
      const addingAfterSensoji = Boolean(sLot);
      els.setupJourneyPriorBanner.classList.toggle('hidden', !addingAfterSensoji);
      if (addingAfterSensoji) {
        els.setupPriorText.textContent = `✦ 已保留第 1 站「淺草寺第 ${sLot.number} 番（${sLot.fortune}）」，請選擇要加抽的西方牌組與張數，完成後將兩邊對照解讀！`;
      }
      els.btnBeginRitual.textContent = addingAfterSensoji ? '抽牌並與淺草籤對照 →' : '開始抽牌';
      els.btnBackToHome.textContent = addingAfterSensoji ? '← 回到淺草籤結果' : '← 返回主頁';
    }

    els.systemSelector.querySelectorAll('.pill').forEach((btn) => btn.classList.toggle('active', btn.dataset.system === state.systemName));
    if (state.systemName === 'Tarot') {
      els.reversalToggleRow.classList.remove('hidden');
      els.allowReversalToggle.checked = state.allowReversal;
    } else {
      els.reversalToggleRow.classList.add('hidden');
    }

    els.spreadSelector.querySelectorAll('.pill').forEach((btn) => btn.classList.toggle('active', Number(btn.dataset.count) === state.targetCount));
    if (els.significatorFieldBlock) els.significatorFieldBlock.classList.toggle('hidden', state.targetCount === 1);
    els.categorySelector.querySelectorAll('.pill').forEach((btn) => btn.classList.toggle('active', btn.dataset.category === state.category));
    els.timeframeSelector.querySelectorAll('.pill').forEach((btn) => btn.classList.toggle('active', btn.dataset.timeframe === state.timeframe));
    syncPersonaSelectors();

    els.questionInput.value = state.question;
    els.charCount.textContent = String(state.question.length);
    els.significatorModeSelector.querySelectorAll('.pill').forEach((btn) => btn.classList.toggle('active', btn.dataset.sigMode === state.significatorMode));
    els.significatorAutoHint.classList.toggle('hidden', state.significatorMode !== 'auto');
    els.significatorPickerWrap.classList.toggle('hidden', state.significatorMode !== 'custom');
    populateSignificatorOptions();
    els.btnResumeRitual.classList.toggle('hidden', !hasActiveJourneyProgress());
  }

  function renderView() {
    const inHome = state.view === 'home';
    const inSetup = state.view === 'setup';
    const inRitual = state.view === 'ritual';
    const inClosed = state.view === 'closed';

    els.homeView.classList.toggle('hidden', !inHome);
    els.setupView.classList.toggle('hidden', !inSetup);
    els.ritualView.classList.toggle('hidden', !inRitual);
    els.closedView.classList.toggle('hidden', !inClosed);

    if (inHome) {
      renderJourneyStepper();
      els.homeResumeRow.classList.toggle('hidden', !hasActiveJourneyProgress());
    } else if (inSetup) {
      renderFormState();
    } else if (inRitual) {
      renderJourneyStepper();
      syncPersonaSelectors();
      renderSummaryStrip();
      renderJourneyArchive();
      renderSensojiModule();
      renderWesternModule();
      renderTempleModule();
      renderStep3Controls();
      renderResultSection();
      renderJourneyNextCard();
    } else if (inClosed) {
      renderJourneyStepper();
    }
  }

  function renderSummaryStrip() {
    const sLot = getSelectedSensojiLot();
    const kLot = getSelectedSevenKingsLot();
    const ylLot = getSelectedYueLaoLot();

    const tags = [];
    if (state.westernEnabled) tags.push(state.category, state.timeframe);
    else tags.push('東京淺草寺・觀音百籤');
    if (sLot) tags.push(`淺草第 ${sLot.number} 番（${sLot.fortune}）`);
    if (hasWesternReady()) {
      const cardBrief = state.pickedCards.map((c) => (c.isReversed ? `${c.name}（逆）` : c.name)).join(' / ');
      tags.push(`${state.systemName === 'Tarot' ? '塔羅' : '雷諾曼'} ${state.pickedCards.length} 張：${cardBrief}`);
    }
    if (kLot) tags.push(`七王爺第 ${kLot.number} 籤`);
    if (ylLot) tags.push(`霞海月老第 ${ylLot.number} 籤`);
    tags.push(getPersonaProfile(state.personaTone).label, getDepthProfile(state.readingDepth).label);

    els.summaryTags.innerHTML = tags.filter(Boolean).map((t) => `<span class="meta-chip">${escapeHtml(t)}</span>`).join('');
    els.summaryQuestion.textContent =
      state.question.trim() ||
      (state.westernEnabled
        ? `（未填文字問題，將依「${state.category}・${state.timeframe}」整體指引解讀）`
        : '（未填文字問題，將為你解讀這支觀音籤此刻的整體提醒）');
    els.btnBackToForm.classList.toggle('hidden', !state.westernEnabled);

    const sig = getSelectedSignificator();
    if (state.westernEnabled && sig) {
      els.activeSignificatorBanner.classList.remove('hidden');
      const tagEl = els.activeSignificatorBanner.querySelector('.sig-tag');
      if (tagEl) tagEl.textContent = sig.modeLabel || '指示牌';
      els.activeSigName.textContent = `✦ ${sig.name}`;
      els.activeSigDesc.textContent = sig.meaning;
    } else {
      els.activeSignificatorBanner.classList.add('hidden');
    }

    els.idleDeckLabel.textContent = `${getDrawableDeck().length} 張${state.systemName === 'Tarot' ? '塔羅牌' : '雷諾曼牌'}`;
  }

  function renderJourneyArchive() {
    if (!state.journeyArchive.length) {
      els.journeyHistoryWrap.classList.add('hidden');
      els.journeyHistoryWrap.innerHTML = '';
      return;
    }
    els.journeyHistoryWrap.classList.remove('hidden');
    els.journeyHistoryWrap.innerHTML = state.journeyArchive
      .map(
        (ch, i) => `
      <details class="journey-chapter">
        <summary>
          <span>✦ 第 ${i + 1} 站回顧：${escapeHtml(ch.title)}</span>
          <span class="meta-chip">點擊展開回看</span>
        </summary>
        <div class="journey-chapter-body reading-prose">${renderMarkdown(ch.text)}</div>
      </details>`
      )
      .join('');
  }

  function renderSensojiModule() {
    const showSensoji =
      state.sensojiEnabled &&
      !state.templeStageOpen &&
      !(state.journeyOrigin === 'sensoji' && state.westernEnabled);
    els.sensojiStagePanel.classList.toggle('hidden', !showSensoji);
    if (!showSensoji) return;

    const lot = getSelectedSensojiLot();
    const isStep2 = state.journeyOrigin === 'western';
    els.sensojiStepKicker.textContent = isStep2 ? '❧ 第 2 站延伸・東京淺草寺觀音一百籤' : '❧ 第 1 站・東京淺草寺觀音一百籤';
    els.sensojiStepHeading.textContent = lot ? `第 ${lot.number} 番（${lot.fortune}）— 觀音籤詩與批註` : '靜心搖動籤筒，抽出屬於此刻的觀音籤';

    els.sensojiIdleBox.classList.toggle('hidden', Boolean(lot));
    els.sensojiSlipBox.classList.toggle('hidden', !lot);
    els.btnReshakeSensoji.classList.toggle('hidden', !lot || state.isStreaming);
    if (els.sensojiQuestionWrap) {
      els.sensojiQuestionWrap.classList.toggle('hidden', isStep2 && Boolean(state.question.trim()));
      if (els.sensojiQuestionInput && document.activeElement !== els.sensojiQuestionInput) {
        els.sensojiQuestionInput.value = state.question;
      }
    }
    els.sensojiCylinderVisual.classList.toggle('shaking', state.sensojiShaking);
    els.btnShakeSensoji.disabled = state.sensojiShaking;
    els.btnShakeSensoji.textContent = state.sensojiShaking ? '搖動籤筒中……' : '搖動籤筒求籤';

    if (!lot) return;

    els.sensojiSlipNum.textContent = `第 ${lot.number} 番`;
    els.sensojiSlipFortune.textContent = lot.fortune;
    els.sensojiSlipFortune.className = 'sensoji-fortune-badge';
    if (lot.fortune === '大吉' || lot.fortune === '吉') els.sensojiSlipFortune.classList.add('is-great');
    else if (lot.fortune === '凶') els.sensojiSlipFortune.classList.add('is-bad');

    const poemLines = String(lot.poem || '').split(/[，,、\s]+/).map((s) => s.trim()).filter(Boolean);
    els.sensojiSlipPoem.innerHTML =
      poemLines.length === 4
        ? `${escapeHtml(poemLines[0])}，${escapeHtml(poemLines[1])}<br/>${escapeHtml(poemLines[2])}，${escapeHtml(poemLines[3])}`
        : escapeHtml(lot.poem || '');
    els.sensojiSlipExplain.textContent = lot.explain || '';
    els.sensojiItemsGrid.innerHTML = Object.entries(lot.items || {})
      .map(([k, v]) => `<div class="sensoji-item-pill"><strong>${escapeHtml(k)}：</strong>${escapeHtml(v)}</div>`)
      .join('');
    if (lot.note) {
      els.sensojiSlipNote.textContent = `✦ 特別叮嚀：${lot.note}`;
      els.sensojiSlipNote.classList.remove('hidden');
    } else {
      els.sensojiSlipNote.classList.add('hidden');
    }

    const isBad = lot.fortune === '凶';
    els.sensojiBadLuckBox.classList.toggle('hidden', !isBad);
    if (isBad) {
      els.btnTieSensoji.classList.toggle('tied', state.sensojiTied);
      els.btnTieSensoji.textContent = state.sensojiTied
        ? '✓ 已將凶籤綁在神木上・把沉重交給觀音'
        : '✦ 將籤詩綁在神木上（留煞化厄）';
    }
  }

  function startSensojiShake() {
    if (state.sensojiShaking || !state.sensojiLots.length) return;
    state.sensojiShaking = true;
    state.sensojiTied = false;
    els.sensojiShakerStatus.textContent = '靜心默念你掛念的事，籤筒輕搖中……';
    renderSensojiModule();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => {
      const picked = state.sensojiLots[Math.floor(Math.random() * state.sensojiLots.length)];
      state.sensojiShaking = false;
      state.sensojiNumber = String(picked.number);
      state.sensojiTied = false;
      state.interpretation = '';
      state.followups = [];
      saveSession();
      renderView();
      showToast(`已抽出東京淺草寺 第 ${picked.number} 番（${picked.fortune}）`);
    }, reduced ? 180 : 1050);
  }

  function loadSensojiByNumber(num) {
    const n = Number(num);
    if (!Number.isInteger(n) || n < 1 || n > 100) {
      showToast('請輸入 1～100 之間的淺草寺籤番號');
      return;
    }
    state.sensojiNumber = String(n);
    state.sensojiTied = false;
    state.interpretation = '';
    state.followups = [];
    saveSession();
    renderView();
    const lot = getSelectedSensojiLot();
    if (lot) showToast(`已帶出淺草寺 第 ${lot.number} 番（${lot.fortune}）`);
  }

  function getSlotLabel(idx, total, layout) {
    if (total === 1) return '核心指引';
    if (layout === 'box_of_9' && total === 9) return idx === 4 ? '#5 全局核心' : `#${idx + 1}（列${Math.floor(idx / 3) + 1}行${(idx % 3) + 1}）`;
    if (total === 5 && idx === 2) return '#3 核心主題';
    if (total === 7 && idx === 3) return '#4 核心主題';
    return `第 ${idx + 1} 張`;
  }

  function isCenterSlot(idx, total, layout) {
    if (layout === 'box_of_9' && total === 9) return idx === 4;
    if (total === 5) return idx === 2;
    if (total === 7) return idx === 3;
    return false;
  }

  function renderWesternModule() {
    const showWestern =
      state.westernEnabled &&
      !state.templeStageOpen &&
      !(state.journeyOrigin === 'western' && state.sensojiEnabled);
    els.westernRitualCard.classList.toggle('hidden', !showWestern);
    if (!showWestern) {
      els.diagnosisCard.classList.add('hidden');
      return;
    }

    els.westernStepKicker.textContent =
      state.journeyOrigin === 'sensoji' ? '❧ 第 2 站延伸・加抽西方牌陣對照' : '❧ 第 1 站・西方牌陣洗牌與抽牌';

    els.phaseIdle.classList.toggle('hidden', state.phase !== 'idle');
    els.phaseShuffling.classList.toggle('hidden', state.phase !== 'shuffling');
    els.phaseCutting.classList.toggle('hidden', state.phase !== 'cutting');
    els.phasePicking.classList.toggle('hidden', state.phase !== 'picking');
    els.phaseDone.classList.toggle('hidden', state.phase !== 'done');
    els.btnStartShuffle.disabled = state.phase === 'shuffling';
    if (els.btnQuickDraw) els.btnQuickDraw.disabled = state.phase !== 'picking';
    els.btnStartShuffle.textContent = state.phase === 'idle' ? '開始洗牌' : '重新洗牌';

    const statusText = {
      idle: '請點擊牌疊或「開始洗牌」',
      shuffling: '洗牌中，請在心中默念問題……',
      cutting: '請選擇切牌起點',
      picking: `請依序點選 ${state.targetCount} 張牌（已選 ${state.selectedIndices.length} / ${state.targetCount}）`,
      done: `已完成 ${state.targetCount} 張抽牌`,
    };
    els.ritualStatusText.textContent = statusText[state.phase];

    if (state.phase === 'cutting') {
      const len = state.orderedDeck.length;
      const c1 = Math.max(1, Math.floor(len * 0.33));
      const c2 = Math.max(1, Math.floor(len * 0.5));
      const c3 = Math.max(1, Math.floor(len * 0.68));
      els.cutLabel1.textContent = `第 ${c1} 張`;
      els.cutLabel2.textContent = `第 ${c2} 張`;
      els.cutLabel3.textContent = `第 ${c3} 張`;
      els.customCutRange.max = String(len - 1);
      els.customCutRange.value = String(c2);
      els.customCutVal.textContent = String(c2);
    }

    if (state.phase === 'picking') {
      els.pickCounterText.textContent = `請依序點選 ${state.targetCount} 張牌（已選 ${state.selectedIndices.length} / ${state.targetCount}）`;
      els.cutMetaBadge.textContent = `切牌點：第 ${state.cutIndex} 張`;
      renderFanGrid();
    }

    if (hasWesternReady()) {
      els.doneSummaryPill.textContent = `${state.systemName === 'Tarot' ? '塔羅牌' : '雷諾曼'}・${state.targetCount === 9 ? '9 宮格' : `${state.targetCount} 張`}`;
      els.doneCutPill.textContent = state.cutIndex > 0 ? `切牌點：第 ${state.cutIndex} 張` : '快速抽牌';
      renderSpreadCards();
      renderDiagnosisCard();
    } else {
      els.diagnosisCard.classList.add('hidden');
    }
  }

  function renderFanGrid() {
    els.fanGrid.innerHTML = '';
    const frag = document.createDocumentFragment();
    state.orderedDeck.forEach((_card, idx) => {
      const order = state.selectedIndices.indexOf(idx);
      const isPicked = order !== -1;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `fan-card mucha-back-surface${isPicked ? ' picked' : ''}`;
      btn.disabled = isPicked;
      btn.textContent = isPicked ? `#${order + 1}` : '';
      btn.addEventListener('click', () => handlePickCard(idx));
      frag.appendChild(btn);
    });
    els.fanGrid.appendChild(frag);
  }

  function renderSpreadCards() {
    const count = state.pickedCards.length;
    els.spreadDisplay.className = 'spread-grid';
    if (count === 9 && state.spreadLayout === 'box_of_9') els.spreadDisplay.classList.add('cols-box9');
    else if (count === 1) els.spreadDisplay.classList.add('cols-1');
    else if (count === 3) els.spreadDisplay.classList.add('cols-3');
    else if (count === 5) els.spreadDisplay.classList.add('cols-5');
    else els.spreadDisplay.classList.add('cols-7');

    const allFlipped = state.flippedSlots.length === count;
    els.btnRevealAll.textContent = allFlipped ? '全部已翻開' : '翻開全部牌面';
    els.btnRevealAll.disabled = allFlipped;

    els.spreadDisplay.innerHTML = '';
    const frag = document.createDocumentFragment();
    state.pickedCards.forEach((card, idx) => {
      const isFlipped = state.flippedSlots.includes(idx);
      const center = isCenterSlot(idx, count, state.spreadLayout);
      const slotLabel = getSlotLabel(idx, count, state.spreadLayout);
      const wrapper = document.createElement('div');
      wrapper.className = `flip-card${isFlipped ? ' flipped' : ''}${center ? ' is-center' : ''}`;
      wrapper.setAttribute('role', 'button');
      wrapper.setAttribute('tabindex', '0');
      let orientClass = 'neutral';
      let orientText = card.playingCard ? card.playingCard : '雷諾曼';
      if (state.systemName === 'Tarot') {
        orientClass = card.isReversed ? 'reversed' : 'upright';
        orientText = card.isReversed ? '逆位 Reversed' : '正位 Upright';
      }
      wrapper.innerHTML = `
        <div class="flip-card-inner">
          <div class="flip-face flip-back mucha-back-surface">
            <span class="slot-tag">${slotLabel}</span>
            <span class="tap-hint">點擊翻開牌面</span>
          </div>
          <div class="flip-face flip-front">
            <div class="mucha-card-top"><span>${slotLabel}</span><span>❧</span></div>
            <div class="mucha-arch-window">
              <img src="${getCardArtPath(card)}" alt="${escapeHtml(card.name)}" class="mucha-arch-art${card.isReversed ? ' reversed' : ''}" loading="lazy" />
              <span class="mucha-halo-badge">${escapeHtml(getCardBadge(card))}</span>
            </div>
            <div class="mucha-cartouche">
              <div class="card-title">${escapeHtml(card.name)}</div>
              <span class="orient-tag ${orientClass}">${orientText}</span>
              <div class="mucha-divider">── ✦ ──</div>
              <p class="card-meaning">${escapeHtml(card.meaning || '')}</p>
            </div>
          </div>
        </div>
      `;
      const flip = () => {
        if (!state.flippedSlots.includes(idx)) {
          state.flippedSlots.push(idx);
          saveSession();
          renderSpreadCards();
          renderDiagnosisCard();
        }
      };
      wrapper.addEventListener('click', flip);
      wrapper.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } });
      frag.appendChild(wrapper);
    });
    els.spreadDisplay.appendChild(frag);
  }

  function renderDiagnosisCard() {
    if (!els.diagnosisCard || !window.OracleEngine) return;
    if (!hasWesternReady() || state.flippedSlots.length !== state.pickedCards.length) {
      els.diagnosisCard.classList.add('hidden');
      return;
    }
    const diag = window.OracleEngine.analyzeSpread(
      state.pickedCards,
      state.systemName,
      getSelectedSevenKingsLot(),
      getSelectedYueLaoLot(),
      getSelectedSensojiLot()
    );
    if (!diag || (!diag.metrics.length && !diag.insights.length)) {
      els.diagnosisCard.classList.add('hidden');
      return;
    }
    els.diagnosisCard.classList.remove('hidden');
    els.diagnosisTitle.textContent = state.systemName === 'Tarot' ? '塔羅能量與結構即時診斷' : '雷諾曼氣場與組合結構診斷';
    els.diagnosisBadges.innerHTML = (diag.badges || []).map((b) => `<span class="meta-chip">${escapeHtml(b)}</span>`).join('');
    els.diagnosisBars.innerHTML = (diag.metrics || [])
      .map((m) => `<div class="diag-bar-item"><div class="diag-bar-top"><span>${escapeHtml(m.label)}</span><span>${m.count} 張（${m.pct}%）</span></div><div class="diag-track"><div class="diag-fill ${escapeHtml(m.key)}" style="width: ${Math.min(100, Math.max(0, m.pct))}%"></div></div></div>`)
      .join('');
    if (diag.combos && diag.combos.length) {
      els.diagnosisCombosWrap.classList.remove('hidden');
      els.diagnosisCombosList.innerHTML = diag.combos.map((cb) => `<div class="combo-item"><span class="combo-tag">${escapeHtml(cb.tag)}</span>${escapeHtml(cb.note)}</div>`).join('');
    } else els.diagnosisCombosWrap.classList.add('hidden');
    if (diag.insights && diag.insights.length) {
      els.diagnosisInsightsWrap.classList.remove('hidden');
      els.diagnosisInsightsList.innerHTML = diag.insights.map((ins) => `<li>${escapeHtml(ins)}</li>`).join('');
    } else els.diagnosisInsightsWrap.classList.add('hidden');
    if (diag.east_synergy) {
      els.diagnosisSynergyBox.classList.remove('hidden');
      els.diagnosisSynergyBadge.textContent = `${diag.east_synergy.oracle_name} × 牌陣對照`;
      els.diagnosisSynergyVerdict.textContent = diag.east_synergy.verdict;
      els.diagnosisSynergyDetail.textContent = diag.east_synergy.detail;
    } else els.diagnosisSynergyBox.classList.add('hidden');
  }

  function renderLotOptions() {
    els.lotSelect.innerHTML = '<option value="">-- 請選擇七王爺賜予的籤號 (1~60) --</option>';
    const frag = document.createDocumentFragment();
    state.lots.forEach((lot) => {
      const opt = document.createElement('option');
      opt.value = String(lot.number);
      opt.textContent = `第 ${lot.number} 籤（${lot.ganzhi}）— ${lot.title}`;
      frag.appendChild(opt);
    });
    els.lotSelect.appendChild(frag);
  }

  function renderYueLaoLotOptions() {
    els.yuelaoLotSelect.innerHTML = '<option value="">-- 請選擇月老賜予的籤號 (1~100) --</option>';
    const frag = document.createDocumentFragment();
    state.yuelaoLots.forEach((lot) => {
      const opt = document.createElement('option');
      opt.value = String(lot.number);
      opt.textContent = `第 ${lot.number} 籤（${lot.fortune}）— ${lot.title}`;
      frag.appendChild(opt);
    });
    els.yuelaoLotSelect.appendChild(frag);
  }

  function renderTempleModule() {
    els.templeJourneyPanel.classList.toggle('hidden', !state.templeStageOpen);
    if (!state.templeStageOpen) return;
    const isYueLao = state.templeDeity === 'yuelao';
    els.deitySwitchRow.querySelectorAll('[data-deity]').forEach((btn) => btn.classList.toggle('active', btn.dataset.deity === state.templeDeity));
    els.templeSevenKingsBox.classList.toggle('hidden', isYueLao);
    els.templeYueLaoBox.classList.toggle('hidden', !isYueLao);

    els.lotSelect.value = state.lotNumber;
    els.lotNumberQuick.value = state.lotNumber;
    const kLot = state.lots.find((x) => String(x.number) === String(state.lotNumber));
    if (kLot) {
      els.lotPreviewCard.classList.remove('hidden');
      els.btnClearLot.classList.remove('hidden');
      els.lotSlipNum.textContent = `第 ${kLot.number} 籤【${kLot.ganzhi}】`;
      els.lotSlipAttr.textContent = kLot.attribute || '';
      els.lotSlipTitle.textContent = `典故：${kLot.title}`;
      els.lotSlipPoem.textContent = kLot.poem;
      els.lotSlipMeaning.textContent = `基礎解曰：${kLot.meaning}`;
    } else {
      els.lotPreviewCard.classList.add('hidden');
      els.btnClearLot.classList.add('hidden');
    }

    els.yuelaoLotSelect.value = state.yuelaoNumber;
    els.yuelaoLotNumber.value = state.yuelaoNumber;
    els.yuelaoLoveStatus.value = state.yuelaoLoveStatus;
    const ylLot = state.yuelaoLots.find((x) => String(x.number) === String(state.yuelaoNumber));
    if (ylLot) {
      els.yuelaoPreviewCard.classList.remove('hidden');
      els.btnClearYueLao.classList.remove('hidden');
      els.yuelaoSlipNum.textContent = `第 ${ylLot.number} 籤`;
      els.yuelaoSlipFortune.textContent = ylLot.fortune || '';
      els.yuelaoSlipTitle.textContent = `典故：${ylLot.title}`;
      els.yuelaoSlipPoem.textContent = ylLot.poem;
      els.yuelaoSlipStatus.textContent = `感情狀態：${state.yuelaoLoveStatus}`;
    } else {
      els.yuelaoPreviewCard.classList.add('hidden');
      els.btnClearYueLao.classList.add('hidden');
    }
  }

  function renderStep3Controls() {
    const modeKey = computeActiveModeKey();
    const awaitingTemple = state.templeStageOpen && !hasTempleReady();
    const readyToShow = Boolean(modeKey) && !awaitingTemple && (!state.westernEnabled || hasWesternReady());
    els.step3Panel.classList.toggle('hidden', !readyToShow);
    els.ritualClosingBar.classList.toggle('hidden', !readyToShow);
    if (!readyToShow) return;

    const sLot = getSelectedSensojiLot();
    const kLot = getSelectedSevenKingsLot();
    const ylLot = getSelectedYueLaoLot();
    const deityName = kLot ? `七王爺第 ${kLot.number} 籤` : ylLot ? `霞海月老第 ${ylLot.number} 籤` : '';

    if (awaitingTemple) {
      els.step3Kicker.textContent = '❧ 等待輸入台灣神明籤號';
      els.step3Heading.textContent = '請先在上方填入求得的籤號，即可啟動壓軸總解讀';
      els.modeIndicator.textContent = '等待神明籤號';
      els.btnInterpretMain.textContent = '請先填入上方神明籤號';
      els.btnInterpretMain.disabled = true;
      return;
    }

    els.btnInterpretMain.disabled = state.isStreaming;
    renderQuickAddStrip(modeKey);

    if (modeKey === 'all_three') {
      els.step3Kicker.textContent = '❧ 壓軸終點・三方神諭總解讀';
      els.step3Heading.textContent = `淺草第 ${sLot.number} 番 × 西方牌陣 × ${deityName}`;
      els.modeIndicator.textContent = '三方壓軸總解讀';
      els.btnInterpretMain.textContent = '✦ 站內 AI 壓軸總解讀';
    } else if (modeKey === 'sensoji_temple') {
      els.step3Kicker.textContent = '❧ 壓軸終點・雙靈籤總解讀';
      els.step3Heading.textContent = `淺草第 ${sLot.number} 番 × ${deityName}`;
      els.modeIndicator.textContent = '雙靈籤總解讀';
      els.btnInterpretMain.textContent = '✦ 站內 AI 壓軸總解讀';
    } else if (modeKey === 'western_temple') {
      els.step3Kicker.textContent = '❧ 壓軸終點・東西方神諭合參';
      els.step3Heading.textContent = `西方牌陣 × ${deityName}`;
      els.modeIndicator.textContent = '東西方壓軸合參';
      els.btnInterpretMain.textContent = '✦ 站內 AI 壓軸總解讀';
    } else if (modeKey === 'sensoji_western') {
      els.step3Kicker.textContent = '❧ 第 2 站・牌與籤雙重對照';
      els.step3Heading.textContent = `淺草第 ${sLot.number} 番 × ${state.systemName === 'Tarot' ? '塔羅' : '雷諾曼'}`;
      els.modeIndicator.textContent = '淺草籤 × 西方牌對照';
      els.btnInterpretMain.textContent = '✦ 站內 AI 雙重對照解讀';
    } else if (modeKey === 'sensoji_only') {
      els.step3Kicker.textContent = '❧ 下一步・解讀或繼續加抽';
      els.step3Heading.textContent = `淺草第 ${sLot.number} 番（${sLot.fortune}）已抽出`;
      els.modeIndicator.textContent = `淺草第 ${sLot.number} 番（${sLot.fortune}）`;
      els.btnInterpretMain.textContent = '✦ 站內 AI 淺草解籤';
    } else {
      els.step3Kicker.textContent = '❧ 下一步・解讀或繼續加抽';
      els.step3Heading.textContent = `${state.systemName === 'Tarot' ? '塔羅' : '雷諾曼'} ${state.targetCount === 9 ? '9 宮格' : `${state.targetCount} 張`} 已抽出`;
      els.modeIndicator.textContent = `${state.systemName === 'Tarot' ? '塔羅' : '雷諾曼'}・${state.targetCount === 9 ? '9 宮格' : `${state.targetCount} 張`}`;
      els.btnInterpretMain.textContent = state.targetCount === 1 ? '✦ 站內 AI 1 張快占解讀' : '✦ 站內 AI 牌陣解讀';
    }
  }

  function getNextJourneyActions(modeKey) {
    const actions = [];
    if (modeKey === 'sensoji_only') {
      actions.push({
        pillLabel: '＋ 加抽塔羅／雷諾曼',
        badge: '✦ 視角延伸・東西對照',
        title: '✦ 加抽一副塔羅或雷諾曼',
        desc: '支援 1 張快占或 3～9 張牌陣，把牌和淺草籤放在一起對照呼應與差異。',
        run: () => {
          archiveCurrentStageIfNeeded();
          state.westernEnabled = true;
          state.phase = 'idle';
          state.pickedCards = [];
          state.flippedSlots = [];
          state.interpretation = '';
          state.followups = [];
          state.view = 'setup';
          saveSession();
          renderView();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      });
      actions.push({
        pillLabel: '＋ 請七王爺／霞海月老壓軸',
        badge: '✦ 壓軸終點・台灣神明',
        title: '✦ 直接請七王爺或霞海月老給意見',
        desc: '跳過西方牌，保留這支淺草籤，前往官方網站求籤回來做總解讀。',
        run: () => openTempleStage('fusion'),
      });
    } else if (modeKey === 'western_only') {
      actions.push({
        pillLabel: '＋ 加搖淺草觀音籤',
        badge: '✦ 視角延伸・站內加搖',
        title: '✦ 在站內加搖一支淺草觀音籤',
        desc: '在站內搖動觀音一百籤，把淺草籤與剛才的牌陣放在一起對照呼應與差異。',
        run: () => {
          archiveCurrentStageIfNeeded();
          state.sensojiEnabled = true;
          state.sensojiNumber = '';
          state.sensojiTied = false;
          state.interpretation = '';
          state.followups = [];
          saveSession();
          renderView();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
      });
      actions.push({
        pillLabel: '＋ 請七王爺／霞海月老壓軸',
        badge: '✦ 壓軸終點・台灣神明',
        title: '✦ 直接請七王爺或霞海月老給意見',
        desc: '不加淺草籤，保留剛才的牌陣，前往官網求籤回來做壓軸總解讀。',
        run: () => openTempleStage(state.category.includes('感情') || state.category.includes('復合') ? 'yuelao' : 'fusion'),
      });
    } else if (modeKey === 'sensoji_western') {
      actions.push({
        pillLabel: '＋ 請東港七王爺壓軸',
        badge: '✦ 壓軸終點・東港鎮海宮',
        title: '✦ 請七王爺賜六十甲子靈籤壓軸',
        desc: '保留前面的淺草籤與西方牌陣，前往鎮海宮官網求籤回來查看三方總解讀。',
        run: () => openTempleStage('fusion'),
      });
      actions.push({
        pillLabel: '＋ 請台北霞海月老壓軸',
        badge: '✦ 壓軸終點・台北霞海城隍廟',
        title: '✦ 請霞海月老賜百首姻緣籤壓軸',
        desc: '保留前面的淺草籤與西方牌陣，前往《你的在線月老》求籤回來查看總解讀。',
        run: () => openTempleStage('yuelao'),
      });
    }
    return actions;
  }

  function renderQuickAddStrip(modeKey) {
    if (!els.quickAddStrip || !els.quickAddButtons) return;
    const actions = getNextJourneyActions(modeKey);
    if (!actions.length || state.isStreaming) {
      els.quickAddStrip.classList.add('hidden');
      return;
    }
    els.quickAddStrip.classList.remove('hidden');
    els.quickAddTitle.textContent =
      modeKey === 'sensoji_western'
        ? '最後想再請台灣神明壓軸嗎？（選配）'
        : '還想多加一個角度一起合參嗎？（選配）';
    els.quickAddHint.textContent =
      '若要用外部 AI，可以先點右邊加抽再一次複製完整 Prompt；不加就直接往下按解讀或複製。';
    els.quickAddButtons.innerHTML = '';
    actions.forEach((act) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-quick-add';
      btn.textContent = act.pillLabel;
      btn.addEventListener('click', act.run);
      els.quickAddButtons.appendChild(btn);
    });
  }

  function archiveCurrentStageIfNeeded() {
    if (!state.interpretation || !state.lastModeKey) return;
    if (state.journeyArchive.some((ch) => ch.modeKey === state.lastModeKey)) return;
    state.journeyArchive.push({
      modeKey: state.lastModeKey,
      badge: els.resultModeBadge.textContent || '',
      title: els.resultTitle.textContent || '前站解讀紀錄',
      text: state.interpretation,
    });
  }

  function openTempleStage(deity = 'fusion') {
    archiveCurrentStageIfNeeded();
    state.templeStageOpen = true;
    state.templeDeity = deity === 'yuelao' ? 'yuelao' : 'fusion';
    state.interpretation = '';
    state.followups = [];
    saveSession();
    renderView();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderJourneyNextCard() {
    const modeKey = computeActiveModeKey();
    const hasTemple = modeKey === 'all_three' || modeKey === 'sensoji_temple' || modeKey === 'western_temple';
    if (hasTemple) {
      els.journeyNextCard.classList.add('hidden');
      els.closingPromptText.textContent = state.interpretation
        ? '✦ 台灣神明壓軸總解讀已完成，這趟問事旅程圓滿落幕！所有紀錄都已幫你收進占卜日記。'
        : '✦ 壓軸神明籤號已備齊！可按上方「站內 AI 壓軸總解讀」或「一鍵複製完整 Prompt」貼至外部 AI。';
      return;
    }

    if (!state.interpretation || state.isStreaming) {
      els.journeyNextCard.classList.add('hidden');
      els.closingPromptText.textContent =
        '若此刻已經得到想要的提醒，隨時可以停在這裡結束旅程，或開啟下一個問題。';
      return;
    }

    const actions = getNextJourneyActions(modeKey);
    if (!actions.length) {
      els.journeyNextCard.classList.add('hidden');
      return;
    }

    els.journeyNextKicker.textContent = '❧ 旅程延伸（完全自願，隨時可以停在這裡）';
    els.journeyNextTitle.textContent =
      modeKey === 'sensoji_western' ? '最後想請台灣神明給壓軸定見嗎？' : '看完解讀，還想多看一個角度嗎？';
    els.journeyNextLead.textContent =
      '到這裡已經是一次完整的占卜，你可以直接離開；如果想繼續往下走，這份結果會完整保留並一起對照解讀：';
    els.closingPromptText.textContent =
      '若此刻已經得到想要的提醒，隨時可以停在這裡結束旅程；如果想再補一個視角，點上方邀請卡繼續往下走就好。';
    els.journeyNextCard.classList.remove('hidden');
    els.journeyNextGrid.innerHTML = '';

    actions.forEach((act) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'journey-next-btn';
      btn.innerHTML = `<span class="journey-next-badge">${escapeHtml(act.badge)}</span><strong>${escapeHtml(act.title)}</strong><p>${escapeHtml(act.desc)}</p>`;
      btn.addEventListener('click', act.run);
      els.journeyNextGrid.appendChild(btn);
    });
  }

  function renderResultPersonaTabs() {
    if (!els.resultPersonaTabsWrap || !els.resultPersonaTabs) return;
    const modeKey = state.lastModeKey || computeActiveModeKey();
    if (!state.interpretation || !modeKey) {
      els.resultPersonaTabsWrap.classList.add('hidden');
      return;
    }
    els.resultPersonaTabsWrap.classList.remove('hidden');
    els.resultPersonaTabs.querySelectorAll('[data-tab-persona]').forEach((btn) => {
      const tone = btn.dataset.tabPersona;
      const key = `${modeKey}:${tone}`;
      const hasCache = Boolean(state.personaReadings[key] && state.personaReadings[key].text);
      btn.classList.toggle('active', tone === state.personaTone);
      btn.classList.toggle('has-cache', hasCache);
      btn.disabled = state.isStreaming;
      btn.setAttribute('aria-selected', tone === state.personaTone ? 'true' : 'false');
    });
  }

  function renderResultSection() {
    if (!state.interpretation) {
      els.resultPanel.classList.add('hidden');
      return;
    }
    els.resultPanel.classList.remove('hidden');
    els.resultMarkdown.innerHTML = renderMarkdown(state.interpretation);
    els.followupSection.classList.toggle('hidden', state.isStreaming);
    renderResultPersonaTabs();
    renderFollowupThread();
  }

  function getSuccessfulFollowupCount() {
    return state.followups.filter((item) => !item.failed).length;
  }

  function formatFriendlyError(errMsg) {
    const raw = String(errMsg || '');
    if (raw.includes('503') || raw.includes('UNAVAILABLE') || raw.toLowerCase().includes('high demand')) {
      return '目前 Gemini 伺服器暫時高負載忙碌（503），請稍候幾秒重新送出！';
    }
    if (raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED')) {
      return '目前 API 請求頻率偏高（429），請稍等 10～20 秒後再重新送出。';
    }
    return raw || '連線發生異常，請稍後再試。';
  }

  function renderFollowupControls() {
    const used = getSuccessfulFollowupCount();
    const remaining = Math.max(0, MAX_FOLLOWUPS - used);
    els.followupQuotaBadge.textContent = `剩餘 ${remaining} / ${MAX_FOLLOWUPS} 題`;
    const exhausted = remaining === 0;
    els.followupFormWrap.classList.toggle('hidden', exhausted);
    els.followupChipsRow.classList.toggle('hidden', exhausted);
    els.followupDoneNote.classList.toggle('hidden', !exhausted);
    if (!exhausted) {
      els.followupRow1.classList.toggle('hidden', used > 0);
      els.followupRow2.classList.remove('hidden');
      els.btnSendFollowup.disabled = state.isStreaming;
    }
  }

  function renderFollowupThread() {
    els.followupThread.innerHTML = '';
    const frag = document.createDocumentFragment();
    let okIndex = 0;
    state.followups.forEach((item, idx) => {
      const box = document.createElement('div');
      box.className = 'followup-item';
      const depthTxt = getDepthProfile(item.depth || state.readingDepth).label;
      const labelPrefix = item.failed ? '追問未完成' : `追問 ${++okIndex}`;
      box.innerHTML = `
        <div class="followup-q">${labelPrefix}（${escapeHtml(getPersonaProfile(item.tone).label)}・${escapeHtml(depthTxt)}）：${escapeHtml(item.q)}</div>
        <div class="reading-prose">${renderMarkdown(item.a || '思考中……')}</div>
      `;
      if (item.failed) {
        const retryRow = document.createElement('div');
        retryRow.className = 'followup-retry-row';
        const btnRetry = document.createElement('button');
        btnRetry.type = 'button';
        btnRetry.className = 'pill pill-sm';
        btnRetry.textContent = '↻ 重新送出這題';
        btnRetry.disabled = state.isStreaming;
        btnRetry.addEventListener('click', () => {
          const qText = item.q;
          state.followups.splice(idx, 1);
          runFollowupQueue([qText]);
        });
        retryRow.appendChild(btnRetry);
        box.appendChild(retryRow);
      }
      frag.appendChild(box);
    });
    els.followupThread.appendChild(frag);
    renderFollowupControls();
  }

  function startShuffle() {
    ensureAutoSignificator(true);
    renderSummaryStrip();
    const deck = getDrawableDeck();
    if (!deck.length) return;
    state.selectedIndices = [];
    state.pickedCards = [];
    state.flippedSlots = [];
    state.interpretation = '';
    state.followups = [];
    state.personaReadings = {};
    els.resultPanel.classList.add('hidden');
    state.phase = 'shuffling';
    renderWesternModule();
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shuffled = shuffleArray(deck);
    window.setTimeout(() => {
      state.orderedDeck = shuffled;
      state.phase = 'cutting';
      renderWesternModule();
    }, reduced ? 200 : 1100);
  }

  function applyCut(splitAt) {
    const len = state.orderedDeck.length;
    const safeSplit = Math.max(1, Math.min(len - 1, Number(splitAt)));
    state.orderedDeck = [...state.orderedDeck.slice(safeSplit), ...state.orderedDeck.slice(0, safeSplit)];
    state.cutIndex = safeSplit;
    state.selectedIndices = [];
    state.phase = 'picking';
    renderWesternModule();
  }

  function buildPickedCardObject(rawCard) {
    const isReversed = state.systemName === 'Tarot' && state.allowReversal ? Math.random() < 0.5 : false;
    const meaning = state.systemName === 'Tarot' ? (isReversed ? rawCard.reversed : rawCard.upright) : rawCard.meaning;
    return {
      id: rawCard.id,
      name: rawCard.name,
      symbol: rawCard.symbol || '✦',
      playingCard: rawCard.playingCard || '',
      isReversed,
      meaning,
    };
  }

  function handlePickCard(idx) {
    if (state.phase !== 'picking') return;
    if (state.selectedIndices.includes(idx) || state.selectedIndices.length >= state.targetCount) return;
    state.selectedIndices.push(idx);
    if (state.selectedIndices.length === state.targetCount) {
      state.pickedCards = state.selectedIndices.map((i) => buildPickedCardObject(state.orderedDeck[i]));
      state.flippedSlots = state.targetCount === 1 ? [0] : [];
      state.phase = 'done';
      saveSession();
      renderView();
      showToast(state.targetCount === 1 ? '已抽出今日核心指引牌！' : '選牌完成，點擊牌面或按「翻開全部牌面」揭曉');
    } else {
      renderWesternModule();
    }
  }

  function handleQuickDraw() {
    if (state.phase === 'picking' && state.orderedDeck.length >= state.targetCount) {
      const remainingPool = state.orderedDeck
        .map((_, idx) => idx)
        .filter((idx) => !state.selectedIndices.includes(idx));
      const need = Math.max(0, state.targetCount - state.selectedIndices.length);
      const autoPicked = shuffleArray(remainingPool).slice(0, need);
      const finalIndices = [...state.selectedIndices, ...autoPicked].slice(0, state.targetCount);
      state.selectedIndices = finalIndices;
      state.pickedCards = finalIndices.map((i) => buildPickedCardObject(state.orderedDeck[i]));
      state.flippedSlots = state.pickedCards.map((_, i) => i);
      state.phase = 'done';
      state.interpretation = '';
      state.followups = [];
      els.resultPanel.classList.add('hidden');
      saveSession();
      renderView();
      showToast('已依你切好的牌疊隨機抽出牌陣 ✦');
      return;
    }
    ensureAutoSignificator(true);
    renderSummaryStrip();
    const deck = getDrawableDeck();
    if (!deck.length) return;
    const shuffled = shuffleArray(deck);
    const autoCut = Math.max(1, Math.floor(Math.random() * (shuffled.length - 1)));
    const rotated = [...shuffled.slice(autoCut), ...shuffled.slice(0, autoCut)];
    state.orderedDeck = rotated;
    state.cutIndex = autoCut;
    state.pickedCards = rotated.slice(0, state.targetCount).map(buildPickedCardObject);
    state.flippedSlots = state.pickedCards.map((_, i) => i);
    state.phase = 'done';
    state.interpretation = '';
    state.followups = [];
    els.resultPanel.classList.add('hidden');
    saveSession();
    renderView();
  }

  async function runStreamInterpretation() {
    const modeKey = computeActiveModeKey();
    if (!modeKey) {
      showToast('請先完成搖籤或抽牌再啟動解讀');
      return;
    }
    if (state.templeStageOpen && !hasTempleReady()) {
      showToast('請先輸入七王爺或霞海月老的籤號');
      return;
    }
    if (!getSavedApiKey()) {
      if (els.noKeyModal) els.noKeyModal.classList.remove('hidden');
      return;
    }
    if (hasWesternReady() && state.flippedSlots.length < state.pickedCards.length) {
      state.flippedSlots = state.pickedCards.map((_, i) => i);
      renderSpreadCards();
      renderDiagnosisCard();
    }

    if (state.abortController) state.abortController.abort();
    state.abortController = new AbortController();
    state.isStreaming = true;
    state.lastModeKey = modeKey;
    state.interpretation = '';
    state.followups = [];

    els.resultPanel.classList.remove('hidden');
    els.resultError.classList.add('hidden');
    els.resultMarkdown.innerHTML = '';
    els.followupSection.classList.add('hidden');
    els.journeyNextCard.classList.add('hidden');
    els.streamIndicator.classList.remove('hidden');
    els.btnInterpretMain.disabled = true;

    const sLot = getSelectedSensojiLot();
    const kLot = getSelectedSevenKingsLot();
    const ylLot = getSelectedYueLaoLot();
    const toneName = getPersonaProfile(state.personaTone).label;
    const depthName = getDepthProfile(state.readingDepth).label;
    const westLabel = `${state.systemName === 'Tarot' ? '塔羅' : '雷諾曼'}${state.targetCount === 1 ? ' 1 張快占' : ` ${state.pickedCards.length} 張`}`;
    const templeLabel = kLot ? `七王爺第 ${kLot.number} 籤` : ylLot ? `霞海月老第 ${ylLot.number} 籤` : '';

    if (modeKey === 'all_three') {
      els.resultModeBadge.textContent = `❧ 壓軸總解讀・${toneName}・${depthName}`;
      els.resultTitle.textContent = `淺草第 ${sLot.number} 番 × ${westLabel} × ${templeLabel} 總解讀`;
    } else if (modeKey === 'sensoji_temple') {
      els.resultModeBadge.textContent = `❧ 雙靈籤壓軸總解讀・${toneName}・${depthName}`;
      els.resultTitle.textContent = `淺草第 ${sLot.number} 番 × ${templeLabel} 總解讀`;
    } else if (modeKey === 'western_temple') {
      els.resultModeBadge.textContent = `❧ 東西方合參總解讀・${toneName}・${depthName}`;
      els.resultTitle.textContent = `${westLabel} × ${templeLabel} 壓軸總解讀`;
    } else if (modeKey === 'sensoji_western') {
      els.resultModeBadge.textContent = `❧ 雙重對照解讀・${toneName}・${depthName}`;
      els.resultTitle.textContent = `淺草第 ${sLot.number} 番（${sLot.fortune}）× ${westLabel} 呼應與差異`;
    } else if (modeKey === 'sensoji_only') {
      els.resultModeBadge.textContent = `❧ 淺草寺觀音百籤・${toneName}・${depthName}`;
      els.resultTitle.textContent = `淺草寺第 ${sLot.number} 番（${sLot.fortune}）白話解籤`;
    } else {
      els.resultModeBadge.textContent = `❧ ${westLabel}・${toneName}・${depthName}`;
      els.resultTitle.textContent = `${state.category}・${state.timeframe} 解讀結果`;
    }

    els.resultPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });

    try {
      const prompt = buildReadingPromptLocal();
      await streamGeminiDirect(prompt, (chunk) => {
        state.interpretation += chunk;
        els.resultMarkdown.innerHTML = renderMarkdown(state.interpretation);
      });
      const cacheKey = `${modeKey}:${state.personaTone}`;
      state.personaReadings[cacheKey] = {
        text: state.interpretation,
        badge: els.resultModeBadge.textContent || '',
        title: els.resultTitle.textContent || '',
        followups: [],
      };
      els.followupSection.classList.remove('hidden');
      renderResultPersonaTabs();
      renderFollowupThread();
      saveSession();
      addCurrentToJournal(true);
    } catch (err) {
      if (err.name !== 'AbortError') {
        els.resultError.textContent = formatFriendlyError(err.message);
        els.resultError.classList.remove('hidden');
      }
    } finally {
      state.isStreaming = false;
      els.streamIndicator.classList.add('hidden');
      renderResultPersonaTabs();
      renderStep3Controls();
      renderJourneyNextCard();
    }
  }

  async function runFollowupQueue(questions) {
    state.followups = state.followups.filter((item) => !item.failed);
    const remaining = Math.max(0, MAX_FOLLOWUPS - getSuccessfulFollowupCount());
    const cleaned = (questions || []).map((s) => String(s || '').trim()).filter(Boolean).slice(0, remaining);
    if (!cleaned.length || !state.interpretation || state.isStreaming) {
      if (remaining === 0) showToast('本站的 2 次追問已使用完畢');
      return;
    }
    if (state.abortController) state.abortController.abort();
    state.abortController = new AbortController();
    state.isStreaming = true;
    els.btnSendFollowup.disabled = true;
    els.streamIndicator.classList.remove('hidden');
    els.followupInput1.value = '';
    els.followupInput2.value = '';
    try {
      for (const q of cleaned) {
        const previousHistory = state.followups.filter((item) => !item.failed && item.q && item.a).map((item) => ({ q: item.q, a: item.a }));
        const entry = { q, a: '', tone: state.personaTone, depth: state.readingDepth, failed: false };
        state.followups.push(entry);
        renderFollowupThread();
        const fp = buildFollowupPromptLocal(state.interpretation, q, previousHistory);
        try {
          await streamGeminiDirect(fp, (chunk) => {
            entry.a += chunk;
            renderFollowupThread();
          });
          saveSession();
          addCurrentToJournal(true);
        } catch (err) {
          if (err.name === 'AbortError') break;
          entry.failed = true;
          entry.a = `> ${formatFriendlyError(err.message)}`;
          renderFollowupThread();
          break;
        }
      }
    } finally {
      state.isStreaming = false;
      els.streamIndicator.classList.add('hidden');
      renderFollowupThread();
    }
  }

  function submitFollowupInputs() {
    const used = getSuccessfulFollowupCount();
    const qs = [];
    if (used === 0) {
      if (els.followupInput1.value.trim()) qs.push(els.followupInput1.value.trim());
      if (els.followupInput2.value.trim()) qs.push(els.followupInput2.value.trim());
    } else if (used === 1 && els.followupInput2.value.trim()) {
      qs.push(els.followupInput2.value.trim());
    }
    if (!qs.length) { showToast('請先輸入想追問的問題'); return; }
    runFollowupQueue(qs);
  }

  function refineCurrentQuestion() {
    const raw = state.question.trim();
    let refined = '';
    if (!raw) {
      refined = state.category === '日常占卜'
        ? '今天的整體能量狀態、最值得把握的小機會，以及最需要注意避免的盲點是什麼？'
        : `關於我的「${state.category}」，在「${state.timeframe}」的核心走向、潛在盲點，以及最值得把握的行動方向是什麼？`;
    } else if (raw.length <= 24) {
      const clean = raw.replace(/[？?。！!]+$/, '');
      refined = `針對「${clean}」（主題：${state.category}，觀察期間：${state.timeframe}），目前影響結果的關鍵因素、可能盲點，以及我現在最該採取的具體做法是什麼？`;
    } else {
      showToast('你的問題已經很完整了！可直接出發');
      return;
    }
    state.question = refined.slice(0, 200);
    els.questionInput.value = state.question;
    els.charCount.textContent = String(state.question.length);
    saveSession();
    showToast('已為你補齊提問脈絡');
  }

  function renderInline(text, hlState) {
    const makeMark = (_m, inner) => {
      const clean = inner.trim();
      if (hlState && (hlState.count >= hlState.max || clean.length > 120)) return clean;
      if (hlState) hlState.count += 1;
      return `<mark class="reading-highlight">${clean}</mark>`;
    };
    return escapeHtml(text)
      .replace(/\*\*==([^=\n]+?)==\*\*/g, makeMark)
      .replace(/==\*\*([^=\n]+?)\*\*==/g, makeMark)
      .replace(/={2,3}([^=\n]+?)={2,3}/g, makeMark)
      .replace(/==([^=\n]+?)\*\*/g, makeMark)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function renderMarkdown(md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    const html = [];
    let inUl = false;
    let inOl = false;
    const hlState = { count: 0, max: 3 };
    const noHl = { count: 99, max: 0 };
    const closeLists = () => {
      if (inUl) { html.push('</ul>'); inUl = false; }
      if (inOl) { html.push('</ol>'); inOl = false; }
    };
    const isStageTitle = (text) =>
      /(?:第\s*[0-9一二三四五六七八九十]+\s*階段|階段\s*[0-9一二三四五六七八九十]+|短期|中期|長期|前\s*\d+\s*[天日週周月]|第\s*\d+\s*[～~\-－]\s*\d+\s*[天日週周月]|第\s*[0-9一二三四五六]+\s*[週周月])/.test(text);
    const isPureSubhead = (text) => {
      const pureBold = text.match(/^\*\*([^*]+)\*\*$/);
      if (pureBold) {
        const inner = pureBold[1].trim();
        return inner.length <= 60 && !/[。！？]/.test(inner);
      }
      return /^組合\s*\d+\s*\+\s*\d+/.test(text) && text.length <= 60 && !/[。！？]/.test(text);
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) { closeLists(); continue; }
      if (/^---+$/.test(line)) { closeLists(); html.push('<hr />'); continue; }
      const h = line.match(/^(#{1,4})\s+(.+)$/);
      if (h) {
        closeLists();
        let level = h[1].length;
        let headingText = h[2].trim().replace(/^#{1,4}\s+/, '').replace(/^\*\*(.+)\*\*$/, '$1').trim();
        if (level === 3 && /^[一二三四五六七八九十]+、/.test(headingText)) level = 2;
        if (level === 2) {
          headingText = headingText
            .replace(/^([一二三四五六七八九十]+、[^：:]{2,26})[：:]\s*(?:先白話|白話解析|精簡說|用\s*`?1\.|挑出|選\s*1～2|依上方|以該人設|把四句|把東方|統合|將三站|聚焦|精要拆解|2～3\s*句).+$/, '$1')
            .replace(/[：:]\s*$/, '');
        }
        if (level === 3 && isStageTitle(headingText)) html.push(`<h3 class="stage-subhead">${renderInline(headingText, noHl)}</h3>`);
        else html.push(`<h${level}>${renderInline(headingText, noHl)}</h${level}>`);
        continue;
      }
      const quoteLine = line.replace(/^`+>\s*(.*?)`+$/, '> $1');
      if (quoteLine.startsWith('> ')) {
        closeLists();
        html.push(`<blockquote>${renderInline(quoteLine.slice(2), noHl)}</blockquote>`);
        continue;
      }
      const ul = line.match(/^[-*•]\s+(.+)$/);
      if (ul) {
        const ulBody = ul[1].trim();
        const stageMatch = ulBody.match(/^\*\*([^*]+)\*\*$/);
        if (stageMatch && isStageTitle(stageMatch[1])) { closeLists(); html.push(`<h3 class="stage-subhead">${escapeHtml(stageMatch[1].trim())}</h3>`); continue; }
        const comboInline = ulBody.match(/^\*\*(組合\s*\d+\s*\+\s*\d+[^*]*)\*\*[：:]\s*(.+)$/);
        if (comboInline) { closeLists(); html.push(`<h3>${escapeHtml(comboInline[1].trim())}</h3>`); html.push(`<p>${renderInline(comboInline[2].trim(), hlState)}</p>`); continue; }
        if (isPureSubhead(ulBody)) { closeLists(); html.push(`<h3>${escapeHtml(ulBody.replace(/^\*\*|\*\*$/g, '').trim())}</h3>`); continue; }
        closeLists();
        html.push(`<p>${renderInline(ulBody, hlState)}</p>`);
        continue;
      }
      const standaloneStageBold = line.match(/^\*\*([^*]{2,65})\*\*$/);
      if (standaloneStageBold && isStageTitle(standaloneStageBold[1]) && !/[。！？]/.test(standaloneStageBold[1])) { closeLists(); html.push(`<h3 class="stage-subhead">${escapeHtml(standaloneStageBold[1].trim())}</h3>`); continue; }
      if (isStageTitle(line) && line.length <= 65 && !/[。！？]/.test(line) && /^(?:第\s*[0-9一二三四五六七八九十]+\s*階段|階段\s*[0-9一二三四五六七八九十]+|短期|中期|長期)/.test(line)) { closeLists(); html.push(`<h3 class="stage-subhead">${escapeHtml(line)}</h3>`); continue; }
      const standaloneComboInline = line.match(/^\*\*(組合\s*\d+\s*\+\s*\d+[^*]*)\*\*[：:]\s*(.+)$/);
      if (standaloneComboInline) { closeLists(); html.push(`<h3>${escapeHtml(standaloneComboInline[1].trim())}</h3>`); html.push(`<p>${renderInline(standaloneComboInline[2].trim(), hlState)}</p>`); continue; }
      const standaloneCombo = line.match(/^\*\*(組合\s*\d+\s*\+\s*\d+[^*]*)\*\*$/);
      if (standaloneCombo) { closeLists(); html.push(`<h3>${escapeHtml(standaloneCombo[1].trim())}</h3>`); continue; }
      if (/^組合\s*\d+\s*\+\s*\d+/.test(line) && line.length <= 65 && !/[。！？]/.test(line)) { closeLists(); html.push(`<h3>${escapeHtml(line)}</h3>`); continue; }
      const ol = line.match(/^(\d+)\.\s+(.+)$/);
      if (ol) {
        const olBody = ol[2].trim();
        const olStageMatch = olBody.match(/^\*\*([^*]+)\*\*$/);
        if (olStageMatch && isStageTitle(olStageMatch[1])) { closeLists(); html.push(`<h3 class="stage-subhead">${escapeHtml(olStageMatch[1].trim())}</h3>`); continue; }
        const olComboMatch = olBody.match(/^\*\*(組合\s*\d+\s*\+\s*\d+[^*]*)\*\*$/);
        if (olComboMatch) { closeLists(); html.push(`<h3>${escapeHtml(olComboMatch[1].trim())}</h3>`); continue; }
        if (/^組合\s*\d+\s*\+\s*\d+/.test(olBody) && olBody.length <= 65 && !/[。！？]/.test(olBody)) { closeLists(); html.push(`<h3>${escapeHtml(olBody)}</h3>`); continue; }
        if (inUl) { html.push('</ul>'); inUl = false; }
        const olNum = Number(ol[1]);
        if (!inOl) { html.push(olNum > 1 ? `<ol start="${olNum}">` : '<ol>'); inOl = true; }
        html.push(`<li>${renderInline(olBody, hlState)}</li>`);
        continue;
      }
      closeLists();
      html.push(`<p>${renderInline(line, hlState)}</p>`);
    }
    closeLists();
    return html.join('\n');
  }

  function clearActiveJourneyData(keepQuestion = false) {
    if (state.abortController) state.abortController.abort();
    localStorage.removeItem(STORAGE_KEY);
    if (!keepQuestion) state.question = '';
    state.sensojiEnabled = false;
    state.sensojiNumber = '';
    state.sensojiTied = false;
    state.sensojiShaking = false;
    state.westernEnabled = false;
    state.significatorMode = 'auto';
    state.autoSignificatorId = '';
    state.phase = 'idle';
    state.cutIndex = 0;
    state.selectedIndices = [];
    state.pickedCards = [];
    state.flippedSlots = [];
    state.templeStageOpen = false;
    state.lotNumber = '';
    state.yuelaoNumber = '';
    state.journeyArchive = [];
    state.lastModeKey = '';
    state.interpretation = '';
    state.followups = [];
    state.personaReadings = {};
    state.currentJournalId = '';
    els.restoredBanner.classList.add('hidden');
    els.resultPanel.classList.add('hidden');
    els.journeyNextCard.classList.add('hidden');
  }

  function bindEvents() {
    const goHome = () => { state.view = 'home'; renderView(); window.scrollTo({ top: 0, behavior: 'smooth' }); };
    els.brandHomeBtn.addEventListener('click', goHome);
    els.brandHomeBtn.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); goHome(); } });
    els.btnResetAll.addEventListener('click', goHome);

    els.btnBackToHome.addEventListener('click', () => {
      if (hasSensojiReady()) {
        state.westernEnabled = false;
        state.view = 'ritual';
        if (!state.interpretation && state.journeyArchive.length) {
          const prev = state.journeyArchive.pop();
          state.interpretation = prev.text;
          state.lastModeKey = prev.modeKey;
        }
        saveSession();
        renderView();
      } else goHome();
    });

    els.btnHomeResumeRitual.addEventListener('click', () => { state.view = 'ritual'; renderView(); });
    els.btnJourneyRestart.addEventListener('click', () => {
      if (state.interpretation) addCurrentToJournal(true);
      clearActiveJourneyData(false);
      state.view = 'home';
      renderView();
      showToast('已重置問事旅程，請選擇新的起點');
    });

    els.homePortalGrid.querySelectorAll('[data-journey-start]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const origin = btn.dataset.journeyStart;
        clearActiveJourneyData(false);
        state.journeyOrigin = origin === 'sensoji' ? 'sensoji' : 'western';
        if (origin === 'sensoji') {
          state.sensojiEnabled = true;
          state.westernEnabled = false;
          state.view = 'ritual';
        } else {
          state.sensojiEnabled = false;
          state.westernEnabled = true;
          state.view = 'setup';
        }
        saveSession();
        renderView();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    if (els.sensojiQuestionInput) {
      els.sensojiQuestionInput.addEventListener('input', (e) => {
        state.question = e.target.value;
        renderSummaryStrip();
        saveSession();
      });
    }

    els.btnEditQuestionInline.addEventListener('click', () => {
      els.inlineQuestionEditor.classList.toggle('hidden');
      if (!els.inlineQuestionEditor.classList.contains('hidden')) {
        els.inlineQuestionInput.value = state.question;
        els.inlineQuestionInput.focus();
      }
    });
    els.inlineCategoryQuick.querySelectorAll('[data-cat]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.cat;
        if (state.category === '日常占卜') state.timeframe = '今日指引';
        saveSession();
        renderSummaryStrip();
      });
    });
    els.btnSaveInlineQuestion.addEventListener('click', () => {
      state.question = els.inlineQuestionInput.value.trim();
      els.inlineQuestionEditor.classList.add('hidden');
      saveSession();
      renderSummaryStrip();
      showToast('已更新問題');
    });

    els.btnShakeSensoji.addEventListener('click', startSensojiShake);
    els.sensojiCylinderVisual.addEventListener('click', startSensojiShake);
    els.sensojiCylinderVisual.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startSensojiShake(); } });
    els.btnReshakeSensoji.addEventListener('click', () => {
      state.sensojiNumber = '';
      state.sensojiTied = false;
      state.interpretation = '';
      state.followups = [];
      state.personaReadings = {};
      saveSession();
      renderView();
    });
    els.btnTieSensoji.addEventListener('click', () => {
      if (state.sensojiTied) return;
      state.sensojiTied = true;
      saveSession();
      renderSensojiModule();
      showToast('已將這支凶籤繫於神木上，把沉重交給觀音 ✦');
    });

    els.systemSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSys = btn.dataset.system;
        if (nextSys === state.systemName) return;
        state.systemName = nextSys;
        state.allowReversal = nextSys === 'Tarot';
        if (nextSys === 'Lenormand' && state.targetCount === 1) {
          state.targetCount = 3;
          showToast('雷諾曼需兩兩串讀，已自動切換為 3 張牌陣');
        }
        state.significatorId = '';
        state.phase = 'idle';
        state.pickedCards = [];
        state.flippedSlots = [];
        renderFormState();
        saveSession();
      });
    });

    els.allowReversalToggle.addEventListener('change', (e) => { state.allowReversal = e.target.checked; saveSession(); });
    els.spreadSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCount = Number(btn.dataset.count);
        if (nextCount === 1 && state.systemName !== 'Tarot') {
          state.systemName = 'Tarot';
          state.allowReversal = true;
          showToast('「1 張快占」為塔羅專屬，已自動切換為塔羅牌 ✦');
        }
        state.targetCount = nextCount;
        state.spreadLayout = btn.dataset.layout || (nextCount === 9 ? 'box_of_9' : 'linear');
        state.phase = 'idle';
        state.pickedCards = [];
        state.flippedSlots = [];
        renderFormState();
        saveSession();
      });
    });

    els.categorySelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.category;
        if (state.category === '日常占卜') state.timeframe = '今日指引';
        renderFormState();
        saveSession();
      });
    });

    els.timeframeSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => { state.timeframe = btn.dataset.timeframe; renderFormState(); saveSession(); });
    });

    els.significatorModeSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => { state.significatorMode = btn.dataset.sigMode; state.phase = 'idle'; state.pickedCards = []; renderFormState(); saveSession(); });
    });
    els.significatorSelect.addEventListener('change', (e) => {
      state.significatorId = e.target.value;
      const sig = getSelectedSignificator();
      els.significatorMeaning.textContent = sig ? `牌義參考：${sig.meaning}` : '';
      saveSession();
    });

    els.btnRefineQuestion.addEventListener('click', refineCurrentQuestion);
    els.btnQuestionHelp.addEventListener('click', () => els.questionHelpBox.classList.toggle('hidden'));
    document.querySelectorAll('.example-link:not(.followup-chip)').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.question = (btn.dataset.example || '').slice(0, 200);
        els.questionInput.value = state.question;
        els.charCount.textContent = String(state.question.length);
        els.questionHelpBox.classList.add('hidden');
        saveSession();
      });
    });
    els.questionInput.addEventListener('input', (e) => { state.question = e.target.value; els.charCount.textContent = String(state.question.length); saveSession(); });

    els.btnBeginRitual.addEventListener('click', () => {
      state.westernEnabled = true;
      state.view = 'ritual';
      state.phase = 'idle';
      state.pickedCards = [];
      state.flippedSlots = [];
      state.interpretation = '';
      state.followups = [];
      els.resultPanel.classList.add('hidden');
      saveSession();
      renderView();
      startShuffle();
    });

    els.btnResumeRitual.addEventListener('click', () => { state.view = 'ritual'; renderView(); });
    els.btnClearForm.addEventListener('click', () => {
      state.question = '';
      state.category = '日常占卜';
      state.timeframe = '今日指引';
      state.targetCount = 3;
      state.spreadLayout = 'linear';
      state.significatorMode = 'auto';
      state.autoSignificatorId = '';
      renderFormState();
      saveSession();
      showToast('已重設設定欄位');
    });
    els.btnBackToForm.addEventListener('click', () => { state.view = 'setup'; saveSession(); renderView(); });

    els.btnStartShuffle.addEventListener('click', startShuffle);
    els.btnReshuffle.addEventListener('click', startShuffle);
    els.idleDeckStack.addEventListener('click', startShuffle);
    els.btnQuickDraw.addEventListener('click', handleQuickDraw);
    document.querySelectorAll('.cut-card-btn').forEach((btn) => {
      btn.addEventListener('click', () => applyCut(Math.max(1, Math.floor(state.orderedDeck.length * Number(btn.dataset.cutRatio || 0.5)))));
    });
    els.customCutRange.addEventListener('input', (e) => { els.customCutVal.textContent = e.target.value; });
    els.btnApplyCustomCut.addEventListener('click', () => applyCut(Number(els.customCutRange.value)));
    els.btnRevealAll.addEventListener('click', () => {
      state.flippedSlots = state.pickedCards.map((_, i) => i);
      saveSession();
      renderSpreadCards();
      renderDiagnosisCard();
    });

    els.btnCloseTempleStage.addEventListener('click', () => {
      state.templeStageOpen = false;
      state.lotNumber = '';
      state.yuelaoNumber = '';
      if (!state.interpretation && state.journeyArchive.length) {
        const prev = state.journeyArchive.pop();
        state.interpretation = prev.text;
        state.lastModeKey = prev.modeKey;
      }
      saveSession();
      renderView();
    });

    els.deitySwitchRow.querySelectorAll('[data-deity]').forEach((btn) => {
      btn.addEventListener('click', () => { state.templeDeity = btn.dataset.deity === 'yuelao' ? 'yuelao' : 'fusion'; saveSession(); renderView(); });
    });
    els.lotSelect.addEventListener('change', (e) => { state.lotNumber = e.target.value; saveSession(); renderView(); });
    els.lotNumberQuick.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (Number.isInteger(val) && val >= 1 && val <= 60) state.lotNumber = String(val);
      else if (!e.target.value) state.lotNumber = '';
      saveSession();
      renderView();
    });
    els.btnClearLot.addEventListener('click', () => { state.lotNumber = ''; saveSession(); renderView(); });
    els.yuelaoLotSelect.addEventListener('change', (e) => { state.yuelaoNumber = e.target.value; saveSession(); renderView(); });
    els.yuelaoLotNumber.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (Number.isInteger(val) && val >= 1 && val <= 100) state.yuelaoNumber = String(val);
      else if (!e.target.value) state.yuelaoNumber = '';
      saveSession();
      renderView();
    });
    els.yuelaoLoveStatus.addEventListener('change', (e) => { state.yuelaoLoveStatus = e.target.value; saveSession(); renderTempleModule(); });
    els.btnClearYueLao.addEventListener('click', () => { state.yuelaoNumber = ''; saveSession(); renderView(); });

    els.inlinePersonaSelector.querySelectorAll('[data-persona]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.personaTone = btn.dataset.persona;
        syncPersonaSelectors();
        renderSummaryStrip();
        saveSession();
        showToast(`已切換為「${getPersonaProfile(state.personaTone).label}」`);
      });
    });

    els.inlineDepthSelector.querySelectorAll('[data-depth]').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.readingDepth = btn.dataset.depth === 'brief' ? 'brief' : 'detailed';
        syncPersonaSelectors();
        renderSummaryStrip();
        saveSession();
        showToast(`已切換為「${getDepthProfile(state.readingDepth).label}」`);
      });
    });

    els.btnInterpretMain.addEventListener('click', runStreamInterpretation);
    els.btnCopyPrompt.addEventListener('click', async () => {
      if (!computeActiveModeKey()) return;
      const prompt = buildReadingPromptLocal();
      try {
        await navigator.clipboard.writeText(prompt);
        showToast(`已複製「${getPersonaProfile(state.personaTone).label}」完整 Prompt，可直接貼到外部 AI（也可往下加抽下一站）`);
      } catch (_) {
        showToast('無法自動存取剪貼簿，請確認瀏覽器複製權限後再試一次');
      }
    });

    els.btnSaveToJournal.addEventListener('click', () => addCurrentToJournal(false));
    els.btnCopyResult.addEventListener('click', async () => {
      if (!state.interpretation) return;
      try { await navigator.clipboard.writeText(state.interpretation); showToast('已複製解讀全文'); } catch (_) {}
    });

    document.querySelectorAll('.followup-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = (btn.dataset.q || '').trim();
        if (!q || state.isStreaming) return;
        const used = getSuccessfulFollowupCount();
        if (used >= MAX_FOLLOWUPS) { showToast('本站的 2 次追問已使用完畢'); return; }
        if (used === 0 && els.followupInput1.value.trim() && !els.followupInput2.value.trim()) {
          els.followupInput2.value = q;
          els.followupInput2.focus();
          return;
        }
        runFollowupQueue([q]);
      });
    });
    els.btnSendFollowup.addEventListener('click', submitFollowupInputs);
    [els.followupInput1, els.followupInput2].forEach((inp) => {
      inp.addEventListener('keydown', (e) => { if (e.key === 'Enter') { e.preventDefault(); submitFollowupInputs(); } });
    });

    const concludeJourney = () => {
      if (state.interpretation) addCurrentToJournal(true);
      clearActiveJourneyData(false);
      state.view = 'closed';
      renderView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    const startFreshJourney = () => {
      if (state.interpretation) addCurrentToJournal(true);
      clearActiveJourneyData(false);
      state.view = 'home';
      renderView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    els.btnConcludeReading.addEventListener('click', concludeJourney);
    els.btnAskNewQuestion.addEventListener('click', startFreshJourney);
    els.btnClosedNewQuestion.addEventListener('click', startFreshJourney);
    els.btnClosedOpenJournal.addEventListener('click', () => { renderJournalModal(); els.journalModal.classList.remove('hidden'); });

    if (els.resultPersonaTabs) {
      els.resultPersonaTabs.querySelectorAll('[data-tab-persona]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const targetTone = btn.dataset.tabPersona;
          if (!targetTone || state.isStreaming) return;
          if (targetTone === state.personaTone && state.interpretation) return;
          const modeKey = state.lastModeKey || computeActiveModeKey();
          const cacheKey = `${modeKey}:${targetTone}`;
          const prevKey = `${modeKey}:${state.personaTone}`;
          if (state.interpretation && state.personaReadings[prevKey]) {
            state.personaReadings[prevKey].followups = state.followups;
          }
          state.personaTone = targetTone;
          syncPersonaSelectors();
          renderSummaryStrip();
          const cached = state.personaReadings[cacheKey];
          if (cached && cached.text) {
            state.interpretation = cached.text;
            state.followups = Array.isArray(cached.followups) ? cached.followups : [];
            if (cached.badge) els.resultModeBadge.textContent = cached.badge;
            if (cached.title) els.resultTitle.textContent = cached.title;
            renderResultSection();
            saveSession();
            showToast(`已切換至「${getPersonaProfile(targetTone).label}」視角（免重算）✦`);
          } else {
            runStreamInterpretation();
          }
        });
      });
    }

    const closeAbout = () => els.aboutModal.classList.add('hidden');
    if (els.btnOpenAbout) {
      els.btnOpenAbout.addEventListener('click', () => els.aboutModal.classList.remove('hidden'));
    }
    if (els.btnCloseAbout) els.btnCloseAbout.addEventListener('click', closeAbout);
    if (els.btnCloseAboutFoot) els.btnCloseAboutFoot.addEventListener('click', closeAbout);
    if (els.aboutModal) {
      els.aboutModal.addEventListener('click', (e) => { if (e.target === els.aboutModal) closeAbout(); });
    }

    els.btnOpenJournal.addEventListener('click', () => { renderJournalModal(); els.journalModal.classList.remove('hidden'); });
    const closeJournal = () => els.journalModal.classList.add('hidden');
    els.btnCloseJournal.addEventListener('click', closeJournal);
    els.btnCloseJournalFoot.addEventListener('click', closeJournal);
    els.journalModal.addEventListener('click', (e) => { if (e.target === els.journalModal) closeJournal(); });
    els.btnClearJournal.addEventListener('click', () => { saveJournalList([]); renderJournalModal(); showToast('已清空占卜日記'); });
    els.btnDismissBanner.addEventListener('click', () => els.restoredBanner.classList.add('hidden'));

    els.btnApiSettings.addEventListener('click', () => {
      els.customApiKeyInput.value = getSavedApiKey();
      if (els.apiTestFeedback) els.apiTestFeedback.classList.add('hidden');
      els.apiModal.classList.remove('hidden');
    });
    if (els.btnTestApiKey) els.btnTestApiKey.addEventListener('click', testGeminiApiKeyDirect);

    const closeNoKey = () => els.noKeyModal && els.noKeyModal.classList.add('hidden');
    if (els.btnCloseNoKey) els.btnCloseNoKey.addEventListener('click', closeNoKey);
    if (els.btnCloseNoKeyFoot) els.btnCloseNoKeyFoot.addEventListener('click', closeNoKey);
    if (els.noKeyModal) els.noKeyModal.addEventListener('click', (e) => { if (e.target === els.noKeyModal) closeNoKey(); });
    if (els.btnNoKeyOpenSettings) {
      els.btnNoKeyOpenSettings.addEventListener('click', () => {
        closeNoKey();
        els.customApiKeyInput.value = getSavedApiKey();
        if (els.apiTestFeedback) els.apiTestFeedback.classList.add('hidden');
        els.apiModal.classList.remove('hidden');
        els.customApiKeyInput.focus();
      });
    }
    if (els.btnNoKeyCopyPrompt) {
      els.btnNoKeyCopyPrompt.addEventListener('click', () => {
        closeNoKey();
        els.btnCopyPrompt.click();
      });
    }
    const closeModal = () => els.apiModal.classList.add('hidden');
    els.btnCloseModal.addEventListener('click', closeModal);
    els.apiModal.addEventListener('click', (e) => { if (e.target === els.apiModal) closeModal(); });
    els.btnSaveCustomKey.addEventListener('click', () => {
      const key = els.customApiKeyInput.value.trim();
      if (key) { localStorage.setItem(API_KEY_STORAGE, key); showToast('已儲存你的 Gemini API Key 至本機瀏覽器'); }
      else { localStorage.removeItem(API_KEY_STORAGE); showToast('已清除本機金鑰'); }
      updateApiStatusUI();
      closeModal();
    });
    els.btnClearCustomKey.addEventListener('click', () => {
      localStorage.removeItem(API_KEY_STORAGE);
      els.customApiKeyInput.value = '';
      updateApiStatusUI();
      showToast('已清除本機金鑰');
    });
  }

  async function init() {
    bindEvents();
    updateJournalBadge();
    els.templeOfficialLink.href = TEMPLE_URL;
    els.templeLotsListLink.href = LOTS_LIST_URL;
    if (els.yuelaoOfficialLink) els.yuelaoOfficialLink.href = YUELAO_URL;
    if (els.yuelaoLotsListLink) els.yuelaoLotsListLink.href = YUELAO_LOTS_LIST_URL;

    try {
      const [tarotRes, lenRes, lotsRes, yuelaoRes, sensojiRes, kbRes, manifestRes] = await Promise.all([
        fetch('./data/tarot.json'),
        fetch('./data/lenormand.json'),
        fetch('./data/sixty_lots.json'),
        fetch('./data/yuelao_lots.json'),
        fetch('./data/sensoji_lots.json'),
        fetch('./data/oracle_kb.json').catch(() => null),
        fetch('./data/card_art_manifest.json').catch(() => null),
      ]);
      state.decks.tarot = await tarotRes.json();
      state.decks.lenormand = await lenRes.json();
      state.lots = await lotsRes.json();
      state.yuelaoLots = await yuelaoRes.json();
      state.sensojiLots = await sensojiRes.json();
      if (kbRes && kbRes.ok && window.OracleEngine) window.OracleEngine.setKnowledgeBase(await kbRes.json());
      if (manifestRes && manifestRes.ok) {
        const list = await manifestRes.json();
        state.availableCardArt = new Set(Array.isArray(list) ? list : []);
      }

      renderLotOptions();
      renderYueLaoLotOptions();
      updateApiStatusUI();

      const restored = restoreSession();
      renderView();
      if (restored) els.restoredBanner.classList.remove('hidden');
    } catch (err) {
      showToast(`載入靜態牌庫失敗：${err.message}`);
    }
  }

  init();
})();
