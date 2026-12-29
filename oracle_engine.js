(() => {
  let kb = null;

  function setKnowledgeBase(data) {
    kb = data || null;
  }

  function classifyLotTempo(lot) {
    if (!lot) return null;
    const fortune = String(lot.fortune || lot.meaning || '').trim();
    const poem = String(lot.poem || '');
    const combined = `${fortune} ${poem}`;

    if (fortune === '凶' || fortune === '兇' || /(下下|下籤|下平|莫向前|且退|止損|難和合|擱淺|未通)/.test(combined)) {
      return {
        tempo: 'defensive',
        label: '以靜制動・先守止損',
        summary: '外在時運暫有阻力或隱憂，不宜硬闖硬推，先收斂盤點、避開正面耗損最為有利。',
      };
    }
    if (fortune === '大吉' || fortune === '吉' || /(大吉|上上|上吉|莫遲疑|正當時|通大道|百事宜|可行舟|作乾坤)/.test(combined)) {
      return {
        tempo: 'advance',
        label: '順勢推進・把握良機',
        summary: '外在天時與局勢順暢敞開，適合把準備好的行動果斷落地，忌過度猶豫錯失窗口。',
      };
    }
    if (['半吉', '小吉', '末小吉', '末吉'].includes(fortune) || /(中吉|中上|漸漸|春色|雲開|貴人|回春|終遇)/.test(combined)) {
      return {
        tempo: 'build',
        label: '先備後動・漸入佳境',
        summary: '局勢正從醞釀走向明朗，按部就班累積籌碼並善用轉機節點，後面會越走越順。',
      };
    }
    return {
      tempo: 'steady',
      label: '沉穩蓄勢・觀察節奏',
      summary: '目前外在環境偏向平穩過渡，切忌急功近利，穩住基本功並持續觀察關鍵訊號。',
    };
  }

  function analyzeSpread(cards, systemName = 'Tarot', selectedLot = null, yuelaoLot = null, sensojiLot = null) {
    const total = Array.isArray(cards) ? cards.length : 0;
    if (!kb || total === 0) {
      return { system: systemName, metrics: [], badges: [], insights: [], combos: [], east_synergy: null };
    }

    const sysKey = String(systemName).toLowerCase() === 'lenormand' ? 'Lenormand' : 'Tarot';
    const cardIds = cards.map((c) => String(c.id || ''));
    const idSet = new Set(cardIds);
    const insights = [];
    const combos = [];
    const metrics = [];
    const badges = [];
    let westTempo = 'steady';

    if (sysKey === 'Tarot') {
      const elemCounts = { fire: 0, water: 0, air: 0, earth: 0 };
      let majorCount = 0;
      let reversedCount = 0;
      let courtCount = 0;
      const numCounts = {};

      cards.forEach((c) => {
        const cid = String(c.id || '');
        if (c.isReversed || String(c.name || '').includes('（逆位）')) {
          reversedCount += 1;
        }
        if (cid.startsWith('major-')) majorCount += 1;
        else if (cid.startsWith('wands-')) elemCounts.fire += 1;
        else if (cid.startsWith('cups-')) elemCounts.water += 1;
        else if (cid.startsWith('swords-')) elemCounts.air += 1;
        else if (cid.startsWith('pentacles-')) elemCounts.earth += 1;

        if (cid.includes('-') && !cid.startsWith('major-')) {
          const numStr = cid.split('-')[1];
          const n = Number(numStr);
          if (Number.isInteger(n)) {
            if (n >= 11) courtCount += 1;
            else numCounts[String(n)] = (numCounts[String(n)] || 0) + 1;
          }
        }
      });

      const minorTotal = elemCounts.fire + elemCounts.water + elemCounts.air + elemCounts.earth;
      const denom = Math.max(1, minorTotal > 0 ? minorTotal : total);
      ['fire', 'water', 'air', 'earth'].forEach((key) => {
        const info = kb.tarot_elements[key];
        const cnt = elemCounts[key];
        metrics.push({
          key,
          label: info.label,
          count: cnt,
          pct: minorTotal > 0 ? Math.round((cnt / denom) * 100) : 0,
        });
      });

      const majorPct = Math.round((majorCount / total) * 100);
      const revPct = Math.round((reversedCount / total) * 100);
      badges.push(`大牌占比 ${majorPct}%（${majorCount}/${total}）`);
      badges.push(`逆位比例 ${revPct}%（${reversedCount}/${total}）`);

      if (total >= 3 && majorPct >= 50) {
        insights.push(
          `大阿爾克那占比高達 ${majorPct}%：這並非單純日常小波動，而是牽動階段性轉折或深層價值課題的重要時刻。`
        );
      } else if (total >= 3 && majorCount === 0) {
        insights.push(
          '全牌皆為小阿爾克那：事情的主導權高度掌握在你日常的具體選擇與行動細節裡，靠調整做法就能帶來改變。'
        );
      }

      if (total >= 3 && revPct >= 60) {
        insights.push(
          `逆位比例偏高（${revPct}%）：代表能量多半卡在內在猶豫、延遲釋放或尚未說破的顧慮，先疏通內耗比硬衝更有效。`
        );
      }

      if (minorTotal > 0) {
        const elemKeys = ['fire', 'water', 'air', 'earth'];
        let maxElem = 'fire';
        elemKeys.forEach((k) => {
          if (elemCounts[k] > elemCounts[maxElem]) maxElem = k;
        });
        if (elemCounts[maxElem] >= 2 || (total === 1 && elemCounts[maxElem] === 1)) {
          insights.push(kb.tarot_elements[maxElem].dominant);
        }
        if (total >= 3) {
          const missing = elemKeys.filter((k) => elemCounts[k] === 0);
          if (missing.length >= 1 && missing.length <= 2) {
            missing.forEach((mk) => insights.push(kb.tarot_elements[mk].missing));
          }
        }
      }

      if (courtCount >= 2 && kb.tarot_numbers.court) {
        insights.push(kb.tarot_numbers.court);
      }

      Object.keys(numCounts)
        .sort()
        .forEach((numStr) => {
          if (numCounts[numStr] >= 2 && kb.tarot_numbers[numStr]) {
            insights.push(kb.tarot_numbers[numStr]);
          }
        });

      (kb.tarot_pair_combos || []).forEach((combo) => {
        const [c1, c2] = combo.cards;
        if (idSet.has(c1) && idSet.has(c2)) {
          combos.push({ tag: combo.tag, note: combo.note });
        }
      });

      if (elemCounts.fire >= elemCounts.earth + 1 && revPct < 50) {
        westTempo = 'advance';
      } else if (revPct >= 60 || (elemCounts.air >= 2 && elemCounts.fire === 0)) {
        westTempo = 'defensive';
      } else {
        westTempo = 'steady';
      }
    } else {
      const polCounts = { positive: 0, neutral: 0, challenge: 0 };
      const tempoCounts = { fast: 0, steady: 0, slow: 0 };
      const domains = [];
      const metaMap = kb.lenormand_meta || {};

      cardIds.forEach((cid) => {
        const m = metaMap[cid];
        if (!m) return;
        polCounts[m.polarity] += 1;
        tempoCounts[m.tempo] += 1;
        if (!domains.includes(m.domain)) domains.push(m.domain);
      });

      metrics.push(
        { key: 'positive', label: '順遂推進', count: polCounts.positive, pct: Math.round((polCounts.positive / total) * 100) },
        { key: 'neutral', label: '中性變動', count: polCounts.neutral, pct: Math.round((polCounts.neutral / total) * 100) },
        { key: 'challenge', label: '考驗警訊', count: polCounts.challenge, pct: Math.round((polCounts.challenge / total) * 100) }
      );

      let topTempo = 'steady';
      ['fast', 'steady', 'slow'].forEach((k) => {
        if (tempoCounts[k] > tempoCounts[topTempo]) topTempo = k;
      });
      const tempoLabelMap = {
        fast: '節奏偏快（近期易見變化）',
        steady: '節奏穩健（循序推進）',
        slow: '節奏偏慢（需耐心深耕）',
      };
      badges.push(tempoLabelMap[topTempo]);
      if (domains.length) badges.push(`焦點：${domains.slice(0, 3).join('・')}`);

      if (polCounts.positive > polCounts.challenge && polCounts.positive >= Math.max(1, Math.floor(total / 2))) {
        insights.push('正向順遂牌占優勢：事件整體動能與善意資源站你這邊，只要抓準切入點便能順勢推進。');
        westTempo = 'advance';
      } else if (polCounts.challenge > polCounts.positive) {
        insights.push('考驗與警訊牌偏多：目前存在實質門檻、資訊不透明或情緒消耗，優先排除阻礙與止損比盲目衝刺重要。');
        westTempo = 'defensive';
      } else {
        insights.push('吉凶與中性牌交錯：局勢處於動態拉鋸或轉折口，結果高度取決於你接下來的溝通方式與關鍵選擇。');
        westTempo = 'steady';
      }

      (kb.lenormand_pairs || []).forEach((combo) => {
        const [c1, c2] = combo.cards;
        if (idSet.has(c1) && idSet.has(c2)) {
          combos.push({ tag: combo.tag, note: combo.note });
        }
      });
    }

    let eastSynergy = null;
    let activeLot = null;
    let oracleName = '';
    if (selectedLot && selectedLot.poem) {
      activeLot = selectedLot;
      oracleName = '七王爺靈籤';
    } else if (yuelaoLot && yuelaoLot.poem) {
      activeLot = yuelaoLot;
      oracleName = '霞海月老靈籤';
    } else if (sensojiLot && sensojiLot.poem) {
      activeLot = sensojiLot;
      oracleName = '淺草寺觀音籤';
    }

    if (activeLot) {
      const lotTempo = classifyLotTempo(activeLot);
      if (lotTempo) {
        const et = lotTempo.tempo;
        let verdict = '';
        let detail = '';
        if (westTempo === 'advance' && et === 'advance') {
          verdict = '內外共振・果斷出手';
          detail = `牌陣行動動能強，且${oracleName}亦屬「${lotTempo.label}」，東西方訊號一致看漲，現在正是主動落實的黃金窗口。`;
        } else if (westTempo === 'advance' && (et === 'defensive' || et === 'steady' || et === 'build')) {
          verdict = '內急外緩・先備後動';
          detail = `牌陣顯示你內心想快點推進，但${oracleName}傾向「${lotTempo.label}」，切忌硬催結果，把衝勁用在打好準備與籌碼最明智。`;
        } else if (westTempo === 'defensive' && et === 'advance') {
          verdict = '外順內怯・別自我設限';
          detail = `牌陣反映你內在有些焦慮防備，但${oracleName}其實開出「${lotTempo.label}」的吉象——外在環境比你想像友善，先放下過度擔憂。`;
        } else if (westTempo === 'defensive' && et === 'defensive') {
          verdict = '雙重提醒・先止損休整';
          detail = `牌陣與${oracleName}同時指向「${lotTempo.label}」，眼下硬推只會放大內耗，先停看聽、保護自己與重新評估路線最穩妥。`;
        } else {
          verdict = `穩中求進・配合${lotTempo.label}`;
          detail = `牌陣呈現動態調整期，對照${oracleName}的「${lotTempo.label}」節奏，${lotTempo.summary}`;
        }
        eastSynergy = {
          oracle_name: oracleName,
          lot_tempo_label: lotTempo.label,
          verdict,
          detail,
        };
      }
    }

    return {
      system: sysKey,
      metrics,
      badges,
      insights: insights.slice(0, 5),
      combos: combos.slice(0, 4),
      east_synergy: eastSynergy,
    };
  }

  function formatDiagnosisForPrompt(diagnosis) {
    if (!diagnosis) return '';
    const lines = ['【左腦結構診斷小抄（系統規則引擎精算，請直接融合進解讀中並深化，勿與之矛盾）】'];
    if (Array.isArray(diagnosis.metrics) && diagnosis.metrics.length) {
      lines.push(
        `- 能量分布：${diagnosis.metrics.map((m) => `${m.label} ${m.count}張(${m.pct}%)`).join(' / ')}`
      );
    }
    if (Array.isArray(diagnosis.badges) && diagnosis.badges.length) {
      lines.push(`- 結構指標：${diagnosis.badges.join('；')}`);
    }
    (diagnosis.insights || []).forEach((ins) => lines.push(`- 結構洞察：${ins}`));
    (diagnosis.combos || []).forEach((cb) => lines.push(`- 偵測到關鍵牌組【${cb.tag}】：${cb.note}`));
    if (diagnosis.east_synergy) {
      lines.push(
        `- 東西方節奏合參【${diagnosis.east_synergy.verdict}】：${diagnosis.east_synergy.detail}`
      );
    }
    return lines.join('\n');
  }

  window.OracleEngine = {
    setKnowledgeBase,
    analyzeSpread,
    formatDiagnosisForPrompt,
  };
})();
