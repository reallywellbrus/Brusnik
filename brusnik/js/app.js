/* =========================================================
   Brusnik — application logic
   Vanilla JS, no build step. Data lives in verbs.js / data.js.
   ========================================================= */
(function () {
  'use strict';

  /* -------------------------------------------------------
     Constants & tiny helpers
     ------------------------------------------------------- */

  const STORAGE_KEY = 'brusnik_state_v1';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const app = $('#app');
  const quizRoot = $('#quiz-root');
  const modalRoot = $('#modal-root');
  const toastRoot = $('#toast-root');

  const CAT_FACE = 'assets/photos/brusnika-face-original.webp';
  const CAT_PORTRAIT = 'assets/photos/brusnika-face-original.webp';
  const CAT_SOFT = 'assets/photos/brusnika-tongue.webp';
  const MEOW_SOURCES = ['assets/audio/brusnika-meow-1.wav', 'assets/audio/brusnika-meow-2.wav', 'assets/audio/brusnika-meow-3.wav'];

  const ICONS = {
    arrow: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    back: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>',
    check: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"/></svg>',
    close: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
    speaker: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h3.5L13 19V5L7.5 9H4Z" fill="currentColor" stroke="none"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>',
    star: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="m12 3 2.7 5.7 6.3.9-4.6 4.4 1.1 6.2-5.5-3-5.5 3 1.1-6.2L3 9.6l6.3-.9L12 3Z" fill="currentColor"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path d="M12 2l1.7 6.3L20 10l-6.3 1.7L12 18l-1.7-6.3L4 10l6.3-1.7L12 2Z" fill="currentColor"/></svg>',
    book: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5V5.5Z"/><path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20"/></svg>',
    cards: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v11"/></svg>',
    pencil: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 20 4.2-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20Z"/><path d="m14.5 6.5 3 3"/></svg>',
    target: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="4"/><circle cx="12" cy="12" r="1" fill="currentColor"/></svg>',
    flame: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22c4 0 7-2.8 7-6.6 0-2.7-1.4-4.8-3.4-6.6-.5 1.8-1.7 3-3.1 3.4.1-3.2-1.7-6-4.2-8.2.3 4-3.3 5.7-3.3 10.2C5 18.1 8 22 12 22Z"/></svg>',
    trophy: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0V4Z"/><path d="M8 6H5v2a3 3 0 0 0 3 3M16 6h3v2a3 3 0 0 1-3 3M12 13v4M8 21h8M9 21c0-2 1-4 3-4s3 2 3 4"/></svg>'
  };

  const ESC_MAP = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  const esc = (value) => String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function sample(list, count) {
    return shuffle(list).slice(0, count);
  }

  function pickRandom(list) {
    return list[Math.floor(Math.random() * list.length)];
  }

  function localKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }

  function dateKey(offset = 0) {
    const d = new Date();
    d.setDate(d.getDate() + offset);
    return localKey(d);
  }

  function todayKey() { return localKey(); }

  function plural(n, forms) {
    const abs = Math.abs(n) % 100;
    const tail = abs % 10;
    if (abs > 10 && abs < 20) return forms[2];
    if (tail > 1 && tail < 5) return forms[1];
    if (tail === 1) return forms[0];
    return forms[2];
  }

  const CONTRACTION_ALIASES = {
    dont: "don't", doesnt: "doesn't", didnt: "didn't", isnt: "isn't", arent: "aren't",
    wasnt: "wasn't", werent: "weren't", havent: "haven't", hasnt: "hasn't", hadnt: "hadn't",
    wont: "won't", wouldnt: "wouldn't", cant: "can't", couldnt: "couldn't",
    shouldnt: "shouldn't", mustnt: "mustn't", im: "i'm", youre: "you're", weve: "we've",
    theyre: "they're", ive: "i've", youve: "you've", theyve: "they've", youll: "you'll",
    theyll: "they'll", hes: "he's", shes: "she's", its: "it's", thats: "that's"
  };

  function expandContractions(text) {
    let result = String(text || '').replace(/\b(dont|doesnt|didnt|isnt|arent|wasnt|werent|havent|hasnt|hadnt|wont|wouldnt|cant|couldnt|shouldnt|mustnt|im|youre|weve|theyre|ive|youve|theyve|youll|theyll|hes|shes|its|thats)\b/g, (word) => CONTRACTION_ALIASES[word]);
    result = result
      .replace(/\bcannot\b/g, 'can not')
      .replace(/\bwon't\b/g, 'will not')
      .replace(/\bcan't\b/g, 'can not')
      .replace(/\bshan't\b/g, 'shall not')
      .replace(/\b(\w+)n't\b/g, '$1 not')
      .replace(/\bi'm\b/g, 'i am')
      .replace(/\b(you|we|they)'re\b/g, '$1 are')
      .replace(/\b(i|you|we|they)'ve\b/g, '$1 have')
      .replace(/\b(he|she|it|i|you|we|they)'ll\b/g, '$1 will')
      .replace(/\b(he|she|it)'s\b/g, '$1 is');
    return result;
  }

  function normAnswer(value) {
    const text = String(value || '')
      .toLowerCase()
      .replace(/[’`]/g, "'")
      .replace(/[.!?,;:]+$/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    return expandContractions(text).replace(/\s+/g, ' ').trim();
  }

  const TRANSLATION_NUMBER_WORDS = {
    zero: '0', one: '1', two: '2', three: '3', four: '4', five: '5', six: '6',
    seven: '7', eight: '8', nine: '9', ten: '10', eleven: '11', twelve: '12',
    thirteen: '13', fourteen: '14', fifteen: '15', sixteen: '16', seventeen: '17',
    eighteen: '18', nineteen: '19', twenty: '20', thirty: '30', forty: '40',
    fifty: '50', sixty: '60', seventy: '70', eighty: '80', ninety: '90'
  };

  function normalizeTranslation(value) {
    return String(value || '')
      .toLowerCase()
      .replace(/[’`]/g, "'")
      .replace(/[.!?,;:—–-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function translationCore(value) {
    let text = expandContractions(normalizeTranslation(value));
    // Normalize numbers ("at eight" = "at 8").
    text = text.replace(/\b(zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|thirteen|fourteen|fifteen|sixteen|seventeen|eighteen|nineteen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety)\b/g, (word) => TRANSLATION_NUMBER_WORDS[word]);
    // Ignore articles/demonstratives and optional words that do not change the grammar task.
    text = text
      .replace(/\b(a|an|the|this|that|these|those)\b/g, ' ')
      .replace(/\bo'?clock\b/g, ' ')
      .replace(/\bright now\b/g, 'now')
      .replace(/\b(movies|movie|films?|cinemas?)\b/g, 'cinema')
      .replace(/\b(matches?|games?)\b/g, 'game')
      .replace(/\b(telephones?|phones?)\b/g, 'phone')
      .replace(/\b(veterinarians?|veterinary)\b/g, 'vet');
    return text.replace(/\s+/g, ' ').trim();
  }

  function translationsMatch(value, accepted) {
    const core = translationCore(value);
    return Array.isArray(accepted) && accepted.some((variant) => translationCore(variant) === core);
  }

  function formVariants(form) {
    return String(form)
      .split('/')
      .map((part) => part.trim())
      .filter(Boolean);
  }

  function starsFor(correct, total) {
    if (!total) return 0;
    const pct = correct / total;
    if (pct >= 1) return 3;
    if (pct >= 0.8) return 2;
    if (pct >= 0.6) return 1;
    return 0;
  }

  function starsHTML(stars, size = '') {
    return `<span class="stars ${size}" aria-label="${stars} из 3 звёзд">${[1, 2, 3].map((n) => `<span class="star ${n <= stars ? 'on' : ''}">★</span>`).join('')}</span>`;
  }

  function tenseById(id) { return TENSES.find((t) => t.id === id); }
  function levelById(id) { return LEVELS.find((l) => l.id === Number(id)); }

  function formulaText(tense) {
    if (Array.isArray(tense.formulas) && tense.formulas.length) {
      return tense.formulas.map((variant) => `${variant.label}: ${variant.formula}`).join(' · ');
    }
    return tense.formula;
  }

  function formulaPartsHTML(formula) {
    return formula.split(' + ').map((part, i) => {
      const cls = /V|been|be|am|is|are|have|has|had|will|do|does|did/i.test(part) ? 'is-verb' : /^S$/.test(part) ? 'is-subject' : '';
      return `${i ? '<span class="formula-plus">+</span>' : ''}<span class="formula-part ${cls}">${esc(part)}</span>`;
    }).join('');
  }

  function totalQuestions() {
    return TENSES.reduce((sum, t) => sum + t.questions.length, 0) + LEVELS.reduce((sum, l) => sum + l.exam.length, 0);
  }

  /* -------------------------------------------------------
     State
     ------------------------------------------------------- */

  function freshState() {
    return {
      lessons: {},
      exams: {},
      finalExam: null,
      verbs: {},
      favorites: [],
      achievements: [],
      totalAnswers: 0,
      correctAnswers: 0,
      sound: true
    };
  }

  function loadState() {
    const base = freshState();
    let saved = null;
    try {
      saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
    } catch (err) {
      saved = null;
    }
    if (!saved || typeof saved !== 'object') return base;
    const state = Object.assign(base, saved);
    state.lessons = saved.lessons && typeof saved.lessons === 'object' ? saved.lessons : {};
    state.exams = saved.exams && typeof saved.exams === 'object' ? saved.exams : {};
    state.verbs = saved.verbs && typeof saved.verbs === 'object' ? saved.verbs : {};
    state.favorites = Array.isArray(saved.favorites) ? saved.favorites : [];
    state.achievements = Array.isArray(saved.achievements) ? saved.achievements : [];
    // Older saves may contain XP/streak fields; remove them from the profile.
    ['xp', 'streak', 'lastStudyDate', 'dailyDate', 'dailyXP', 'history'].forEach((key) => { delete state[key]; });
    state.achievements = state.achievements.filter((id) => ACHIEVEMENTS.some((achievement) => achievement.id === id));
    return state;
  }

  let state = loadState();
  let route = { name: 'home' };
  let quiz = null;
  let trainerSetup = { set: 'top20', mode: 'cards' };
  let trainerSession = null;
  let dictFilter = { q: '', pattern: 'all', onlyFav: false, onlyHard: false };
  let tenseFilter = 'all';
  let expandedVerb = null;
  let activeModal = false;
  let audioCtx = null;
  let meowPlayers = null;
  let lastMeowIndex = -1;
  let meowPlayToken = 0;
  let meowErrorShown = false;
  let lastSoundOffToastAt = 0;

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      /* storage may be unavailable; the app still works in memory */
    }
  }

  function isLessonDone(id) {
    return Boolean(state.lessons[id] && state.lessons[id].completed);
  }

  function completedLessonCount() {
    return Object.values(state.lessons).filter((lesson) => lesson && lesson.completed).length;
  }

  function knownVerbCount() {
    return Object.values(state.verbs).filter((v) => v && v.status === 'known').length;
  }

  function learningVerbCount() {
    return Object.values(state.verbs).filter((v) => v && v.status === 'learning').length;
  }

  function levelProgress(level) {
    let scoreSum = 0;
    level.tenses.forEach((id) => {
      const entry = state.lessons[id];
      if (entry) scoreSum += Math.min(1, (entry.best || 0) / (entry.total || 6));
    });
    const exam = state.exams[level.id];
    if (exam) scoreSum += Math.min(1, (exam.best || 0) / (exam.total || 6));
    const pct = Math.round((scoreSum / 3) * 100);
    const lessonsDone = level.tenses.filter(isLessonDone).length;
    const examPassed = Boolean(exam && exam.passed);
    return {
      pct,
      lessonsDone,
      examPassed,
      done: lessonsDone === level.tenses.length && examPassed
    };
  }

  function levelNeedsExam(level) {
    if (!level) return false;
    const exam = state.exams[level.id];
    return level.tenses.every(isLessonDone) && !(exam && exam.passed);
  }

  function getNextStep() {
    for (const level of LEVELS) {
      for (const id of level.tenses) {
        if (!isLessonDone(id)) {
          const tense = tenseById(id);
          return {
            type: 'lesson',
            href: `#/lesson/${id}`,
            label: 'Продолжить обучение',
            text: `Следующий шаг · ${tense.title}`,
            level: level.id
          };
        }
      }
      if (!state.exams[level.id] || !state.exams[level.id].passed) {
        return {
          type: 'exam',
          href: `#/level/${level.id}`,
          label: 'Подготовиться к экзамену',
          text: `Следующий шаг · экзамен «${level.title}»`,
          level: level.id
        };
      }
    }
    if (!state.finalExam || !state.finalExam.passed) {
      return {
        type: 'final',
        href: '#/levels',
        label: 'Сдать финальный экзамен',
        text: 'Следующий шаг · экзамен Брусники',
        level: null
      };
    }
    return {
      type: 'trainer',
      href: '#/trainer',
      label: 'Продолжить тренировку',
      text: 'Все времена пройдены — закрепим глаголы?',
      level: null
    };
  }

  function recordAnswers(total, correct) {
    state.totalAnswers += total;
    state.correctAnswers += correct;
  }

  function markVerb(base, result, assessment) {
    const entry = state.verbs[base] || { status: null, seen: 0, correct: 0, wrong: 0, lastSeen: null };
    entry.seen = (entry.seen || 0) + 1;
    entry.lastSeen = todayKey();
    if (assessment === 'known') {
      entry.status = 'known';
    } else if (assessment === 'learning') {
      entry.status = 'learning';
    } else if (result === 'correct') {
      entry.correct = (entry.correct || 0) + 1;
      if (entry.correct >= 2) entry.status = 'known';
    } else if (result === 'wrong') {
      entry.wrong = (entry.wrong || 0) + 1;
      entry.status = 'learning';
    }
    state.verbs[base] = entry;
  }

  /* -------------------------------------------------------
     Sound & speech
     ------------------------------------------------------- */

  function ensureAudio() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }

  function tone(freq, duration, delay = 0, type = 'sine', volume = 0.045) {
    if (!state.sound) return;
    const ctx = ensureAudio();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + duration + 0.03);
  }

  function sfx(name) {
    if (!state.sound) return;
    if (name === 'correct') {
      tone(659, 0.12, 0, 'sine', 0.05);
      tone(880, 0.18, 0.09, 'sine', 0.045);
    } else if (name === 'wrong') {
      tone(196, 0.16, 0, 'triangle', 0.04);
      tone(147, 0.22, 0.12, 'triangle', 0.035);
    } else if (name === 'click') {
      tone(520, 0.04, 0, 'sine', 0.02);
    } else if (name === 'complete') {
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.22, i * 0.11, 'sine', 0.045));
    } else if (name === 'pop') {
      tone(740, 0.07, 0, 'sine', 0.03);
    }
  }

  function ensureMeowPlayers() {
    if (meowPlayers) return meowPlayers;
    if (typeof Audio === 'undefined') return [];
    meowPlayers = MEOW_SOURCES.map((src) => {
      const audio = new Audio(src);
      audio.preload = 'auto';
      audio.volume = 0.9;
      return audio;
    });
    return meowPlayers;
  }

  function stopMeows() {
    meowPlayToken += 1;
    if (!meowPlayers) return;
    meowPlayers.forEach((audio) => {
      audio.pause();
      audio.currentTime = 0;
    });
  }

  function playMeow(index = null, options = {}) {
    const token = ++meowPlayToken;
    if (!state.sound) {
      const now = Date.now();
      if (options.feedback && now - lastSoundOffToastAt > 2500) {
        lastSoundOffToastAt = now;
        toast('Звук выключен', 'Включи звук в шапке — и Брусника мяукнет.', '🔇');
      }
      return false;
    }
    const players = ensureMeowPlayers();
    if (!players.length) return false;

    let chosen = Number.isInteger(index) && players[index] ? index : -1;
    if (chosen < 0) {
      chosen = Math.floor(Math.random() * players.length);
      if (players.length > 1 && chosen === lastMeowIndex) chosen = (chosen + 1) % players.length;
    }
    lastMeowIndex = chosen;

    players.forEach((audio, i) => {
      if (i === chosen) return;
      audio.pause();
      audio.currentTime = 0;
    });

    const player = players[chosen];
    player.currentTime = 0;
    const started = player.play();
    if (started && typeof started.catch === 'function') {
      started.catch((err) => {
        // Pausing a previous meow intentionally aborts its play promise.
        if (token !== meowPlayToken || (err && err.name === 'AbortError')) return;
        if (options.feedback && !meowErrorShown) {
          meowErrorShown = true;
          toast('Не получилось включить', 'Проверь звук браузера и попробуй ещё раз.', '🔈');
          window.setTimeout(() => { meowErrorShown = false; }, 5000);
        }
      });
    }
    return true;
  }

  function pulseMeowButton(button) {
    if (!button) return;
    button.classList.remove('is-playing');
    void button.offsetWidth;
    button.classList.add('is-playing');
    window.setTimeout(() => button.classList.remove('is-playing'), 650);
  }

  function speak(text) {
    if (!state.sound || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.85;
      utterance.pitch = 1;
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      /* speech is a nice-to-have */
    }
  }

  function speakVerb(verb) {
    speak(`${verb.base}, ${verb.past}, ${verb.pp}`);
  }

  /* -------------------------------------------------------
     Chrome & routing
     ------------------------------------------------------- */

  function updateChrome() {
    const lessonsEl = $('#header-lessons');
    if (lessonsEl) lessonsEl.textContent = completedLessonCount();
    document.body.classList.toggle('sound-off', !state.sound);
    const soundBtn = $('#sound-toggle');
    if (soundBtn) {
      soundBtn.setAttribute('aria-label', state.sound ? 'Выключить звук' : 'Включить звук');
      soundBtn.setAttribute('title', state.sound ? 'Звук включён' : 'Звук выключен');
    }
  }

  function setActiveNav(name) {
    const activeName = name === 'level' ? 'levels' : name === 'lesson' ? 'tenses' : name;
    $$('[data-nav]').forEach((a) => {
      const active = a.dataset.nav === activeName;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function parseHash() {
    const raw = location.hash.replace(/^#\/?/, '').split('?')[0];
    const parts = raw.split('/').filter(Boolean);
    if (!parts.length) return { name: 'home' };
    if (parts[0] === 'level') return { name: 'level', id: Number(parts[1]) };
    if (parts[0] === 'lesson') return { name: 'lesson', id: parts[1] };
    if (['levels', 'tenses', 'dictionary', 'trainer', 'progress'].includes(parts[0])) return { name: parts[0] };
    return { name: 'home' };
  }

  function navigate(hash) {
    if (location.hash === hash) {
      render();
    } else {
      location.hash = hash;
    }
  }

  function closeOverlays() {
    if (quiz) {
      quiz = null;
      quizRoot.innerHTML = '';
      document.body.classList.remove('quiz-open');
    }
    closeModal();
  }

  function render() {
    route = parseHash();
    closeOverlays();
    document.body.classList.remove('nav-open');
    $('#menu-toggle')?.setAttribute('aria-expanded', 'false');
    setActiveNav(route.name);
    window.scrollTo({ top: 0, behavior: 'auto' });

    if (route.name === 'home') renderHome();
    else if (route.name === 'levels') renderLevels();
    else if (route.name === 'tenses') renderTenses();
    else if (route.name === 'level') renderLevelDetail(route.id);
    else if (route.name === 'lesson') renderLesson(route.id);
    else if (route.name === 'dictionary') renderDictionary();
    else if (route.name === 'trainer') renderTrainer();
    else if (route.name === 'progress') renderProgress();
    updateChrome();
  }

  window.addEventListener('hashchange', render);

  /* -------------------------------------------------------
     Shared view fragments
     ------------------------------------------------------- */

  function pageHead(eyebrow, title, text, cat = CAT_PORTRAIT, catClass = 'page-head-cat') {
    return `
      <header class="page-head">
        <div>
          <div class="eyebrow">${esc(eyebrow)}</div>
          <h1>${title}</h1>
          <p>${text}</p>
        </div>
        <img src="${cat}" alt="Брусника" class="${catClass}" data-cat>
      </header>`;
  }

  function levelCardHTML(level) {
    const progress = levelProgress(level);
    const status = progress.done ? 'Пройден' : progress.pct > 0 ? 'В процессе' : 'Не начат';
    const statusClass = progress.done ? 'done' : progress.pct > 0 ? 'active' : '';
    return `
      <a class="level-card" href="#/level/${level.id}" style="--accent:${level.accent}">
        <div class="level-index">${String(level.id).padStart(2, '0')}<small>${esc(level.cefr)}</small></div>
        <div class="level-main">
          <div class="level-topline">
            <span class="badge">${esc(level.subtitle)}</span>
            <span class="level-status ${statusClass}"><span class="dot"></span>${status}</span>
          </div>
          <h3>${esc(level.title)}</h3>
          <p class="level-desc">${esc(level.desc)}</p>
          <div class="tense-chips">${level.tenses.map((id) => `<span class="tense-chip">${esc(tenseById(id).title)}</span>`).join('')}</div>
          <div class="progress-line">
            <div class="progress-track"><div class="progress-fill" style="width:${progress.pct}%"></div></div>
            <span class="progress-num">${progress.pct}%</span>
          </div>
        </div>
        <img src="${CAT_FACE}" alt="" class="level-cat-face">
      </a>`;
  }

  function statTile(icon, value, label) {
    return `
      <div class="stat-tile">
        <div class="stat-ico">${icon}</div>
        <div><b>${value}</b><span>${label}</span></div>
      </div>`;
  }

  function catTipHTML(text) {
    return `
      <div class="cat-tip">
        <img src="${CAT_PORTRAIT}" alt="Брусника" data-cat>
        <div>
          <span class="tip-label">Брусника советует</span>
          <p>${esc(text)}</p>
        </div>
      </div>`;
  }

  function lessonStatusHTML(tense) {
    const entry = state.lessons[tense.id];
    if (!entry) return '<span class="badge badge-soft">Не пройден</span>';
    return `<span class="badge badge-green">${ICONS.check} ${entry.best}/${entry.total}</span>`;
  }

  /* -------------------------------------------------------
     Home
     ------------------------------------------------------- */

  function renderHome() {
    const next = getNextStep();
    const lessonCount = completedLessonCount();
    const known = knownVerbCount();
    const lessonPct = Math.min(100, Math.round((lessonCount / 12) * 100));
    const tip = CAT_TIPS[new Date().getDate() % CAT_TIPS.length];
    const nextTitle = next.type === 'lesson'
      ? `Следующая тема — ${next.text.replace('Следующий шаг · ', '')}`
      : next.type === 'exam'
        ? 'Следующий шаг — экзамен уровня'
        : next.type === 'final'
          ? 'Следующий шаг — финальный экзамен'
          : 'Продолжить тренировку';

    app.innerHTML = `
      <div class="home-shell">
        <section class="hero">
          <div class="hero-copy">
            <div class="eyebrow">Тренажёр английских времён</div>
            <h1>Английский <span class="hand">с рыжим</span> характером</h1>
            <p class="hero-lead">12 времён, <b>${VERBS.length} неправильных глаголов</b> и одна очень настойчивая кошка. Выбирай тему, занимайся в удобном темпе и возвращайся к сложным местам.</p>
            <div class="hero-actions">
              <a class="btn btn-lg" href="${next.href}">${esc(next.label)} ${ICONS.arrow}</a>
              <a class="btn btn-secondary btn-lg" href="#/trainer">${ICONS.cards} Тренажёр глаголов</a>
            </div>
            <div class="hero-meta">
              <span>${ICONS.check} 6 уровней</span>
              <span>${ICONS.check} 12 времён</span>
              <span>${ICONS.check} ${totalQuestions()} упражнений</span>
            </div>
            <div class="hero-meta" style="margin-top:12px;color:var(--orange-deep)">
              <span>${ICONS.sparkle} ${esc(next.text)}</span>
              <a class="hero-pick-link" href="#/tenses">Выбрать время ${ICONS.arrow}</a>
            </div>
          </div>
          <div class="hero-art">
            <div class="hero-blob"></div>
            <div class="hero-speech">Мяу! Начнём?</div>
            <div class="hero-portrait">
              <span class="portrait-tape" aria-hidden="true"></span>
              <div class="portrait-photo">
                <img src="${CAT_PORTRAIT}" alt="Рыжая кошка Брусника" data-cat>
              </div>
              <div class="portrait-name">Брусника <span>главная по временам</span></div>
            </div>
            <div class="float-card fc-one"><div class="mini-ico">⏳</div><div><b>12 времён</b><small>от Simple до Perfect</small></div></div>
            <div class="float-card fc-two"><div class="mini-ico">🐟</div><div><b>${VERBS.length} глаголов</b><small>V1 · V2 · V3</small></div></div>
            <div class="float-card fc-three"><div class="mini-ico">📚</div><div><b>6 уровней</b><small>от A1 до B2</small></div></div>
          </div>
        </section>

        <section class="stat-strip" aria-label="Твой прогресс">
          ${statTile('✅', `${lessonCount} / 12`, 'уроков пройдено')}
          ${statTile('🐟', known, 'глаголов выучено')}
          ${statTile('🕰️', '12', 'времён в программе')}
          ${statTile('📝', totalQuestions(), 'упражнений')}
        </section>

        <section class="dashboard-row">
          <div class="daily-panel panel">
            <div>
              <div class="eyebrow" style="font-size:10px">Продолжить</div>
              <h3>${esc(nextTitle)}</h3>
              <p>${esc(next.text)}. Занимайся в удобном темпе — прогресс сохраняется автоматически.</p>
              <div class="daily-tip"><img src="${CAT_FACE}" alt=""><span>${esc(tip)}</span></div>
            </div>
            <div class="goal-ring" style="--p:${lessonPct}" title="${lessonCount} из 12 уроков">
              <div class="goal-ring-inner"><b>${lessonCount}</b><span>из 12 уроков</span></div>
            </div>
          </div>

          <div class="quick-panel panel">
            <h3>Быстрое меню</h3>
            <div class="quick-links">
              <a class="quick-link" href="#/dictionary"><span class="ql-ico">📖</span> Словарь глаголов</a>
              <a class="quick-link" href="#/trainer"><span class="ql-ico">🃏</span> Карточки</a>
              <a class="quick-link" href="#/progress"><span class="ql-ico">📊</span> Мой прогресс</a>
              <button class="quick-link" type="button" data-cheatsheet><span class="ql-ico">🗂️</span> Шпаргалка</button>
              <a class="quick-link quick-link-wide" href="#/tenses"><span class="ql-ico">🕰️</span> Выбрать время</a>
              <button class="quick-link quick-link-wide quick-link-translation" type="button" data-start-translation><span class="ql-ico">✍️</span> Перевод предложений</button>
            </div>
            <button class="btn btn-secondary btn-block quick-cta" type="button" data-quick-quiz>${ICONS.sparkle} 5 вопросов на разминку</button>
          </div>
        </section>

        <section class="section">
          <div class="section-head">
            <div>
              <div class="eyebrow">Карта обучения</div>
              <h2>Шесть уровней — двенадцать времён</h2>
              <p>Иди по порядку или загляни в любимую тему. Брусника уже разложила всё по полочкам.</p>
            </div>
            <div class="section-head-links">
              <a class="section-link" href="#/tenses">Выбрать время ${ICONS.arrow}</a>
              <a class="section-link" href="#/levels">Все уровни ${ICONS.arrow}</a>
            </div>
          </div>
          <div class="level-grid">${LEVELS.map(levelCardHTML).join('')}</div>
        </section>

        <section class="section">
          <div class="section-head">
            <div>
              <div class="eyebrow">Что внутри</div>
              <h2>Всё для занятий</h2>
            </div>
          </div>
          <div class="feature-grid">
            <div class="feature-card"><div class="feature-ico">🧠</div><h3>12 времён</h3><p>Шесть уровней, формулы, примеры и разбор типичных ошибок.</p></div>
            <div class="feature-card"><div class="feature-ico">🎯</div><h3>Практика</h3><p>Выбор варианта, письмо и сборка предложений с проверкой и объяснениями.</p></div>
            <div class="feature-card"><div class="feature-ico">🐟</div><h3>Словарь и тренажёр</h3><p>${VERBS.length} неправильных глаголов, три режима тренировки и озвучка.</p></div>
          </div>
        </section>

        <section class="section cat-gallery-section">
          <div class="section-head">
            <div>
              <div class="eyebrow">Фотогалерея</div>
              <h2>Брусника в кадре</h2>
              <p>Настоящие фотографии Брусники — без фильтров и вырезания. Просто кошка, которая помогает учить времена.</p>
            </div>
            <button class="section-link" type="button" data-gallery-open>Все фото ${ICONS.arrow}</button>
          </div>
          <div class="cat-gallery-grid">
            ${CAT_PHOTOS.map((photo, index) => `
              <button class="cat-photo-card" type="button" data-photo-open="${index}" style="--pos:${photo.position}" aria-label="Открыть фото: ${esc(photo.caption)}">
                <img src="${photo.src}" alt="${esc(photo.alt)}" loading="${index === 0 ? 'eager' : 'lazy'}">
                <span class="cat-photo-caption"><b>${esc(photo.caption)}</b><small>${esc(photo.note)}</small></span>
              </button>`).join('')}
          </div>
          <div class="cat-voice">
            <div class="cat-voice-ico" aria-hidden="true">🔊</div>
            <div class="cat-voice-copy">
              <b>Голос Брусники</b>
              <span>Три настоящих мяу. Нажми — и услышишь.</span>
            </div>
            <div class="cat-voice-actions">
              <button class="meow-chip" type="button" data-meow="0" aria-label="Послушать первое мяуканье Брусники"><span aria-hidden="true">▶</span> Мяу 1</button>
              <button class="meow-chip" type="button" data-meow="1" aria-label="Послушать второе мяуканье Брусники"><span aria-hidden="true">▶</span> Мяу 2</button>
              <button class="meow-chip" type="button" data-meow="2" aria-label="Послушать третье мяуканье Брусники"><span aria-hidden="true">▶</span> Мяу 3</button>
            </div>
          </div>
        </section>

        <section class="cat-banner">
          <div>
            <div class="eyebrow" style="color:var(--apricot)">Шпаргалка</div>
            <h2>Все 12 времён на одном листе</h2>
            <p>Формулы, маркеры и примеры — можно открыть в любой момент.</p>
            <div class="banner-actions">
              <button class="btn" type="button" data-cheatsheet>${ICONS.book} Открыть шпаргалку</button>
              <a class="btn btn-ghost" href="#/progress">Мой прогресс ${ICONS.arrow}</a>
            </div>
          </div>
          <img src="${CAT_FACE}" alt="Брусника" data-cat>
        </section>
      </div>`;

    bindHome();
  }

  function bindHome() {
    $$('[data-cheatsheet]', app).forEach((btn) => btn.addEventListener('click', openCheatSheet));
    $('[data-quick-quiz]', app)?.addEventListener('click', startQuickQuiz);
    $$('[data-photo-open]', app).forEach((btn) => {
      btn.addEventListener('click', () => openPhotoViewer(Number(btn.dataset.photoOpen)));
    });
    $('[data-gallery-open]', app)?.addEventListener('click', () => openPhotoViewer(0));
    bindCatClicks(app);
  }

  /* -------------------------------------------------------
     Free tense picker
     ------------------------------------------------------- */

  function tenseFamily(tense) {
    const key = tense.id.split('-')[0];
    const families = {
      present: { label: 'Настоящее', cls: 'present' },
      past: { label: 'Прошедшее', cls: 'past' },
      future: { label: 'Будущее', cls: 'future' }
    };
    return families[key] || { label: 'Время', cls: 'present' };
  }

  function filteredTenses() {
    if (tenseFilter === 'all') return TENSES;
    return TENSES.filter((tense) => tense.id.startsWith(`${tenseFilter}-`));
  }

  function tenseFilterPill(key, label, count) {
    return `
      <button class="tense-filter-pill ${tenseFilter === key ? 'is-on' : ''}" type="button" data-tense-filter="${key}" aria-pressed="${tenseFilter === key}">
        ${esc(label)} <span>${count}</span>
      </button>`;
  }

  function tenseCardHTML(tense) {
    const level = levelById(tense.level);
    const family = tenseFamily(tense);
    const entry = state.lessons[tense.id];
    const done = Boolean(entry && entry.completed);
    const stars = done ? starsFor(entry.best, entry.total) : 0;
    const pct = done ? Math.round((entry.best / entry.total) * 100) : 0;
    return `
      <article class="tense-card panel" style="--accent:${level.accent}">
        <div class="tense-card-top">
          <span class="badge badge-soft">Уровень ${level.id} · ${esc(level.cefr)}</span>
          <span class="tense-family ${family.cls}">${family.label}</span>
        </div>
        <h3>${esc(tense.title)}</h3>
        <p class="tense-card-ru">${esc(tense.ru)}</p>
        <p class="tense-card-tagline">${esc(tense.tagline)}</p>
        <div class="tense-formula-mini">${Array.isArray(tense.formulas) && tense.formulas.length ? tense.formulas.map((variant) => `<span class="tense-formula-line"><b>${esc(variant.label)}</b> ${esc(variant.formula)}</span>`).join('') : esc(tense.formula)}</div>
        <p class="tense-card-desc">${esc(tense.uses[0].text)}</p>
        <div class="tense-markers">${tense.markers.slice(0, 3).map((m) => `<span>${esc(m)}</span>`).join('')}</div>
        <div class="tense-card-progress">
          <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
          <span class="progress-num">${done ? `${entry.best}/${entry.total}` : '—'}</span>
        </div>
        <div class="tense-card-bottom">
          <div class="tense-card-stars">
            ${starsHTML(stars)}
            <span>${done ? 'Пройдено' : 'Не начато'}</span>
          </div>
          <div class="tense-card-actions">
            <a class="btn btn-secondary btn-sm" href="#/lesson/${tense.id}">Теория</a>
            <button class="btn btn-sm" type="button" data-tense-practice="${tense.id}">Практика</button>
          </div>
        </div>
        <img src="${CAT_FACE}" alt="" class="tense-card-cat">
      </article>`;
  }

  function emptyTenseHTML() {
    return `
      <div class="tense-empty panel">
        <img src="${CAT_FACE}" alt="Брусника" data-cat>
        <h3>В этой группе пока пусто</h3>
        <p>Брусника проверила все полки — выбери другую группу времён.</p>
      </div>`;
  }

  function renderTenses() {
    const learned = TENSES.filter((tense) => isLessonDone(tense.id)).length;
    const counts = { all: TENSES.length, present: 0, past: 0, future: 0 };
    TENSES.forEach((tense) => { counts[tense.id.split('-')[0]] += 1; });
    const exerciseCount = TENSES.reduce((sum, tense) => sum + tense.questions.length, 0);
    const list = filteredTenses();

    app.innerHTML = `
      <div class="page-shell">
        ${pageHead(
          'Свободный выбор',
          'Выбери время.<br>Остальное — практика.',
          'Не обязательно идти по уровням. Открой любое из 12 времён, посмотри теорию и сразу проверь себя. Брусника одобряет любой порядок.',
          CAT_PORTRAIT
        )}

        <div class="dict-stats">
          <div class="dict-stat">🕰️ <b>${learned}</b> из 12 времён</div>
          <div class="dict-stat">📚 <b>${TENSES.length}</b> тем в программе</div>
          <div class="dict-stat">🎯 <b>${exerciseCount}</b> ${plural(exerciseCount, ['упражнение', 'упражнения', 'упражнений'])} в уроках</div>
        </div>

        <section class="tense-toolbar panel">
          <div class="tense-filter-pills" role="group" aria-label="Фильтр по времени">
            ${tenseFilterPill('all', 'Все времена', counts.all)}
            ${tenseFilterPill('present', 'Настоящее', counts.present)}
            ${tenseFilterPill('past', 'Прошедшее', counts.past)}
            ${tenseFilterPill('future', 'Будущее', counts.future)}
          </div>
          <div class="tense-tools">
            <button class="btn btn-secondary btn-sm" type="button" data-start-translation>✍️ Перевод</button>
            <button class="btn btn-secondary btn-sm" type="button" data-random-tense>🎲 Случайное время</button>
            <button class="btn btn-ghost btn-sm" type="button" data-cheatsheet>${ICONS.book} Шпаргалка</button>
          </div>
        </section>

        <section class="tense-grid" id="tense-grid">
          ${list.length ? list.map(tenseCardHTML).join('') : emptyTenseHTML()}
        </section>

        ${catTipHTML('Хочешь учить по порядку — иди по уровням. Хочешь закрыть конкретную тему — выбирай время здесь. Оба пути ведут к кошке.')}
      </div>`;

    bindTenses();
  }

  function bindTenses() {
    $$('[data-tense-filter]', app).forEach((btn) => {
      btn.addEventListener('click', () => {
        tenseFilter = btn.dataset.tenseFilter;
        updateTenseGrid();
        sfx('click');
      });
    });
    $('[data-random-tense]', app)?.addEventListener('click', () => {
      const pool = filteredTenses();
      const tense = pool[Math.floor(Math.random() * pool.length)];
      if (!tense) return;
      toast('Брусника выбрала', `${tense.title} · уровень ${tense.level}`, '🎲');
      navigate(`#/lesson/${tense.id}`);
    });
    $$('[data-cheatsheet]', app).forEach((btn) => btn.addEventListener('click', openCheatSheet));
    bindTenseCards();
    bindCatClicks(app);
  }

  function bindTenseCards() {
    $$('[data-tense-practice]', app).forEach((btn) => {
      btn.addEventListener('click', () => {
        const tense = tenseById(btn.dataset.tensePractice);
        if (!tense) return;
        startQuiz(tense.questions, { type: 'lesson', lessonId: tense.id, levelId: tense.level, title: tense.title });
      });
    });
  }

  function updateTenseGrid() {
    const grid = $('#tense-grid', app);
    if (!grid) return;
    const list = filteredTenses();
    grid.innerHTML = list.length ? list.map(tenseCardHTML).join('') : emptyTenseHTML();
    $$('[data-tense-filter]', app).forEach((btn) => {
      const active = btn.dataset.tenseFilter === tenseFilter;
      btn.classList.toggle('is-on', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    bindTenseCards();
    bindCatClicks(grid);
  }

  /* -------------------------------------------------------
     Levels overview
     ------------------------------------------------------- */

  function renderLevels() {
    const allQuestions = totalQuestions();
    const finalEntry = state.finalExam;
    const allLessonsDone = TENSES.every((t) => isLessonDone(t.id));
    const finalBest = finalEntry ? `${finalEntry.best}/${finalEntry.total}` : '—';

    app.innerHTML = `
      <div class="page-shell">
        ${pageHead(
          'Карта обучения',
          'Шесть уровней.<br>Двенадцать времён.',
          'От «я делаю это каждое утро» до «к июню я буду учить английский уже пять лет». Каждый уровень — два времени, теория, практика и экзамен.',
          CAT_PORTRAIT
        )}

        <div class="dict-stats">
          <div class="dict-stat"><span class="dot"></span><b>${completedLessonCount()}</b> из 12 уроков</div>
          <div class="dict-stat">🕰️ <b>12</b> времён</div>
          <div class="dict-stat">📝 <b>${allQuestions}</b> упражнений</div>
        </div>

        <section class="time-choice-cta panel">
          <div class="time-choice-ico">🕰️</div>
          <div>
            <b>Не хочешь идти по порядку?</b>
            <span>Выбери любое из 12 времён — теория и практика уже готовы.</span>
          </div>
          <a class="btn btn-secondary" href="#/tenses">Выбрать время ${ICONS.arrow}</a>
        </section>

        <section class="levels-list">
          ${LEVELS.map((level) => {
            const progress = levelProgress(level);
            const status = progress.done ? 'Пройден' : progress.pct > 0 ? 'В процессе' : 'Не начат';
            const statusClass = progress.done ? 'done' : progress.pct > 0 ? 'active' : '';
            return `
              <a class="level-row panel" href="#/level/${level.id}" style="--accent:${level.accent}">
                <div class="level-index">${String(level.id).padStart(2, '0')}<small>${esc(level.cefr)}</small></div>
                <div>
                  <div class="level-topline">
                    <span class="badge">${esc(level.subtitle)}</span>
                    <span class="level-status ${statusClass}"><span class="dot"></span>${status}</span>
                  </div>
                  <h2>${esc(level.title)}</h2>
                  <p class="level-row-desc">${esc(level.desc)}</p>
                  <div class="tense-chips">${level.tenses.map((id) => `<span class="tense-chip">${esc(tenseById(id).title)}</span>`).join('')}</div>
                </div>
                <div class="level-row-side">
                  <div class="progress-line">
                    <div class="progress-track"><div class="progress-fill" style="width:${progress.pct}%"></div></div>
                    <span class="progress-num">${progress.pct}%</span>
                  </div>
                  <div style="margin-top:8px;color:var(--muted);font-size:10.5px;font-weight:800">${progress.lessonsDone}/2 урока · ${progress.examPassed ? 'экзамен сдан' : 'экзамен впереди'}</div>
                </div>
                <img src="${CAT_FACE}" alt="" class="level-row-cat">
              </a>`;
          }).join('')}
        </section>

        <section class="exam-card panel" style="margin-top:22px">
          <div class="exam-ico">🎓</div>
          <div>
            <h3>Экзамен Брусники</h3>
            <p>12 вопросов по всем временам. Нужно 80% для сдачи. ${allLessonsDone ? 'Все уроки позади — можно пробовать!' : 'Сначала пройди все 12 уроков.'}</p>
            <div class="exam-best">Лучший результат: ${esc(finalBest)} · ${finalEntry && finalEntry.passed ? 'сдан' : 'ещё не сдан'}</div>
          </div>
          <div class="exam-action">
            <button class="btn" type="button" data-final-exam ${allLessonsDone ? '' : 'disabled'}>${ICONS.trophy} Финальный экзамен</button>
          </div>
        </section>

        ${catTipHTML('Не спеши проходить всё за один вечер. Один уровень за раз — и кошка не успеет заскучать.')}
      </div>`;

    $('[data-final-exam]', app)?.addEventListener('click', () => startFinalExam());
    bindCatClicks(app);
  }

  /* -------------------------------------------------------
     Level detail
     ------------------------------------------------------- */

  function renderLevelDetail(id) {
    const level = levelById(id);
    if (!level) {
      navigate('#/levels');
      return;
    }
    const progress = levelProgress(level);
    const exam = state.exams[level.id];
    const bothDone = level.tenses.every(isLessonDone);
    const status = progress.done ? 'Пройден' : progress.pct > 0 ? 'В процессе' : 'Не начат';

    const lessons = level.tenses.map((tid) => {
      const tense = tenseById(tid);
      const entry = state.lessons[tid];
      const stars = entry ? starsFor(entry.best, entry.total) : 0;
      return `
        <article class="lesson-card panel">
          <div class="lesson-top">
            <span class="lesson-num">УРОК ${String(level.tenses.indexOf(tid) + 1).padStart(2, '0')}</span>
            ${lessonStatusHTML(tense)}
          </div>
          <h3>${esc(tense.title)}</h3>
          <p class="lesson-ru">${esc(tense.ru)}</p>
          <p class="lesson-desc">${esc(tense.intro)}</p>
          <div class="lesson-bottom">
            <div>
              <div class="lesson-stars" aria-label="${stars} из 3 звёзд">${[1, 2, 3].map((n) => `<span class="${n <= stars ? 'on' : ''}">★</span>`).join('')}</div>
              <div style="color:var(--muted);font-size:10.5px;font-weight:800;margin-top:4px">${entry ? `Лучший результат: ${entry.best}/${entry.total}` : 'Теория + 6 упражнений'}</div>
            </div>
            <div style="display:flex;gap:7px;flex-wrap:wrap;justify-content:flex-end">
              <a class="btn btn-secondary btn-sm" href="#/lesson/${tense.id}">Теория</a>
              <button class="btn btn-sm" type="button" data-practice="${tense.id}">Практика</button>
            </div>
          </div>
          <img src="${CAT_FACE}" alt="" class="lesson-cat">
        </article>`;
    }).join('');

    app.innerHTML = `
      <div class="page-shell">
        <div class="breadcrumb"><a href="#/levels">Уровни</a><span class="sep">/</span><span>Уровень ${level.id}</span></div>
        <section class="level-hero panel" style="border-top:5px solid ${level.accent}">
          <div>
            <div class="level-topline">
              <span class="badge">${esc(level.cefr)}</span>
              <span class="level-status ${progress.done ? 'done' : progress.pct > 0 ? 'active' : ''}"><span class="dot"></span>${status}</span>
            </div>
            <h1>${esc(level.title)}</h1>
            <p>${esc(level.desc)}</p>
            <div class="level-meta-row">
              ${level.tenses.map((tid) => `<span class="tense-chip">${esc(tenseById(tid).title)}</span>`).join('')}
            </div>
            <div class="hero-progress">
              <div class="progress-line">
                <div class="progress-track"><div class="progress-fill" style="width:${progress.pct}%"></div></div>
                <span class="progress-num">${progress.pct}%</span>
              </div>
              <div style="display:flex;justify-content:space-between;color:var(--muted);font-size:10.5px;font-weight:800;margin-top:6px">
                <span>${progress.lessonsDone}/2 урока</span>
                <span>${progress.examPassed ? 'экзамен сдан' : 'экзамен не сдан'}</span>
              </div>
            </div>
          </div>
          <img class="level-hero-cat" src="${CAT_PORTRAIT}" alt="Брусника" data-cat>
        </section>

        <div class="section-head" style="margin-top:28px">
          <div><div class="eyebrow">Программа уровня</div><h2>Два времени — и экзамен</h2></div>
          <button class="section-link" type="button" data-cheatsheet>${ICONS.book} Шпаргалка</button>
        </div>
        <section class="lesson-list">${lessons}</section>

        <section class="exam-card panel">
          <div class="exam-ico">🎓</div>
          <div>
            <h3>Экзамен уровня «${esc(level.title)}»</h3>
            <p>6 вопросов по обоим временам. Для зачёта нужно 70%. ${bothDone ? 'Оба урока пройдены — вперёд!' : 'Сначала пройди оба урока уровня.'}</p>
            <div class="exam-best">${exam ? `Лучший результат: ${exam.best}/${exam.total} · ${exam.passed ? 'сдан' : 'не сдан'}` : 'Ты пока не пробовал'}</div>
          </div>
          <div class="exam-action">
            <button class="btn" type="button" data-exam="${level.id}" ${bothDone ? '' : 'disabled'}>${ICONS.trophy} ${exam && exam.passed ? 'Пересдать' : 'Сдать экзамен'}</button>
          </div>
        </section>
      </div>`;

    $$('[data-practice]', app).forEach((btn) => {
      btn.addEventListener('click', () => {
        const tense = tenseById(btn.dataset.practice);
        startQuiz(tense.questions, { type: 'lesson', lessonId: tense.id, levelId: tense.level, title: tense.title });
      });
    });
    $('[data-exam]', app)?.addEventListener('click', () => startExam(level));
    $$('[data-cheatsheet]', app).forEach((btn) => btn.addEventListener('click', openCheatSheet));
    bindCatClicks(app);
  }

  /* -------------------------------------------------------
     Lesson / theory
     ------------------------------------------------------- */

  function renderLesson(id) {
    const tense = tenseById(id);
    if (!tense) {
      navigate('#/levels');
      return;
    }
    const level = levelById(tense.level);
    const entry = state.lessons[tense.id];
    const stars = entry ? starsFor(entry.best, entry.total) : 0;
    const nextTense = getNextTense(tense);
    const lessonExamPending = levelNeedsExam(level);
    app.innerHTML = `
      <div class="lesson-shell">
        <div class="breadcrumb">
          <a href="#/levels">Уровни</a><span class="sep">/</span>
          <a href="#/level/${level.id}">${esc(level.title)}</a><span class="sep">/</span>
          <span>${esc(tense.title)}</span>
        </div>

        <header class="lesson-head">
          <div class="level-topline">
            <span class="badge">Уровень ${level.id} · ${esc(level.cefr)}</span>
            <span class="badge badge-soft">${esc(level.subtitle)}</span>
            ${entry ? `<span class="badge badge-green">${ICONS.check} ${entry.best}/${entry.total}</span>` : ''}
          </div>
          <h1>${esc(tense.title)}</h1>
          <div class="lesson-tagline">${esc(tense.ru)} · ${esc(tense.tagline)}</div>
          <div class="lesson-actions">
            <button class="btn btn-lg" type="button" data-start-practice>${ICONS.sparkle} ${entry ? 'Повторить практику' : 'Перейти к практике'}</button>
            <button class="btn btn-secondary" type="button" data-cheatsheet>${ICONS.book} Шпаргалка</button>
          </div>
        </header>

        <section class="formula-panel">
          <div class="formula-label">${Array.isArray(tense.formulas) && tense.formulas.length > 1 ? 'Формулы' : 'Формула'}</div>
          ${Array.isArray(tense.formulas) && tense.formulas.length ? `
            <div class="formula-stack">
              ${tense.formulas.map((variant, index) => `
                <div class="formula-variant">
                  <span class="formula-variant-label">${esc(variant.label)}</span>
                  <div class="formula">${formulaPartsHTML(variant.formula)}</div>
                </div>
                ${index < tense.formulas.length - 1 ? '<div class="formula-or">или</div>' : ''}
              `).join('')}
            </div>` : `<div class="formula">${formulaPartsHTML(tense.formula)}</div>`}
          <div class="formula-note">${esc(tense.formulaNote)}</div>
          <img src="${CAT_FACE}" alt="" class="formula-cat">
        </section>

        <section class="theory-section">
          <h2>Когда используем</h2>
          <div class="uses-grid">
            ${tense.uses.map((use) => `
              <article class="use-card">
                <h3>${esc(use.title)}</h3>
                <p>${esc(use.text)}</p>
                <span class="use-example">${esc(use.en)}</span>
                ${use.ru ? `<span class="use-translation">${esc(use.ru)}</span>` : ''}
              </article>`).join('')}
          </div>
        </section>

        <section class="theory-section">
          <h2>Три формы предложения</h2>
          <div class="example-table">
            ${tense.examples.map((ex) => `
              <div class="example-row">
                <div class="example-sign">${esc(ex.sign)}</div>
                <div class="example-en">${esc(ex.en)}</div>
                <div class="example-ru">${esc(ex.ru)}</div>
              </div>`).join('')}
          </div>
        </section>

        <section class="theory-section">
          <h2>Слова-маркеры</h2>
          <div class="marker-cloud">${tense.markers.map((m) => `<span class="marker">${esc(m)}</span>`).join('')}</div>
        </section>

        <section class="theory-section">
          <h2>Брусника предупреждает</h2>
          <div class="mistakes-grid">
            ${tense.mistakes.map((m) => `
              <article class="mistake-card">
                <div class="mistake-side wrong"><span class="mistake-label">Так не говорим</span><span class="mistake-text">${esc(m.wrong)}</span></div>
                <div class="mistake-side right"><span class="mistake-label">А вот так — да</span><span class="mistake-text">${esc(m.right)}</span>${m.ru ? `<span class="mistake-translation">${esc(m.ru)}</span>` : ''}</div>
                <div class="mistake-why"><b>Почему:</b> ${esc(m.why)}</div>
              </article>`).join('')}
          </div>
        </section>

        ${catTipHTML(tense.tip)}

        <div class="sticky-cta">
          <div class="sticky-copy">
            <b>${entry ? `Урок пройден: ${entry.best}/${entry.total}` : 'Проверь себя на практике'}</b>
            <span>${entry ? 'Можно улучшить результат.' : '6 упражнений с проверкой и объяснениями.'}</span>
          </div>
          <div class="stars-mini" aria-label="${stars} из 3 звёзд">${[1, 2, 3].map((n) => `<span class="${n <= stars ? 'on' : ''}">★</span>`).join('')}</div>
          <button class="btn" type="button" data-start-practice>${entry ? 'Повторить' : 'Начать практику'} ${ICONS.arrow}</button>
        </div>

        <div class="lesson-bottom-nav">
          <a class="btn btn-secondary" href="#/level/${level.id}">${ICONS.back} К уровню</a>
          ${lessonExamPending
            ? `<button class="btn btn-dark" type="button" data-start-level-exam="${level.id}">${ICONS.trophy} Сдать экзамен уровня ${ICONS.arrow}</button>`
            : nextTense ? `
            <div class="nav-next">
              <div style="text-align:right">
                <small>Следующий урок</small>
                <b>${esc(nextTense.title)}</b>
              </div>
              <a class="btn" href="#/lesson/${nextTense.id}">${ICONS.arrow}</a>
            </div>` : `<a class="btn" href="#/levels">Все уровни ${ICONS.arrow}</a>`}
        </div>
      </div>`;

    $$('[data-start-practice]', app).forEach((btn) => {
      btn.addEventListener('click', () => {
        startQuiz(tense.questions, { type: 'lesson', lessonId: tense.id, levelId: tense.level, title: tense.title });
      });
    });
    $('[data-start-level-exam]', app)?.addEventListener('click', () => startExam(level));
    $$('[data-cheatsheet]', app).forEach((btn) => btn.addEventListener('click', openCheatSheet));
    bindCatClicks(app);
  }

  function getNextTense(tense) {
    const index = TENSES.findIndex((t) => t.id === tense.id);
    return index >= 0 && index < TENSES.length - 1 ? TENSES[index + 1] : null;
  }

  function getAdjacentTenseForLevel(tense) {
    const level = levelById(tense.level);
    const idx = level.tenses.indexOf(tense.id);
    return idx >= 0 && idx < level.tenses.length - 1 ? tenseById(level.tenses[idx + 1]) : null;
  }

  /* -------------------------------------------------------
     Quiz engine (lessons, exams, quick mix, final)
     ------------------------------------------------------- */

  const CORRECT_CAT = [
    'МЯУМЯУМЯУМЯУ', 'УРРРРРРРР', 'МУР-МУР-МУР', 'Мур! Точно!', 'В яблочко!',
    'Брусника гордится!', 'Мяу! Так держать!', 'Идеально, как усы!', 'ПУРРРР-МЯУ!', 'Идеальные формы!'
  ];
  const WRONG_CAT = [
    'Мяу… здесь другая форма.', 'УРРРР? Почти!', 'МУР-МУР. Попробуем ещё.',
    'Не расстраивайся, попробуем ещё.', 'Сейчас разложим по полочкам.',
    'ПРРРР… Не сдаёмся.', 'Мяу! Ещё разок.', 'Ничего, повторим.'
  ];

  function startQuiz(questions, opts = {}) {
    if (!questions || !questions.length) return;
    const prepared = questions.map((question) => {
      const copy = Object.assign({}, question);
      if (question.type === 'choice') copy._options = shuffle(question.options.slice());
      if (question.type === 'order') copy._tokens = shuffle(question.tokens.map((text, i) => ({ text, id: `${i}-${text}` })));
      return copy;
    });
    quiz = {
      questions: prepared,
      index: 0,
      results: [],
      answered: false,
      userAnswer: '',
      picked: [],
      opts,
      correct: 0,
      earned: 0,
      showHint: false
    };
    document.body.classList.add('quiz-open');
    document.body.classList.remove('nav-open');
    const confettiRoot = $('#confetti-root');
    if (confettiRoot) confettiRoot.innerHTML = '';
    renderQuiz();
  }

  function startQuickQuiz() {
    const pool = TENSES.flatMap((t) => t.questions);
    startQuiz(sample(pool, 5), { type: 'quick', title: 'Разминка с Брусникой' });
  }

  function startExam(level) {
    startQuiz(level.exam, { type: 'exam', levelId: level.id, title: `Экзамен · ${level.title}` });
  }

  function startFinalExam() {
    const pool = TENSES.map((t) => sample(t.questions, 1)[0]);
    startQuiz(shuffle(pool), { type: 'final', title: 'Экзамен Брусники' });
  }

  function startTranslationSession() {
    const tasks = sample(TRANSLATION_TASKS, 10).map((task) => {
      const tense = tenseById(task.tenseId);
      return {
        type: 'input',
        prompt: task.ru,
        ru: '',
        answers: task.answers,
        tenseId: task.tenseId,
        explanation: tense.tagline
      };
    });
    startQuiz(tasks, { type: 'translation', title: 'Перевод на английский' });
  }

  function currentQuestion() {
    return quiz ? quiz.questions[quiz.index] : null;
  }

  function questionTypeLabel(type) {
    if (type === 'choice') return 'Выбери правильный вариант';
    if (type === 'input') return 'Напиши правильную форму';
    return 'Собери предложение';
  }

  function displayCorrectAnswer(question) {
    if (question.type === 'choice') return question.answer;
    if (question.type === 'input') return question.answers[0];
    return question.answer;
  }

  function renderQuiz() {
    if (!quiz) return;
    if (quiz.index >= quiz.questions.length) {
      finishQuiz();
      return;
    }
    const q = currentQuestion();
    const total = quiz.questions.length;
    const progress = Math.round(((quiz.index + (quiz.answered ? 1 : 0)) / total) * 100);
    const lastResult = quiz.results[quiz.results.length - 1];
    let bubbleText;
    if (quiz.opts.type === 'translation') {
      bubbleText = quiz.answered
        ? (lastResult && lastResult.correct
          ? pickRandom(['Мур! Время раскрыто.', 'МЯУМЯУ! Время раскрыто.', 'УРРРР! Время раскрыто.'])
          : pickRandom(['Почти! Смотри, какое это время.', 'УРРРР? Смотри, какое это время.', 'МУР-МУР. Время раскрыто.']))
        : pickRandom(CAT_TRANSLATE_IDLE);
    } else {
      bubbleText = quiz.answered
        ? (lastResult && lastResult.correct ? CORRECT_CAT[quiz.results.length % CORRECT_CAT.length] : WRONG_CAT[quiz.results.length % WRONG_CAT.length])
        : pickRandom(CAT_IDLE);
    }
    const bubbleClass = quiz.answered ? (lastResult && lastResult.correct ? 'good' : 'bad') : '';
    const typeLabel = quiz.opts.type === 'translation' ? (quiz.answered ? 'Время раскрыто' : 'Время скрыто') : questionTypeLabel(q.type);

    let body = '';
    if (q.type === 'choice') {
      body = `
        <div class="options">
          ${q._options.map((option, i) => {
            let cls = '';
            if (quiz.answered) {
              if (option === q.answer) cls = 'is-correct';
              else if (option === quiz.userAnswer) cls = 'is-wrong';
              else cls = 'is-muted';
            }
            return `<button class="option ${cls}" type="button" data-option="${esc(option)}" ${quiz.answered ? 'disabled' : ''}>
              <span class="option-letter">${String.fromCharCode(65 + i)}</span>
              <span>${esc(option)}</span>
            </button>`;
          }).join('')}
        </div>`;
    } else if (q.type === 'input') {
      body = `
        <div class="answer-row">
          <input class="answer-input ${quiz.answered ? (lastResult.correct ? 'is-correct' : 'is-wrong') : ''}" id="answer-input" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${quiz.opts.type === 'translation' ? 'Напиши перевод на английский…' : 'Напиши ответ по-английски…'}" value="${esc(quiz.userAnswer)}" ${quiz.answered ? 'disabled' : ''}>
          ${!quiz.answered ? `<button class="btn" type="button" data-check-input>Проверить</button>` : ''}
        </div>
        <div class="input-error" id="input-error" role="alert" hidden></div>
        <div class="q-hint-line">
          ${q.hint ? `<button class="hint-btn" type="button" data-hint>${quiz.showHint ? 'Скрыть подсказку' : 'Нужна подсказка?'}</button>` : ''}
          ${quiz.showHint && q.hint ? `<span>${esc(q.hint)}</span>` : ''}
        </div>`;
    } else {
      body = `
        <div class="order-answer" id="order-answer"></div>
        <div class="token-bank" id="token-bank">
          ${q._tokens.map((token) => {
            const picked = quiz.picked.includes(token.id);
            return `<button class="token ${picked ? 'used' : ''}" type="button" data-token="${token.id}" ${quiz.answered ? 'disabled' : ''}>${esc(token.text)}</button>`;
          }).join('')}
        </div>
        ${!quiz.answered ? `<div class="q-hint-line"><span>Нажимай на слова, чтобы собрать предложение. Нажми на слово в ответе, чтобы убрать его.</span></div>` : ''}`;
    }

    let feedback = '';
    if (quiz.answered && lastResult) {
      if (quiz.opts.type === 'translation') {
        const tense = tenseById(lastResult.q.tenseId);
        feedback = `
          <div class="feedback translation-feedback ${lastResult.correct ? '' : 'bad'}">
            <div class="feedback-head"><span>${lastResult.correct ? 'Верно!' : 'Почти!'}</span></div>
            <div class="translation-reveal">
              <span class="translation-reveal-label">Это было</span>
              <b>${esc(tense.title)}</b>
              <small>${esc(tense.ru)} · ${esc(formulaText(tense))}</small>
            </div>
            ${lastResult.correct
              ? `<div class="correct-answer">Твой перевод: ${esc(lastResult.userAnswer || '—')}</div>`
              : `<div class="wrong-answer">Твой перевод: ${esc(lastResult.userAnswer || '—')}</div><div class="correct-answer">Вариант: ${esc(displayCorrectAnswer(lastResult.q))}</div>`}
            ${lastResult.overridden ? `<div class="translation-override-note">Засчитано как верный вариант перевода.</div>` : ''}
            ${!lastResult.correct ? `
              <div class="translation-override">
                <span>Перевод верный по смыслу?</span>
                <button class="btn btn-secondary btn-sm" type="button" data-translation-accept>${ICONS.check} Засчитать</button>
              </div>` : ''}
            <p>${esc(lastResult.q.explanation)}</p>
          </div>`;
      } else {
        feedback = `
          <div class="feedback ${lastResult.correct ? '' : 'bad'}">
            <div class="feedback-head"><span>${lastResult.correct ? 'Верно!' : 'Почти!'}</span></div>
            ${lastResult.correct ? '' : `<div class="wrong-answer">Твой ответ: ${esc(lastResult.userAnswer || '—')}</div>`}
            ${lastResult.correct ? '' : `<div class="correct-answer">Правильно: ${esc(displayCorrectAnswer(lastResult.q))}</div>`}
            <p>${esc(lastResult.q.explanation)}</p>
          </div>`;
      }
    }

    quizRoot.innerHTML = `
      <div class="quiz-screen">
        <div class="quiz-top">
          <button class="quiz-close" type="button" data-quiz-close aria-label="Закрыть тренировку">${ICONS.close}</button>
          <div class="quiz-progress-track"><div class="quiz-progress-fill" style="width:${progress}%"></div></div>
          <div class="quiz-counter">${quiz.index + 1} / ${total}</div>
          <div class="quiz-xp">${quiz.opts.type === 'lesson' ? 'Практика' : quiz.opts.type === 'exam' ? 'Экзамен' : quiz.opts.type === 'final' ? 'Финал' : quiz.opts.type === 'translation' ? 'Перевод' : 'Разминка'}</div>
        </div>
        <div class="quiz-body">
          <div class="quiz-cat-col">
            <img src="${CAT_SOFT}" alt="Брусника" data-cat>
            <div class="quiz-bubble ${bubbleClass}">${esc(bubbleText)}</div>
          </div>
          <div class="question-card panel">
            <div class="q-kicker">
              <span>${esc(quiz.opts.title || 'Практика')}</span>
              <span class="q-type">${typeLabel}</span>
            </div>
            <h2 class="q-prompt ${quiz.opts.type === 'translation' ? 'q-prompt-translation' : ''}">${quiz.opts.type === 'translation' ? `«${esc(q.prompt)}»` : formatPrompt(q.prompt)}</h2>
            ${q.ru ? `<p class="q-ru">${esc(q.ru)}</p>` : ''}
            ${quiz.opts.type === 'translation' && !quiz.answered ? `<p class="translation-note">Время не указано. Переведи смысл и грамматическую конструкцию — варианты могут отличаться.</p>` : ''}
            ${body}
            ${feedback}
            <div class="quiz-actions">
              ${quiz.answered
                ? `<button class="btn btn-lg" type="button" data-next>${quiz.index + 1 >= total ? 'К результатам' : 'Дальше'} ${ICONS.arrow}</button>`
                : q.type === 'order' ? `<button class="btn btn-lg" type="button" data-check>Проверить</button>` : ''}
            </div>
          </div>
        </div>
      </div>`;

    bindQuiz();
    if (q.type === 'input' && !quiz.answered) {
      const input = $('#answer-input', quizRoot);
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }
    if (q.type === 'order') updateOrderUI();
    if (quiz.answered) {
      window.setTimeout(() => {
        $('.feedback', quizRoot)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }, 80);
    }
  }

  function formatPrompt(prompt) {
    return esc(prompt).replace(/___/g, '<span class="gap">___</span>');
  }

  function bindQuiz() {
    $('[data-quiz-close]', quizRoot)?.addEventListener('click', () => closeQuiz());
    $$('[data-option]', quizRoot).forEach((btn) => {
      btn.addEventListener('click', () => submitChoice(btn.dataset.option, btn));
    });
    $('[data-check-input]', quizRoot)?.addEventListener('click', checkInputAnswer);
    $('[data-translation-accept]', quizRoot)?.addEventListener('click', acceptTranslationAnswer);
    $('[data-check]', quizRoot)?.addEventListener('click', () => {
      const q = currentQuestion();
      if (q.type === 'input') checkInputAnswer();
      else if (q.type === 'order') checkOrderAnswer();
    });
    $('[data-hint]', quizRoot)?.addEventListener('click', () => {
      quiz.showHint = !quiz.showHint;
      renderQuiz();
    });
    $('[data-next]', quizRoot)?.addEventListener('click', nextQuestion);
    $$('[data-token]', quizRoot).forEach((btn) => {
      btn.addEventListener('click', () => toggleToken(btn.dataset.token));
    });
    $('#order-answer', quizRoot)?.addEventListener('click', (event) => {
      const token = event.target.closest('[data-token]');
      if (token) toggleToken(token.dataset.token);
    });
    $('#answer-input', quizRoot)?.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        event.stopPropagation();
        if (!quiz.answered) checkInputAnswer();
      }
    });
    $('#answer-input', quizRoot)?.addEventListener('input', () => {
      const error = $('#input-error', quizRoot);
      if (error) error.hidden = true;
    });
    bindCatClicks(quizRoot);
  }

  function submitChoice(value) {
    if (!quiz || quiz.answered) return;
    const q = currentQuestion();
    const correct = value === q.answer;
    quiz.userAnswer = value;
    commitAnswer(correct, value);
  }

  function checkInputAnswer() {
    if (!quiz || quiz.answered) return;
    const q = currentQuestion();
    const input = $('#answer-input', quizRoot);
    const value = input ? input.value : '';
    if (!value.trim()) {
      input?.classList.add('is-wrong');
      const error = $('#input-error', quizRoot);
      if (error) {
        error.hidden = false;
        error.textContent = quiz.opts.type === 'translation' ? 'Введи перевод — поле не должно быть пустым.' : 'Введи ответ — поле не должно быть пустым.';
      }
      input?.focus();
      return;
    }
    const correct = quiz.opts.type === 'translation'
      ? translationsMatch(value, q.answers)
      : q.answers.some((answer) => normAnswer(answer) === normAnswer(value));
    quiz.userAnswer = value;
    commitAnswer(correct, value);
  }

  function acceptTranslationAnswer() {
    if (!quiz || quiz.opts.type !== 'translation' || !quiz.answered) return;
    const last = quiz.results[quiz.results.length - 1];
    if (!last || last.correct) return;
    last.correct = true;
    last.overridden = true;
    quiz.correct += 1;
    sfx('correct');
    renderQuiz();
  }

  function toggleToken(id) {
    if (!quiz || quiz.answered) return;
    const idx = quiz.picked.indexOf(id);
    if (idx >= 0) quiz.picked.splice(idx, 1);
    else quiz.picked.push(id);
    sfx('click');
    updateOrderUI();
  }

  function updateOrderUI() {
    if (!quiz) return;
    const q = currentQuestion();
    if (!q || q.type !== 'order') return;
    const answerEl = $('#order-answer', quizRoot);
    const bankEl = $('#token-bank', quizRoot);
    if (!answerEl || !bankEl) return;
    answerEl.innerHTML = quiz.picked.map((id) => {
      const token = q._tokens.find((t) => t.id === id);
      return token ? `<button class="token in-answer" type="button" data-token="${esc(token.id)}">${esc(token.text)}</button>` : '';
    }).join('');
    $$('[data-token]', bankEl).forEach((btn) => {
      btn.classList.toggle('used', quiz.picked.includes(btn.dataset.token));
    });
  }

  function checkOrderAnswer() {
    if (!quiz || quiz.answered) return;
    const q = currentQuestion();
    if (!quiz.picked.length) return;
    const made = quiz.picked.map((id) => q._tokens.find((t) => t.id === id)?.text || '').join(' ');
    const correct = normAnswer(made) === normAnswer(q.answer);
    quiz.userAnswer = made;
    commitAnswer(correct, made);
  }

  function commitAnswer(correct, userAnswer) {
    const q = currentQuestion();
    quiz.answered = true;
    quiz.userAnswer = userAnswer;
    if (correct) {
      quiz.correct += 1;
      sfx('correct');
    } else {
      sfx('wrong');
    }
    quiz.results.push({
      q,
      correct,
      userAnswer,
      correctAnswer: displayCorrectAnswer(q)
    });
    renderQuiz();
  }

  function nextQuestion() {
    if (!quiz) return;
    quiz.index += 1;
    quiz.answered = false;
    quiz.userAnswer = '';
    quiz.picked = [];
    quiz.showHint = false;
    if (quiz.index >= quiz.questions.length) finishQuiz();
    else renderQuiz();
  }

  function finishQuiz() {
    if (!quiz) return;
    const total = quiz.questions.length;
    const correct = quiz.correct;
    const pct = Math.round((correct / total) * 100);
    const opts = quiz.opts;
    let passed = false;
    let record = '';

    if (opts.type === 'lesson') {
      const stars = starsFor(correct, total);
      if (pct >= 60) {
        const previous = state.lessons[opts.lessonId];
        const best = Math.max(previous ? previous.best : 0, correct);
        state.lessons[opts.lessonId] = {
          best,
          total,
          attempts: (previous ? previous.attempts : 0) + 1,
          stars: Math.max(previous ? previous.stars : 0, stars),
          completed: true,
          completedAt: previous && previous.completedAt ? previous.completedAt : new Date().toISOString()
        };
        passed = true;
      }
      record = `Результат: ${correct} из ${total}. ${pct >= 60 ? 'Урок засчитан!' : 'Для зачёта нужно 60%.'}`;
    } else if (opts.type === 'exam' || opts.type === 'final') {
      const passMark = opts.type === 'final' ? 0.8 : 0.7;
      passed = pct >= Math.round(passMark * 100);
      if (opts.type === 'final') {
        const previous = state.finalExam;
        const best = Math.max(previous ? previous.best : 0, correct);
        state.finalExam = {
          best,
          total,
          attempts: (previous ? previous.attempts : 0) + 1,
          passed: (previous && previous.passed) || passed,
          stars: starsFor(best, total),
          completedAt: passed ? new Date().toISOString() : previous ? previous.completedAt : null
        };
        record = `Результат: ${correct} из ${total}. ${passed ? 'Финальный экзамен сдан!' : 'Нужно 80% для сдачи.'}`;
      } else {
        const previous = state.exams[opts.levelId];
        const best = Math.max(previous ? previous.best : 0, correct);
        state.exams[opts.levelId] = {
          best,
          total,
          attempts: (previous ? previous.attempts : 0) + 1,
          passed: (previous && previous.passed) || passed,
          stars: starsFor(best, total),
          completedAt: passed ? new Date().toISOString() : previous ? previous.completedAt : null
        };
        record = `Результат: ${correct} из ${total}. ${passed ? 'Экзамен сдан!' : 'Для экзамена нужно 70%.'}`;
      }
    } else if (opts.type === 'translation') {
      record = `Перевод: ${correct} из ${total}.`;
    } else {
      record = `Разминка: ${correct} из ${total}. Мур!`;
    }

    recordAnswers(total, correct);
    saveState();
    updateChrome();
    checkAchievements();
    if (passed && opts.type !== 'lesson') sfx('complete');
    if (pct >= 80) confetti();

    const finishData = {
      total,
      correct,
      pct,
      passed,
      record,
      type: opts.type,
      lessonId: opts.lessonId,
      levelId: opts.levelId,
      title: opts.title
    };
    renderQuizResults(finishData);
  }

  function renderQuizResults(data) {
    const q = quiz;
    const opts = q ? q.opts : {};
    const wrong = q ? q.results.filter((r) => !r.correct) : [];
    const title = data.pct === 100 ? 'Идеальный мур!' : data.pct >= 80 ? 'Отличная работа!' : data.pct >= 60 ? 'Хороший результат' : 'Брусника верит в тебя';
    const level = data.levelId ? levelById(data.levelId) : null;
    const nextTense = data.lessonId ? getNextTense(tenseById(data.lessonId)) : null;
    const examPending = data.type === 'lesson' && Boolean(level) && levelNeedsExam(level);
    const nextLevel = data.type === 'exam' && level && data.passed
      ? LEVELS.find((item) => item.id === level.id + 1) || null
      : null;
    const message = data.type === 'lesson'
      ? (data.passed
        ? (examPending ? 'Оба урока уровня пройдены. Следующий шаг — экзамен уровня.' : 'Урок засчитан. Можно двигаться дальше или закрепить результат.')
        : 'Пока не засчитано: нужно 60%. Загляни в теорию и попробуй ещё раз — кошка подождёт.')
      : data.type === 'exam'
        ? (data.passed
          ? (nextLevel ? 'Экзамен уровня сдан. Следующий уровень уже ждёт.' : 'Экзамен уровня сдан. Все шесть уровней пройдены!')
          : 'Для экзамена нужно 70%. Повтори теорию и возвращайся.')
        : data.type === 'final'
          ? (data.passed ? 'Экзамен Брусники сдан!' : 'Нужно 80%. Повтори материал и попробуй снова.')
          : data.type === 'translation'
            ? 'Перевод завершён. Время каждого предложения раскрывалось после проверки.'
            : 'Разминка окончена. Можно продолжить урок или ещё размяться.';
    const stars = starsFor(data.correct, data.total);

    quizRoot.innerHTML = `
      <div class="quiz-screen">
        <div class="result-wrap">
          <div class="result-card panel">
            <div class="result-cat-frame"><img src="${CAT_PORTRAIT}" alt="Брусника" data-cat></div>
            <div class="result-eyebrow">${esc(data.title || 'Тренировка')}</div>
            <h1>${title}</h1>
            <p class="result-sub">${esc(data.record)}</p>
            <div class="result-score-row">
              <div class="score-ring" style="--p:${data.pct}">
                <div class="score-inner"><b>${data.pct}%</b><span>${data.correct} из ${data.total}</span></div>
              </div>
              <div class="result-numbers">
                <div class="big">${data.correct} <small>из ${data.total}</small></div>
                <p>${esc(message)}</p>
              </div>
            </div>
            <div class="stars-row">${[1, 2, 3].map((n) => `<span class="star ${n <= stars ? 'on' : ''}">★</span>`).join('')}</div>
            ${wrong.length ? `
              <div class="review">
                <h2>Что стоит повторить</h2>
                ${wrong.map((r) => `
                  <div class="review-item">
                    <div class="rq">${r.q.type === 'order' ? esc(r.q.ru) : formatPrompt(r.q.prompt)}</div>
                    ${r.q.tenseId ? `<div class="review-tense">Это было: ${esc(tenseById(r.q.tenseId).title)}</div>` : ''}
                    <div class="wrong-answer">${r.q.tenseId ? 'Твой перевод' : 'Твой ответ'}: ${esc(r.userAnswer || '—')}</div>
                    <div class="ra">${r.q.tenseId ? 'Вариант' : 'Правильно'}: ${esc(r.correctAnswer)}</div>
                    <div class="re">${esc(r.q.explanation)}</div>
                  </div>`).join('')}
              </div>` : `<p class="result-message" style="margin-top:14px">Ни одной ошибки. Брусника даже прищурилась от удовольствия.</p>`}
            <div class="result-actions">
              <button class="btn btn-secondary" type="button" data-retry>${ICONS.cards} Ещё раз</button>
              ${data.type === 'lesson' ? `<a class="btn" href="#/lesson/${data.lessonId}">К теории ${ICONS.arrow}</a>` : ''}
              ${data.type === 'lesson' && !examPending && data.passed && nextTense ? `<a class="btn btn-dark" href="#/lesson/${nextTense.id}">Следующий урок ${ICONS.arrow}</a>` : ''}
              ${examPending ? `<button class="btn btn-dark" type="button" data-start-level-exam="${level.id}">${ICONS.trophy} Сдать экзамен уровня ${ICONS.arrow}</button>` : ''}
              ${data.type === 'exam' && level ? `<a class="btn" href="#/level/${level.id}">К уровню ${ICONS.arrow}</a>` : ''}
              ${data.type === 'exam' && level && data.passed && nextLevel ? `<a class="btn btn-dark" href="#/level/${nextLevel.id}">Следующий уровень ${ICONS.arrow}</a>` : ''}
              ${data.type === 'final' ? `<a class="btn" href="#/levels">К уровням ${ICONS.arrow}</a>` : ''}
              ${data.type === 'quick' ? `<button class="btn" type="button" data-quick-again>${ICONS.sparkle} Ещё разминку</button>` : ''}
              ${data.type === 'translation' ? `<button class="btn" type="button" data-translation-again>${ICONS.sparkle} Ещё перевод</button>` : ''}
              <button class="btn btn-ghost" type="button" data-exit-quiz>Закрыть</button>
            </div>
          </div>
        </div>
      </div>`;

    $('[data-retry]', quizRoot)?.addEventListener('click', retryQuiz);
    $('[data-start-level-exam]', quizRoot)?.addEventListener('click', (event) => {
      const target = levelById(Number(event.currentTarget.dataset.startLevelExam));
      if (target) startExam(target);
    });
    $('[data-quick-again]', quizRoot)?.addEventListener('click', () => {
      closeQuiz();
      startQuickQuiz();
    });
    $('[data-translation-again]', quizRoot)?.addEventListener('click', () => {
      closeQuiz();
      startTranslationSession();
    });
    $('[data-exit-quiz]', quizRoot)?.addEventListener('click', () => closeQuiz(true));
    $$('a[href^="#/"]', quizRoot).forEach((a) => a.addEventListener('click', () => {
      // Same-route links do not fire hashchange, so refresh the underlying page.
      closeQuiz(a.getAttribute('href') === location.hash);
    }));
    bindCatClicks(quizRoot);
  }

  function retryQuiz() {
    if (!quiz) return;
    const questions = quiz.questions.map((q) => {
      const copy = Object.assign({}, q);
      delete copy._options;
      delete copy._tokens;
      return copy;
    });
    const opts = quiz.opts;
    startQuiz(questions, opts);
  }

  function refreshAfterOverlay() {
    if (route.name === 'tenses') renderTenses();
    else if (route.name === 'level' && levelById(route.id)) renderLevelDetail(route.id);
    else if (route.name === 'lesson') renderLesson(route.id);
    else if (route.name === 'levels') renderLevels();
    else if (route.name === 'dictionary') renderDictionary();
    else if (route.name === 'trainer') renderTrainer();
    else if (route.name === 'progress') renderProgress();
    else if (route.name === 'home') renderHome();
    updateChrome();
  }

  function closeQuiz(refresh = false) {
    const hadResults = Boolean(
      (quiz && quiz.results && quiz.results.length) ||
      (trainerSession && trainerSession.results && trainerSession.results.length)
    );
    quiz = null;
    trainerSession = null;
    quizRoot.innerHTML = '';
    const confettiRoot = $('#confetti-root');
    if (confettiRoot) confettiRoot.innerHTML = '';
    document.body.classList.remove('quiz-open');
    if (refresh && hadResults) refreshAfterOverlay();
  }

  function nextQuestionByKeyboard() {
    if (quiz && quiz.answered) nextQuestion();
  }

  /* -------------------------------------------------------
     Dictionary
     ------------------------------------------------------- */

  function filteredVerbs() {
    const q = dictFilter.q.trim().toLowerCase();
    return VERBS.filter((verb) => {
      if (dictFilter.pattern !== 'all' && verb.pattern !== dictFilter.pattern) return false;
      if (dictFilter.onlyFav && !state.favorites.includes(verb.base)) return false;
      if (dictFilter.onlyHard) {
        const entry = state.verbs[verb.base];
        if (!entry || !(entry.status === 'learning' || entry.wrong > 0)) return false;
      }
      if (!q) return true;
      return [verb.base, verb.past, verb.pp, verb.ru, verb.example]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }

  function renderDictionary() {
    const known = knownVerbCount();
    const learning = learningVerbCount();
    const all = filteredVerbs();

    app.innerHTML = `
      <div class="page-shell">
        ${pageHead(
          'Словарь',
          'Неправильные глаголы',
          `${VERBS.length} самых нужных глаголов: три формы, перевод, пример и озвучка. Отмечай знакомые и тренируй сложные.`,
          CAT_PORTRAIT,
          'page-head-cat dict-head-cat'
        )}

        <div class="dict-stats">
          <div class="dict-stat"><span class="dot"></span><b id="dict-known-count">${known}</b> выучено</div>
          <div class="dict-stat"><span class="dot learning"></span><b id="dict-learning-count">${learning}</b> в процессе</div>
          <div class="dict-stat">📚 <b>${VERBS.length}</b> всего</div>
          <div class="dict-stat">⭐ <b id="dict-fav-count">${state.favorites.length}</b> в избранном</div>
        </div>

        <section class="dict-toolbar panel">
          <div class="search-wrap">
            ${ICONS.search}
            <input class="search-input" id="dict-search" type="search" placeholder="Найти глагол, форму или перевод…" autocomplete="off" value="${esc(dictFilter.q)}">
          </div>
          <select class="select-input" id="dict-pattern" aria-label="Фильтр по типу форм">
            <option value="all" ${dictFilter.pattern === 'all' ? 'selected' : ''}>Все модели</option>
            <option value="AAA" ${dictFilter.pattern === 'AAA' ? 'selected' : ''}>AAA · cut–cut–cut</option>
            <option value="ABB" ${dictFilter.pattern === 'ABB' ? 'selected' : ''}>ABB · buy–bought–bought</option>
            <option value="ABC" ${dictFilter.pattern === 'ABC' ? 'selected' : ''}>ABC · go–went–gone</option>
            <option value="ABA" ${dictFilter.pattern === 'ABA' ? 'selected' : ''}>ABA · come–came–come</option>
            <option value="AAB" ${dictFilter.pattern === 'AAB' ? 'selected' : ''}>AAB · beat–beat–beaten</option>
          </select>
          <button class="filter-btn ${dictFilter.onlyFav ? 'is-on' : ''}" type="button" data-filter-fav>⭐ Избранное</button>
          <button class="filter-btn ${dictFilter.onlyHard ? 'is-on' : ''}" type="button" data-filter-hard>🔥 Сложные</button>
          <button class="btn btn-secondary" type="button" data-train-filtered>${ICONS.cards} Тренировать</button>
        </section>

        <div class="dict-stats" style="margin:12px 0 0">
          <div class="dict-stat">Найдено: <b id="dict-found">${all.length}</b></div>
          <div class="dict-stat" style="color:var(--muted)">Нажми на строку, чтобы увидеть пример и отметить глагол</div>
        </div>

        <section class="verb-table panel" aria-label="Список неправильных глаголов">
          <div class="verb-table-head">
            <span></span><span>Infinitive</span><span>Past Simple</span><span>Past Participle</span><span>Перевод</span><span></span>
          </div>
          <div id="verb-rows">${all.length ? all.map(verbRowHTML).join('') : emptyDictionaryHTML()}</div>
        </section>

        <div class="progress-reset" style="display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap">
          <span style="color:var(--muted);font-size:10.5px">Совет: озвучка работает в браузерах с поддержкой речи. Кошка уже нажала play.</span>
          <button class="text-btn" type="button" data-open-trainer>Перейти в тренажёр глаголов →</button>
        </div>
      </div>`;

    bindDictionary();
    bindCatClicks(app);
  }

  function emptyDictionaryHTML() {
    return `
      <div class="dict-empty">
        <img src="${CAT_FACE}" alt="Брусника" data-cat>
        <h3>Здесь пока пусто</h3>
        <p>Брусника обошла все полки, но ничего не нашла. Попробуй изменить запрос или фильтры.</p>
      </div>`;
  }

  function verbRowHTML(verb) {
    const entry = state.verbs[verb.base];
    const isFav = state.favorites.includes(verb.base);
    const isOpen = expandedVerb === verb.base;
    const statusClass = entry && entry.status === 'known' ? 'known' : entry && entry.status === 'learning' ? 'learning' : '';
    return `
      <div class="verb-row ${isOpen ? 'is-open' : ''}" data-verb="${esc(verb.base)}" tabindex="0" role="button" aria-expanded="${isOpen}">
        <span class="verb-status-dot ${statusClass}" title="${statusClass === 'known' ? 'Выучен' : statusClass === 'learning' ? 'В процессе' : 'Не отмечен'}"></span>
        <div class="verb-base"><b>${esc(verb.base)}</b><button class="mini-btn" type="button" data-speak="${esc(verb.base)}" aria-label="Произнести ${esc(verb.base)}" title="Озвучить">${ICONS.speaker}</button></div>
        <div class="verb-form form-past" data-label="Past"><span class="form-chip">${esc(verb.past)}</span></div>
        <div class="verb-form form-pp" data-label="Participle"><span class="form-chip">${esc(verb.pp)}</span></div>
        <div class="verb-ru">${esc(verb.ru)}</div>
        <div class="verb-actions">
          <button class="mini-btn ${isFav ? 'starred' : ''}" type="button" data-fav="${esc(verb.base)}" aria-label="${isFav ? 'Убрать из избранного' : 'Добавить в избранное'}" title="Избранное">${ICONS.star}</button>
        </div>
        ${isOpen ? `
          <div class="verb-detail">
            <div>
              <div class="verb-example">${esc(verb.example)}</div>
              ${verb.note ? `<div class="verb-note">${esc(verb.note)}</div>` : ''}
            </div>
            <div class="status-actions">
              <button class="status-btn ${entry && entry.status === 'known' ? 'is-on-known' : ''}" type="button" data-status="known" data-base="${esc(verb.base)}">Знаю</button>
              <button class="status-btn ${entry && entry.status === 'learning' ? 'is-on-learning' : ''}" type="button" data-status="learning" data-base="${esc(verb.base)}">Ещё учу</button>
              <button class="status-btn" type="button" data-status="reset" data-base="${esc(verb.base)}">Сбросить</button>
            </div>
          </div>` : ''}
      </div>`;
  }

  function bindDictionary() {
    const search = $('#dict-search');
    search?.addEventListener('input', () => {
      dictFilter.q = search.value;
      updateVerbTable();
    });
    $('#dict-pattern')?.addEventListener('change', (event) => {
      dictFilter.pattern = event.target.value;
      updateVerbTable();
    });
    $('[data-filter-fav]', app)?.addEventListener('click', (event) => {
      dictFilter.onlyFav = !dictFilter.onlyFav;
      event.currentTarget.classList.toggle('is-on', dictFilter.onlyFav);
      updateVerbTable();
    });
    $('[data-filter-hard]', app)?.addEventListener('click', (event) => {
      dictFilter.onlyHard = !dictFilter.onlyHard;
      event.currentTarget.classList.toggle('is-on', dictFilter.onlyHard);
      updateVerbTable();
    });
    $('[data-train-filtered]', app)?.addEventListener('click', () => {
      const verbs = filteredVerbs();
      if (!verbs.length) {
        toast('Мяу?', 'В этом фильтре нет глаголов. Сбрось фильтры и попробуй снова.', '🐾');
        return;
      }
      startTrainerWithVerbs(verbs, 'cards');
    });
    $('[data-open-trainer]', app)?.addEventListener('click', () => navigate('#/trainer'));
    bindVerbRows();
  }

  function bindVerbRows() {
    const rows = $('#verb-rows', app);
    if (!rows) return;
    rows.addEventListener('click', (event) => {
      const speakBtn = event.target.closest('[data-speak]');
      if (speakBtn) {
        event.stopPropagation();
        const verb = VERBS.find((v) => v.base === speakBtn.dataset.speak);
        if (verb) speakVerb(verb);
        return;
      }
      const favBtn = event.target.closest('[data-fav]');
      if (favBtn) {
        event.stopPropagation();
        const base = favBtn.dataset.fav;
        if (state.favorites.includes(base)) state.favorites = state.favorites.filter((b) => b !== base);
        else state.favorites.push(base);
        saveState();
        sfx('pop');
        updateVerbTable();
        return;
      }
      const statusBtn = event.target.closest('[data-status]');
      if (statusBtn) {
        event.stopPropagation();
        const base = statusBtn.dataset.base;
        const status = statusBtn.dataset.status;
        if (status === 'reset') delete state.verbs[base];
        else {
          state.verbs[base] = state.verbs[base] || { seen: 0, correct: 0, wrong: 0, lastSeen: null };
          state.verbs[base].status = status;
          state.verbs[base].lastSeen = todayKey();
        }
        saveState();
        sfx('click');
        updateVerbTable();
        checkAchievements();
        return;
      }
      const row = event.target.closest('[data-verb]');
      if (row) {
        expandedVerb = expandedVerb === row.dataset.verb ? null : row.dataset.verb;
        updateVerbTable();
      }
    });
    rows.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        if (event.target.closest('button')) return;
        const row = event.target.closest('[data-verb]');
        if (row) {
          event.preventDefault();
          expandedVerb = expandedVerb === row.dataset.verb ? null : row.dataset.verb;
          updateVerbTable();
        }
      }
    });
  }

  function updateVerbTable() {
    const list = filteredVerbs();
    const found = $('#dict-found', app);
    const rows = $('#verb-rows', app);
    if (found) found.textContent = list.length;
    if (rows) {
      rows.innerHTML = list.length ? list.map(verbRowHTML).join('') : emptyDictionaryHTML();
      bindCatClicks(rows);
    }
    const favBtns = $('[data-filter-fav]', app);
    const hardBtns = $('[data-filter-hard]', app);
    if (favBtns) favBtns.classList.toggle('is-on', dictFilter.onlyFav);
    if (hardBtns) hardBtns.classList.toggle('is-on', dictFilter.onlyHard);
    const knownEl = $('#dict-known-count', app);
    const learningEl = $('#dict-learning-count', app);
    const favEl = $('#dict-fav-count', app);
    if (knownEl) knownEl.textContent = knownVerbCount();
    if (learningEl) learningEl.textContent = learningVerbCount();
    if (favEl) favEl.textContent = state.favorites.length;
  }

  /* -------------------------------------------------------
     Trainer
     ------------------------------------------------------- */

  function getVerbSet(key) {
    if (key === 'all') return VERBS.slice();
    if (key === 'difficult') {
      return VERBS.filter((v) => {
        const entry = state.verbs[v.base];
        return entry && (entry.status === 'learning' || entry.wrong > 0);
      });
    }
    if (key === 'favorites') return VERBS.filter((v) => state.favorites.includes(v.base));
    return VERBS.slice(0, 20);
  }

  function setCount(key) {
    return getVerbSet(key).length;
  }

  function renderTrainer() {
    const known = knownVerbCount();
    const learning = learningVerbCount();
    const difficult = setCount('difficult');
    const favorites = setCount('favorites');
    const selectedSet = trainerSetup.set;
    const selectedMode = trainerSetup.mode;
    const setData = getVerbSet(selectedSet);
    const modeNames = { cards: 'Карточки', choice: 'Выбор формы', writing: 'Письмо' };
    const count = Math.min(10, setData.length);
    const startLabel = selectedMode === 'cards' ? 'Начать карточки' : selectedMode === 'choice' ? 'Начать тест' : 'Начать письмо';

    app.innerHTML = `
      <div class="page-shell">
        ${pageHead(
          'Тренажёр глаголов',
          'Три формы.<br>Три режима.',
          'Учи неправильные глаголы карточками, выбирай форму в тесте или пиши её сам. Брусника будет рядом и будет мурчать.',
          CAT_PORTRAIT,
          'page-head-cat small'
        )}

        <div class="trainer-stats">
          <div class="trainer-stat"><b>${known}</b><span>выучено</span></div>
          <div class="trainer-stat"><b>${learning}</b><span>в процессе</span></div>
          <div class="trainer-stat"><b>${difficult}</b><span>сложных</span></div>
        </div>

        <div class="trainer-grid">
          <section class="trainer-panel panel">
            <h2>Что тренируем?</h2>
            <p class="panel-sub">Выбери набор глаголов.</p>
            <div class="choice-list">
              ${choiceCardHTML('top20', '🐟', 'Топ-20', 'Самые частые глаголы', setCount('top20'), selectedSet)}
              ${choiceCardHTML('all', '📚', 'Все глаголы', 'Полный список Brusnik', setCount('all'), selectedSet)}
              ${choiceCardHTML('difficult', '🔥', 'Мои сложные', 'Те, где были ошибки', setCount('difficult'), selectedSet, difficult === 0)}
              ${choiceCardHTML('favorites', '⭐', 'Избранное', 'Отмечено в словаре', favorites, selectedSet, favorites === 0)}
            </div>
          </section>

          <section class="trainer-panel panel">
            <h2>Как тренируем?</h2>
            <p class="panel-sub">Выбери режим — настроение кошки не изменится.</p>
            <div class="mode-grid">
              ${modeCardHTML('cards', '🃏', 'Карточки', 'Смотреть и вспоминать', selectedMode)}
              ${modeCardHTML('choice', '🎯', 'Выбор формы', '4 варианта', selectedMode)}
              ${modeCardHTML('writing', '✍️', 'Письмо', 'Написать V2 и V3', selectedMode)}
            </div>
            <div style="margin-top:16px;padding:12px 14px;border-radius:12px;background:var(--paper-2);border:1px dashed var(--line-strong);font-size:11.5px;color:var(--muted);line-height:1.45">
              ${selectedMode === 'cards' ? 'Переворачивай карточку, честно говори себе «знаю» или «ещё учу». Так Брусника поймёт, что подкинуть в следующий раз.' : selectedMode === 'choice' ? 'Тест на 10 вопросов. Ошибки автоматически попадут в «Мои сложные».' : 'Напиши обе формы. Можно использовать варианты через слэш, например burnt / burned.'}
            </div>
          </section>
        </div>

        <div class="trainer-start panel">
          <div class="start-copy">
            <b>${modeNames[selectedMode]} · ${selectedSet === 'all' ? 'все глаголы' : selectedSet === 'top20' ? 'топ-20' : selectedSet === 'difficult' ? 'сложные' : 'избранное'}</b>
            <span>${count ? `${count} ${plural(count, ['глагол', 'глагола', 'глаголов'])} в подходе · примерно 3–5 минут` : 'В этом наборе пока нет глаголов'}</span>
          </div>
          <button class="btn btn-lg" type="button" data-start-trainer ${count ? '' : 'disabled'}>${ICONS.sparkle} ${startLabel}</button>
        </div>

        <section class="translation-cta panel">
          <div class="translation-cta-icon">✍️</div>
          <div>
            <div class="eyebrow">Ещё задание</div>
            <h2>Перевод без подсказки времени</h2>
            <p>Русское предложение из случайного времени. Нужно перевести на английский — время откроется только после проверки.</p>
          </div>
          <button class="btn" type="button" data-start-translation>Перевести 10 предложений</button>
        </section>

        ${catTipHTML('Карточки — лучший способ познакомиться с формой. А письмо — лучший способ её закрепить. Чередуй, как сон и кормление.')}
      </div>`;

    bindTrainerSetup();
    bindCatClicks(app);
  }

  function choiceCardHTML(key, icon, title, sub, count, selected, disabled = false) {
    return `
      <button class="choice-card ${selected === key ? 'is-selected' : ''} ${disabled ? 'disabled' : ''}" type="button" data-set="${key}">
        <span class="choice-ico">${icon}</span>
        <span class="choice-copy"><b>${title}</b><small>${sub}</small></span>
        <span class="choice-count">${count}</span>
      </button>`;
  }

  function modeCardHTML(key, icon, title, sub, selected) {
    return `
      <button class="mode-card ${selected === key ? 'is-selected' : ''}" type="button" data-mode="${key}">
        <div class="mode-ico">${icon}</div>
        <b>${title}</b>
        <small>${sub}</small>
      </button>`;
  }

  function bindTrainerSetup() {
    $$('[data-set]', app).forEach((btn) => {
      btn.addEventListener('click', () => {
        trainerSetup.set = btn.dataset.set;
        renderTrainer();
      });
    });
    $$('[data-mode]', app).forEach((btn) => {
      btn.addEventListener('click', () => {
        trainerSetup.mode = btn.dataset.mode;
        renderTrainer();
      });
    });
    $('[data-start-trainer]', app)?.addEventListener('click', () => {
      const verbs = getVerbSet(trainerSetup.set);
      startTrainerWithVerbs(verbs, trainerSetup.mode);
    });
  }

  function startTrainerWithVerbs(verbs, mode) {
    if (!verbs.length) {
      toast('Пусто!', 'В этом наборе нет глаголов. Добавь избранное или выбери другой набор.', '🐾');
      return;
    }
    const picked = sample(verbs, Math.min(10, verbs.length));
    trainerSession = {
      mode,
      source: verbs.slice(),
      verbs: picked,
      index: 0,
      results: [],
      correct: 0,
      flipped: false,
      answered: false,
      userPast: '',
      userPp: '',
      choiceQuestion: null
    };
    if (mode === 'choice') {
      trainerSession.queue = picked.map(buildTrainerChoice);
    } else if (mode === 'writing') {
      trainerSession.queue = picked;
    } else {
      trainerSession.queue = picked;
    }
    document.body.classList.add('quiz-open');
    document.body.classList.remove('nav-open');
    renderTrainerSession();
  }

  function buildTrainerChoice(verb) {
    const direction = Math.random() < 0.5 ? 'past' : 'pp';
    const correct = direction === 'past' ? verb.past : verb.pp;
    const pool = VERBS.filter((v) => v.base !== verb.base && (direction === 'past' ? v.past : v.pp) !== correct);
    const options = [correct];
    shuffle(pool).forEach((v) => {
      const option = direction === 'past' ? v.past : v.pp;
      if (options.length < 4 && !options.includes(option)) options.push(option);
    });
    const fallback = direction === 'past' ? ['went', 'made', 'took', 'saw', 'gave', 'found'] : ['gone', 'made', 'taken', 'seen', 'given', 'found'];
    for (const option of fallback) {
      if (options.length >= 4) break;
      if (option !== correct && !options.includes(option)) options.push(option);
    }
    return { verb, direction, correct, options: shuffle(options) };
  }

  function trainerModeTitle(mode) {
    return mode === 'cards' ? 'Карточки' : mode === 'choice' ? 'Выбор формы' : 'Письмо';
  }

  function renderTrainerSession() {
    if (!trainerSession) return;
    const s = trainerSession;
    if (s.index >= s.verbs.length) {
      finishTrainer();
      return;
    }
    const total = s.verbs.length;
    const progress = Math.round((s.index / total) * 100);
    if (s.mode === 'cards') renderFlashcard(progress);
    else if (s.mode === 'choice') renderTrainerChoice(progress);
    else renderTrainerWriting(progress);
  }

  function trainerTop(progress) {
    const s = trainerSession;
    return `
      <div class="quiz-top">
        <button class="quiz-close" type="button" data-trainer-close aria-label="Закрыть тренировку">${ICONS.close}</button>
        <div class="quiz-progress-track"><div class="quiz-progress-fill" style="width:${progress}%"></div></div>
        <div class="quiz-counter">${s.index + 1} / ${s.verbs.length}</div>
        <div class="quiz-xp">${trainerModeTitle(s.mode)}</div>
      </div>`;
  }

  function renderFlashcard(progress) {
    const s = trainerSession;
    const verb = s.verbs[s.index];
    const bubble = s.flipped ? pickRandom(CAT_CARDS_FLIPPED) : pickRandom(CAT_CARDS_IDLE);
    quizRoot.innerHTML = `
      <div class="quiz-screen">
        ${trainerTop(progress)}
        <div class="quiz-body quiz-body-trainer">
          <div class="quiz-cat-col">
            <img src="${CAT_SOFT}" alt="Брусника" data-cat>
            <div class="quiz-bubble">${bubble}</div>
          </div>
          <div>
            <div class="flashcard ${s.flipped ? 'flipped' : ''}" id="flashcard">
              <div class="flashcard-inner">
                <div class="flashcard-face flashcard-front">
                  <span class="flashcard-kicker">Infinitive</span>
                  <div class="flashcard-word">${esc(verb.base)}</div>
                  <div class="flashcard-ru">${esc(verb.ru)}</div>
                  <button class="mini-btn" type="button" data-trainer-speak="${esc(verb.base)}" style="margin:10px auto 0">${ICONS.speaker}</button>
                  <p class="flashcard-hint">Вспомни Past Simple и Past Participle. Потом переверни карточку.</p>
                </div>
                <div class="flashcard-face flashcard-back">
                  <span class="flashcard-kicker">V2 · V3</span>
                  <div class="flashcard-forms">
                    <div><small>Past Simple</small><b>${esc(verb.past)}</b></div>
                    <div><small>Past Participle</small><b>${esc(verb.pp)}</b></div>
                  </div>
                  <div class="flashcard-example">${esc(verb.example)}</div>
                  ${verb.note ? `<div class="flashcard-note">${esc(verb.note)}</div>` : ''}
                </div>
              </div>
            </div>
            <div class="flashcard-actions">
              ${!s.flipped
                ? `<button class="btn btn-lg btn-block" type="button" data-flip>${ICONS.cards} Показать формы</button>`
                : `<button class="btn btn-secondary" type="button" data-card-result="learning">Ещё учу</button>
                   <button class="btn" type="button" data-card-result="known">${ICONS.check} Знаю</button>`}
            </div>
          </div>
        </div>
      </div>`;
    quizRoot.querySelector('[data-trainer-close]')?.addEventListener('click', closeQuiz);
    quizRoot.querySelector('[data-flip]')?.addEventListener('click', () => {
      s.flipped = true;
      sfx('click');
      renderTrainerSession();
    });
    quizRoot.querySelector('[data-trainer-speak]')?.addEventListener('click', () => speakVerb(verb));
    $$('[data-card-result]', quizRoot).forEach((btn) => {
      btn.addEventListener('click', () => {
        const assessment = btn.dataset.cardResult;
        markVerb(verb.base, assessment === 'known' ? 'correct' : null, assessment);
        s.results.push({ verb, assessment });
        s.index += 1;
        s.flipped = false;
        sfx(assessment === 'known' ? 'correct' : 'click');
        saveState();
        renderTrainerSession();
      });
    });
    bindCatClicks(quizRoot);
  }

  function renderTrainerChoice(progress) {
    const s = trainerSession;
    const question = s.queue[s.index];
    const verb = question.verb;
    const answered = s.answered;
    const bubble = answered
      ? (s.lastCorrect ? pickRandom(CORRECT_CAT) : pickRandom(WRONG_CAT))
      : pickRandom(CAT_TRAINER_CHOICE);
    quizRoot.innerHTML = `
      <div class="quiz-screen">
        ${trainerTop(progress)}
        <div class="quiz-body quiz-body-trainer">
          <div class="quiz-cat-col">
            <img src="${CAT_SOFT}" alt="Брусника" data-cat>
            <div class="quiz-bubble ${answered ? (s.lastCorrect ? 'good' : 'bad') : ''}">${bubble}</div>
          </div>
          <div class="question-card panel">
            <div class="q-kicker"><span>${esc(verb.ru)}</span><span class="q-type">Выбор формы</span></div>
            <h2 class="q-prompt">${question.direction === 'past' ? 'Past Simple' : 'Past Participle'} для <span class="accent">${esc(verb.base)}</span>?</h2>
            <div class="options">
              ${question.options.map((option, i) => {
                let cls = '';
                if (answered) {
                  if (option === question.correct) cls = 'is-correct';
                  else if (option === s.userChoice) cls = 'is-wrong';
                  else cls = 'is-muted';
                }
                return `<button class="option ${cls}" type="button" data-trainer-option="${esc(option)}" ${answered ? 'disabled' : ''}><span class="option-letter">${String.fromCharCode(65 + i)}</span><span>${esc(option)}</span></button>`;
              }).join('')}
            </div>
            ${answered ? `
              <div class="feedback ${s.lastCorrect ? '' : 'bad'}">
                <div class="feedback-head"><span>${s.lastCorrect ? 'Верно!' : 'Почти!'}</span></div>
                <div class="correct-answer">${esc(verb.base)} — ${esc(verb.past)} — ${esc(verb.pp)}</div>
                <p>${esc(verb.example)}</p>
              </div>
              <div class="quiz-actions"><button class="btn btn-lg" type="button" data-trainer-next>${s.index + 1 >= s.verbs.length ? 'К результатам' : 'Дальше'} ${ICONS.arrow}</button></div>` : ''}
          </div>
        </div>
      </div>`;
    quizRoot.querySelector('[data-trainer-close]')?.addEventListener('click', closeQuiz);
    $$('[data-trainer-option]', quizRoot).forEach((btn) => {
      btn.addEventListener('click', () => {
        if (s.answered) return;
        const value = btn.dataset.trainerOption;
        const isCorrect = value === question.correct;
        s.answered = true;
        s.userChoice = value;
        s.lastCorrect = isCorrect;
        if (isCorrect) {
          s.correct += 1;
          markVerb(verb.base, 'correct');
          sfx('correct');
        } else {
          markVerb(verb.base, 'wrong');
          sfx('wrong');
        }
        saveState();
        renderTrainerSession();
      });
    });
    quizRoot.querySelector('[data-trainer-next]')?.addEventListener('click', () => {
      s.index += 1;
      s.answered = false;
      s.userChoice = null;
      renderTrainerSession();
    });
    bindCatClicks(quizRoot);
  }

  function renderTrainerWriting(progress) {
    const s = trainerSession;
    const verb = s.verbs[s.index];
    const answered = s.answered;
    quizRoot.innerHTML = `
      <div class="quiz-screen">
        ${trainerTop(progress)}
        <div class="quiz-body quiz-body-trainer">
          <div class="quiz-cat-col">
            <img src="${CAT_SOFT}" alt="Брусника" data-cat>
            <div class="quiz-bubble ${answered ? (s.lastCorrect ? 'good' : 'bad') : ''}">${answered ? (s.lastCorrect ? pickRandom(CORRECT_CAT) : pickRandom(WRONG_CAT)) : pickRandom(CAT_TRAINER_WRITE)}</div>
          </div>
          <div class="question-card panel">
            <div class="q-kicker"><span>${esc(verb.ru)}</span><span class="q-type">Письмо</span></div>
            <h2 class="q-prompt">${esc(verb.base)} <span style="color:var(--muted);font-size:.55em;font-family:var(--font-body);font-weight:800">— напиши V2 и V3</span></h2>
            <div class="write-grid">
              <label class="write-field"><span>Past Simple</span><input class="answer-input ${answered ? (s.pastCorrect ? 'is-correct' : 'is-wrong') : ''}" id="write-past" type="text" autocomplete="off" spellcheck="false" value="${esc(s.userPast)}" placeholder="V2" ${answered ? 'disabled' : ''}></label>
              <label class="write-field"><span>Past Participle</span><input class="answer-input ${answered ? (s.ppCorrect ? 'is-correct' : 'is-wrong') : ''}" id="write-pp" type="text" autocomplete="off" spellcheck="false" value="${esc(s.userPp)}" placeholder="V3" ${answered ? 'disabled' : ''}></label>
            </div>
            ${answered ? `
              <div class="feedback ${s.lastCorrect ? '' : 'bad'}">
                <div class="feedback-head"><span>${s.lastCorrect ? 'Верно!' : 'Почти!'}</span></div>
                <div class="correct-answer">${esc(verb.base)} — ${esc(verb.past)} — ${esc(verb.pp)}</div>
                <p>${esc(verb.example)}</p>
              </div>
            ` : ''}
            <div class="quiz-actions">
              ${answered
                ? `<button class="btn btn-lg" type="button" data-trainer-next>${s.index + 1 >= s.verbs.length ? 'К результатам' : 'Дальше'} ${ICONS.arrow}</button>`
                : `<button class="btn btn-lg" type="button" data-check-writing>Проверить</button>`}
            </div>
          </div>
        </div>
      </div>`;
    quizRoot.querySelector('[data-trainer-close]')?.addEventListener('click', closeQuiz);
    quizRoot.querySelector('[data-check-writing]')?.addEventListener('click', () => {
      const past = $('#write-past', quizRoot)?.value || '';
      const pp = $('#write-pp', quizRoot)?.value || '';
      const pastCorrect = formVariants(verb.past).some((v) => normAnswer(v) === normAnswer(past));
      const ppCorrect = formVariants(verb.pp).some((v) => normAnswer(v) === normAnswer(pp));
      const both = pastCorrect && ppCorrect;
      s.answered = true;
      s.userPast = past;
      s.userPp = pp;
      s.pastCorrect = pastCorrect;
      s.ppCorrect = ppCorrect;
      s.lastCorrect = both;
      if (both) {
        s.correct += 1;
        markVerb(verb.base, 'correct');
        sfx('correct');
      } else {
        markVerb(verb.base, 'wrong');
        sfx('wrong');
      }
      saveState();
      renderTrainerSession();
    });
    quizRoot.querySelector('[data-trainer-next]')?.addEventListener('click', () => {
      s.index += 1;
      s.answered = false;
      s.userPast = '';
      s.userPp = '';
      renderTrainerSession();
    });
    $$('#write-past, #write-pp', quizRoot).forEach((input) => {
      input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
          event.preventDefault();
          $('[data-check-writing]', quizRoot)?.click();
        }
      });
    });
    if (!answered) $('#write-past', quizRoot)?.focus();
    bindCatClicks(quizRoot);
  }

  function finishTrainer() {
    if (!trainerSession) return;
    const s = trainerSession;
    const total = s.verbs.length;
    const known = s.results.filter((r) => r.assessment === 'known').length;
    if (s.mode !== 'cards') recordAnswers(total, s.correct);
    saveState();
    updateChrome();
    checkAchievements();
    if (s.mode !== 'cards' && s.correct / total >= 0.8) confetti();
    if (s.mode !== 'cards') sfx('complete');
    const headline = s.mode === 'cards'
      ? (known === total ? 'Все формы знакомы!' : 'Карточки пролистаны')
      : s.correct === total ? 'Идеально!' : s.correct / total >= 0.7 ? 'Хороший подход!' : 'Ещё один подход — и получится';
    quizRoot.innerHTML = `
      <div class="quiz-screen">
        <div class="result-wrap">
          <div class="result-card panel">
            <div class="result-cat-frame"><img src="${CAT_PORTRAIT}" alt="Брусника" data-cat></div>
            <div class="result-eyebrow">${trainerModeTitle(s.mode)}</div>
            <h1>${headline}</h1>
            <p class="result-sub">${s.mode === 'cards' ? `Ты отметил ${known} из ${total} глаголов как знакомые.` : `Правильно ${s.correct} из ${total}.`}</p>
            <div class="result-score-row">
              <div class="score-ring" style="--p:${Math.round((s.mode === 'cards' ? known : s.correct) / total * 100)}">
                <div class="score-inner"><b>${s.mode === 'cards' ? known : s.correct}/${total}</b><span>${s.mode === 'cards' ? 'знакомых' : 'верных'}</span></div>
              </div>
              <div class="result-numbers">
                <div class="big">${s.mode === 'cards' ? known : s.correct} <small>из ${total}</small></div>
                <p>Брусника довольна подходом.</p>
                <p>${s.mode === 'cards' ? 'Знакомые глаголы теперь с зелёной точкой в словаре.' : 'Ошибки попали в набор «Мои сложные».'}</p>
              </div>
            </div>
            <div class="stars-row">${[1, 2, 3].map((n) => `<span class="star ${n <= starsFor(s.mode === 'cards' ? known : s.correct, total) ? 'on' : ''}">★</span>`).join('')}</div>
            <div class="result-actions">
              <button class="btn btn-secondary" type="button" data-trainer-again>${ICONS.cards} Ещё подход</button>
              <a class="btn" href="#/dictionary">К словарю ${ICONS.arrow}</a>
              <button class="btn btn-ghost" type="button" data-trainer-exit>Закрыть</button>
            </div>
          </div>
        </div>
      </div>`;
    quizRoot.querySelector('[data-trainer-again]')?.addEventListener('click', () => {
      const mode = s.mode;
      const verbs = sample(s.source && s.source.length ? s.source : getVerbSet(trainerSetup.set), 10);
      startTrainerWithVerbs(verbs, mode);
    });
    quizRoot.querySelector('[data-trainer-exit]')?.addEventListener('click', () => closeQuiz(true));
    $$('a[href^="#/"]', quizRoot).forEach((a) => a.addEventListener('click', () => {
      // Same-route links do not fire hashchange, so refresh the underlying page.
      closeQuiz(a.getAttribute('href') === location.hash);
    }));
    bindCatClicks(quizRoot);
  }

  /* -------------------------------------------------------
     Progress
     ------------------------------------------------------- */

  function renderProgress() {
    const lessonsDone = completedLessonCount();
    const known = knownVerbCount();
    const accuracy = state.totalAnswers ? Math.round((state.correctAnswers / state.totalAnswers) * 100) : 0;
    const lessonPct = Math.min(100, Math.round((lessonsDone / 12) * 100));
    const examsPassed = LEVELS.filter((level) => state.exams[level.id] && state.exams[level.id].passed).length;
    const next = getNextStep();
    const achievements = ACHIEVEMENTS.map((a) => ({
      ...a,
      unlocked: state.achievements.includes(a.id)
    }));

    app.innerHTML = `
      <div class="page-shell">
        ${pageHead(
          'Твой прогресс',
          'Рыжий путь<br>к временам',
          'Здесь видно, сколько уроков пройдено, какие глаголы знакомы и как освоены времена.',
          CAT_PORTRAIT,
          'page-head-cat small'
        )}

        <section class="progress-hero panel">
          <div>
            <div class="rank-label">Прогресс программы</div>
            <h1>${lessonsDone} из 12 уроков</h1>
            <p>${lessonsDone === 12 ? 'Все уроки пройдены. Можно повторить сложные темы или перейти к глаголам.' : `Пройдено ${lessonPct}% программы. Продолжай в удобном темпе.`}</p>
            <div class="rank-progress">
              <div class="progress-line">
                <div class="progress-track"><div class="progress-fill" style="width:${lessonPct}%"></div></div>
                <span class="progress-num">${lessonPct}%</span>
              </div>
              <div class="rank-note"><span>Уроки</span><span>${lessonsDone} из 12</span></div>
            </div>
            <div style="margin-top:18px">
              <a class="btn" href="${next.href}">${esc(next.label)} ${ICONS.arrow}</a>
            </div>
          </div>
          <img class="progress-hero-cat" src="${CAT_PORTRAIT}" alt="Брусника" data-cat>
        </section>

        <section class="stats-grid">
          <div class="big-stat panel"><div class="bs-label">✅ Уроки</div><div class="bs-value">${lessonsDone} <small>из 12</small></div><div class="bs-sub">${lessonPct}% программы</div></div>
          <div class="big-stat panel"><div class="bs-label">🐟 Глаголы</div><div class="bs-value">${known} <small>из ${VERBS.length}</small></div><div class="bs-sub">${state.favorites.length} в избранном</div></div>
          <div class="big-stat panel"><div class="bs-label">🎯 Точность</div><div class="bs-value">${accuracy}%</div><div class="bs-sub">${state.totalAnswers} ${plural(state.totalAnswers, ['ответ', 'ответа', 'ответов'])}</div></div>
          <div class="big-stat panel"><div class="bs-label">🎓 Экзамены</div><div class="bs-value">${examsPassed} <small>из 6</small></div><div class="bs-sub">${state.finalExam && state.finalExam.passed ? 'финальный сдан' : 'финальный впереди'}</div></div>
        </section>

        <section class="progress-cols">
          <div class="progress-panel panel">
            <h2>Освоение времён</h2>
            <p class="panel-sub">Лучший результат по каждому уроку.</p>
            <div class="mastery-list">
              ${TENSES.map((t) => {
                const entry = state.lessons[t.id];
                const pct = entry ? Math.round((entry.best / entry.total) * 100) : 0;
                return `<a class="mastery-item" href="#/lesson/${t.id}">
                  <div class="mi-name">${esc(t.title)}<small>Уровень ${t.level}</small></div>
                  <div class="progress-track"><div class="progress-fill" style="width:${pct}%"></div></div>
                  <span class="mi-pct">${entry ? `${entry.best}/${entry.total}` : '—'}</span>
                </a>`;
              }).join('')}
            </div>
          </div>
          <div>
            <div class="progress-panel panel">
              <h2>Достижения</h2>
              <p class="panel-sub">${achievements.filter((a) => a.unlocked).length} из ${achievements.length} открыто.</p>
              <div class="achievements-grid">
                ${achievements.map((a) => `
                  <div class="achievement ${a.unlocked ? 'unlocked' : 'locked'}" title="${esc(a.desc)}">
                    <div class="ach-ico">${a.icon}</div>
                    <div><b>${esc(a.title)}</b><small>${esc(a.desc)}</small></div>
                  </div>`).join('')}
              </div>
            </div>
            <div class="progress-panel panel" style="margin-top:14px">
              <h2>Экзамены</h2>
              <p class="panel-sub">Лучшие результаты по уровням.</p>
              <div class="exams-list">
                ${LEVELS.map((level) => {
                  const exam = state.exams[level.id];
                  return `<a class="exam-result-row" href="#/level/${level.id}">
                    <span class="er-level">Уровень ${level.id} · ${esc(level.title)}</span>
                    <span class="er-score">${exam ? `${exam.best}/${exam.total}` : '—'}</span>
                    <span class="er-stars">${exam ? '★'.repeat(exam.stars || 0) : ''}</span>
                    <span class="${exam && exam.passed ? 'er-pass' : 'er-fail'}">${exam ? (exam.passed ? 'сдан' : 'не сдан') : 'нет'}</span>
                  </a>`;
                }).join('')}
                <a class="exam-result-row" href="#/levels">
                  <span class="er-level">🎓 Экзамен Брусники</span>
                  <span class="er-score">${state.finalExam ? `${state.finalExam.best}/${state.finalExam.total}` : '—'}</span>
                  <span class="er-stars">${state.finalExam ? '★'.repeat(state.finalExam.stars || 0) : ''}</span>
                  <span class="${state.finalExam && state.finalExam.passed ? 'er-pass' : 'er-fail'}">${state.finalExam ? (state.finalExam.passed ? 'сдан' : 'не сдан') : 'нет'}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <div class="progress-reset">
          <button class="text-btn" type="button" data-reset>Сбросить весь прогресс</button>
        </div>
        ${catTipHTML('Прогресс — это не гонка. Даже 5 минут в день лучше, чем ноль. Брусника проверяла.')}
      </div>`;

    $('[data-reset]', app)?.addEventListener('click', openResetConfirm);
    bindCatClicks(app);
  }

  /* -------------------------------------------------------
     Modals, toasts, confetti
     ------------------------------------------------------- */

  function openModal(html, options = {}) {
    activeModal = true;
    modalRoot.innerHTML = `
      <div class="modal-backdrop" data-modal-backdrop>
        <div class="modal ${options.small ? 'modal-sm' : ''} ${options.photo ? 'photo-modal' : ''}" role="dialog" aria-modal="true">
          ${html}
        </div>
      </div>`;
    document.body.classList.add('quiz-open');
    const close = $('[data-close-modal]', modalRoot);
    close?.focus();
    modalRoot.querySelector('[data-modal-backdrop]')?.addEventListener('click', (event) => {
      if (event.target === event.currentTarget) closeModal();
    });
    $$('[data-close-modal]', modalRoot).forEach((btn) => btn.addEventListener('click', closeModal));
  }

  function closeModal() {
    if (!modalRoot.innerHTML) return;
    modalRoot.innerHTML = '';
    activeModal = false;
    if (!quiz) document.body.classList.remove('quiz-open');
  }

  function openPhotoViewer(index = 0) {
    const total = CAT_PHOTOS.length;
    const safe = ((index % total) + total) % total;
    const photo = CAT_PHOTOS[safe];
    openModal(`
      <div class="modal-head">
        <div>
          <div class="eyebrow">Фотогалерея</div>
          <h2>Брусника в кадре</h2>
          <p>Настоящие фотографии — без вырезания и фильтров.</p>
        </div>
        <button class="modal-close" type="button" data-close-modal aria-label="Закрыть">${ICONS.close}</button>
      </div>
      <div class="photo-viewer">
        <button class="photo-arrow photo-prev" type="button" data-photo-prev aria-label="Предыдущее фото">${ICONS.back}</button>
        <figure class="photo-main">
          <img src="${photo.src}" alt="${esc(photo.alt)}" style="object-position:${photo.position}">
          <figcaption>
            <div><b>${esc(photo.caption)}</b><span>${esc(photo.note)}</span></div>
            <small>${safe + 1} / ${total}</small>
          </figcaption>
        </figure>
        <button class="photo-arrow photo-next" type="button" data-photo-next aria-label="Следующее фото">${ICONS.arrow}</button>
      </div>
      <div class="photo-thumbs">
        ${CAT_PHOTOS.map((item, i) => `
          <button class="photo-thumb ${i === safe ? 'is-active' : ''}" type="button" data-photo-thumb="${i}" aria-label="Фото: ${esc(item.caption)}">
            <img src="${item.src}" alt="" loading="lazy">
          </button>`).join('')}
      </div>
    `, { photo: true });

    $('[data-photo-prev]', modalRoot)?.addEventListener('click', () => openPhotoViewer(safe - 1));
    $('[data-photo-next]', modalRoot)?.addEventListener('click', () => openPhotoViewer(safe + 1));
    $$('[data-photo-thumb]', modalRoot).forEach((thumb) => {
      thumb.addEventListener('click', () => openPhotoViewer(Number(thumb.dataset.photoThumb)));
    });
  }

  function openCheatSheet() {
    openModal(`
      <div class="modal-head">
        <div>
          <div class="eyebrow">Шпаргалка</div>
          <h2>12 времён на одном листе</h2>
          <p>Формула, маркеры и пример. Подсматривать разрешено — особенно кошке.</p>
        </div>
        <button class="modal-close" type="button" data-close-modal aria-label="Закрыть">${ICONS.close}</button>
      </div>
      <div class="cheat-table">
        <div class="cheat-row head"><span>Время</span><span>Формула</span><span>Маркеры</span><span>Пример</span></div>
        ${TENSES.map((t) => `
          <div class="cheat-row">
            <span class="cr-name">${esc(t.title)}</span>
            <span class="cr-formula">${Array.isArray(t.formulas) && t.formulas.length ? t.formulas.map((variant) => `<span class="cr-formula-line"><b>${esc(variant.label)}</b> ${esc(variant.formula)}</span>`).join('') : esc(t.formula)}</span>
            <span class="cr-markers">${esc(t.markers.slice(0, 3).join(', '))}</span>
            <span class="cr-example">${esc(t.examples[0].en)}${t.examples[0].ru ? `<small>${esc(t.examples[0].ru)}</small>` : ''}</span>
          </div>`).join('')}
      </div>
      <div class="cheat-tip"><img src="${CAT_FACE}" alt="" data-cat><span>Совет Брусники: сначала найди маркер времени, потом выбирай формулу. В 80% случаев этого достаточно.</span></div>
    `);
    bindCatClicks(modalRoot);
  }

  function openResetConfirm() {
    openModal(`
      <div class="modal-head">
        <div>
          <h2>Сбросить прогресс?</h2>
          <p>Это действие нельзя отменить.</p>
        </div>
        <button class="modal-close" type="button" data-close-modal aria-label="Закрыть">${ICONS.close}</button>
      </div>
      <p class="confirm-text">Пройденные уроки, экзамены, отметки глаголов и достижения исчезнут. <b>Брусника расстроится</b>, но потом поможет начать заново.</p>
      <div class="confirm-actions">
        <button class="btn btn-secondary" type="button" data-close-modal>Оставить прогресс</button>
        <button class="btn" type="button" data-confirm-reset>Да, сбросить</button>
      </div>
    `, { small: true });
    $('[data-confirm-reset]', modalRoot)?.addEventListener('click', () => {
      const sound = state.sound;
      state = freshState();
      state.sound = sound;
      saveState();
      closeModal();
      updateChrome();
      navigate('#/');
      toast('Новый старт', 'Брусника уже точит когти для новой попытки. Мяу!', '🐾');
    });
  }

  function toast(title, text, icon = '🐾') {
    if (!toastRoot) return;
    const el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = `
      <img src="${CAT_FACE}" alt="">
      <div><b>${esc(title)}</b><span>${esc(text)}</span></div>
      <span class="toast-ico">${icon}</span>`;
    toastRoot.appendChild(el);
    setTimeout(() => {
      el.classList.add('out');
      setTimeout(() => el.remove(), 320);
    }, 4200);
  }

  function checkAchievements() {
    const newly = [];
    ACHIEVEMENTS.forEach((achievement) => {
      if (!state.achievements.includes(achievement.id) && achievement.check(state)) {
        state.achievements.push(achievement.id);
        newly.push(achievement);
      }
    });
    if (newly.length) {
      saveState();
      newly.forEach((achievement, index) => {
        setTimeout(() => {
          toast(`Достижение: ${achievement.title}`, achievement.desc, achievement.icon);
          sfx('complete');
        }, index * 900);
      });
    }
  }

  function confetti() {
    const root = $('#confetti-root');
    if (!root) return;
    const colors = ['#E8641C', '#F5A03C', '#FFC078', '#F1B33B', '#3F8458', '#FFE2C4'];
    for (let i = 0; i < 55; i += 1) {
      const piece = document.createElement('span');
      piece.className = 'confetti-piece';
      piece.style.left = `${Math.random() * 100}%`;
      piece.style.background = colors[i % colors.length];
      piece.style.animationDuration = `${2.2 + Math.random() * 1.8}s`;
      piece.style.animationDelay = `${Math.random() * 0.5}s`;
      piece.style.transform = `rotate(${Math.random() * 180}deg)`;
      piece.style.width = `${6 + Math.random() * 6}px`;
      piece.style.height = `${10 + Math.random() * 8}px`;
      root.appendChild(piece);
      setTimeout(() => piece.remove(), 4200);
    }
  }

  function bindCatClicks(root = document) {
    $$('[data-cat]', root).forEach((img) => {
      if (img.dataset.catBound) return;
      img.dataset.catBound = '1';
      img.addEventListener('click', () => {
        img.classList.remove('cat-wiggle');
        void img.offsetWidth;
        img.classList.add('cat-wiggle');
        playMeow();
        const phrase = pickRandom(CAT_TIPS.concat(CAT_PLAYFUL));
        if (Math.random() < 0.6) toast('Мяу!', phrase, '🐾');
      });
    });
  }

  /* -------------------------------------------------------
     Global events / init
     ------------------------------------------------------- */

  function closeMobileNav() {
    document.body.classList.remove('nav-open');
    $('#menu-toggle')?.setAttribute('aria-expanded', 'false');
  }

  function bindGlobalEvents() {
    $('#sound-toggle')?.addEventListener('click', () => {
      state.sound = !state.sound;
      saveState();
      updateChrome();
      if (state.sound) playMeow();
      else stopMeows();
      toast(state.sound ? 'Звук включён' : 'Звук выключен', state.sound ? 'Теперь Брусника озвучивает глаголы и мяукает.' : 'Тишина. Кошка не против.', state.sound ? '🔊' : '🔇');
    });

    $('#meow-btn')?.addEventListener('click', () => {
      if (playMeow(null, { feedback: true })) pulseMeowButton($('#meow-btn'));
    });

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-meow]');
      if (!trigger) return;
      event.preventDefault();
      if (playMeow(Number(trigger.dataset.meow), { feedback: true })) pulseMeowButton(trigger);
    });

    $('#menu-toggle')?.addEventListener('click', () => {
      const open = document.body.classList.toggle('nav-open');
      $('#menu-toggle')?.setAttribute('aria-expanded', String(open));
    });

    $$('.main-nav a, .brand').forEach((link) => {
      link.addEventListener('click', () => {
        closeMobileNav();
      });
    });

    document.addEventListener('click', (event) => {
      if (!document.body.classList.contains('nav-open')) return;
      if (event.target.closest('.main-nav') || event.target.closest('#menu-toggle')) return;
      closeMobileNav();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        if (activeModal) {
          closeModal();
          return;
        }
        if (quiz) {
          closeQuiz(true);
          return;
        }
        document.body.classList.remove('nav-open');
      }
      if (activeModal || !quiz) return;
      if (event.defaultPrevented) return;
      if (quiz.index >= quiz.questions.length) return;
      const q = currentQuestion();
      if (!q) return;

      if (!quiz.answered) {
        if (q.type === 'choice' && /^[1-4]$/.test(event.key)) {
          const option = q._options[Number(event.key) - 1];
          if (option) {
            event.preventDefault();
            submitChoice(option);
          }
        } else if (q.type === 'input' && event.key === 'Enter' && event.target.tagName !== 'BUTTON') {
          event.preventDefault();
          checkInputAnswer();
        } else if (q.type === 'order' && event.key === 'Enter' && event.target.tagName !== 'BUTTON') {
          event.preventDefault();
          checkOrderAnswer();
        }
      } else if (event.key === 'Enter' && event.target.tagName !== 'BUTTON') {
        event.preventDefault();
        nextQuestion();
      }
    });

    $$('.footer-links [data-cheatsheet]').forEach((btn) => btn.addEventListener('click', openCheatSheet));

    document.addEventListener('click', (event) => {
      const trigger = event.target.closest('[data-start-translation]');
      if (!trigger) return;
      event.preventDefault();
      startTranslationSession();
    });

    // One-time migration of achievements when opening an old save.
    const missing = ACHIEVEMENTS.filter((a) => state.achievements.includes(a.id) === false && a.check(state));
    if (missing.length) {
      // Silent migration: claim legacy achievements without spamming toasts.
      missing.forEach((a) => state.achievements.push(a.id));
      saveState();
    }
  }

  /* -------------------------------------------------------
     Boot
     ------------------------------------------------------- */

  function init() {
    updateChrome();
    bindGlobalEvents();
    if (!location.hash) {
      history.replaceState(null, '', '#/');
    }
    render();
  }

  init();
})();
