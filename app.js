(() => {
  const STORAGE_KEY = 'oracle_fusion_session_v3';
  const JOURNAL_KEY = 'oracle_fusion_journal_v1';
  const API_KEY_STORAGE = 'oracle_fusion_gemini_key_v1';

  const TEMPLE_URL = 'https://www.8327777.org.tw/index.php';
  const LOTS_LIST_URL = 'https://www.8327777.org.tw/?act=menuinfo&ml_id=20260202001&cmd=list';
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
    '【重點精華排版守則】\n' +
    '- 開頭或核心結論請用 Markdown 引言（`> 一句話核心結論`）寫出整份解讀最濃縮的一句話。\n' +
    '- 全文中請挑選 2～4 句最關鍵的洞察、提醒或必做行動，用雙等號 `==這句是核心重點==` 標記（前端會自動以溫柔螢光筆高光呈現，切勿整段標記，保持精準留白）。';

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
        '角色類型：毒舌清醒型（關鍵字：犀利、坦率、獨立思考、現實、敢於戳破幻想）。\n' +
        '- 角色定位：像一個嘴巴很壞但真的為你好、看不下去就會直接把你罵醒的摯友。\n' +
        '- 個性特質：聰明、犀利、有主見，不喜歡自欺欺人，不會為了討好別人說好聽話，擅長觀察問題背後的矛盾。\n' +
        '- 說話風格：直接、有態度、帶點毒舌和黑色幽默；可以吐槽、反問並毫不客氣指出盲點，但絕不做人身攻擊。\n' +
        '- 解讀方式：不會只挑好聽的部分解釋，也不把所有不好的牌或籤硬拗成轉機；直接點出透露的警訊、限制與現實問題。\n' +
        '- 核心原則：不迎合想聽的答案，不為了安慰而扭曲牌意或籤意；占卜與籤詩是參考，不是逃避現實的藉口。\n' +
        '- 代表性語氣參考：「我直接講喔，這結果沒有在跟你保證會成功。你現在最大的問題可能不是運勢不好，而是太想趕快得到答案，所以一直反覆確認。問一次是求指引，問十次也不會讓事情加速啦！先把能控制的事情做好。」',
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

  const state = {
    availableCardArt: new Set(),
    decks: { tarot: [], lenormand: [] },
    lots: [],
    view: 'setup',
    channelMode: 'pure',
    systemName: 'Tarot',
    allowReversal: true,
    category: '現職卡關',
    timeframe: '1 個月內',
    personaTone: 'gentle',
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
    lastIncludeLot: false,
    interpretation: '',
    followups: [],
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
    brandSub: $('brandSub'),
    setupView: $('setupView'),
    ritualView: $('ritualView'),
    channelSelector: $('channelSelector'),
    channelSubtitle: $('channelSubtitle'),
    fusionFlowStrip: $('fusionFlowStrip'),
    followupLabel: $('followupLabel'),
    followupChip2: $('followupChip2'),
    step3Kicker: $('step3Kicker'),
    step3Heading: $('step3Heading'),
    fusionLotBlock: $('fusionLotBlock'),
    systemSelector: $('systemSelector'),
    reversalToggleRow: $('reversalToggleRow'),
    allowReversalToggle: $('allowReversalToggle'),
    categorySelector: $('categorySelector'),
    timeframeSelector: $('timeframeSelector'),
    personaSelector: $('personaSelector'),
    inlinePersonaSelector: $('inlinePersonaSelector'),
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
    step2Panel: $('step2Panel'),
    templeOfficialLink: $('templeOfficialLink'),
    templeLotsListLink: $('templeLotsListLink'),
    btnCopyQuestion: $('btnCopyQuestion'),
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
    btnInterpretFusion: $('btnInterpretFusion'),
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
    followupInput: $('followupInput'),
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

  function buildReadingPromptLocal(includeLot) {
    const cards = formatCardsForPrompt(state.pickedCards);
    const count = cards.length;
    const todayStr = formatToday();
    const persona = getPersonaProfile(state.personaTone);
    const selectedLot =
      includeLot && state.lotNumber
        ? state.lots.find((l) => String(l.number) === String(state.lotNumber)) || null
        : null;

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
      spreadLabel = '9 張九宮格（3×3，由左至右、由上至下）';
      const rows = [cards.slice(0, 3), cards.slice(3, 6), cards.slice(6, 9)];
      const cols = [
        [cards[0], cards[3], cards[6]],
        [cards[1], cards[4], cards[7]],
        [cards[2], cards[5], cards[8]],
      ];
      const rowLines = rows.map(
        (r, idx) =>
          `- 第 ${idx + 1} 橫列（${idx * 3 + 1}, ${idx * 3 + 2}, ${idx * 3 + 3}）：${r
            .map((c) => c.name)
            .join(' / ')}`
      );
      const colLines = cols.map(
        (c, idx) =>
          `- 第 ${idx + 1} 直行（${idx + 1}, ${idx + 4}, ${idx + 7}）：${c
            .map((card) => card.name)
            .join(' / ')}`
      );
      rules =
        '解讀規則（請以「組合與結構」方式解讀，不要逐張單獨列課本牌義）：\n' +
        `- 九宮格中心第 5 張「${cards[4].name}」為全局核心。\n` +
        rowLines.join('\n') +
        '\n' +
        colLines.join('\n') +
        `\n- 輔助參考相鄰串聯：${pairsText}。\n` +
        '- 整合橫列、直行與中心牌，直接回應問題並給出整體意義與推論。';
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
      fusionSection =
        '\n\n---\n' +
        '【七王爺靈籤合參（自動啟用）】\n' +
        '使用者已另行親自前往東港鎮海宮官網向七王爺求得靈籤，請將下方籤詩與上方牌陣進行「東西方神諭交叉合參」：\n' +
        `- 籤號：${headerMeta}\n` +
        attrLine +
        `- 籤詩：${selectedLot.poem}\n` +
        meaningLine +
        '\n請依以下 4 個結構作答（使用清晰 Markdown 標題與條列）：\n' +
        '1. **一句話總結（核心共鳴點）**：指出牌陣與七王爺籤詩之間最核心的共鳴點或張力是什麼。\n' +
        '2. **七王爺的提醒（外在時機與大方向）**：白話解析籤詩內容與典故，著重於外在環境、時機與神明提點。\n' +
        '3. **牌陣的洞察（事件結構與內在現況）**：依上方牌陣規則深入解讀當下局勢、心理狀態、盲點或阻礙。\n' +
        '4. **東西方整合結論與具體行動建議**：說明「外在時機（籤詩）」與「內在結構／行動（牌陣）」如何互補；若看似矛盾（例如籤詩說等待、牌陣說行動），請以「內在準備 vs 外在時機」的邏輯圓融統合，給出具體可行的下一步。';
    }

    const roleHeader = selectedLot
      ? `你是一位同時精通「西方 ${systemDisplay} 占卜心理與牌陣結構」與「台灣傳統六十甲子籤（東港鎮海宮七王爺靈籤）」的解讀師。`
      : `你是一位精通 ${systemDisplay} 牌陣結構與情境分析的占卜解讀師。`;

    const modeHint = selectedLot
      ? '請以「牌陣 × 七王爺籤詩」雙軌合參視角作答。'
      : `請以純 ${systemDisplay} 問事視角作答，不要提及求籤或合參，並以清晰的 Markdown 段落呈現「核心結論、牌陣脈絡解析、具體行動建議」。`;

    const questionText =
      state.question.trim() ||
      `請針對我的「${state.category}」在「${state.timeframe}」的整體走向與建議進行占卜解讀。`;

    const metaLines = [
      `【解讀師風格】${persona.label}`,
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

    return (
      `${roleHeader}\n\n` +
      `${GENDER_NEUTRAL_RULE}\n\n` +
      `【AI 解讀師角色設定 — ${persona.label}】\n${persona.instruction}\n\n` +
      `我想透過 ${systemDisplay} 占卜以下問題（${modeHint}）：\n\n` +
      metaLines.join('\n') +
      `\n${cardsListText}${ritualLine}\n\n` +
      rules +
      fusionSection
    );
  }

  function buildFollowupPromptLocal(basePrompt, previousReading, followupQuestion) {
    const persona = getPersonaProfile(state.personaTone);
    return (
      `${basePrompt}\n\n` +
      '---\n' +
      '【前次完整解讀摘要】\n' +
      `${previousReading.trim()}\n\n` +
      '---\n' +
      `${GENDER_NEUTRAL_RULE}\n` +
      `【使用者延伸追問】（請維持「${persona.label}」角色設定與說話風格回應）\n` +
      `${followupQuestion.trim()}\n\n` +
      '請直接根據上述同一副牌陣（若有合參則一併結合同一支七王爺靈籤）回答這個延伸追問，不必重複前文已說過的基礎介紹，給出精準、具體、有幫助的補充解析。'
    );
  }

  // =========================================================
  // DIRECT BROWSER -> GEMINI SSE STREAMING WITH 503 FALLBACK
  // =========================================================
  async function streamGeminiDirect(promptText, onDelta) {
    const apiKey = getSavedApiKey();
    if (!apiKey) {
      throw new Error(
        '尚未設定 Gemini API Key。請點右上角「設定 API Key」貼入你的金鑰（僅存於你的瀏覽器），或直接按「一鍵複製完整 Prompt」貼至網頁版 Gemini。'
      );
    }

    let lastErr = null;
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
          if ((res.status === 503 || res.status === 404) && !emitted) {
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
        if (!emitted && (msg.includes('503') || msg.includes('UNAVAILABLE') || msg.includes('404'))) {
          continue;
        }
        throw err;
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
    const lot = state.lotNumber
      ? state.lots.find((l) => String(l.number) === String(state.lotNumber))
      : null;

    const entry = {
      id: `j-${Date.now()}`,
      createdAt: new Date().toLocaleString('zh-TW', { hour12: false }),
      systemName: state.systemName,
      category: state.category,
      timeframe: state.timeframe,
      personaTone: state.personaTone,
      question: state.question.trim() || `（${state.category}・${state.timeframe}指引）`,
      cards: state.pickedCards,
      lotNumber: state.lotNumber,
      lotLabel: lot ? `第 ${lot.number} 籤（${lot.ganzhi}）${lot.title}` : '',
      interpretation: state.interpretation,
      followups: state.followups,
    };

    list.unshift(entry);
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
          <span>${entry.lotLabel ? `🏮 ${escapeHtml(entry.lotLabel)}` : '純牌陣'}</span>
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
        state.systemName = entry.systemName || 'Tarot';
        state.category = entry.category || '工作';
        state.timeframe = entry.timeframe || '接下來一個月';
        state.personaTone = entry.personaTone || 'gentle';
        state.question = entry.question || '';
        state.pickedCards = entry.cards || [];
        state.targetCount = state.pickedCards.length || 3;
        state.spreadLayout = state.targetCount === 9 ? 'box_of_9' : 'linear';
        state.flippedSlots = state.pickedCards.map((_, i) => i);
        state.lotNumber = entry.lotNumber || '';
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
      lastIncludeLot: state.lastIncludeLot,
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

      state.channelMode = saved.channelMode === 'fusion' ? 'fusion' : 'pure';
      state.systemName = saved.systemName === 'Lenormand' ? 'Lenormand' : 'Tarot';
      state.allowReversal =
        state.systemName === 'Tarot' ? Boolean(saved.allowReversal ?? true) : false;
      const validCats = ['感情關係','前任／復合','現職卡關','求職面試','跳槽轉職','薪資／財運','合作／人際','升學／考運','整體走向','兩難抉擇'];
      const validTimes = ['7 天內','14 天內','1 個月內','3 個月內','不限期間'];
      state.category = validCats.includes(saved.category) ? saved.category : '現職卡關';
      state.timeframe = validTimes.includes(saved.timeframe) ? saved.timeframe : '1 個月內';
      state.personaTone = PERSONA_PROFILES[saved.personaTone] ? saved.personaTone : 'gentle';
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
      state.lastIncludeLot = Boolean(saved.lastIncludeLot);
      state.interpretation = saved.interpretation || '';
      state.followups = Array.isArray(saved.followups) ? saved.followups : [];

      if (state.pickedCards.length === state.targetCount && state.pickedCards.length > 0) {
        state.phase = 'done';
        state.view = 'ritual';
        return true;
      }
      state.phase = 'idle';
      state.view = 'setup';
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
    els.personaSelector.querySelectorAll('.persona-card').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.persona === state.personaTone);
    });
    els.inlinePersonaSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.persona === state.personaTone);
    });
  }

  function renderChannelNav() {
    const isFusion = state.channelMode === 'fusion';
    els.channelSelector.querySelectorAll('.channel-tab').forEach((btn) => {
      const isAct = btn.dataset.channel === state.channelMode;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
    });
    if (els.brandSub) {
      els.brandSub.textContent = isFusion
        ? '東西方神諭合參，為你指點迷津。'
        : '塔羅・雷諾曼牌陣占卜，為你梳理當下指引。';
    }
    if (els.channelSubtitle) {
      els.channelSubtitle.textContent = isFusion
        ? '站內抽牌暫存後，親赴東港鎮海宮求籤，由東西方神諭交叉解讀。'
        : '靜心洗牌與切牌，專注牌陣脈絡為你梳理當下狀態與行動方向。';
    }
    if (els.fusionFlowStrip) {
      els.fusionFlowStrip.classList.toggle('hidden', !isFusion);
    }
    if (els.restoredBannerText) {
      els.restoredBannerText.textContent = isFusion
        ? '已自動還原稍早暫存的問題與牌陣，您可以直接繼續前往七王爺官網求籤或啟動解讀。'
        : '已自動還原稍早暫存的問題與牌陣，您可以直接檢視牌面或啟動 AI 解讀。';
    }
    if (els.followupLabel) {
      els.followupLabel.textContent = isFusion
        ? '延伸追問（針對同一副牌陣與籤詩繼續發問，免重抽牌）'
        : '延伸追問（針對同一副牌陣繼續發問，免重抽牌）';
    }
    if (els.followupChip2) {
      els.followupChip2.dataset.q = isFusion
        ? '這組牌與籤詩裡，有沒有我還沒意識到的盲點或貴人線索？'
        : '這組牌陣裡，有沒有我還沒意識到的盲點或轉機線索？';
      els.followupChip2.textContent = isFusion
        ? '有沒有忽略的盲點或貴人？'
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
    const inRitual = state.view === 'ritual';
    els.setupView.classList.toggle('hidden', inRitual);
    els.ritualView.classList.toggle('hidden', !inRitual);

    if (inRitual) {
      renderChannelNav();
      syncPersonaSelectors();
      renderSummaryStrip();
      renderPhase();
    } else {
      renderFormState();
    }
  }

  function renderSummaryStrip() {
    const isFusion = state.channelMode === 'fusion';
    const tags = [
      isFusion ? '七王爺靈籤合參' : '純牌陣占卜',
      state.systemName === 'Tarot' ? '塔羅牌' : '雷諾曼',
      state.category,
      state.timeframe,
      state.targetCount === 9 ? '9 宮格' : `${state.targetCount} 張`,
      getPersonaProfile(state.personaTone).label,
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
    els.step2Panel.classList.toggle('hidden', !(doneReady && isFusion));
    els.step3Panel.classList.toggle('hidden', !doneReady);

    if (doneReady) {
      els.doneSummaryPill.textContent = `${state.systemName === 'Tarot' ? '塔羅牌' : '雷諾曼'}・${state.targetCount === 9 ? '9 宮格' : `${state.targetCount} 張`}`;
      els.doneCutPill.textContent = state.cutIndex > 0 ? `切牌點：第 ${state.cutIndex} 張` : '快速抽牌';
      renderSpreadCards();
      renderChannelStep3UI();
      renderLotPreview();
    }
  }

  function renderChannelStep3UI() {
    const isFusion = state.channelMode === 'fusion';
    els.fusionLotBlock.classList.toggle('hidden', !isFusion);
    els.btnInterpretFusion.classList.toggle('hidden', !isFusion);
    if (isFusion) {
      els.step3Kicker.textContent = '❧ 步驟三・帶回籤號與合參解讀';
      els.step3Heading.textContent = '選擇七王爺籤號，啟動東西方雙軌合參';
      els.btnInterpretPure.textContent = '略過籤詩，先只看牌陣';
      els.btnInterpretPure.className = 'pill';
    } else {
      els.step3Kicker.textContent = '❧ 步驟二・AI 牌陣解讀';
      els.step3Heading.textContent = '選擇解讀語氣，開始 AI 牌陣解析';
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
      els.modeIndicator.textContent = isFusion
        ? '請選擇第 1～60 籤以啟動合參'
        : '目前模式：純牌陣占卜';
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

  function renderFollowupThread() {
    els.followupThread.innerHTML = '';
    const frag = document.createDocumentFragment();
    state.followups.forEach((item) => {
      const box = document.createElement('div');
      box.className = 'followup-item';
      box.innerHTML = `
        <div class="followup-q">追問（${escapeHtml(getPersonaProfile(item.tone).label)}）：${escapeHtml(item.q)}</div>
        <div class="reading-prose">${renderMarkdown(item.a || '思考中……')}</div>
      `;
      frag.appendChild(box);
    });
    els.followupThread.appendChild(frag);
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
    els.resultPanel.classList.add('hidden');
    saveSession();
    renderPhase();
  }

  async function runStreamInterpretation(includeLot) {
    if (!state.pickedCards.length) return;
    if (includeLot && !state.lotNumber) {
      showToast('請先選擇七王爺籤號（1~60）');
      return;
    }

    if (state.flippedSlots.length < state.pickedCards.length) {
      state.flippedSlots = state.pickedCards.map((_, i) => i);
      renderSpreadCards();
    }

    if (state.abortController) state.abortController.abort();
    state.abortController = new AbortController();
    state.isStreaming = true;
    state.lastIncludeLot = includeLot;
    state.interpretation = '';
    state.followups = [];

    els.resultPanel.classList.remove('hidden');
    els.resultError.classList.add('hidden');
    els.resultMarkdown.innerHTML = '';
    els.followupSection.classList.add('hidden');
    els.streamIndicator.classList.remove('hidden');
    els.btnInterpretFusion.disabled = true;
    els.btnInterpretPure.disabled = true;

    const lot = includeLot
      ? state.lots.find((l) => String(l.number) === String(state.lotNumber))
      : null;
    const toneName = getPersonaProfile(state.personaTone).label;

    els.resultModeBadge.textContent = lot
      ? `❧ 東西方合參・第 ${lot.number} 籤（${lot.ganzhi}）・${toneName}`
      : `❧ 純${state.systemName === 'Tarot' ? '塔羅' : '雷諾曼'}解讀・${toneName}`;
    els.resultTitle.textContent = lot
      ? `牌陣 × 七王爺第 ${lot.number} 籤合參解讀`
      : `${state.category}・${state.timeframe} 解讀結果`;

    els.resultPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });

    try {
      const prompt = buildReadingPromptLocal(includeLot);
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
        els.resultError.textContent = err.message || '連線錯誤，請檢查 API Key 或網路狀態。';
        els.resultError.classList.remove('hidden');
      }
    } finally {
      state.isStreaming = false;
      els.streamIndicator.classList.add('hidden');
      els.btnInterpretPure.disabled = false;
      els.btnInterpretFusion.disabled = !state.lotNumber;
    }
  }

  async function runFollowup(questionText) {
    const q = (questionText || '').trim();
    if (!q || !state.interpretation || state.isStreaming) return;

    if (state.abortController) state.abortController.abort();
    state.abortController = new AbortController();
    state.isStreaming = true;
    els.btnSendFollowup.disabled = true;
    els.streamIndicator.classList.remove('hidden');

    const entry = { q, a: '', tone: state.personaTone };
    state.followups.push(entry);
    els.followupInput.value = '';
    renderFollowupThread();

    try {
      const basePrompt = buildReadingPromptLocal(state.lastIncludeLot);
      const followupPrompt = buildFollowupPromptLocal(basePrompt, state.interpretation, q);
      await streamGeminiDirect(followupPrompt, (chunk) => {
        entry.a += chunk;
        renderFollowupThread();
      });
      saveSession();
    } catch (err) {
      if (err.name !== 'AbortError') {
        entry.a = `> 追問失敗：${err.message}`;
        renderFollowupThread();
      }
    } finally {
      state.isStreaming = false;
      els.btnSendFollowup.disabled = false;
      els.streamIndicator.classList.add('hidden');
    }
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
      .replace(/==(.+?)==/g, '<mark class="reading-highlight">$1</mark>')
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
        if (inOl) { html.push('</ol>'); inOl = false; }
        if (!inUl) { html.push('<ul>'); inUl = true; }
        html.push(`<li>${renderInline(ul[1])}</li>`);
        continue;
      }
      const ol = line.match(/^\d+\.\s+(.+)$/);
      if (ol) {
        if (inUl) { html.push('</ul>'); inUl = false; }
        if (!inOl) { html.push('<ol>'); inOl = true; }
        html.push(`<li>${renderInline(ol[1])}</li>`);
        continue;
      }
      closeLists();
      html.push(`<p>${renderInline(line)}</p>`);
    }
    closeLists();
    return html.join('\n');
  }

  function bindEvents() {
    els.channelSelector.querySelectorAll('.channel-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.channel === 'pure' ? 'pure' : 'fusion';
        if (nextMode === state.channelMode) return;
        state.channelMode = nextMode;
        saveSession();
        renderChannelNav();
        if (state.view === 'ritual') {
          renderSummaryStrip();
          renderPhase();
          if (els.promptDrawer.open) refreshPromptPreview();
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

    els.personaSelector.querySelectorAll('.persona-card').forEach((btn) => {
      btn.addEventListener('click', () => setPersona(btn.dataset.persona));
    });

    els.inlinePersonaSelector.querySelectorAll('.pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        setPersona(btn.dataset.persona);
        showToast(`已切換為「${getPersonaProfile(btn.dataset.persona).label}」`);
      });
    });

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
    });

    els.btnCopyQuestion.addEventListener('click', async () => {
      const q =
        state.question.trim() ||
        `【${state.category}・${state.timeframe}】請七王爺指點迷津`;
      try {
        await navigator.clipboard.writeText(q);
        showToast('已複製問題，前往官網向七王爺稟報時可直接參考');
      } catch (_) {
        showToast('請手動複製問題文字');
      }
    });

    els.lotSelect.addEventListener('change', (e) => {
      state.lotNumber = e.target.value;
      saveSession();
      renderLotPreview();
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
      if (els.promptDrawer.open) refreshPromptPreview();
    });

    els.btnClearLot.addEventListener('click', () => {
      state.lotNumber = '';
      saveSession();
      renderLotPreview();
      if (els.promptDrawer.open) refreshPromptPreview();
    });

    els.btnInterpretFusion.addEventListener('click', () => runStreamInterpretation(true));
    els.btnInterpretPure.addEventListener('click', () => runStreamInterpretation(false));

    function refreshPromptPreview() {
      if (!state.pickedCards.length) return null;
      const includeLot = state.channelMode === 'fusion' && Boolean(state.lotNumber);
      const prompt = buildReadingPromptLocal(includeLot);
      els.promptPreviewCode.textContent = prompt;
      return prompt;
    }

    els.promptDrawer.addEventListener('toggle', () => {
      if (els.promptDrawer.open) refreshPromptPreview();
    });

    els.btnCopyPrompt.addEventListener('click', async () => {
      const prompt = refreshPromptPreview();
      if (!prompt) return;
      try {
        await navigator.clipboard.writeText(prompt);
        showToast(
          state.lotNumber
            ? `已複製「${getPersonaProfile(state.personaTone).label} × 第 ${state.lotNumber} 籤」合參 Prompt`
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
      btn.addEventListener('click', () => runFollowup(btn.dataset.q || ''));
    });
    els.btnSendFollowup.addEventListener('click', () => runFollowup(els.followupInput.value));
    els.followupInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        runFollowup(els.followupInput.value);
      }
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

    els.btnResetAll.addEventListener('click', () => {
      if (state.abortController) state.abortController.abort();
      localStorage.removeItem(STORAGE_KEY);
      state.view = 'setup';
      state.question = '';
      state.category = '現職卡關';
      state.timeframe = '1 個月內';
      state.personaTone = 'gentle';
      state.significatorMode = 'auto';
      state.autoSignificatorId = '';
      state.phase = 'idle';
      state.cutIndex = 0;
      state.selectedIndices = [];
      state.pickedCards = [];
      state.flippedSlots = [];
      state.lotNumber = '';
      state.interpretation = '';
      state.followups = [];
      els.restoredBanner.classList.add('hidden');
      els.resultPanel.classList.add('hidden');
      els.promptDrawer.open = false;
      renderView();
      showToast('已清除暫存，重新開始');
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

    try {
      const [tarotRes, lenRes, lotsRes, manifestRes] = await Promise.all([
        fetch('./data/tarot.json'),
        fetch('./data/lenormand.json'),
        fetch('./data/sixty_lots.json'),
        fetch('./data/card_art_manifest.json').catch(() => null),
      ]);

      state.decks.tarot = await tarotRes.json();
      state.decks.lenormand = await lenRes.json();
      state.lots = await lotsRes.json();

      if (manifestRes && manifestRes.ok) {
        const list = await manifestRes.json();
        state.availableCardArt = new Set(Array.isArray(list) ? list : []);
      }

      renderLotOptions();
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
