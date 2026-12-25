// ============ STATE ============
const state = {
  mode: "select",
  formationName: null,
  slots: [],
  drafted: new Set(),
  currentSlot: -1,
  swapFrom: -1,
  candidates: []
};

function loadBest() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch { return null; }
}

function saveBest() {
  const rating = calculateRating(state.slots);
  const chem = calculateChemistry(state.slots).percent;
  const score = rating * 2 + chem; // 0..298
  const prev = loadBest();
  if (!prev || score > prev.score) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      rating, chem, score,
      formation: state.formationName,
      date: Date.now()
    }));
    return true;
  }
  return false;
}

// ============ LOGIC ============

function clubLogo(club) {
  const src = CLUB_LOGOS[club];
  return src ? `<img class="club-logo" src="${src}" alt="" loading="lazy">` : '';
}

function leagueLogo(league) {
  const src = LEAGUE_LOGOS[league];
  return src ? `<img class="league-logo" src="${src}" alt="" loading="lazy">` : '';
}

function getTier(p) {
  if (p.legend) return 'legend';
  if (p.overall >= 90) return 'diamond';
  if (p.overall >= 80) return 'gold';
  return 'silver';
}

function countryCodeToFlag(code) {
  const special = {
    "gb-eng": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
    "gb-sct": "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
    "gb-wls": "🏴󠁧󠁢󠁷󠁬󠁳󠁿"
  };
  if (special[code]) return special[code];
  return code.toUpperCase().split("")
    .map(c => String.fromCodePoint(0x1F1E6 + c.charCodeAt(0) - 65))
    .join("");
}

function flag(nation) {
  const code = NATION_CODES[nation];
  if (!code) return "";
  const emoji = countryCodeToFlag(code);
  const fname = [...emoji]
    .map(ch => ch.codePointAt(0).toString(16))
    .join("-");
  return `<img class="flag" src="https://cdn.jsdelivr.net/gh/jdecked/twemoji@15.0.3/assets/svg/${fname}.svg" alt="${code.toUpperCase()}" loading="lazy">`;
}

function getAvailableForSlot(pos) {
  const allowed = POS_MATCH[pos] || [pos];
  return PLAYERS.filter(p => allowed.includes(p.pos) && !state.drafted.has(p.id));
}

// Взвешенная выборка без повторений (легенды выпадают редко)
function pickCandidates(pool, k = 5) {
  const items = pool.slice();
  const result = [];
  for (let i = 0; i < k && items.length > 0; i++) {
    const total = items.reduce((s, p) => s + (p.weight ?? 100), 0);
    let r = Math.random() * total;
    let idx = 0;
    for (let j = 0; j < items.length; j++) {
      r -= (items[j].weight ?? 100);
      if (r <= 0) { idx = j; break; }
    }
    result.push(items.splice(idx, 1)[0]);
  }
  return result;
}

function calculateChemistry(slots) {
  const n = slots.length;
  const chem = new Array(n).fill(0);

  for (let i = 0; i < n; i++) {
    if (!slots[i].player) continue;
    for (let j = i + 1; j < n; j++) {
      if (!slots[j].player) continue;
      const dx = slots[i].x - slots[j].x;
      const dy = slots[i].y - slots[j].y;
      if (Math.sqrt(dx * dx + dy * dy) <= CHEM_DISTANCE) {
        const a = slots[i].player, b = slots[j].player;
        let bonus = 0;
        if (a.league === b.league) bonus += 2;
        if (a.nation === b.nation) bonus += 3;
        if (a.club === b.club)     bonus += 4;
        chem[i] += bonus;
        chem[j] += bonus;
      }
    }
  }

  for (let i = 0; i < n; i++) {
    if (slots[i].player && slots[i].player.pos === slots[i].pos) {
      chem[i] += 2;
    }
  }

  const capped = chem.map(c => Math.min(c, 10));
  const filled = slots.map((s, i) => s.player ? i : -1).filter(i => i >= 0);
  if (filled.length === 0) return { percent: 0, perPlayer: capped };

  const total = filled.reduce((s, i) => s + capped[i], 0);
  return { percent: Math.round((total / (filled.length * 10)) * 100), perPlayer: capped };
}

function calculateRating(slots) {
  const filled = slots.filter(s => s.player);
  if (filled.length === 0) return 0;
  return Math.round(filled.reduce((s, sl) => s + sl.player.overall, 0) / filled.length);
}

const els = {
  field: document.getElementById('field'),
  candidates: document.getElementById('candidates'),
  rating: document.getElementById('rating'),
  chemistry: document.getElementById('chemistry'),
  formationName: document.getElementById('formation-name'),
  panelTitle: document.getElementById('panel-title')
};

function shuffle(arr) {
  const r = arr.slice();
  for (let i = r.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [r[i], r[j]] = [r[j], r[i]];
  }
  return r;
}

function pickRandomFormations(count = 5) {
  return shuffle(Object.keys(FORMATIONS)).slice(0, count);
}

function renderSelector() {
  els.candidates.classList.add('selector-mode');
  els.candidates.innerHTML = '';
  els.panelTitle.textContent = '🏁 Выбери схему';

  const info = document.createElement('p');
  info.style.cssText = 'grid-column:1/-1; color:#8b949e; font-size:13px; text-align:center; margin-bottom:4px;';
  info.textContent = 'Каждая схема по-своему влияет на сыгранность';
  els.candidates.appendChild(info);

  pickRandomFormations(5).forEach(name => {
    const btn = document.createElement('button');
    btn.className = 'formation-btn';
    btn.textContent = name;
    btn.addEventListener('click', () => startDraft(name));
    els.candidates.appendChild(btn);
  });
}

function clearDynamicField() {
  els.field.querySelectorAll('.slot, #chem-svg').forEach(el => el.remove());
}

function renderField() {
  clearDynamicField();
  const chemInfo = calculateChemistry(state.slots);

  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.id = 'chem-svg';
  svg.setAttribute('viewBox', '0 0 100 100');
  svg.setAttribute('preserveAspectRatio', 'none');
  els.field.appendChild(svg);

  state.slots.forEach((slot, i) => {
    const div = document.createElement('div');
    div.className = 'slot';
    div.style.left = slot.x + '%';
    div.style.top  = (100 - slot.y) + '%';

    if (slot.player) {
      const p = slot.player;
      const slotChem = chemInfo.perPlayer[i] || 0;
      const clubImg = clubLogo(p.club);
      const tier = getTier(p);

      div.classList.add('filled');
      div.classList.add('tier-' + tier);
      if (p.legend) div.classList.add('legend');
      if (slotChem >= 8) div.classList.add('chem-high');
      else if (slotChem >= 4) div.classList.add('chem-mid');
      else div.classList.add('chem-low');
      div.dataset.chem = slotChem;

      div.innerHTML = `
        ${clubImg ? `<div class="slot-club">${clubImg}</div>` : ''}
        <div class="rating">${p.overall}</div>
        <div class="name">${flag(p.nation)}${p.name}</div>
      `;
      div.addEventListener('click', () => handleSlotClick(i));
      if (state.swapFrom === i) div.classList.add('swap-selected');
    } else {
      div.classList.add('empty');
      if (i === state.currentSlot) div.classList.add('active');
      div.textContent = slot.pos;

      if (state.mode === 'draft' && state.currentSlot === -1) {
        div.classList.add('selectable');
        div.addEventListener('click', () => {
          if (state.swapFrom !== -1) {
            state.swapFrom = -1;
            render();
            return;
          }
          chooseSlot(i);
        });
      }
    }
    els.field.appendChild(div);
  });

  renderChemistryLines(svg);
}

function renderChemistryLines(svg) {
  const n = state.slots.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const dx = state.slots[i].x - state.slots[j].x;
      const dy = state.slots[i].y - state.slots[j].y;
      if (Math.sqrt(dx * dx + dy * dy) > CHEM_DISTANCE) continue;

      const a = state.slots[i].player;
      const b = state.slots[j].player;

      let cls = 'gray';
      if (a && b) {
        const sameClub   = a.club === b.club;
        const sameNation = a.nation === b.nation;
        const sameLeague = a.league === b.league;

        if (sameClub || (sameNation && sameLeague)) {
          cls = 'green';
        } else if (sameNation || sameLeague) {
          cls = 'yellow';
        } else {
          cls = 'red';
        }
      }

      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', state.slots[i].x);
      line.setAttribute('y1', 100 - state.slots[i].y);
      line.setAttribute('x2', state.slots[j].x);
      line.setAttribute('y2', 100 - state.slots[j].y);
      line.setAttribute('vector-effect', 'non-scaling-stroke');
      line.setAttribute('class', 'chem-line ' + cls);
      svg.appendChild(line);
    }
  }
}

function renderCandidates() {
  els.candidates.classList.remove('selector-mode');
  els.candidates.innerHTML = '';

  if (state.mode === 'done') {
    els.panelTitle.textContent = '✅ Состав собран';
    const done = document.createElement('div');
    done.style.gridColumn = '1 / -1';
    const best = loadBest();
    const isRecord = state.isNewRecord;
    const recBadge = isRecord
      ? `<div style="color:#f0c040; font-weight:700; margin-top:6px;">🏆 Новый рекорд!</div>`
      : (best ? `<div style="color:#8b949e; font-size:12px; margin-top:6px;">Лучший результат: ${best.rating} рейтинг · ${best.chem}% сыгранность (${best.formation})</div>` : "");
    
    done.innerHTML = `
      <div style="text-align:center; padding: 20px;">
        <h3 style="color: #2ea043; margin-bottom: 10px;">📊 Результат:</h3>
        <p style="color:#8b949e; font-size:13px; line-height:1.6;">
          Схема: <b style="color:#f0c040;">${state.formationName}</b><br>
          Рейтинг: <b style="color:#f0c040;">${calculateRating(state.slots)}</b><br>
          Сыгранность: <b style="color:#f0c040;">${calculateChemistry(state.slots).percent}%</b>
        </p>
        ${recBadge}
      </div>
    `;
    els.candidates.appendChild(done);
    return;
  }

  if (state.currentSlot === -1) {
    els.panelTitle.textContent = '🏁 Выбери позицию';
    const info = document.createElement('p');
    info.style.cssText = 'grid-column:1/-1; color:#8b949e; font-size:13px; text-align:center; margin-top:4px;';
    info.textContent = 'Кликни по пустому слоту, чтобы выбрать игрока, или по двум заполненным, чтобы поменять местами';
    els.candidates.appendChild(info);
    return;
  }

  const slot = state.slots[state.currentSlot];
  els.panelTitle.textContent = `Позиция: ${slot.pos}`;

  state.candidates.forEach(p => {
    const div = document.createElement('div');
    const tier = getTier(p);
    div.className = 'candidate tier-' + tier + (p.legend ? ' legend' : '');
    div.innerHTML = `
      <div class="cand-photo">
        <img src="${p.photo}" alt="" loading="lazy" onerror="this.style.display='none'">
      </div>
      <div class="cand-top">
        <span class="rating">${p.overall}</span>
        <span class="pos-badge">${p.pos}</span>
      </div>
      <div class="name">${flag(p.nation)} ${p.name}</div>
      <div class="club-row">
        ${clubLogo(p.club)}
        <span class="club-name">${p.club}</span>
      </div>
      <div class="league">
        ${leagueLogo(p.league)}
        <span class="league-name">${p.league}</span>
      </div>
    `;
    div.addEventListener('click', () => pickCandidate(p));
    els.candidates.appendChild(div);
  });
}

function renderStats() {
  els.rating.textContent = calculateRating(state.slots) || '-';
  els.chemistry.textContent = calculateChemistry(state.slots).percent + '%';
}

function renderFormationName() {
  if (state.mode === 'select' || !state.formationName) {
    els.formationName.textContent = '';
    els.formationName.style.display = 'none';
  } else {
    els.formationName.textContent = state.formationName;
    els.formationName.style.display = 'inline-block';
  }
}

function render() {
  renderFormationName()
  if (state.mode === 'select') {
    clearDynamicField();
    els.rating.textContent = '-';
    els.chemistry.textContent = '-';
    renderSelector();
    return;
  }
  renderField();
  renderCandidates();
  renderStats();
}

function startDraft(formationName) {
  state.mode = 'draft';
  state.formationName = formationName;
  state.slots = FORMATIONS[formationName].map(s => ({ ...s, player: null }));
  state.drafted = new Set();
  state.swapFrom = -1;
  state.currentSlot = -1;      // -1 в режиме draft = «ждём выбора слота»
  state.candidates = [];
  render();
}

function chooseSlot(i) {
  if (state.mode !== 'draft' || state.currentSlot !== -1) return;
  if (state.slots[i].player) return;

  const pool = getAvailableForSlot(state.slots[i].pos);
  if (pool.length === 0) {
    els.panelTitle.textContent = 'Нет доступных игроков';
    return;
  }

  state.swapFrom = -1;
  state.currentSlot = i;
  state.candidates = pickCandidates(pool, 6);
  render();
}

function handleSlotClick(i) {
  if (state.mode === 'select') return;
  if (state.currentSlot !== -1) return; // идёт выбор кандидата — не мешаем

  if (state.swapFrom === -1) {
    state.swapFrom = i;
    render();
    return;
  }
  if (state.swapFrom === i) {
    state.swapFrom = -1;
    render();
    return;
  }
  swapSlots(state.swapFrom, i);
  state.swapFrom = -1;
  render();
}

function swapSlots(a, b) {
  const pa = state.slots[a].player;
  const pb = state.slots[b].player;
  if (!pa || !pb) return;

  state.slots[a].player = pb;
  state.slots[b].player = pa;

  if (state.mode === 'done') {
    state.isNewRecord = saveBest();
  }
}

function pickCandidate(player) {
  if (state.currentSlot === -1) return;

  state.slots[state.currentSlot].player = player;
  state.drafted.add(player.id);
  state.currentSlot = -1;
  state.candidates = [];

  if (state.slots.every(s => s.player)) {
    state.mode = 'done';
    state.isNewRecord = saveBest();
  }

  state.swapFrom = -1;
  render();
}

function init() {
  state.swapFrom = -1;
  state.mode = 'select';
  state.isNewRecord = false;
  state.formationName = null;
  state.slots = [];
  state.drafted = new Set();
  state.currentSlot = -1;
  state.candidates = [];
  render();
}

document.getElementById('reset-btn').addEventListener('click', init);
init();