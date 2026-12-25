(() => {
  const STORAGE_KEY = 'oracle_fusion_session_v3';
  const JOURNAL_KEY = 'oracle_fusion_journal_v1';
  const API_KEY_STORAGE = 'oracle_fusion_gemini_key_v1';

  const TEMPLE_URL = 'https://www.8327777.org.tw/index.php';
  const LOTS_LIST_URL = 'https://www.8327777.org.tw/?act=menuinfo&ml_id=20260202001&cmd=list';
  const YUELAO_URL = 'https://godoflove.cc/xiahai/start/';
  const YUELAO_LOTS_LIST_URL = 'https://folk.tw/systems/guandi_lingqian/';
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
    '【性別中立稱呼守則（嚴格遵守）】\n' +
    '全程一律使用中性第二人稱「你」，絕對不可預設、猜測、暗示或提及提問者的性別（禁止使用「妳」「男生」「女生」「姐妹」「姊妹」「兄弟」「少女」「先生」「小姐」等帶有性別預設的字眼或稱呼，也不可用提問者的性別作為推論前提）。\n\n' +
    '【反過度討好與實戰校準守則（核心底線）】\n' +
    '- 誠實面對警訊與低機率訊號：當牌陣出現切割、阻礙、壓力、終止或下籤訊號（例如雷諾曼中心「鐮刀」「鞭子」「棺材」「山」「老鼠」「十字架」「蛇」「雲」，塔羅「寶劍十」「高塔」「五號牌」「大量逆位」，或籤詩出現下籤、冷清、莫向前）時，嚴禁為了討好而把落空、淘汰或冷淡洗白成必然成功；即使是溫柔療癒語氣，也須先誠實告知阻力與風險，再給出具體備案與止損。\n' +
    '- 結合位置與全局看牌，不單張定生死：留意牌面落點與收尾（例如雷諾曼「鐮刀」在起首配「愛心」可能是消息速出且滿意，但「太陽」配雙人物競爭與「船」收尾仍可能落選轉向；塔羅看似無凶牌的「權杖八＋聖杯八」也可能暗示面試快速結束、對方意向不在你身上，而前期逆位卻以正位「魔術師／錢幣王牌」收尾仍有翻盤空間）。\n' +
    '- 破除「吉牌／上上籤必綁死眼前對象」迷思：即使開出「太陽＋戀人」或月老大吉／上上／百事宜，若現實毫無社交行動、或對方已冷淡卻步／另有新歡，代表的是「你整體正緣與放下後的人生運勢佳」，絕不可保證必與眼前曖昧對象交往或前任回頭；並須誠實區分「相處愉快的同輩朋友好感（如賓主歡相會、聖杯三）」與「明確推進戀愛」。\n' +
    '- 不把詩句意象當成硬性死線，溫和覺察焦慮重問：籤詩中的「秋冬」「春來」「月圓」屬於階段隱喻，不可承諾精確日期必然錄取；若處於備取、等放榜或反覆確認狀態，請區分「神明安撫寬心」與「保證遞補」，把重心拉回提問者可控的備案與第一步。\n\n' +
    '【重點精華排版守則】\n' +
    '- 開頭或核心結論請用 Markdown 引言（`> 一句話核心結論`）寫出整份解讀最濃縮的一句話。\n' +
    '- 全文中請挑選 2～4 句最關鍵的洞察、提醒或必做行動，用雙等號 `==這句是核心重點==` 標記（前端會自動以溫柔螢光筆高光呈現，切勿整段標記，保持精準留白）。\n' +
    '- 層次排版：非必要勿濫用圓點清單，切勿把「階段標題」與「底下步驟」平鋪成一整排圓點；分階段或分組小標請用三級標題（如 `### 第 1 階段（第 1～10 天）：...`，前端會自動呈現柔和螢光筆小標），底下具體步驟再以 `1.` `2.` 編號條列。';

  const PERSONA_PROFILES = {
    gentle: {
      label: '溫柔療癒占卜師',
      instruction:
        '角色類型：溫柔陪伴型（關鍵字：共感、細膩、包容、鼓勵、情緒支持）。\n' +
        '- 角色定位：像一位很懂提問者的溫柔知心傾聽者，永遠願意靜靜聽人說話。\n' +
        '- 個性特質：溫柔、細膩、有耐心，擅長察覺沒有說出口的情緒；對感受敏銳，不輕易批判，也不讓人覺得自己的煩惱很渺小。\n' +
        '- 說話風格：語氣柔和、自然，像深夜陪朋友聊天；可適度使用溫暖安慰、鼓勵與輕柔顏文字，絕不刻意說教。\n' +
        '- 解讀方式：不只解釋牌義或籤詩字面，也關注提問者目前的處境與心情；即使結果不理想，也會溫柔說明可能遇到的困難，幫助找到可以努力的方向。\n' +
        '- 核心原則：不盲目給予希望，不把壞消息包裝成好消息，而是讓人即使面對不確定，也能保有力量。\n' +
        '- 代表性語氣參考：「我知道你真的等得很辛苦，尤其是努力了這麼久，卻一直沒有看到結果。但這個訊息想提醒你的，可能不是你不夠好，而是有些事情還需要時間。先別急著否定自己，好嗎？」',
    },
    humorous: {
      label: '直白幽默解籤人',
      instruction:
        '角色類型：直爽損友型（關鍵字：幽默、白話、接地氣、敢講、真性情）。\n' +
        '- 角色定位：像隔壁那個超好聊、很會講幹話，但其實很有智慧的朋友。\n' +
        '- 個性特質：開朗、直率、不拘小節，反應快，擅長把複雜的事情講得簡單好懂；沒有架子，不故弄玄虛。\n' +
        '- 說話風格：像朋友聊天一樣自然，偶爾吐槽、開玩笑、接梗，適度使用自然的生活化比喻與流行語；可以幽默但保有分寸。\n' +
        '- 解讀方式：直接把牌意或籤詩翻譯成人話，告訴對方到底在暗示什麼；好的就說好，不好的也不拐彎抹角，搭配生活情境舉例。\n' +
        '- 核心原則：神諭與牌意可以很深奧，但解釋不用搞得像在寫古文考卷。\n' +
        '- 代表性語氣參考：「欸，這結果其實沒有你想的那麼糟啦！但它也不是叫你躺著等好消息。簡單說就是：機會不是沒有，只是現在還不到你爽的時候。先把該做的事情做好，不要每天盯著手機等人資復活。」',
    },
    sharp: {
      label: '毒舌直白清醒派',
      instruction:
        '角色類型：火力全開毒舌清醒型（關鍵字：嘴毒心善、零濾鏡、一針見血、黑色幽默、狠戳幻想、拒絕裝睡）。\n' +
        '- 角色定位：像一個忍你很久、翻著白眼直接把你搖醒的毒舌摯友——嘴上毫不留情，但每一刀都精準砍在真正拖累你的問題上。\n' +
        '- 個性特質：極度敏銳、嘴硬心直、對自我欺騙零容忍；一眼就能看穿「既要又要」「嘴上想改變身體很誠實」「假裝努力其實在逃避」的矛盾。\n' +
        '- 說話風格：火力十足、犀利辛辣、善用冷面反問、神比喻與黑色幽默吐槽；句句短狠準，絕不講客套開場白，**嚴禁出現任何安撫雞湯、委婉鋪陳或『你已經很棒了』這類敷衍安慰**。注意：毒舌只針對『行為、執念、盲點與幻想』，絕不做人身侮辱或性別預設。\n' +
        '- 解讀方式：好牌就直白說好在哪、別自己搞砸；壞牌或警訊牌絕不硬拗成『宇宙的考驗』或『成長的養分』，直接掀桌點出哪裡正在踩雷、哪裡是你自己在裝睡或自我感動。\n' +
        '- 核心原則：寧可讓你看三秒覺得刺耳好痛、看完立刻清醒止損，也絕不講半句廉價好聽話害你繼續內耗。\n' +
        '- 代表性語氣參考：「先別急著感動自己有多努力了，這副牌攤開來就寫著四個大字：你在裝睡。嘴上說想突破，實際上還在等奇蹟自己敲門——拜託，好運又不是外送，不會你躺著滑手機它就送上樓。這組牌已經把警訊甩到你臉上了：你現在卡住不是運勢差，而是你既想要好結果，又捨不得放掉手上的爛舒適圈。問一次是求指引，問十次叫逃避現實；把腦補收一收，今天先把下面這件事做完。」',
    },
    strategic: {
      label: '冷靜策略顧問',
      instruction:
        '角色類型：理性分析型（關鍵字：邏輯、客觀、策略、風險評估、行動方案）。\n' +
        '- 角色定位：像一位專業的職場顧問或策略分析師，不跟著一起慌，而是冷靜把問題拆開。\n' +
        '- 個性特質：沉著、理性、客觀、有條理，擅長分析複雜問題；重視證據、因果關係與實際可行性，不受情緒左右。\n' +
        '- 說話風格：簡潔、精準、有邏輯，不刻意賣弄專業術語；習慣先講結論，再說明判斷依據與可能的例外。\n' +
        '- 解讀方式：將牌陣與籤詩拆解為目前情勢、潛在阻礙、發展趨勢與行動建議；區分象徵意涵與現實推論，不當成確定的未來預測。\n' +
        '- 核心原則：神諭提供思考方向，現實決策仍需回到客觀條件；除了說明可能發生什麼，也要指出接下來能做什麼。\n' +
        '- 代表性語氣參考：「目前的重點是進展較慢，並不代表結果已經確定。我們可以從三個面向判斷：第一，目前有哪些已知條件；第二，還有哪些不確定因素；第三，你現在能採取哪些行動。我的建議是先保留其他機會，不要把所有期待集中在單一結果上。」',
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
        '【篇幅與深度設定：詳細版（深度完整解析）】\n' +
        '- 請完整展開牌陣結構、相鄰組合互動、潛在心理盲點、現實風險與發展推演，讓提問者獲得全面透徹的剖析。\n' +
        '- 請提供清晰分層的 Markdown 標題、情境舉例與具體可執行的分階段行動清單，並搭配 `> 一句話核心結論` 與 3～4 句 `==高光重點==`。',
      followupHint:
        '請維持「詳細版」深度解析風格，針對追問拆解牌陣線索、盲點與具體作法，並適度標記 1～2 句 `==高光重點==`。',
    },
  };

  const MAX_FOLLOWUPS = 2;

  const state = {
    availableCardArt: new Set(),
    decks: { tarot: [], lenormand: [] },
    lots: [],
    yuelaoLots: [],
    view: 'home',
    channelMode: 'pure',
    systemName: 'Tarot',
    allowReversal: true,
    category: '現職卡關',
    timeframe: '1 個月內',
    personaTone: 'gentle',
    readingDepth: 'detailed',
    question: '',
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
    lotNumber: '',
    yuelaoNumber: '',
    yuelaoLoveStatus: '單身求良緣',
    yuelaoPoem: '',
    lastOracleMode: 'none',
    interpretation: '',
    followups: [],
    currentJournalId: '',
    isStreaming: false,
    abortController: null,
  };

  const $ = (id) => document.getElementById(id);

  const els = {
    btnOpenJournal: $('btnOpenJournal'),
    journalCountBadge: $('journalCountBadge'),
    btnApiSettings: $('btnApiSettings'),
    apiStatusDot: $('apiStatusDot'),
    apiStatusLabel: $('apiStatusLabel'),
    btnResetAll: $('btnResetAll'),
    restoredBanner: $('restoredBanner'),
    restoredBannerText: $('restoredBannerText'),
    btnDismissBanner: $('btnDismissBanner'),
    brandHomeBtn: $('brandHomeBtn'),
    brandSub: $('brandSub'),
    homeView: $('homeView'),
    homePortalGrid: $('homePortalGrid'),
    homeResumeRow: $('homeResumeRow'),
    btnHomeResumeRitual: $('btnHomeResumeRitual'),
    btnBackToHome: $('btnBackToHome'),
    setupView: $('setupView'),
    ritualView: $('ritualView'),
    closedView: $('closedView'),
    ritualClosingBar: $('ritualClosingBar'),
    btnConcludeReading: $('btnConcludeReading'),
    btnAskNewQuestion: $('btnAskNewQuestion'),
    btnClosedNewQuestion: $('btnClosedNewQuestion'),
    btnClosedOpenJournal: $('btnClosedOpenJournal'),
    channelSelector: $('channelSelector'),
    channelSubtitle: $('channelSubtitle'),
    fusionFlowStrip: $('fusionFlowStrip'),
    yuelaoFlowStrip: $('yuelaoFlowStrip'),
    followupLabel: $('followupLabel'),
    followupChip2: $('followupChip2'),
    step3Kicker: $('step3Kicker'),
    step3Heading: $('step3Heading'),
    fusionLotBlock: $('fusionLotBlock'),
    yuelaoLotBlock: $('yuelaoLotBlock'),
    systemSelector: $('systemSelector'),
    reversalToggleRow: $('reversalToggleRow'),
    allowReversalToggle: $('allowReversalToggle'),
    categorySelector: $('categorySelector'),
    timeframeSelector: $('timeframeSelector'),
    inlinePersonaSelector: $('inlinePersonaSelector'),
    inlineDepthSelector: $('inlineDepthSelector'),
    btnRefineQuestion: $('btnRefineQuestion'),
    btnQuestionHelp: $('btnQuestionHelp'),
    questionHelpBox: $('questionHelpBox'),
    questionInput: $('questionInput'),
    charCount: $('charCount'),
    spreadSelector: $('spreadSelector'),
    significatorModeSelector: $('significatorModeSelector'),
    significatorAutoHint: $('significatorAutoHint'),
    significatorPickerWrap: $('significatorPickerWrap'),
    significatorSelect: $('significatorSelect'),
    significatorMeaning: $('significatorMeaning'),
    pearMascot: $('pearMascot'),
    btnBeginRitual: $('btnBeginRitual'),
    btnClearForm: $('btnClearForm'),
    btnResumeRitual: $('btnResumeRitual'),
    summaryTags: $('summaryTags'),
    summaryQuestion: $('summaryQuestion'),
    btnBackToForm: $('btnBackToForm'),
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
    step2Panel: $('step2Panel'),
    step2YueLaoPanel: $('step2YueLaoPanel'),
    templeOfficialLink: $('templeOfficialLink'),
    templeLotsListLink: $('templeLotsListLink'),
    yuelaoOfficialLink: $('yuelaoOfficialLink'),
    yuelaoLotsListLink: $('yuelaoLotsListLink'),
    step3Panel: $('step3Panel'),
    modeIndicator: $('modeIndicator'),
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
    yuelaoSlipStatus: $('yuelaoSlipStatus'),
    yuelaoSlipPoem: $('yuelaoSlipPoem'),
    btnInterpretFusion: $('btnInterpretFusion'),
    btnInterpretYueLao: $('btnInterpretYueLao'),
    btnInterpretPure: $('btnInterpretPure'),
    btnCopyPrompt: $('btnCopyPrompt'),
    promptDrawer: $('promptDrawer'),
    promptPreviewCode: $('promptPreviewCode'),
    resultPanel: $('resultPanel'),
    resultModeBadge: $('resultModeBadge'),
    resultTitle: $('resultTitle'),
    streamIndicator: $('streamIndicator'),
    btnSaveToJournal: $('btnSaveToJournal'),
    btnCopyResult: $('btnCopyResult'),
    resultError: $('resultError'),
    resultMarkdown: $('resultMarkdown'),
    followupSection: $('followupSection'),
    followupQuotaBadge: $('followupQuotaBadge'),
    followupChipsRow: $('followupChipsRow'),
    followupFormWrap: $('followupFormWrap'),
    followupRow1: $('followupRow1'),
    followupRow2: $('followupRow2'),
    followupInput1: $('followupInput1'),
    followupInput2: $('followupInput2'),
    followupHintText: $('followupHintText'),
    followupDoneNote: $('followupDoneNote'),
    btnSendFollowup: $('btnSendFollowup'),
    followupThread: $('followupThread'),
    journalModal: $('journalModal'),
    btnCloseJournal: $('btnCloseJournal'),
    btnCloseJournalFoot: $('btnCloseJournalFoot'),
    btnClearJournal: $('btnClearJournal'),
    journalList: $('journalList'),
    apiModal: $('apiModal'),
    btnCloseModal: $('btnCloseModal'),
    customApiKeyInput: $('customApiKeyInput'),
    btnClearCustomKey: $('btnClearCustomKey'),
    btnSaveCustomKey: $('btnSaveCustomKey'),
    toast: $('toast'),
  };

  let toastTimer = null;
  function showToast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.add('hidden'), 2600);
  }

  function shuffleArray(items) {
    const arr = [...items];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function getActiveDeck() {
    return state.systemName === 'Tarot' ? state.decks.tarot : state.decks.lenormand;
  }

  function getPersonaProfile(tone) {
    return PERSONA_PROFILES[tone] || PERSONA_PROFILES.gentle;
  }

  function getDepthProfile(depth) {
    return READING_DEPTH_PROFILES[depth] || READING_DEPTH_PROFILES.detailed;
  }

  function getCardArtPath(card) {
    const id = String(card.id || '');
    if (id && state.availableCardArt.has(id)) {
      return `./cards/${id}.jpg`;
    }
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
    if (state.significatorMode === 'none') return null;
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
    if (state.significatorMode !== 'auto') return;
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
    if (!sig) return deck;
    return deck.filter((c) => c.id !== sig.id);
  }

  function getSavedApiKey() {
    try {
      return (localStorage.getItem(API_KEY_STORAGE) || '').trim();
    } catch (_) {
      return '';
    }
  }

  function updateApiStatusUI() {
    const hasKey = Boolean(getSavedApiKey());
    if (hasKey) {
      els.apiStatusDot.classList.add('ready');
      els.apiStatusLabel.textContent = 'Gemini 已就緒';
    } else {
      els.apiStatusDot.classList.remove('ready');
      els.apiStatusLabel.textContent = '設定 API Key';
    }
  }

  // =========================================================
  // CLIENT-SIDE PROMPT BUILDER (100% Parity with prompts.py)
  // =========================================================
  function formatToday() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}/${m}/${day}`;
  }

  function formatCardsForPrompt(cards) {
    return cards.map((c) => ({
      id: c.id,
      name: c.isReversed ? `${c.name}（逆位）` : c.name,
      isReversed: Boolean(c.isReversed),
      meaning: c.meaning || '',
    }));
  }

  function getSelectedYueLaoLot() {
    if (!state.yuelaoNumber) return null;
    return state.yuelaoLots.find((item) => String(item.number) === String(state.yuelaoNumber)) || null;
  }

  function hasYueLaoInput() {
    return Boolean(getSelectedYueLaoLot());
  }

  function buildReadingPromptLocal(oracleMode) {
    const cards = formatCardsForPrompt(state.pickedCards);
    const count = cards.length;
    const todayStr = formatToday();
    const persona = getPersonaProfile(state.personaTone);
    const depth = getDepthProfile(state.readingDepth);
    const selectedLot =
      oracleMode === 'fusion' && state.lotNumber
        ? state.lots.find((l) => String(l.number) === String(state.lotNumber)) || null
        : null;
    const selectedYueLao = !selectedLot && oracleMode === 'yuelao' ? getSelectedYueLaoLot() : null;
    const useYueLao = Boolean(selectedYueLao);

    const systemDisplay =
      state.systemName === 'Tarot' ? '塔羅牌 (Tarot)' : '雷諾曼 (Lenormand)';
    const layout = state.spreadLayout || (count === 9 ? 'box_of_9' : 'linear');

    const cardsListText = cards
      .map((c, i) =>
        c.meaning ? `${i + 1}. ${c.name} — 牌義參考：${c.meaning}` : `${i + 1}. ${c.name}`
      )
      .join('\n');

    const pairsText =
      count > 1
        ? cards
            .slice(0, -1)
            .map((c, i) => `組合 ${i + 1}+${i + 2}：${c.name} + ${cards[i + 1].name}`)
            .join('、')
        : '';

    let spreadLabel = '';
    let rules = '';

    if (layout === 'box_of_9' && count === 9) {
      spreadLabel = '9 張九宮格（3×3 三軸結構：時間軸直欄 × 三層意識橫列 × 十字與四角）';
      const rows = [cards.slice(0, 3), cards.slice(3, 6), cards.slice(6, 9)];
      const cols = [
        [cards[0], cards[3], cards[6]],
        [cards[1], cards[4], cards[7]],
        [cards[2], cards[5], cards[8]],
      ];
      const rowLabels = [
        '意識層（上列・想法與表面目標）',
        '現實層（中列・當下客觀事件）',
        '潛意識層（下列・內在焦慮與底層動機）',
      ];
      const colLabels = [
        '過去（左欄・前因與累積）',
        '現在（中欄・當下核心張力）',
        '未來（右欄・後續趨勢走向）',
      ];
      const rowLines = rows.map(
        (r, idx) =>
          `  - 橫列・${rowLabels[idx]}（${idx * 3 + 1}, ${idx * 3 + 2}, ${idx * 3 + 3}）：${r
            .map((c) => c.name)
            .join(' / ')}`
      );
      const colLines = cols.map(
        (c, idx) =>
          `  - 直欄・${colLabels[idx]}（${idx + 1}, ${idx + 4}, ${idx + 7}）：${c
            .map((card) => card.name)
            .join(' / ')}`
      );
      const crossNames = [cards[1], cards[3], cards[5], cards[7]].map((c) => c.name).join(' / ');
      const cornerNames = [cards[0], cards[2], cards[6], cards[8]].map((c) => c.name).join(' / ');
      const diag1 = `${cards[0].name} → ${cards[4].name} → ${cards[8].name}`;
      const diag2 = `${cards[2].name} → ${cards[4].name} → ${cards[6].name}`;
      rules =
        '解讀規則（請以「三軸結構與組合串讀」方式解讀，切勿逐張照抄課本牌義）：\n' +
        '- 【中心與十字／四角】\n' +
        `  • 中心核心（第 5 張）：${cards[4].name}（整個問題的本質與主軸）\n` +
        `  • 十字直接影響（第 2, 4, 6, 8 張）：${crossNames}\n` +
        `  • 四角背景與隱藏變因（第 1, 3, 7, 9 張）：${cornerNames}\n` +
        `  • 交叉對角線：${diag1} ｜ ${diag2}\n` +
        '- 【三層意識（橫列）】\n' +
        rowLines.join('\n') +
        '\n- 【時間軸（直欄）】\n' +
        colLines.join('\n') +
        `\n- 輔助參考相鄰串聯：${pairsText}。\n` +
        '- 請依序整合「中心本質與十字／四角張力」→「三層意識（想法 vs 現實 vs 潛意識落差）」→「時間軸（過去→現在→未來趨勢）」，直接回應問題並給出務實推論與行動建議。';
    } else if (count === 1) {
      spreadLabel = '單張核心指引牌';
      rules =
        '解讀規則：\n' +
        `- 針對抽出的核心牌「${cards[0].name}」（留意正逆位與核心意象），剖析當下情境、盲點與關鍵提醒。\n` +
        '- 直接回應使用者的問題，並給出清晰、具象的行動建議。';
    } else if (count === 3) {
      spreadLabel = '3 張線性牌陣（由左至右）';
      rules =
        '解讀規則（請以「組合」方式解讀，不要逐張單獨給課本牌義）：\n' +
        `- 將相鄰的牌兩兩成對串讀：${pairsText}。\n` +
        '- 再將 3 張牌串成一句連貫的訊息，直接回應問題的核心走向。\n' +
        '- 最後用簡潔具體的建議指出下一步方向。';
    } else if (count === 5) {
      spreadLabel = '5 張線性牌陣（由左至右）';
      rules =
        '解讀規則（請以「組合」方式解讀，不要逐張單獨給課本牌義）：\n' +
        `- 以中央第 3 張「${cards[2].name}」為整個事件的核心主題。\n` +
        `- 將相鄰的牌兩兩成對串讀：${pairsText}。\n` +
        '- 再將 5 張牌串成連貫的訊息，直接針對問題給出整體意義與推論。';
    } else if (count === 7) {
      spreadLabel = '7 張線性牌陣（由左至右）';
      rules =
        '解讀規則（請以「組合」方式解讀，不要逐張單獨給課本牌義）：\n' +
        `- 以中央第 4 張「${cards[3].name}」為整個事件的核心主題。\n` +
        `- 將相鄰的牌兩兩成對串讀：${pairsText}。\n` +
        '- 再將 7 張牌串成連貫的訊息，交代事件的起承轉合與最終推論。';
    }

    const sig = getSelectedSignificator();
    if (sig) {
      const sigDetail = sig.meaning ? `${sig.name}（${sig.meaning}）` : sig.name;
      rules += `\n- 指示牌（Significator）：請將使用者自選的「${sigDetail}」視為本次問事的主體焦點，對照整個牌陣如何圍繞此核心運作。`;
    }

    let fusionSection = '';
    if (selectedLot) {
      const headerMeta = `第 ${selectedLot.number} 籤（${selectedLot.ganzhi}） — ${selectedLot.title}`;
      const attrLine = selectedLot.attribute ? `- 籤屬：${selectedLot.attribute}\n` : '';
      const meaningLine = selectedLot.meaning ? `- 基礎解曰：${selectedLot.meaning}\n` : '';
      const structureGuide =
        state.readingDepth === 'brief'
          ? '請依「簡述版」精煉結構作答（全文約 300～450 字內）：\n' +
            '1. `> 一句話共鳴結論`：直指牌陣與七王爺籤詩最核心的共鳴或提醒。\n' +
            '2. **東西方核心對照**（2～3 點精簡條列）：一句白話說完七王爺對外在時機的提醒，再點出牌陣反映的當下核心關鍵。\n' +
            '3. **具體下一步**（1～2 點）：整合內外局勢，給出現在最該做的一件事。'
          : '請依以下 4 個結構作答（使用清晰 Markdown 標題與條列）：\n' +
            '1. **一句話總結（核心共鳴點）**：指出牌陣與七王爺籤詩之間最核心的共鳴點或張力是什麼。\n' +
            '2. **七王爺的提醒（外在時機與大方向）**：白話解析籤詩內容與典故，著重於外在環境、時機與神明提點。\n' +
            '3. **牌陣的洞察（事件結構與內在現況）**：依上方牌陣規則深入解讀當下局勢、心理狀態、盲點或阻礙。\n' +
            '4. **東西方整合結論與具體行動建議**：說明「外在時機（籤詩）」與「內在結構／行動（牌陣）」如何互補；若看似矛盾（例如籤詩說等待、牌陣說行動），請以「內在準備 vs 外在時機」的邏輯圓融統合，給出具體可行的下一步。';

      fusionSection =
        '\n\n---\n' +
        '【七王爺靈籤合參（自動啟用）】\n' +
        '使用者已另行親自前往東港鎮海宮官網向七王爺求得靈籤，請將下方籤詩與上方牌陣進行「東西方神諭交叉合參」：\n' +
        `- 籤號：${headerMeta}\n` +
        attrLine +
        `- 籤詩：${selectedLot.poem}\n` +
        meaningLine +
        '\n' +
        structureGuide;
    } else if (useYueLao) {
      let headerMeta = `第 ${selectedYueLao.number} 籤`;
      if (selectedYueLao.fortune) headerMeta += `（${selectedYueLao.fortune}）`;
      if (selectedYueLao.title) headerMeta += ` — 典故：${selectedYueLao.title}`;
      const ylLines = [`- 月老靈籤（雷雨師一百籤）：${headerMeta}`];
      if (state.yuelaoLoveStatus) ylLines.push(`- 感情狀態：${state.yuelaoLoveStatus}`);
      ylLines.push(`- 籤詩原文：${selectedYueLao.poem}`);
      if (state.yuelaoPoem.trim()) ylLines.push(`- 補充指引或備註：${state.yuelaoPoem.trim()}`);
      const ylStructure =
        state.readingDepth === 'brief'
          ? '請依「簡述版」精煉結構作答（全文約 300～450 字內）：\n' +
            '1. `> 一句話姻緣核心結論`：直指牌陣與霞海月老籤之間最核心的感情訊號或共鳴。\n' +
            '2. **月老紅線 × 牌陣重點對照**（2～3 點精簡條列）：一句白話說完月老籤詩與典故對緣分時機的提點，再點出牌陣反映的雙方互動現況或盲點。\n' +
            '3. **具體感情行動**（1～2 點）：給出接下來在互動或心態上最該做的一件事。'
          : '請依以下 4 個結構作答（使用清晰 Markdown 標題與條列）：\n' +
            '1. **一句話總結（姻緣核心共鳴點）**：指出西方牌陣與霞海月老靈籤之間最核心的感情共鳴點或張力。\n' +
            '2. **霞海月老的紅線提點（籤詩典故與緣分時機）**：白話解析這首雷雨師靈籤的詩意與歷史典故，著重在感情緣分、桃花與外在時機的提醒。\n' +
            '3. **牌陣的深層洞察（互動結構與內在狀態）**：依上方牌陣規則深入拆解雙方心態、互動卡點、潛在盲點或轉機。\n' +
            '4. **月老 × 牌陣整合結論與具體感情行動建議**：將「緣分外在時機（月老籤）」與「當下互動與自我調整（牌陣）」圓融統合，給出具體可執行的相處或脫單下一步。';

      fusionSection =
        '\n\n---\n' +
        '【台北霞海城隍廟月老靈籤合參（自動啟用）】\n' +
        '使用者已親自前往台北霞海城隍廟線上參拜平台《你的在線月老》向月老求得靈籤（雷雨師一百籤），請將下方籤詩與上方牌陣進行「東西方姻緣神諭交叉合參」（提醒：不可預設提問者或對象的性別，一律使用中性稱呼「你」「對方」）：\n' +
        ylLines.join('\n') +
        '\n\n' +
        ylStructure;
    }

    const roleHeader = selectedLot
      ? `你是一位同時精通「西方 ${systemDisplay} 占卜心理與牌陣結構」與「台灣傳統六十甲子籤（東港鎮海宮七王爺靈籤）」的解讀師。`
      : useYueLao
      ? `你是一位同時精通「西方 ${systemDisplay} 關係牌陣與心理洞察」與「台北霞海城隍廟月老姻緣籤詩解讀」的感情神諭解讀師。`
      : `你是一位精通 ${systemDisplay} 牌陣結構與情境分析的占卜解讀師。`;

    const modeHint = selectedLot
      ? '請以「牌陣 × 七王爺籤詩」雙軌合參視角作答。'
      : useYueLao
      ? '請以「牌陣 × 霞海月老靈籤」東西方姻緣雙軌合參視角作答。'
      : `請以純 ${systemDisplay} 問事視角作答，不要提及求籤、七王爺、月老或合參，並以清晰的 Markdown 段落呈現「核心結論、牌陣脈絡解析、具體行動建議」。`;

    const questionText =
      state.question.trim() ||
      `請針對我的「${state.category}」在「${state.timeframe}」的整體走向與建議進行占卜解讀。`;

    const metaLines = [
      `【解讀師風格】${persona.label}`,
      `【解讀篇幅】${depth.label}`,
      `【問題】${questionText}`,
      `【占卜日期】${todayStr}`,
      `【占卜主題】${state.category}`,
      `【觀察期間】${state.timeframe}`,
    ];
    if (sig) metaLines.push(`【指示牌】${sig.name}`);
    metaLines.push(`【牌陣】${spreadLabel}`);

    const ritualLine =
      state.cutIndex > 0
        ? `\n【抽牌脈絡】使用者於第 ${state.cutIndex} 張處切牌後依序親選此牌陣，請尊重此牌陣順序。`
        : '';

    let diagnosisSection = '';
    if (window.OracleEngine) {
      const diag = window.OracleEngine.analyzeSpread(
        cards,
        state.systemName,
        selectedLot,
        selectedYueLao
      );
      const diagBlock = window.OracleEngine.formatDiagnosisForPrompt(diag);
      if (diagBlock) diagnosisSection = `\n\n${diagBlock}`;
    }

    return (
      `${roleHeader}\n\n` +
      `${GENDER_NEUTRAL_RULE}\n\n` +
      `${depth.instruction}\n\n` +
      `【AI 解讀師角色設定 — ${persona.label}】\n${persona.instruction}\n\n` +
      `我想透過 ${systemDisplay} 占卜以下問題（${modeHint}）：\n\n` +
      metaLines.join('\n') +
      `\n${cardsListText}${ritualLine}${diagnosisSection}\n\n` +
      rules +
      fusionSection
    );
  }

  function buildFollowupPromptLocal(basePrompt, previousReading, followupQuestion, previousFollowups = []) {
    const persona = getPersonaProfile(state.personaTone);
    const depth = getDepthProfile(state.readingDepth);
    let historyBlock = '';
    if (previousFollowups.length) {
      const lines = ['\n【前次延伸追問紀錄】'];
      previousFollowups.forEach((item, idx) => {
        if (item.q && item.a) {
          lines.push(`追問 ${idx + 1}：${item.q.trim()}\n回應 ${idx + 1}：${item.a.trim()}`);
        }
      });
      if (lines.length > 1) historyBlock = lines.join('\n\n') + '\n';
    }
    return (
      `${basePrompt}\n\n` +
      '---\n' +
      '【前次完整解讀摘要】\n' +
      `${previousReading.trim()}\n` +
      `${historyBlock}\n` +
      '---\n' +
      `${GENDER_NEUTRAL_RULE}\n` +
      `【使用者延伸追問】（請維持「${persona.label}」角色設定與說話風格回應；${depth.followupHint}）\n` +
      `${followupQuestion.trim()}\n\n` +
      '請直接根據上述同一副牌陣（若有搭配七王爺靈籤或霞海月老靈籤合參，則一併結合同一支籤詩）回答這個延伸追問，不必重複前文已說過的基礎介紹，給出精準、具體、有幫助的補充解析。'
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
          if (!emitted && isTransient) {
            continue;
          }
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
    if (!state.pickedCards.length) return;
    const list = loadJournal();
    const lot =
      state.lastOracleMode === 'fusion' && state.lotNumber
        ? state.lots.find((l) => String(l.number) === String(state.lotNumber))
        : null;
    const ylLot = state.lastOracleMode === 'yuelao' ? getSelectedYueLaoLot() : null;
    const yuelaoLabel = ylLot
      ? `霞海月老 第 ${ylLot.number} 籤（${ylLot.fortune}）${ylLot.title}`
      : '';

    const entryId = state.currentJournalId || `j-${Date.now()}`;
    state.currentJournalId = entryId;

    const entry = {
      id: entryId,
      createdAt: new Date().toLocaleString('zh-TW', { hour12: false }),
      channelMode: state.channelMode,
      systemName: state.systemName,
      category: state.category,
      timeframe: state.timeframe,
      personaTone: state.personaTone,
      readingDepth: state.readingDepth,
      question: state.question.trim() || `（${state.category}・${state.timeframe}指引）`,
      cards: state.pickedCards,
      lotNumber: lot ? state.lotNumber : '',
      lotLabel: lot ? `🏮 第 ${lot.number} 籤（${lot.ganzhi}）${lot.title}` : yuelaoLabel ? `❤️ ${yuelaoLabel}` : '',
      yuelaoNumber: ylLot ? state.yuelaoNumber : '',
      yuelaoLoveStatus: ylLot ? state.yuelaoLoveStatus : '',
      yuelaoPoem: ylLot ? state.yuelaoPoem : '',
      lastOracleMode: state.lastOracleMode,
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
          <span>${escapeHtml(entry.createdAt)} · ${escapeHtml(entry.category)} · ${escapeHtml(getPersonaProfile(entry.personaTone).label)}</span>
          <span>${entry.lotLabel ? escapeHtml(entry.lotLabel) : '純牌陣'}</span>
        </div>
        <p class="journal-entry-q">${escapeHtml(entry.question)}</p>
        <div class="journal-entry-cards">抽牌：${escapeHtml(cardNames)}</div>
        <div class="journal-entry-actions">
          <button type="button" class="pill pill-sm btn-j-load">載入檢視</button>
          <button type="button" class="pill pill-sm btn-j-copy">複製紀錄</button>
          <button type="button" class="pill pill-sm btn-j-del">刪除</button>
        </div>
      `;

      div.querySelector('.btn-j-load').addEventListener('click', () => {
        state.channelMode = ['pure', 'fusion', 'yuelao'].includes(entry.channelMode)
          ? entry.channelMode
          : entry.lotNumber
          ? 'fusion'
          : 'pure';
        state.systemName = entry.systemName || 'Tarot';
        state.category = entry.category || '現職卡關';
        state.timeframe = entry.timeframe || '1 個月內';
        state.personaTone = entry.personaTone || 'gentle';
        state.readingDepth = entry.readingDepth === 'brief' ? 'brief' : 'detailed';
        state.question = entry.question || '';
        state.pickedCards = entry.cards || [];
        state.targetCount = state.pickedCards.length || 3;
        state.spreadLayout = state.targetCount === 9 ? 'box_of_9' : 'linear';
        state.flippedSlots = state.pickedCards.map((_, i) => i);
        state.lotNumber = entry.lotNumber || '';
        state.yuelaoNumber = entry.yuelaoNumber || '';
        state.yuelaoLoveStatus = entry.yuelaoLoveStatus || '單身求良緣';
        state.yuelaoPoem = entry.yuelaoPoem || '';
        state.lastOracleMode = entry.lastOracleMode || (entry.lotNumber ? 'fusion' : 'none');
        state.interpretation = entry.interpretation || '';
        state.followups = Array.isArray(entry.followups) ? entry.followups : [];
        state.phase = 'done';
        state.view = 'ritual';
        saveSession();
        els.journalModal.classList.add('hidden');
        renderView();
        renderResultSection();
        showToast('已載入歷史占卜紀錄');
      });

      div.querySelector('.btn-j-copy').addEventListener('click', async () => {
        const text = [
          `【占卜日期】${entry.createdAt}`,
          `【主題】${entry.category}（${entry.timeframe}）`,
          `【問題】${entry.question}`,
          `【牌陣】${cardNames}`,
          entry.lotLabel ? `【七王爺靈籤】${entry.lotLabel}` : '',
          '',
          entry.interpretation || '（尚未執行 AI 解讀）',
        ]
          .filter(Boolean)
          .join('\n');
        try {
          await navigator.clipboard.writeText(text);
          showToast('已複製這筆占卜紀錄');
        } catch (_) {}
      });

      div.querySelector('.btn-j-del').addEventListener('click', () => {
        const next = loadJournal().filter((item) => item.id !== entry.id);
        saveJournalList(next);
        renderJournalModal();
      });

      frag.appendChild(div);
    });
    els.journalList.appendChild(frag);
  }

  function saveSession() {
    const payload = {
      view: state.view,
      channelMode: state.channelMode,
      systemName: state.systemName,
      allowReversal: state.allowReversal,
      category: state.category,
      timeframe: state.timeframe,
      personaTone: state.personaTone,
      readingDepth: state.readingDepth,
      question: state.question,
      targetCount: state.targetCount,
      spreadLayout: state.spreadLayout,
      significatorMode: state.significatorMode,
      significatorId: state.significatorId,
      autoSignificatorId: state.autoSignificatorId,
      phase: state.phase === 'done' ? 'done' : 'idle',
      cutIndex: state.cutIndex,
      pickedCards: state.pickedCards,
      flippedSlots: state.flippedSlots,
      lotNumber: state.lotNumber,
      yuelaoNumber: state.yuelaoNumber,
      yuelaoLoveStatus: state.yuelaoLoveStatus,
      yuelaoPoem: state.yuelaoPoem,
      lastOracleMode: state.lastOracleMode,
      interpretation: state.interpretation,
      followups: state.followups,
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

      state.channelMode = ['pure', 'fusion', 'yuelao'].includes(saved.channelMode)
        ? saved.channelMode
        : 'pure';
      state.systemName = saved.systemName === 'Lenormand' ? 'Lenormand' : 'Tarot';
      state.allowReversal =
        state.systemName === 'Tarot' ? Boolean(saved.allowReversal ?? true) : false;
      const validCats = ['感情關係','前任／復合','現職卡關','求職面試','跳槽轉職','薪資／財運','合作／人際','升學／考運','整體走向','兩難抉擇'];
      const validTimes = ['7 天內','14 天內','1 個月內','3 個月內','不限期間'];
      state.category = validCats.includes(saved.category) ? saved.category : '現職卡關';
      state.timeframe = validTimes.includes(saved.timeframe) ? saved.timeframe : '1 個月內';
      state.personaTone = PERSONA_PROFILES[saved.personaTone] ? saved.personaTone : 'gentle';
      state.readingDepth = saved.readingDepth === 'brief' ? 'brief' : 'detailed';
      state.question = saved.question || '';
      state.targetCount = [1, 3, 5, 7, 9].includes(Number(saved.targetCount))
        ? Number(saved.targetCount)
        : 3;
      state.spreadLayout = state.targetCount === 9 ? 'box_of_9' : 'linear';
      state.significatorMode = ['auto', 'custom', 'none'].includes(saved.significatorMode)
        ? saved.significatorMode
        : 'auto';
      state.significatorId = saved.significatorId || '';
      state.autoSignificatorId = saved.autoSignificatorId || '';
      state.cutIndex = Number(saved.cutIndex || 0);
      state.pickedCards = Array.isArray(saved.pickedCards) ? saved.pickedCards : [];
      state.flippedSlots = Array.isArray(saved.flippedSlots) ? saved.flippedSlots : [];
      state.lotNumber = saved.lotNumber ? String(saved.lotNumber) : '';
      state.yuelaoNumber = saved.yuelaoNumber ? String(saved.yuelaoNumber) : '';
      state.yuelaoLoveStatus = saved.yuelaoLoveStatus || '單身求良緣';
      state.yuelaoPoem = saved.yuelaoPoem ? String(saved.yuelaoPoem) : '';
      state.lastOracleMode = ['none', 'fusion', 'yuelao'].includes(saved.lastOracleMode)
        ? saved.lastOracleMode
        : saved.lastIncludeLot
        ? 'fusion'
        : 'none';
      state.interpretation = saved.interpretation || '';
      state.followups = Array.isArray(saved.followups) ? saved.followups : [];

      if (state.pickedCards.length === state.targetCount && state.pickedCards.length > 0) {
        state.phase = 'done';
        state.view = 'ritual';
        return true;
      }
      state.phase = 'idle';
      state.view = 'home';
      return false;
    } catch (_) {
      return false;
    }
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

  function syncPersonaSelectors() {
    if (els.inlinePersonaSelector) {
      els.inlinePersonaSelector.querySelectorAll('[data-persona]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.persona === state.personaTone);
      });
    }
    if (els.inlineDepthSelector) {
      els.inlineDepthSelector.querySelectorAll('[data-depth]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.depth === state.readingDepth);
      });
    }
  }

  function renderChannelNav() {
    const isHome = state.view === 'home';
    const isClosed = state.view === 'closed';
    const hideNav = isHome || isClosed;
    els.channelSelector.classList.toggle('hidden', hideNav);
    if (els.channelSubtitle) els.channelSubtitle.classList.toggle('hidden', hideNav);

    const isFusion = state.channelMode === 'fusion';
    const isYueLao = state.channelMode === 'yuelao';
    els.channelSelector.querySelectorAll('.channel-tab').forEach((btn) => {
      const isAct = btn.dataset.channel === state.channelMode;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    if (els.brandSub) {
      els.brandSub.textContent = isHome || isFusion || isYueLao
        ? '東西方神諭合參，為你指點迷津。'
        : '塔羅・雷諾曼牌陣占卜，為你梳理當下指引。';
    }
    if (els.channelSubtitle) {
      els.channelSubtitle.textContent = isFusion
        ? '站內抽牌暫存後，親赴東港鎮海宮求籤，由東西方神諭交叉解讀。'
        : isYueLao
        ? '站內洗牌定錨後，親赴台北霞海城隍廟《你的在線月老》求籤，東西方姻緣神諭交叉合參。'
        : '靜心洗牌與切牌，專注牌陣脈絡為你梳理當下狀態與行動方向。';
    }
    if (els.fusionFlowStrip) {
      els.fusionFlowStrip.classList.toggle('hidden', !isFusion);
    }
    if (els.yuelaoFlowStrip) {
      els.yuelaoFlowStrip.classList.toggle('hidden', !isYueLao);
    }
    if (els.restoredBannerText) {
      els.restoredBannerText.textContent = isFusion
        ? '已自動還原稍早暫存的問題與牌陣，您可以直接繼續前往七王爺官網求籤或啟動解讀。'
        : isYueLao
        ? '已自動還原稍早暫存的問題與牌陣，您可以直接前往《你的在線月老》求籤或貼回月老籤詩合參。'
        : '已自動還原稍早暫存的問題與牌陣，您可以直接檢視牌面或啟動 AI 解讀。';
    }
    if (els.followupLabel) {
      els.followupLabel.textContent = isFusion
        ? '延伸追問（針對同一副牌陣與七王爺籤詩可追問 2 題，免重抽牌）'
        : isYueLao
        ? '延伸追問（針對同一副牌陣與霞海月老籤可追問 2 題，免重抽牌）'
        : '延伸追問（針對同一副牌陣可追問 2 題，免重抽牌）';
    }
    if (els.followupChip2) {
      els.followupChip2.dataset.q = isFusion
        ? '這組牌與籤詩裡，有沒有我還沒意識到的盲點或貴人線索？'
        : isYueLao
        ? '這組牌與月老籤裡，有沒有我還沒察覺的互動盲點或緣分契機？'
        : '這組牌陣裡，有沒有我還沒意識到的盲點或轉機線索？';
      els.followupChip2.textContent = isFusion
        ? '有沒有忽略的盲點或貴人？'
        : isYueLao
        ? '有沒有忽略的互動盲點或緣分契機？'
        : '有沒有忽略的盲點或轉機？';
    }
  }

  function renderFormState() {
    renderChannelNav();

    els.systemSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.system === state.systemName);
    });

    if (state.systemName === 'Tarot') {
      els.reversalToggleRow.classList.remove('hidden');
      els.allowReversalToggle.checked = state.allowReversal;
    } else {
      els.reversalToggleRow.classList.add('hidden');
    }

    els.categorySelector.querySelectorAll('.pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.category === state.category);
    });

    els.timeframeSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.timeframe === state.timeframe);
    });

    syncPersonaSelectors();

    els.questionInput.value = state.question;
    els.charCount.textContent = String(state.question.length);

    els.spreadSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.targetCount);
    });

    els.significatorModeSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.sigMode === state.significatorMode);
    });

    els.significatorAutoHint.classList.toggle('hidden', state.significatorMode !== 'auto');
    els.significatorPickerWrap.classList.toggle('hidden', state.significatorMode !== 'custom');
    populateSignificatorOptions();

    const hasDrawn = state.phase === 'done' && state.pickedCards.length === state.targetCount;
    els.btnResumeRitual.classList.toggle('hidden', !hasDrawn);
  }

  function renderView() {
    const inHome = state.view === 'home';
    const inRitual = state.view === 'ritual';
    const inClosed = state.view === 'closed';
    if (els.homeView) els.homeView.classList.toggle('hidden', !inHome);
    els.setupView.classList.toggle('hidden', inHome || inRitual || inClosed);
    els.ritualView.classList.toggle('hidden', !inRitual);
    if (els.closedView) els.closedView.classList.toggle('hidden', !inClosed);

    if (inHome) {
      renderChannelNav();
      const hasDrawn = state.phase === 'done' && state.pickedCards.length === state.targetCount;
      if (els.homeResumeRow) els.homeResumeRow.classList.toggle('hidden', !hasDrawn);
    } else if (inRitual) {
      renderChannelNav();
      syncPersonaSelectors();
      renderSummaryStrip();
      renderPhase();
    } else if (inClosed) {
      renderChannelNav();
    } else {
      renderFormState();
    }
  }

  function renderSummaryStrip() {
    const channelLabel =
      state.channelMode === 'fusion'
        ? '七王爺靈籤合參'
        : state.channelMode === 'yuelao'
        ? '霞海月老姻緣合參'
        : '純牌陣占卜';
    const tags = [
      channelLabel,
      state.systemName === 'Tarot' ? '塔羅牌' : '雷諾曼',
      state.category,
      state.timeframe,
      state.targetCount === 9 ? '9 宮格' : `${state.targetCount} 張`,
      getPersonaProfile(state.personaTone).label,
      getDepthProfile(state.readingDepth).label,
    ].filter(Boolean);

    els.summaryTags.innerHTML = tags
      .map((t) => `<span class="meta-chip">${escapeHtml(t)}</span>`)
      .join('');
    els.summaryQuestion.textContent =
      state.question.trim() || `（未填文字問題，將依「${state.category}・${state.timeframe}」整體指引解讀）`;

    const sig = getSelectedSignificator();
    if (sig) {
      els.activeSignificatorBanner.classList.remove('hidden');
      const tagEl = els.activeSignificatorBanner.querySelector('.sig-tag');
      if (tagEl) tagEl.textContent = sig.modeLabel || '指示牌';
      els.activeSigName.textContent = `${sig.symbol} ${sig.name}`;
      els.activeSigDesc.textContent = sig.meaning;
    } else {
      els.activeSignificatorBanner.classList.add('hidden');
    }

    const countLeft = getDrawableDeck().length;
    els.idleDeckLabel.textContent = `${countLeft} 張${state.systemName === 'Tarot' ? '塔羅牌' : '雷諾曼牌'}`;
  }

  function getSlotLabel(idx, total, layout) {
    if (total === 1) return '核心指引';
    if (layout === 'box_of_9' && total === 9) {
      const r = Math.floor(idx / 3) + 1;
      const c = (idx % 3) + 1;
      return idx === 4 ? '#5 全局核心' : `#${idx + 1}（列${r}行${c}）`;
    }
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

  function renderPhase() {
    els.phaseIdle.classList.toggle('hidden', state.phase !== 'idle');
    els.phaseShuffling.classList.toggle('hidden', state.phase !== 'shuffling');
    els.phaseCutting.classList.toggle('hidden', state.phase !== 'cutting');
    els.phasePicking.classList.toggle('hidden', state.phase !== 'picking');
    els.phaseDone.classList.toggle('hidden', state.phase !== 'done');

    els.btnStartShuffle.disabled = state.phase === 'shuffling';
    els.btnQuickDraw.disabled = state.phase === 'shuffling';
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

    const doneReady = state.phase === 'done' && state.pickedCards.length === state.targetCount;
    const isFusion = state.channelMode === 'fusion';
    const isYueLao = state.channelMode === 'yuelao';
    els.step2Panel.classList.toggle('hidden', !(doneReady && isFusion));
    if (els.step2YueLaoPanel) {
      els.step2YueLaoPanel.classList.toggle('hidden', !(doneReady && isYueLao));
    }
    els.step3Panel.classList.toggle('hidden', !doneReady);
    if (els.ritualClosingBar) {
      els.ritualClosingBar.classList.toggle('hidden', !doneReady);
    }

    if (doneReady) {
      els.doneSummaryPill.textContent = `${state.systemName === 'Tarot' ? '塔羅牌' : '雷諾曼'}・${state.targetCount === 9 ? '9 宮格' : `${state.targetCount} 張`}`;
      els.doneCutPill.textContent = state.cutIndex > 0 ? `切牌點：第 ${state.cutIndex} 張` : '快速抽牌';
      renderSpreadCards();
      renderChannelStep3UI();
      renderLotPreview();
      renderYueLaoPreview();
      renderDiagnosisCard();
    } else if (els.diagnosisCard) {
      els.diagnosisCard.classList.add('hidden');
    }
  }

  function renderChannelStep3UI() {
    const isFusion = state.channelMode === 'fusion';
    const isYueLao = state.channelMode === 'yuelao';
    els.fusionLotBlock.classList.toggle('hidden', !isFusion);
    els.btnInterpretFusion.classList.toggle('hidden', !isFusion);
    if (els.yuelaoLotBlock) els.yuelaoLotBlock.classList.toggle('hidden', !isYueLao);
    if (els.btnInterpretYueLao) els.btnInterpretYueLao.classList.toggle('hidden', !isYueLao);

    if (isFusion) {
      els.step3Kicker.textContent = '❧ 步驟三・帶回籤號與合參解讀';
      els.step3Heading.textContent = '選擇七王爺籤號，啟動東西方雙軌合參';
      els.btnInterpretPure.textContent = '略過籤詩，先只看牌陣';
      els.btnInterpretPure.className = 'pill';
    } else if (isYueLao) {
      els.step3Kicker.textContent = '❧ 步驟三・帶回月老籤號與姻緣合參';
      els.step3Heading.textContent = '選擇霞海月老籤號 (1~100)，啟動東西方合參解讀';
      els.btnInterpretPure.textContent = '略過籤詩，先只看牌陣';
      els.btnInterpretPure.className = 'pill';
    } else {
      els.step3Kicker.textContent = '❧ 步驟二・AI 牌陣解讀';
      els.step3Heading.textContent = '選擇解讀語氣與篇幅，開始 AI 牌陣解析';
      els.btnInterpretPure.textContent = '開始 AI 牌陣解讀';
      els.btnInterpretPure.className = 'btn-primary-rect';
    }
  }

  function renderFanGrid() {
    els.fanGrid.innerHTML = '';
    const frag = document.createDocumentFragment();
    state.orderedDeck.forEach((card, idx) => {
      const order = state.selectedIndices.indexOf(idx);
      const isPicked = order !== -1;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `fan-card mucha-back-surface${isPicked ? ' picked' : ''}`;
      btn.disabled = isPicked;
      btn.setAttribute('aria-label', `牌背第 ${idx + 1} 張`);
      btn.textContent = isPicked ? `#${order + 1}` : '';
      btn.addEventListener('click', () => handlePickCard(idx));
      frag.appendChild(btn);
    });
    els.fanGrid.appendChild(frag);
  }

  function renderSpreadCards() {
    const count = state.pickedCards.length;
    els.spreadDisplay.className = 'spread-grid';
    if (count === 9 && state.spreadLayout === 'box_of_9') {
      els.spreadDisplay.classList.add('cols-box9');
    } else if (count === 1) {
      els.spreadDisplay.classList.add('cols-1');
    } else if (count === 3) {
      els.spreadDisplay.classList.add('cols-3');
    } else if (count === 5) {
      els.spreadDisplay.classList.add('cols-5');
    } else {
      els.spreadDisplay.classList.add('cols-7');
    }

    const allFlipped = state.flippedSlots.length === count;
    els.btnRevealAll.textContent = allFlipped ? '全部已翻開' : '翻開全部牌面';
    els.btnRevealAll.disabled = allFlipped;

    els.spreadDisplay.innerHTML = '';
    const frag = document.createDocumentFragment();

    state.pickedCards.forEach((card, idx) => {
      const isFlipped = state.flippedSlots.includes(idx);
      const center = isCenterSlot(idx, count, state.spreadLayout);
      const slotLabel = getSlotLabel(idx, count, state.spreadLayout);
      const artSrc = getCardArtPath(card);
      const haloBadge = getCardBadge(card);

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
            <div class="mucha-card-top">
              <span>${slotLabel}</span>
              <span>❧</span>
            </div>
            <div class="mucha-arch-window">
              <img
                src="${artSrc}"
                alt="${escapeHtml(card.name)}"
                class="mucha-arch-art${card.isReversed ? ' reversed' : ''}"
                loading="lazy"
              />
              <span class="mucha-halo-badge">${escapeHtml(haloBadge)}</span>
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
      wrapper.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          flip();
        }
      });

      frag.appendChild(wrapper);
    });

    els.spreadDisplay.appendChild(frag);
  }

  function renderDiagnosisCard() {
    if (!els.diagnosisCard || !window.OracleEngine) return;
    const ready =
      state.phase === 'done' &&
      state.pickedCards.length > 0 &&
      state.flippedSlots.length === state.pickedCards.length;
    if (!ready) {
      els.diagnosisCard.classList.add('hidden');
      return;
    }

    const activeSevenLot =
      state.channelMode === 'fusion' && state.lotNumber
        ? state.lots.find((l) => String(l.number) === String(state.lotNumber)) || null
        : null;
    const activeYueLao = state.channelMode === 'yuelao' ? getSelectedYueLaoLot() : null;

    const diag = window.OracleEngine.analyzeSpread(
      state.pickedCards,
      state.systemName,
      activeSevenLot,
      activeYueLao
    );
    if (!diag || (!diag.metrics.length && !diag.insights.length)) {
      els.diagnosisCard.classList.add('hidden');
      return;
    }

    els.diagnosisCard.classList.remove('hidden');
    els.diagnosisTitle.textContent =
      state.systemName === 'Tarot' ? '塔羅四元素與牌陣結構診斷' : '雷諾曼氣場與組合結構診斷';

    els.diagnosisBadges.innerHTML = (diag.badges || [])
      .map((b) => `<span class="meta-chip">${escapeHtml(b)}</span>`)
      .join('');

    els.diagnosisBars.innerHTML = (diag.metrics || [])
      .map(
        (m) => `
      <div class="diag-bar-item">
        <div class="diag-bar-top">
          <span>${escapeHtml(m.label)}</span>
          <span>${m.count} 張（${m.pct}%）</span>
        </div>
        <div class="diag-track">
          <div class="diag-fill ${escapeHtml(m.key)}" style="width: ${Math.min(100, Math.max(0, m.pct))}%"></div>
        </div>
      </div>`
      )
      .join('');

    if (diag.combos && diag.combos.length) {
      els.diagnosisCombosWrap.classList.remove('hidden');
      els.diagnosisCombosList.innerHTML = diag.combos
        .map(
          (cb) =>
            `<div class="combo-item"><span class="combo-tag">${escapeHtml(cb.tag)}</span>${escapeHtml(cb.note)}</div>`
        )
        .join('');
    } else {
      els.diagnosisCombosWrap.classList.add('hidden');
    }

    if (diag.insights && diag.insights.length) {
      els.diagnosisInsightsWrap.classList.remove('hidden');
      els.diagnosisInsightsList.innerHTML = diag.insights
        .map((ins) => `<li>${escapeHtml(ins)}</li>`)
        .join('');
    } else {
      els.diagnosisInsightsWrap.classList.add('hidden');
    }

    if (diag.east_synergy) {
      els.diagnosisSynergyBox.classList.remove('hidden');
      els.diagnosisSynergyBadge.textContent = `${diag.east_synergy.oracle_name} × 牌陣對照`;
      els.diagnosisSynergyVerdict.textContent = diag.east_synergy.verdict;
      els.diagnosisSynergyDetail.textContent = diag.east_synergy.detail;
    } else {
      els.diagnosisSynergyBox.classList.add('hidden');
    }
  }

  function renderLotOptions() {
    els.lotSelect.innerHTML = '<option value="">-- 不搭配籤詩（只看牌陣解讀） --</option>';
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
    if (!els.yuelaoLotSelect) return;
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

  function renderLotPreview() {
    const isFusion = state.channelMode === 'fusion';
    els.lotSelect.value = state.lotNumber;
    els.lotNumberQuick.value = state.lotNumber;
    const lot = isFusion
      ? state.lots.find((item) => String(item.number) === String(state.lotNumber))
      : null;
    if (lot) {
      els.lotPreviewCard.classList.remove('hidden');
      els.btnClearLot.classList.remove('hidden');
      els.lotSlipNum.textContent = `第 ${lot.number} 籤【${lot.ganzhi}】`;
      els.lotSlipAttr.textContent = lot.attribute || '';
      els.lotSlipTitle.textContent = `典故：${lot.title}`;
      els.lotSlipPoem.textContent = lot.poem;
      els.lotSlipMeaning.textContent = `基礎解曰：${lot.meaning}`;
      els.btnInterpretFusion.disabled = state.isStreaming;
      els.modeIndicator.textContent = `東西方雙軌合參（第 ${lot.number} 籤 ${lot.ganzhi}）`;
    } else {
      els.lotPreviewCard.classList.add('hidden');
      els.btnClearLot.classList.add('hidden');
      els.btnInterpretFusion.disabled = true;
      if (isFusion) {
        els.modeIndicator.textContent = '請選擇第 1～60 籤以啟動合參';
      } else if (state.channelMode === 'pure') {
        els.modeIndicator.textContent = '目前模式：純牌陣占卜';
      }
    }
  }

  function renderYueLaoPreview() {
    const isYueLao = state.channelMode === 'yuelao';
    if (els.yuelaoLotSelect) els.yuelaoLotSelect.value = state.yuelaoNumber;
    if (els.yuelaoLotNumber) els.yuelaoLotNumber.value = state.yuelaoNumber;
    if (els.yuelaoLoveStatus) els.yuelaoLoveStatus.value = state.yuelaoLoveStatus;
    const ylLot = isYueLao ? getSelectedYueLaoLot() : null;
    if (els.btnInterpretYueLao) {
      els.btnInterpretYueLao.disabled = !ylLot || state.isStreaming;
    }
    if (els.btnClearYueLao) {
      els.btnClearYueLao.classList.toggle('hidden', !ylLot);
    }
    if (els.yuelaoPreviewCard) {
      els.yuelaoPreviewCard.classList.toggle('hidden', !ylLot);
    }
    if (ylLot) {
      els.yuelaoSlipNum.textContent = `第 ${ylLot.number} 籤`;
      if (els.yuelaoSlipFortune) els.yuelaoSlipFortune.textContent = ylLot.fortune || '';
      if (els.yuelaoSlipTitle) els.yuelaoSlipTitle.textContent = `典故：${ylLot.title}`;
      els.yuelaoSlipPoem.textContent = ylLot.poem;
      els.yuelaoSlipStatus.textContent = `感情狀態：${state.yuelaoLoveStatus}`;
      els.modeIndicator.textContent = `霞海月老姻緣合參（第 ${ylLot.number} 籤 ${ylLot.fortune}）`;
    } else if (isYueLao) {
      els.modeIndicator.textContent = '請選擇第 1～100 籤以啟動霞海月老姻緣合參';
    }
  }

  function renderResultSection() {
    if (!state.interpretation) {
      els.resultPanel.classList.add('hidden');
      return;
    }
    els.resultPanel.classList.remove('hidden');
    els.resultMarkdown.innerHTML = renderMarkdown(state.interpretation);
    els.followupSection.classList.remove('hidden');
    renderFollowupThread();
  }

  function getSuccessfulFollowupCount() {
    return state.followups.filter((item) => !item.failed).length;
  }

  function formatFriendlyError(errMsg) {
    const raw = String(errMsg || '');
    if (raw.includes('503') || raw.includes('UNAVAILABLE') || raw.toLowerCase().includes('high demand')) {
      return '目前 Gemini 伺服器暫時高負載忙碌（503），系統已自動切換備援並重試仍暫時擁擠。本題不扣除追問額度，請稍候幾秒點擊下方按鈕重新送出！';
    }
    if (raw.includes('429') || raw.includes('RESOURCE_EXHAUSTED')) {
      return '目前 API 請求頻率偏高（429），請稍等 10～20 秒後再重新送出。';
    }
    return raw || '連線發生異常，請稍後再試。';
  }

  function renderFollowupControls() {
    const used = getSuccessfulFollowupCount();
    const remaining = Math.max(0, MAX_FOLLOWUPS - used);
    if (els.followupQuotaBadge) {
      els.followupQuotaBadge.textContent = `剩餘 ${remaining} / ${MAX_FOLLOWUPS} 題`;
    }
    const exhausted = remaining === 0;
    if (els.followupFormWrap) els.followupFormWrap.classList.toggle('hidden', exhausted);
    if (els.followupChipsRow) els.followupChipsRow.classList.toggle('hidden', exhausted);
    if (els.followupDoneNote) els.followupDoneNote.classList.toggle('hidden', !exhausted);

    if (!exhausted) {
      if (used === 0) {
        els.followupRow1.classList.remove('hidden');
        els.followupRow2.classList.remove('hidden');
        els.followupInput2.placeholder = '選填：可一次填第 2 題一起送出，或先問完第 1 題再問……';
        if (els.followupHintText) {
          els.followupHintText.textContent = '可一次輸入兩題連貫解析，或分次提問（第 2 題會延續第 1 題脈絡）';
        }
      } else {
        els.followupRow1.classList.add('hidden');
        els.followupRow2.classList.remove('hidden');
        els.followupInput2.placeholder = '輸入第 2 個延伸追問（最後 1 題，會延續第 1 題脈絡）……';
        if (els.followupHintText) {
          els.followupHintText.textContent = '還可再追問 1 題，AI 會連同第 1 題的回覆脈絡一起分析';
        }
      }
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
    state.currentJournalId = '';
    els.resultPanel.classList.add('hidden');
    state.phase = 'shuffling';
    renderPhase();

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const shuffled = shuffleArray(deck);
    window.setTimeout(() => {
      state.orderedDeck = shuffled;
      state.phase = 'cutting';
      renderPhase();
    }, reduced ? 200 : 1200);
  }

  function applyCut(splitAt) {
    const len = state.orderedDeck.length;
    const safeSplit = Math.max(1, Math.min(len - 1, Number(splitAt)));
    state.orderedDeck = [
      ...state.orderedDeck.slice(safeSplit),
      ...state.orderedDeck.slice(0, safeSplit),
    ];
    state.cutIndex = safeSplit;
    state.selectedIndices = [];
    state.phase = 'picking';
    renderPhase();
  }

  function buildPickedCardObject(rawCard) {
    const isReversed =
      state.systemName === 'Tarot' && state.allowReversal ? Math.random() < 0.5 : false;
    const meaning =
      state.systemName === 'Tarot'
        ? isReversed
          ? rawCard.reversed
          : rawCard.upright
        : rawCard.meaning;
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
    if (state.selectedIndices.includes(idx) || state.selectedIndices.length >= state.targetCount) {
      return;
    }
    state.selectedIndices.push(idx);
    if (state.selectedIndices.length === state.targetCount) {
      state.pickedCards = state.selectedIndices.map((i) =>
        buildPickedCardObject(state.orderedDeck[i])
      );
      state.flippedSlots = [];
      state.phase = 'done';
      saveSession();
      renderPhase();
      showToast('選牌完成，點擊牌面或按「翻開全部牌面」揭曉');
    } else {
      renderPhase();
    }
  }

  function handleQuickDraw() {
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
    state.currentJournalId = '';
    els.resultPanel.classList.add('hidden');
    saveSession();
    renderPhase();
  }

  async function runStreamInterpretation(oracleMode) {
    if (!state.pickedCards.length) return;
    if (oracleMode === 'fusion' && !state.lotNumber) {
      showToast('請先選擇七王爺籤號（1~60）');
      return;
    }
    if (oracleMode === 'yuelao' && !hasYueLaoInput()) {
      showToast('請先選擇霞海月老籤號（1~100）');
      return;
    }

    if (state.flippedSlots.length < state.pickedCards.length) {
      state.flippedSlots = state.pickedCards.map((_, i) => i);
      renderSpreadCards();
    }

    if (state.abortController) state.abortController.abort();
    state.abortController = new AbortController();
    state.isStreaming = true;
    state.lastOracleMode = oracleMode;
    state.interpretation = '';
    state.followups = [];
    state.currentJournalId = '';

    els.resultPanel.classList.remove('hidden');
    els.resultError.classList.add('hidden');
    els.resultMarkdown.innerHTML = '';
    els.followupSection.classList.add('hidden');
    els.streamIndicator.classList.remove('hidden');
    els.btnInterpretFusion.disabled = true;
    if (els.btnInterpretYueLao) els.btnInterpretYueLao.disabled = true;
    els.btnInterpretPure.disabled = true;

    const lot =
      oracleMode === 'fusion'
        ? state.lots.find((l) => String(l.number) === String(state.lotNumber))
        : null;
    const ylLot = oracleMode === 'yuelao' ? getSelectedYueLaoLot() : null;
    const toneName = getPersonaProfile(state.personaTone).label;
    const depthName = getDepthProfile(state.readingDepth).label;

    if (lot) {
      els.resultModeBadge.textContent = `❧ 東西方合參・第 ${lot.number} 籤（${lot.ganzhi}）・${toneName}・${depthName}`;
      els.resultTitle.textContent = `牌陣 × 七王爺第 ${lot.number} 籤合參解讀`;
    } else if (ylLot) {
      els.resultModeBadge.textContent = `❧ 霞海月老姻緣合參・第 ${ylLot.number} 籤（${ylLot.fortune}）・${toneName}・${depthName}`;
      els.resultTitle.textContent = `牌陣 × 霞海月老第 ${ylLot.number} 籤合參解讀`;
    } else {
      els.resultModeBadge.textContent = `❧ 純${state.systemName === 'Tarot' ? '塔羅' : '雷諾曼'}解讀・${toneName}・${depthName}`;
      els.resultTitle.textContent = `${state.category}・${state.timeframe} 解讀結果`;
    }

    els.resultPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });

    try {
      const prompt = buildReadingPromptLocal(oracleMode);
      await streamGeminiDirect(prompt, (chunk) => {
        state.interpretation += chunk;
        els.resultMarkdown.innerHTML = renderMarkdown(state.interpretation);
      });
      els.followupSection.classList.remove('hidden');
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
      els.btnInterpretPure.disabled = false;
      els.btnInterpretFusion.disabled = !state.lotNumber;
      if (els.btnInterpretYueLao) els.btnInterpretYueLao.disabled = !hasYueLaoInput();
    }
  }

  async function runFollowupQueue(questions) {
    state.followups = state.followups.filter((item) => !item.failed);
    const remaining = Math.max(0, MAX_FOLLOWUPS - getSuccessfulFollowupCount());
    const cleaned = (questions || [])
      .map((s) => String(s || '').trim())
      .filter(Boolean)
      .slice(0, remaining);

    if (!cleaned.length || !state.interpretation || state.isStreaming) {
      if (remaining === 0) showToast('本次牌陣的 2 次追問已使用完畢');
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
      const basePrompt = buildReadingPromptLocal(state.lastOracleMode);
      for (const q of cleaned) {
        const previousHistory = state.followups
          .filter((item) => !item.failed && item.q && item.a)
          .map((item) => ({ q: item.q, a: item.a }));

        const entry = { q, a: '', tone: state.personaTone, depth: state.readingDepth, failed: false };
        state.followups.push(entry);
        renderFollowupThread();

        const followupPrompt = buildFollowupPromptLocal(
          basePrompt,
          state.interpretation,
          q,
          previousHistory
        );
        try {
          await streamGeminiDirect(followupPrompt, (chunk) => {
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
      const q1 = els.followupInput1.value.trim();
      const q2 = els.followupInput2.value.trim();
      if (q1) qs.push(q1);
      if (q2) qs.push(q2);
    } else if (used === 1) {
      const q2 = els.followupInput2.value.trim();
      if (q2) qs.push(q2);
    }
    if (!qs.length) {
      showToast('請先輸入想追問的問題');
      return;
    }
    runFollowupQueue(qs);
  }

  function refineCurrentQuestion() {
    const raw = state.question.trim();
    let refined = '';
    if (!raw) {
      refined = `關於我的「${state.category}」，在「${state.timeframe}」的核心走向、潛在盲點，以及最值得把握的行動方向是什麼？`;
    } else if (raw.length <= 24) {
      const clean = raw.replace(/[？?。！!]+$/, '');
      refined = `針對「${clean}」（主題：${state.category}，觀察期間：${state.timeframe}），目前影響結果的關鍵因素、可能盲點，以及我現在最該採取的具體做法是什麼？`;
    } else {
      showToast('你的問題已經很完整了！可直接開始抽牌');
      return;
    }
    state.question = refined.slice(0, 200);
    els.questionInput.value = state.question;
    els.charCount.textContent = String(state.question.length);
    saveSession();
    showToast('已為你補齊提問脈絡，你可以自由再增修細節');
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderInline(text) {
    return escapeHtml(text)
      .replace(/\*\*==([^=\n]+?)==\*\*/g, '<mark class="reading-highlight">$1</mark>')
      .replace(/==\*\*([^=\n]+?)\*\*==/g, '<mark class="reading-highlight">$1</mark>')
      .replace(/==([^=\n]+?)==/g, '<mark class="reading-highlight">$1</mark>')
      .replace(/==([^=\n]+?)\*\*/g, '<mark class="reading-highlight">$1</mark>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }

  function renderMarkdown(md) {
    const lines = md.replace(/\r\n/g, '\n').split('\n');
    const html = [];
    let inUl = false;
    let inOl = false;

    const closeLists = () => {
      if (inUl) { html.push('</ul>'); inUl = false; }
      if (inOl) { html.push('</ol>'); inOl = false; }
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) { closeLists(); continue; }
      if (/^---+$/.test(line)) { closeLists(); html.push('<hr />'); continue; }
      const h = line.match(/^(#{1,4})\s+(.+)$/);
      if (h) { closeLists(); html.push(`<h${h[1].length}>${renderInline(h[2])}</h${h[1].length}>`); continue; }
      if (line.startsWith('> ')) { closeLists(); html.push(`<blockquote>${renderInline(line.slice(2))}</blockquote>`); continue; }
      const ul = line.match(/^[-*•]\s+(.+)$/);
      if (ul) {
        const ulBody = ul[1].trim();
        // 若項目本身只是純粗體階段標題（例如「第 1 階段：...」），自動升格成無圓點螢光筆小標，避免滿屏圓點
        const stageMatch = ulBody.match(/^\*\*([^*]+)\*\*$/);
        if (stageMatch && /(?:第\s*[1-9一二三四五]\s*階段|短期|中期|長期|階段\s*[1-9一二三四五])/.test(stageMatch[1])) {
          closeLists();
          html.push(`<h3>${escapeHtml(stageMatch[1])}</h3>`);
          continue;
        }
        if (inOl) { html.push('</ol>'); inOl = false; }
        if (!inUl) { html.push('<ul>'); inUl = true; }
        html.push(`<li>${renderInline(ulBody)}</li>`);
        continue;
      }
      const ol = line.match(/^(\d+)\.\s+(.+)$/);
      if (ol) {
        if (inUl) { html.push('</ul>'); inUl = false; }
        const olNum = Number(ol[1]);
        if (!inOl) {
          html.push(olNum > 1 ? `<ol start="${olNum}">` : '<ol>');
          inOl = true;
        }
        html.push(`<li>${renderInline(ol[2])}</li>`);
        continue;
      }
      closeLists();
      html.push(`<p>${renderInline(line)}</p>`);
    }
    closeLists();
    return html.join('\n');
  }

  function bindEvents() {
    const goHome = () => {
      state.view = 'home';
      renderView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (els.brandHomeBtn) {
      els.brandHomeBtn.addEventListener('click', goHome);
      els.brandHomeBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          goHome();
        }
      });
    }

    if (els.btnBackToHome) {
      els.btnBackToHome.addEventListener('click', goHome);
    }

    if (els.btnHomeResumeRitual) {
      els.btnHomeResumeRitual.addEventListener('click', () => {
        state.view = 'ritual';
        renderView();
      });
    }

    if (els.homePortalGrid) {
      els.homePortalGrid.querySelectorAll('[data-home-channel]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const ch = btn.dataset.homeChannel;
          state.channelMode = ['pure', 'fusion', 'yuelao'].includes(ch) ? ch : 'pure';
          if (state.channelMode === 'yuelao' && !state.question.trim()) {
            state.category = '感情關係';
          } else if (state.channelMode !== 'yuelao' && state.category === '感情關係' && !state.question.trim()) {
            state.category = '現職卡關';
          }
          state.view = 'setup';
          saveSession();
          renderView();
          window.scrollTo({ top: 0, behavior: 'smooth' });
        });
      });
    }

    els.channelSelector.querySelectorAll('.channel-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const raw = btn.dataset.channel;
        const nextMode = ['pure', 'fusion', 'yuelao'].includes(raw) ? raw : 'pure';
        if (nextMode === state.channelMode) return;
        state.channelMode = nextMode;
        if (nextMode === 'yuelao' && state.category === '現職卡關' && !state.question.trim()) {
          state.category = '感情關係';
        }
        saveSession();
        renderChannelNav();
        if (state.view === 'ritual') {
          renderSummaryStrip();
          renderPhase();
          if (els.promptDrawer.open) refreshPromptPreview();
        } else if (state.view === 'closed') {
          state.view = 'setup';
          renderView();
        } else {
          renderFormState();
        }
      });
    });

    els.systemSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextSys = btn.dataset.system;
        if (nextSys === state.systemName) return;
        state.systemName = nextSys;
        state.allowReversal = nextSys === 'Tarot';
        state.significatorId = '';
        state.phase = 'idle';
        state.pickedCards = [];
        state.flippedSlots = [];
        state.interpretation = '';
        state.followups = [];
        renderFormState();
        saveSession();
      });
    });

    els.allowReversalToggle.addEventListener('change', (e) => {
      state.allowReversal = e.target.checked;
      saveSession();
    });

    els.categorySelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.category = btn.dataset.category;
        renderFormState();
        saveSession();
      });
    });

    els.timeframeSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.timeframe = btn.dataset.timeframe;
        renderFormState();
        saveSession();
      });
    });

    const setPersona = (tone) => {
      state.personaTone = tone;
      syncPersonaSelectors();
      if (state.view === 'ritual') {
        renderSummaryStrip();
        if (els.promptDrawer.open) refreshPromptPreview();
      }
      saveSession();
    };

    if (els.inlinePersonaSelector) {
      els.inlinePersonaSelector.querySelectorAll('[data-persona]').forEach((btn) => {
        btn.addEventListener('click', () => {
          setPersona(btn.dataset.persona);
          showToast(`已切換為「${getPersonaProfile(btn.dataset.persona).label}」`);
        });
      });
    }

    const setDepth = (depth) => {
      state.readingDepth = depth === 'brief' ? 'brief' : 'detailed';
      syncPersonaSelectors();
      if (state.view === 'ritual') {
        renderSummaryStrip();
        if (els.promptDrawer.open) refreshPromptPreview();
      }
      saveSession();
    };

    if (els.inlineDepthSelector) {
      els.inlineDepthSelector.querySelectorAll('[data-depth]').forEach((btn) => {
        btn.addEventListener('click', () => {
          setDepth(btn.dataset.depth);
          showToast(`已切換為「${getDepthProfile(state.readingDepth).label}」，點解讀即可重新生成`);
        });
      });
    }

    els.btnRefineQuestion.addEventListener('click', refineCurrentQuestion);
    els.btnQuestionHelp.addEventListener('click', () => {
      els.questionHelpBox.classList.toggle('hidden');
    });

    document.querySelectorAll('.example-link:not(.followup-chip)').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.question = (btn.dataset.example || '').slice(0, 200);
        els.questionInput.value = state.question;
        els.charCount.textContent = String(state.question.length);
        els.questionHelpBox.classList.add('hidden');
        saveSession();
      });
    });

    els.questionInput.addEventListener('input', (e) => {
      state.question = e.target.value;
      els.charCount.textContent = String(state.question.length);
      saveSession();
    });

    els.spreadSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextCount = Number(btn.dataset.count);
        if (nextCount === state.targetCount) return;
        state.targetCount = nextCount;
        state.spreadLayout = btn.dataset.layout || (nextCount === 9 ? 'box_of_9' : 'linear');
        state.phase = 'idle';
        state.pickedCards = [];
        state.flippedSlots = [];
        state.interpretation = '';
        state.followups = [];
        renderFormState();
        saveSession();
      });
    });

    els.significatorModeSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.significatorMode = btn.dataset.sigMode;
        state.phase = 'idle';
        state.pickedCards = [];
        renderFormState();
        saveSession();
      });
    });

    els.significatorSelect.addEventListener('change', (e) => {
      state.significatorId = e.target.value;
      const sig = getSelectedSignificator();
      els.significatorMeaning.textContent = sig ? `牌義參考：${sig.meaning}` : '';
      saveSession();
    });

    els.btnBeginRitual.addEventListener('click', () => {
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

    els.btnResumeRitual.addEventListener('click', () => {
      state.view = 'ritual';
      renderView();
    });

    els.btnClearForm.addEventListener('click', () => {
      state.question = '';
      state.category = '現職卡關';
      state.timeframe = '1 個月內';
      state.personaTone = 'gentle';
      state.readingDepth = 'detailed';
      state.targetCount = 3;
      state.spreadLayout = 'linear';
      state.significatorMode = 'auto';
      state.autoSignificatorId = '';
      renderFormState();
      saveSession();
      showToast('已重設表單欄位');
    });

    if (els.pearMascot) {
      const cheers = [
        '🍐 ･`ω･：加油加油你可以的！',
        '🍐 ･`ω･：深呼吸，好運正在往你這邊跑來囉！',
        '🍐 ･`ω･：慢慢來沒關係，我陪你一起找方向！',
      ];
      let cheerIdx = 0;
      const cheer = () => {
        showToast(cheers[cheerIdx % cheers.length]);
        cheerIdx += 1;
      };
      els.pearMascot.addEventListener('click', cheer);
      els.pearMascot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          cheer();
        }
      });
    }

    els.btnBackToForm.addEventListener('click', () => {
      state.view = 'setup';
      saveSession();
      renderView();
    });

    els.btnStartShuffle.addEventListener('click', startShuffle);
    els.btnReshuffle.addEventListener('click', startShuffle);
    els.idleDeckStack.addEventListener('click', startShuffle);
    els.btnQuickDraw.addEventListener('click', handleQuickDraw);

    document.querySelectorAll('.cut-card-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const ratio = Number(btn.dataset.cutRatio || 0.5);
        applyCut(Math.max(1, Math.floor(state.orderedDeck.length * ratio)));
      });
    });

    els.customCutRange.addEventListener('input', (e) => {
      els.customCutVal.textContent = e.target.value;
    });

    els.btnApplyCustomCut.addEventListener('click', () => {
      applyCut(Number(els.customCutRange.value));
    });

    els.btnRevealAll.addEventListener('click', () => {
      state.flippedSlots = state.pickedCards.map((_, i) => i);
      saveSession();
      renderSpreadCards();
      renderDiagnosisCard();
    });

    els.lotSelect.addEventListener('change', (e) => {
      state.lotNumber = e.target.value;
      saveSession();
      renderLotPreview();
      renderDiagnosisCard();
      if (els.promptDrawer.open) refreshPromptPreview();
    });

    els.lotNumberQuick.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      if (Number.isInteger(val) && val >= 1 && val <= 60) {
        state.lotNumber = String(val);
      } else if (!e.target.value) {
        state.lotNumber = '';
      }
      saveSession();
      renderLotPreview();
      renderDiagnosisCard();
      if (els.promptDrawer.open) refreshPromptPreview();
    });

    els.btnClearLot.addEventListener('click', () => {
      state.lotNumber = '';
      saveSession();
      renderLotPreview();
      renderDiagnosisCard();
      if (els.promptDrawer.open) refreshPromptPreview();
    });

    if (els.yuelaoLotSelect) {
      els.yuelaoLotSelect.addEventListener('change', (e) => {
        state.yuelaoNumber = e.target.value;
        saveSession();
        renderYueLaoPreview();
        renderDiagnosisCard();
        if (els.promptDrawer.open) refreshPromptPreview();
      });
    }
    if (els.yuelaoLotNumber) {
      els.yuelaoLotNumber.addEventListener('input', (e) => {
        const val = Number(e.target.value);
        if (Number.isInteger(val) && val >= 1 && val <= 100) {
          state.yuelaoNumber = String(val);
        } else if (!e.target.value) {
          state.yuelaoNumber = '';
        }
        saveSession();
        renderYueLaoPreview();
        renderDiagnosisCard();
        if (els.promptDrawer.open) refreshPromptPreview();
      });
    }
    if (els.yuelaoLoveStatus) {
      els.yuelaoLoveStatus.addEventListener('change', (e) => {
        state.yuelaoLoveStatus = e.target.value;
        saveSession();
        renderYueLaoPreview();
        if (els.promptDrawer.open) refreshPromptPreview();
      });
    }
    if (els.btnClearYueLao) {
      els.btnClearYueLao.addEventListener('click', () => {
        state.yuelaoNumber = '';
        state.yuelaoPoem = '';
        saveSession();
        renderYueLaoPreview();
        renderDiagnosisCard();
        if (els.promptDrawer.open) refreshPromptPreview();
      });
    }

    els.btnInterpretFusion.addEventListener('click', () => runStreamInterpretation('fusion'));
    if (els.btnInterpretYueLao) {
      els.btnInterpretYueLao.addEventListener('click', () => runStreamInterpretation('yuelao'));
    }
    els.btnInterpretPure.addEventListener('click', () => runStreamInterpretation('none'));

    function getActiveOracleModeForPreview() {
      if (state.channelMode === 'fusion' && state.lotNumber) return 'fusion';
      if (state.channelMode === 'yuelao' && hasYueLaoInput()) return 'yuelao';
      return 'none';
    }

    function refreshPromptPreview() {
      if (!state.pickedCards.length) return null;
      const oracleMode = getActiveOracleModeForPreview();
      const prompt = buildReadingPromptLocal(oracleMode);
      els.promptPreviewCode.textContent = prompt;
      return prompt;
    }

    els.promptDrawer.addEventListener('toggle', () => {
      if (els.promptDrawer.open) refreshPromptPreview();
    });

    els.btnCopyPrompt.addEventListener('click', async () => {
      const prompt = refreshPromptPreview();
      if (!prompt) return;
      const mode = getActiveOracleModeForPreview();
      try {
        await navigator.clipboard.writeText(prompt);
        showToast(
          mode === 'fusion'
            ? `已複製「${getPersonaProfile(state.personaTone).label} × 第 ${state.lotNumber} 籤」合參 Prompt`
            : mode === 'yuelao'
            ? `已複製「${getPersonaProfile(state.personaTone).label} × 霞海月老」姻緣合參 Prompt`
            : `已複製「${getPersonaProfile(state.personaTone).label}」完整 Prompt`
        );
      } catch (_) {
        els.promptDrawer.open = true;
        showToast('已展開下方 Prompt，請手動全選複製');
      }
    });

    els.btnSaveToJournal.addEventListener('click', () => addCurrentToJournal(false));

    els.btnCopyResult.addEventListener('click', async () => {
      if (!state.interpretation) return;
      try {
        await navigator.clipboard.writeText(state.interpretation);
        showToast('已複製解讀全文');
      } catch (_) {}
    });

    document.querySelectorAll('.followup-chip').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = (btn.dataset.q || '').trim();
        if (!q || state.isStreaming) return;
        const used = getSuccessfulFollowupCount();
        if (used >= MAX_FOLLOWUPS) {
          showToast('本次牌陣的 2 次追問已使用完畢');
          return;
        }
        if (used === 0 && els.followupInput1.value.trim() && !els.followupInput2.value.trim()) {
          els.followupInput2.value = q;
          els.followupInput2.focus();
          showToast('已幫你填入「追問 2」，按「送出追問」即可一次解答兩題！');
          return;
        }
        runFollowupQueue([q]);
      });
    });
    els.btnSendFollowup.addEventListener('click', submitFollowupInputs);
    [els.followupInput1, els.followupInput2].forEach((inp) => {
      inp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitFollowupInputs();
        }
      });
    });

    els.btnOpenJournal.addEventListener('click', () => {
      renderJournalModal();
      els.journalModal.classList.remove('hidden');
    });
    const closeJournal = () => els.journalModal.classList.add('hidden');
    els.btnCloseJournal.addEventListener('click', closeJournal);
    els.btnCloseJournalFoot.addEventListener('click', closeJournal);
    els.journalModal.addEventListener('click', (e) => {
      if (e.target === els.journalModal) closeJournal();
    });
    els.btnClearJournal.addEventListener('click', () => {
      saveJournalList([]);
      renderJournalModal();
      showToast('已清空占卜日記');
    });

    const clearActiveReadingData = () => {
      if (state.abortController) state.abortController.abort();
      localStorage.removeItem(STORAGE_KEY);
      state.question = '';
      state.significatorMode = 'auto';
      state.autoSignificatorId = '';
      state.phase = 'idle';
      state.cutIndex = 0;
      state.selectedIndices = [];
      state.pickedCards = [];
      state.flippedSlots = [];
      state.lotNumber = '';
      state.yuelaoNumber = '';
      state.yuelaoPoem = '';
      state.lastOracleMode = 'none';
      state.interpretation = '';
      state.followups = [];
      state.currentJournalId = '';
      els.restoredBanner.classList.add('hidden');
      els.resultPanel.classList.add('hidden');
      els.promptDrawer.open = false;
    };

    const startNewQuestionFlow = (goToHome = false) => {
      if (state.interpretation) addCurrentToJournal(true);
      clearActiveReadingData();
      state.view = goToHome ? 'home' : 'setup';
      renderView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      if (!goToHome && els.questionInput) els.questionInput.focus();
      showToast(goToHome ? '請選擇下一次占卜的方式' : '已準備好全新占卜，請寫下你的下一個問題');
    };

    const concludeCurrentReading = () => {
      if (state.interpretation) addCurrentToJournal(true);
      clearActiveReadingData();
      state.view = 'closed';
      renderView();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      showToast('本次占卜已結束');
    };

    if (els.btnConcludeReading) {
      els.btnConcludeReading.addEventListener('click', concludeCurrentReading);
    }
    if (els.btnAskNewQuestion) {
      els.btnAskNewQuestion.addEventListener('click', () => startNewQuestionFlow(false));
    }
    if (els.btnClosedNewQuestion) {
      els.btnClosedNewQuestion.addEventListener('click', () => startNewQuestionFlow(true));
    }
    if (els.btnClosedOpenJournal) {
      els.btnClosedOpenJournal.addEventListener('click', () => {
        renderJournalModal();
        els.journalModal.classList.remove('hidden');
      });
    }

    els.btnResetAll.addEventListener('click', () => {
      goHome();
    });

    els.btnDismissBanner.addEventListener('click', () => {
      els.restoredBanner.classList.add('hidden');
    });

    els.btnApiSettings.addEventListener('click', () => {
      els.customApiKeyInput.value = getSavedApiKey();
      els.apiModal.classList.remove('hidden');
    });

    const closeModal = () => els.apiModal.classList.add('hidden');
    els.btnCloseModal.addEventListener('click', closeModal);
    els.apiModal.addEventListener('click', (e) => {
      if (e.target === els.apiModal) closeModal();
    });

    els.btnSaveCustomKey.addEventListener('click', () => {
      const key = els.customApiKeyInput.value.trim();
      if (key) {
        localStorage.setItem(API_KEY_STORAGE, key);
        showToast('已儲存你的 Gemini API Key 至本機瀏覽器');
      } else {
        localStorage.removeItem(API_KEY_STORAGE);
        showToast('已清除本機金鑰');
      }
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
      const [tarotRes, lenRes, lotsRes, yuelaoRes, kbRes, manifestRes] = await Promise.all([
        fetch('./data/tarot.json'),
        fetch('./data/lenormand.json'),
        fetch('./data/sixty_lots.json'),
        fetch('./data/yuelao_lots.json'),
        fetch('./data/oracle_kb.json').catch(() => null),
        fetch('./data/card_art_manifest.json').catch(() => null),
      ]);

      state.decks.tarot = await tarotRes.json();
      state.decks.lenormand = await lenRes.json();
      state.lots = await lotsRes.json();
      state.yuelaoLots = await yuelaoRes.json();
      if (kbRes && kbRes.ok && window.OracleEngine) {
        window.OracleEngine.setKnowledgeBase(await kbRes.json());
      }

      if (manifestRes && manifestRes.ok) {
        const list = await manifestRes.json();
        state.availableCardArt = new Set(Array.isArray(list) ? list : []);
      }

      renderLotOptions();
      renderYueLaoLotOptions();
      updateApiStatusUI();

      const restored = restoreSession();
      renderFormState();
      renderView();

      if (restored) {
        els.restoredBanner.classList.remove('hidden');
      }
      renderResultSection();
    } catch (err) {
      showToast(`載入靜態牌庫失敗：${err.message}`);
    }
  }

  init();
})();
