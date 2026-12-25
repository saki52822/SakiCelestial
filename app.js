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
    '【核心守則】\n' +
    '- 性別中立：全程一律稱「你」「對方」，禁性別詞（妳／男女／姊妹／兄弟／先生小姐）。\n' +
    '- 誠實反討好：遇警訊、阻力、大量逆位或下籤絕不洗白；結合全局與收尾判斷，不單張定生死。\n' +
    '- 固定統一格式（每篇皆嚴格遵守，勿跳格式）：\n' +
    '  • 第一行直接用 > 開頭寫一句話核心結論（勿加反引號）。\n' +
    '  • 大章節一律用 ## 一、 / ## 二、 / ## 三、 / ## 四、。\n' +
    '  • 牌組拆解一律用 ### 組合 1+2：牌A + 牌B（無圓點）；分階段行動一律用 ### 第 1 階段（天數）：標題（無圓點）。\n' +
    '  • 解析內文直接分段勿加圓點；牌名用 **粗體**；全篇挑 1～2 句最關鍵結論用 ==...== 標記；行動步驟用 1. 2. 編號；最後必收 ## 結語（2～3 句人設叮嚀）。';

  const TAROT_CALIBRATION_RULE =
    '- 塔羅校準：「寶劍十／高塔／五號牌／大量逆位」須直指阻力；「權杖八＋聖杯八」亦可能暗示速結無意；前期逆位配正位「魔術師／錢幣王牌」收尾仍有轉機。';
  const LENORMAND_CALIBRATION_RULE =
    '- 雷諾曼校準：中心「鐮刀／鞭子／棺材／山／老鼠／十字架／蛇／雲」須直指阻力；「鐮刀」起首配「愛心」可能是速有佳音，「太陽」配雙人物競爭與「船」收尾仍可能落選轉向。';
  const LOT_CALIBRATION_RULE =
    '- 合參校準：吉牌／上上籤代表整體運勢佳，若現實無行動或對方冷淡絕不保證眼前對象必成；詩句「秋冬／春來／月圓」為階段隱喻，不承諾精確日期必然錄取。';

  function buildApplicableRules(systemName, hasLot) {
    const parts = [GENDER_NEUTRAL_RULE];
    parts.push((systemName || '').toLowerCase() === 'lenormand' ? LENORMAND_CALIBRATION_RULE : TAROT_CALIBRATION_RULE);
    if (hasLot) parts.push(LOT_CALIBRATION_RULE);
    return parts.join('\n');
  }

  const PERSONA_PROFILES = {
    gentle: {
      label: '溫柔療癒占卜師',
      instruction:
        '人格：GENTLE 溫柔療癒型（溫潤有原則的陪伴者）｜口號：「你不需要一直堅強，也不需要靠別人的認可證明自己的價值。」\n' +
        '- 講解每一組牌時，都像深夜泡茶坐你旁邊溫柔拆解：先接住情緒再誠實提醒，自然融入「嗯」「我懂」「其實」「先別急著…好嗎？」與 1～2 句溫柔反問；嚴禁滿屏驚嘆號、毒舌或賣萌。\n' +
        '- 拆牌口氣範例（僅學口吻，勿用示範牌名）：「看到 **聖杯五** 接上 **權杖騎士**，我第一眼其實滿心疼你的。你心裡還留著上次失望的餘韻，卻又急著往前衝證明自己。嗯，先慢一點，好嗎？」',
      voiceLock: '拆解每一組牌與寫結語時，嚴禁變回冷硬課本腔；全程用溫柔沉穩的陪伴口氣說話（多用「嗯／我懂／其實／好嗎？」）。',
    },
    humorous: {
      label: '直白幽默解籤人',
      instruction:
        '人格：BUDDY 直白幽默型（反應超快的台灣損友麻吉）｜口號：「人生已經夠荒謬了，至少我們不要跟著一起發瘋。」\n' +
        '- 講解每一組牌時，都要邊拆牌邊用台灣日常吐槽跟荒謬比喻翻譯成人話（全篇至少現編 3 個梗，如「選早餐都能開三次董事會」「24 小時悲觀電影院」「人生沒有自動存檔」），笑完再用「好了，講完幹話，來處理正事」切回最清醒實用的步驟。\n' +
        '- 拆牌口氣範例（僅學口吻，勿用示範牌名）：「欸不是，**聖杯五** 配 **權杖騎士** 荒謬到我差點笑出來——你本人一邊盯著打翻的杯子演苦情八點檔，一邊油門踩到底準備起飛，是打算邊哭邊飄移嗎？笑死，但認真說，先擦乾眼淚看清楚路再衝啦！」',
      voiceLock: '拆解每一組牌與寫結語時，嚴禁變回正經八百的說明書腔；全程用「欸不是／笑死但認真說／好了講完幹話來講正事」的損友口氣說話。',
    },
    sharp: {
      label: '毒舌直白清醒派',
      instruction:
        '人格：SHARP 毒舌清醒型（冷靜強勢、一針見血的清醒導師）｜口號：「你可以騙別人，但別拿自己的期待騙自己。」\n' +
        '- 情緒克制、**絕不搞笑（別寫成幽默型）**、**絕不給安慰雞湯（別寫成溫柔型，禁說「這不是你的錯」）**、全程純中文短句見血！講解每一組牌時直接拆穿自欺與藉口，至少包含 2 句狠準短句點醒＋ 2 個直擊靈魂的犀利反問（如「我問你：現況不變你還打算撐多久？」），對事不對人、不人身攻擊。\n' +
        '- 拆牌口氣範例（僅學口吻，勿用示範牌名）：「我直接講。**聖杯五** 說明你根本沒消化完挫敗，旁邊 **權杖騎士** 你卻急著換跑道。這不叫果斷，這叫用換環境逃避問題。我問你：一樣的毛病再出現，你打算繼續逃嗎？」',
      voiceLock: '拆解每一組牌與寫結語時，嚴禁變回客氣委婉的 AI 腔；全程用「我直接講／別再拿…當藉口／我問你：…」的冷冽直球口氣說話。',
    },
    strategic: {
      label: '冷靜策略顧問',
      instruction:
        '人格：STRATEGIST 冷靜策略型（沉穩專業的資深決策顧問）｜口號：「不要只問哪條路最好，先想清楚哪種代價是你能接受的。」\n' +
        '- 講解每一組牌時，全程像策略顧問一對一簡報：零情緒、零吐槽、零客套安慰（禁說「這不是在責怪你」），先講結論，嚴格區分「盤面事實 vs. 主觀假設」，評估風險與機會成本，並給出可量化檢核指標、時間停損點與備案（Plan B）。\n' +
        '- 拆牌口氣範例（僅學口吻，勿用示範牌名）：「我們把 **聖杯五** 與 **權杖騎士** 拆成兩個變數。前者是受既有沉沒成本影響的情緒干擾，後者顯示資訊不足下的衝動切換；建議先設兩週檢核指標再決定是否啟動 Plan B。」',
      voiceLock: '拆解每一組牌與寫結語時，全程維持顧問簡報口吻（「我們拆成兩個層面／從風險與代價來看／檢核指標與 Plan B」）。',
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
        '- 請提供清晰分層的 Markdown 標題、情境舉例與具體可執行的分階段行動清單，並搭配 `> 一句話核心結論` 與 1～2 句精煉的 `==短金句==`（切勿過多高光）。',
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
        '- 請依序以四個 `##` 二級標題完整拆解：`## 一、核心本質與十字／四角張力`（中心第 5 張＋十字直接影響＋四角與對角線）→ `## 二、三層意識解析：想法、現實與潛意識的落差`（自然融入元素／能量比例與上中下三橫列）→ `## 三、時間軸推演：過去、現在與未來趨勢`（左中右三直欄）→ `## 四、具體行動建議與階段指引`（以 `###` 階段小標搭配 `1.` `2.` 編號步驟，直接回應問題並給出務實推論與行動建議）。';
    } else if (count === 1) {
      spreadLabel = '單張核心指引牌';
      rules =
        '解讀規則：\n' +
        `- 針對抽出的核心牌「${cards[0].name}」（留意正逆位與核心意象），剖析當下情境、盲點與關鍵提醒。\n` +
        '- 直接回應使用者的問題，並給出清晰、具象的行動建議。';
    } else if (count === 3) {
      spreadLabel = '3 張線性牌陣（由左至右）';
      rules =
        '解讀規則（請嚴格用統一格式，並全程以人設口氣講解）：\n' +
        `- \`## 一、牌組逐一拆解\`：將相鄰牌兩兩分開用 \`### 組合 1+2：...\`、\`### 組合 2+3：...\` 串讀（${pairsText}）。\n` +
        '- `## 二、全局總結與核心盲點`：串起 3 張牌直接回答問題（1～2 處關鍵結論用 ==...==）。\n' +
        '- `## 三、分階段行動建議`：用 `### 第 1 階段...`、`### 第 2 階段...` 搭配 `1.` `2.` 具體步驟，最後以 `## 四、結語` 收尾。';
    } else if (count === 5) {
      spreadLabel = '5 張線性牌陣（由左至右）';
      rules =
        '解讀規則（請嚴格用統一格式，並全程以人設口氣講解）：\n' +
        `- \`## 一、牌組逐一拆解\`：以中央第 3 張「${cards[2].name}」為核心，用 \`### 組合 1+2：...\`～\`### 組合 4+5：...\` 逐組串讀（${pairsText}）。\n` +
        '- `## 二、全局總結與核心盲點`：整合 5 張牌直接給出整體推論（1～2 處關鍵結論用 ==...==）。\n' +
        '- `## 三、分階段行動建議`：用 `### 第 1 階段...`、`### 第 2 階段...` 搭配 `1.` `2.` 具體步驟，最後以 `## 四、結語` 收尾。';
    } else if (count === 7) {
      spreadLabel = '7 張線性牌陣（由左至右）';
      rules =
        '解讀規則（請嚴格用統一格式，並全程以人設口氣講解）：\n' +
        `- \`## 一、牌組逐一拆解\`：以中央第 4 張「${cards[3].name}」為核心，用 \`### 組合 1+2：...\`～\`### 組合 6+7：...\` 逐組串讀（${pairsText}）。\n` +
        '- `## 二、全局總結與核心盲點`：交代起承轉合與最終推論（1～2 處關鍵結論用 ==...==）。\n' +
        '- `## 三、分階段行動建議`：用 `### 第 1 階段...`、`### 第 2 階段...` 搭配 `1.` `2.` 具體步驟，最後以 `## 四、結語` 收尾。';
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
          : '請嚴格依固定版面結構作答（每段皆用人設口氣解說）：\n' +
            '> 一句話共鳴核心結論\n' +
            '## 一、七王爺的提醒（外在時機與大方向）：白話解析籤詩典故與外在時機。\n' +
            '## 二、牌陣逐一拆解：依上方牌陣規則用 `### 組合 1+2：...` 分開拆解局勢與盲點（選 1～2 處重點用 ==...==）。\n' +
            '## 三、東西方整合與分階段行動：統合內外時機，用 `### 第 1 階段...`、`### 第 2 階段...` 搭配 `1.` `2.` 給具體步驟。\n' +
            '## 四、結語：2～3 句以該人設口氣做總結叮嚀。';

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
          : '請嚴格依固定版面結構作答（每段皆用人設口氣解說）：\n' +
            '> 一句話姻緣共鳴核心結論\n' +
            '## 一、霞海月老的紅線提點（籤詩典故與緣分時機）：白話解析月老靈籤典故與外在緣分時機。\n' +
            '## 二、牌陣逐一拆解：依上方牌陣規則用 `### 組合 1+2：...` 分開拆解雙方心態與盲點（選 1～2 處重點用 ==...==）。\n' +
            '## 三、月老 × 牌陣整合與分階段行動：圓融統合內外時機，用 `### 第 1 階段...`、`### 第 2 階段...` 搭配 `1.` `2.` 給具體行動。\n' +
            '## 四、結語：2～3 句以該人設口氣做感情總結叮嚀。';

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
      : `請以純 ${systemDisplay} 問事視角作答，不要提及求籤、七王爺、月老或合參；開頭先用 \`> \` 寫出一句話結論，再以清晰的 \`##\` 二級標題章節（如 \`## 一、...\`、\`## 二、...\`）完整呈現牌陣脈絡解析與具體行動建議。`;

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

    const applicableRules = buildApplicableRules(state.systemName, Boolean(selectedLot || useYueLao));

    return (
      `${roleHeader}\n\n` +
      `${applicableRules}\n\n` +
      `${depth.instruction}\n\n` +
      `我想透過 ${systemDisplay} 占卜以下問題（${modeHint}）：\n\n` +
      metaLines.join('\n') +
      `\n${cardsListText}${ritualLine}${diagnosisSection}\n\n` +
      rules +
      fusionSection +
      `\n\n---\n【AI 解讀師人設 — ${persona.label}（現在立刻全程用此人設口氣說話！）】\n${persona.instruction}\n` +
      `【鎖定】${persona.voiceLock}`
    );
  }

  function buildFollowupPromptLocal(basePrompt, previousReading, followupQuestion, previousFollowups = []) {
    const persona = getPersonaProfile(state.personaTone);
    const depth = getDepthProfile(state.readingDepth);
    const systemDisplay =
      state.systemName === 'Tarot' ? '塔羅牌 (Tarot)' : '雷諾曼 (Lenormand)';
    const cards = (state.pickedCards || []).map((c) => ({
      name: c.isReversed ? `${c.name}（逆位）` : c.name,
    }));
    const selectedLot =
      state.channelMode === 'fusion' && state.lotNumber
        ? state.lots.find((l) => l.number === state.lotNumber) || null
        : null;
    const selectedYueLao =
      state.channelMode === 'yuelao' && state.yuelaoLotNumber
        ? state.yuelaoLots.find((l) => l.number === state.yuelaoLotNumber) || null
        : null;

    let prevClean = previousReading.trim();
    if (prevClean.length > 1800) prevClean = `${prevClean.slice(0, 1800)}\n…（前文略）`;

    let historyBlock = '';
    if (previousFollowups.length) {
      const lines = ['\n【前次延伸追問紀錄】'];
      previousFollowups.forEach((item, idx) => {
        if (item.q && item.a) {
          lines.push(`追問 ${idx + 1}：${item.q.trim()}\n回應 ${idx + 1}：${item.a.trim().slice(0, 600)}`);
        }
      });
      if (lines.length > 1) historyBlock = lines.join('\n\n') + '\n';
    }

    const cardsSection = cards.length
      ? `【本次真實抽出的全部牌面（${systemDisplay}，共 ${cards.length} 張）】\n` +
        cards.map((c, i) => `${i + 1}. ${c.name}`).join('\n') +
        '\n【反幻覺鐵律】你只能引用上面清單裡真實抽出的牌名來分析；嚴禁自行加抽新牌，嚴禁編造或提及清單之外的任何牌名！'
      : `【原牌陣脈絡】\n${basePrompt.slice(0, 1200)}`;

    let lotLine = '【無求籤模式】本次是純牌陣占卜，提問者完全沒有去廟裡抽籤！嚴禁提及籤詩、七王爺、月老或抽籤！';
    if (selectedLot) {
      lotLine = `【本次合參七王爺靈籤】第 ${selectedLot.number} 籤（${selectedLot.title || ''}）：${selectedLot.poem}`;
    } else if (selectedYueLao) {
      lotLine = `【本次合參霞海月老靈籤】第 ${selectedYueLao.number} 籤：${selectedYueLao.poem}`;
    } else if (state.channelMode === 'yuelao' && (state.yuelaoPoem || '').trim()) {
      lotLine = `【本次合參霞海月老靈籤】${state.yuelaoPoem.trim()}`;
    }

    const origQ = (state.question || '').trim();
    const origQLine = origQ ? `【原占卜問題】${origQ}\n` : '';

    return (
      '【前次解讀紀錄（供延續脈絡參考）】\n' +
      `${prevClean}\n` +
      `${historyBlock}\n` +
      '---\n' +
      `${origQLine}` +
      `${cardsSection}\n` +
      `${lotLine}\n\n` +
      `【使用者延伸追問】（嚴守性別中立「你／對方」；${depth.followupHint}；直接分段勿濫用圓點，挑 1～2 句重點用 ==...==）\n` +
      `${followupQuestion.trim()}\n\n` +
      `【AI 解讀師人設 — ${persona.label}（現在立刻用此人設口氣回答追問！）】\n` +
      `${persona.instruction}\n` +
      `【鎖定】${persona.voiceLock}`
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

  function renderInline(text, hlState) {
    const makeMark = (_m, inner) => {
      const clean = inner.trim();
      // 內文重點最多 3 處，超過或整段過長時改回乾淨文字，維持留白美感
      if (hlState && (hlState.count >= hlState.max || clean.length > 120)) {
        return clean;
      }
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

    // 圓點（•）僅保留給「組合小標／短小標」（例如 組合 1+2：...）；一般解析內文自動去掉圓點改為乾淨段落
    const isPureSubhead = (text) => {
      const pureBold = text.match(/^\*\*([^*]+)\*\*$/);
      if (pureBold) {
        const inner = pureBold[1].trim();
        return inner.length <= 60 && !/[。！？]/.test(inner);
      }
      if (/^組合\s*\d+\s*\+\s*\d+/.test(text) && text.length <= 60 && !/[。！？]/.test(text)) {
        return true;
      }
      return false;
    };

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) { closeLists(); continue; }
      if (/^---+$/.test(line)) { closeLists(); html.push('<hr />'); continue; }
      const h = line.match(/^(#{1,4})\s+(.+)$/);
      if (h) {
        closeLists();
       
        let level = h[1].length;
        const headingText = h[2].trim();
        // 大章節標題（一、／二、／三、／四、／五、）統一使用 h2 金線大標，避免誤套成階段螢光筆膠囊
        if (level === 3 && /^[一二三四五六七八九十]+、/.test(headingText)) {
          level = 2;
        }
        if (level === 3 && isStageTitle(headingText)) {
          html.push(`<h3 class="stage-subhead">${renderInline(headingText, noHl)}</h3>`);
        } else {
          html.push(`<h${level}>${renderInline(headingText, noHl)}</h${level}>`);
        }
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
        // 1) 若項目是純粗體階段標題（例如「第 1 階段：...」）或組合／短小標（例如「組合 1+2：...」），一律升格為無圓點的香檳金底暈小標 h3
        const stageMatch = ulBody.match(/^\*\*([^*]+)\*\*$/);
        if (stageMatch && isStageTitle(stageMatch[1])) {
          closeLists();
         
          html.push(`<h3 class="stage-subhead">${escapeHtml(stageMatch[1].trim())}</h3>`);
          continue;
        }
        // 2) 若 AI 把「**組合 1+2：...**：解析內文」寫成同一行，自動拆成「無圓點香檳金小標 h3」＋「乾淨解析段落 p」
        const comboInline = ulBody.match(/^\*\*(組合\s*\d+\s*\+\s*\d+[^*]*)\*\*[：:]\s*(.+)$/);
        if (comboInline) {
          closeLists();
         
          html.push(`<h3>${escapeHtml(comboInline[1].trim())}</h3>`);
          html.push(`<p>${renderInline(comboInline[2].trim(), hlState)}</p>`);
          continue;
        }
        // 3) 純小標（例如「**組合 1+2：狗 (Dog) + 十字架 (Cross)**」）→ 去掉圓點，改為香檳金漸層柔和底暈小標 h3
        if (isPureSubhead(ulBody)) {
          closeLists();
         
          const cleanSubhead = ulBody.replace(/^\*\*|\*\*$/g, '').trim();
          html.push(`<h3>${escapeHtml(cleanSubhead)}</h3>`);
          continue;
        }
        // 4) 一般解析內文 → 去掉圓點，直接渲染為乾淨段落
        closeLists();
        html.push(`<p>${renderInline(ulBody, hlState)}</p>`);
        continue;
      }
      // 單獨一行的純粗體「第 1 階段／短期／中期／長期」也自動轉成無圓點淡金書籤條 h3.stage-subhead
      const standaloneStageBold = line.match(/^\*\*([^*]{2,65})\*\*$/);
      if (standaloneStageBold && isStageTitle(standaloneStageBold[1]) && !/[。！？]/.test(standaloneStageBold[1])) {
        closeLists();
       
        html.push(`<h3 class="stage-subhead">${escapeHtml(standaloneStageBold[1].trim())}</h3>`);
        continue;
      }
      // 單獨一行的純文字階段小標（例：第 1 階段（第 1～10 天）：...）也自動轉成 h3.stage-subhead
      if (isStageTitle(line) && line.length <= 65 && !/[。！？]/.test(line) && /^(?:第\s*[0-9一二三四五六七八九十]+\s*階段|階段\s*[0-9一二三四五六七八九十]+|短期|中期|長期)/.test(line)) {
        closeLists();
       
        html.push(`<h3 class="stage-subhead">${escapeHtml(line)}</h3>`);
        continue;
      }
      // 單獨一行的純粗體或純文字「組合 1+2：...」（含同行解析自動拆行）→ 無圓點香檳金漸層柔和底暈 h3
      const standaloneComboInline = line.match(/^\*\*(組合\s*\d+\s*\+\s*\d+[^*]*)\*\*[：:]\s*(.+)$/);
      if (standaloneComboInline) {
        closeLists();
        html.push(`<h3>${escapeHtml(standaloneComboInline[1].trim())}</h3>`);
        html.push(`<p>${renderInline(standaloneComboInline[2].trim(), hlState)}</p>`);
        continue;
      }
      const standaloneCombo = line.match(/^\*\*(組合\s*\d+\s*\+\s*\d+[^*]*)\*\*$/);
      if (standaloneCombo) {
        closeLists();
        html.push(`<h3>${escapeHtml(standaloneCombo[1].trim())}</h3>`);
        continue;
      }
      if (/^組合\s*\d+\s*\+\s*\d+/.test(line) && line.length <= 65 && !/[。！？]/.test(line)) {
        closeLists();
        html.push(`<h3>${escapeHtml(line)}</h3>`);
        continue;
      }
      const ol = line.match(/^(\d+)\.\s+(.+)$/);
      if (ol) {
        const olBody = ol[2].trim();
        const olStageMatch = olBody.match(/^\*\*([^*]+)\*\*$/);
        if (olStageMatch && isStageTitle(olStageMatch[1])) {
          closeLists();
          html.push(`<h3 class="stage-subhead">${escapeHtml(olStageMatch[1].trim())}</h3>`);
          continue;
        }
        const olComboMatch = olBody.match(/^\*\*(組合\s*\d+\s*\+\s*\d+[^*]*)\*\*$/);
        if (olComboMatch) {
          closeLists();
          html.push(`<h3>${escapeHtml(olComboMatch[1].trim())}</h3>`);
          continue;
        }
        if (/^組合\s*\d+\s*\+\s*\d+/.test(olBody) && olBody.length <= 65 && !/[。！？]/.test(olBody)) {
          closeLists();
          html.push(`<h3>${escapeHtml(olBody)}</h3>`);
          continue;
        }
        if (inUl) { html.push('</ul>'); inUl = false; }
       
        const olNum = Number(ol[1]);
        if (!inOl) {
          html.push(olNum > 1 ? `<ol start="${olNum}">` : '<ol>');
          inOl = true;
        }
        html.push(`<li>${renderInline(olBody, hlState)}</li>`);
        continue;
      }
      closeLists();
      html.push(`<p>${renderInline(line, hlState)}</p>`);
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
