/**
 * Color Sprout — Main application controller.
 * Manages Explore flashcards, Find It quiz, Mix Lab, Sort It game, and Sticker Book.
 */
(function () {
  const { COLORS, MIX_JARS, MIX_RECIPES, BADGES, getRecipe } = window.COLOR_SPROUT_DATA;
  const ART = window.COLOR_SPROUT_ART;
  const AUDIO = window.COLOR_SPROUT_AUDIO;
  const CONFETTI = window.COLOR_SPROUT_CONFETTI;

  const STORAGE_KEY = 'color_sprout_progress_v1';

  const defaultProgress = () => ({
    stars: 0,
    explored: [],
    mixes: [],
    quizCorrect: 0,
    sortRounds: 0,
    voice: true,
    sfx: true,
  });

  function loadProgress() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultProgress();
      const parsed = JSON.parse(raw);
      return {
        ...defaultProgress(),
        ...parsed,
        explored: Array.isArray(parsed.explored) ? parsed.explored : [],
        mixes: Array.isArray(parsed.mixes) ? parsed.mixes : [],
      };
    } catch (_) {
      return defaultProgress();
    }
  }

  let progress = loadProgress();

  function saveProgress() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch (_) {
      // Ignore storage errors (private browsing, quota).
    }
  }

  const state = {
    mode: 'explore',
    exploreSet: 'core', // 'core' | 'all'
    spotlightColorId: null,

    quizDiff: 'easy', // 'easy' | 'medium' | 'hard'
    quizHints: false,
    quizStreak: 0,
    quizQuestion: null,
    quizLocked: false,
    quizAutoTimer: null,

    mixSlot1: null,
    mixSlot2: null,
    mixChallenge: null,

    sortBasketCount: 2,
    sortColors: [],
    sortItems: [],
    sortSelectedItemId: null,
    sortDraggingItemId: null,
    sortPlaced: {}, // colorId -> [item]
    sortComplete: false,
  };

  // DOM helpers
  const $ = (id) => document.getElementById(id);

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function getExploreColors() {
    return state.exploreSet === 'core'
      ? COLORS.filter((c) => c.group === 'core')
      : COLORS;
  }

  function findColor(id) {
    return COLORS.find((c) => c.id === id);
  }

  function addStars(amount) {
    progress.stars += amount;
    saveProgress();
    updateStarCounter(true);
  }

  function updateStarCounter(animate) {
    const el = $('star-count-value');
    const pill = $('open-stickers-btn');
    el.textContent = String(progress.stars);
    if (animate) {
      pill.classList.remove('pulse-pop');
      void pill.offsetWidth;
      pill.classList.add('pulse-pop');
    }
  }

  function syncAudioToggles() {
    AUDIO.setVoiceEnabled(progress.voice);
    AUDIO.setSfxEnabled(progress.sfx);

    const voiceBtn = $('toggle-voice-btn');
    voiceBtn.classList.toggle('is-on', progress.voice);
    voiceBtn.setAttribute('aria-pressed', String(progress.voice));

    const sfxBtn = $('toggle-sfx-btn');
    sfxBtn.classList.toggle('is-on', progress.sfx);
    sfxBtn.setAttribute('aria-pressed', String(progress.sfx));
  }

  function setMode(mode) {
    if (state.quizAutoTimer) {
      clearTimeout(state.quizAutoTimer);
      state.quizAutoTimer = null;
    }
    state.mode = mode;
    AUDIO.playPop();

    document.querySelectorAll('.mode-tab').forEach((btn) => {
      const active = btn.dataset.mode === mode;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('.view-panel').forEach((panel) => {
      const active = panel.id === `view-${mode}`;
      panel.hidden = !active;
      panel.classList.toggle('is-active', active);
    });

    if (mode === 'explore') {
      closeSpotlight();
      renderExploreGrid();
    } else if (mode === 'quiz') {
      nextQuizQuestion();
    } else if (mode === 'mix') {
      renderMixLab();
    } else if (mode === 'sort') {
      startSortRound();
    }
  }

  /* ========================================================================
     EXPLORE MODE
     ======================================================================== */

  function renderExploreGrid() {
    const grid = $('explore-grid');
    const colors = getExploreColors();
    grid.innerHTML = '';

    colors.forEach((color) => {
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.id = `explore-tile-${color.id}`;
      tile.className = 'color-tile';
      tile.dataset.pal = color.id;
      tile.style.setProperty('--pal-color', color.hex);
      tile.setAttribute('role', 'listitem');
      tile.setAttribute('aria-label', `Learn the color ${color.name}`);

      const isExplored = progress.explored.includes(color.id);
      const starBadge = isExplored
        ? `<span class="tile-explored-star" aria-label="Explored">
             <svg viewBox="0 0 24 24" width="16" height="16" fill="#FBBF24" stroke="#B45309" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true">
               <path d="M12 2.5 14.9 8.4l6.5.9-4.7 4.6 1.1 6.5L12 17.3l-5.8 3.1 1.1-6.5-4.7-4.6 6.5-.9L12 2.5Z"/>
             </svg>
           </span>`
        : '';

      tile.innerHTML = `
        ${starBadge}
        <span class="tile-swatch ${color.isWhite ? 'is-white' : ''}" style="background-color: ${color.hex}">
          <span class="pal-sparkle one" aria-hidden="true">✦</span>
          <span class="pal-sparkle two" aria-hidden="true">✧</span>
          <span class="pal-face" aria-hidden="true">
            <span class="pal-eye"></span><span class="pal-eye"></span>
            <span class="pal-cheek left"></span><span class="pal-cheek right"></span>
            <span class="pal-smile"></span>
          </span>
          <span class="tile-mini-preview" aria-hidden="true">${ART.getObject(({red:'ladybug', orange:'pumpkin', purple:'butterfly', black:'penguin', white:'snowman'})[color.id] || color.examples[0].id)}</span>
        </span>
        <span class="tile-name">${color.name}</span>
      `;

      tile.addEventListener('click', () => openSpotlight(color.id));
      grid.appendChild(tile);
    });
  }

  function openSpotlight(colorId) {
    const colors = getExploreColors();
    const index = colors.findIndex((c) => c.id === colorId);
    const color = index >= 0 ? colors[index] : colors[0];
    if (!color) return;

    state.spotlightColorId = color.id;
    $('explore-grid').hidden = true;
    const card = $('spotlight-card');
    card.hidden = false;

    const blob = $('spotlight-blob');
    blob.style.backgroundColor = color.hex;
    blob.classList.toggle('is-white', Boolean(color.isWhite));
    jiggleElement(blob);

    const word = $('spotlight-word');
    word.textContent = color.name;
    word.style.color = color.textHex;

    $('spotlight-examples-heading').textContent = `Things that are ${color.name}`;
    $('spotlight-fact').textContent = color.fact;
    $('spotlight-counter').textContent = `${Math.max(index, 0) + 1} / ${colors.length}`;

    const exRow = $('spotlight-examples');
    exRow.innerHTML = '';
    color.examples.forEach((ex) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'example-card';
      btn.setAttribute('aria-label', `${color.name} ${ex.label}`);
      btn.innerHTML = `
        <span class="example-svg">${ART.getObject(ex.id)}</span>
        <span class="example-label">${ex.label}</span>
      `;
      btn.addEventListener('click', () => {
        jiggleElement(btn);
        AUDIO.playPop();
        AUDIO.speak(ex.phrase);
      });
      exRow.appendChild(btn);
    });

    const isNew = !progress.explored.includes(color.id);
    if (isNew) {
      progress.explored.push(color.id);
      addStars(1);
    }

    AUDIO.playPop();
    AUDIO.speak(color.name);
  }

  function closeSpotlight() {
    state.spotlightColorId = null;
    $('spotlight-card').hidden = true;
    $('explore-grid').hidden = false;
    renderExploreGrid();
  }

  function stepSpotlight(delta) {
    const colors = getExploreColors();
    const idx = colors.findIndex((c) => c.id === state.spotlightColorId);
    if (idx < 0) return;
    const nextIdx = (idx + delta + colors.length) % colors.length;
    openSpotlight(colors[nextIdx].id);
  }

  function jiggleElement(el) {
    el.classList.remove('jiggle');
    void el.offsetWidth;
    el.classList.add('jiggle');
  }

  /* ========================================================================
     FIND IT (QUIZ MODE)
     ======================================================================== */

  function getQuizConfig() {
    if (state.quizDiff === 'easy') {
      return { pool: COLORS.filter((c) => c.group === 'core'), count: 3, allowObjects: false };
    }
    if (state.quizDiff === 'medium') {
      return { pool: COLORS.filter((c) => c.group === 'core'), count: 4, allowObjects: true };
    }
    return { pool: COLORS, count: 6, allowObjects: true };
  }

  function nextQuizQuestion() {
    if (state.quizAutoTimer) {
      clearTimeout(state.quizAutoTimer);
      state.quizAutoTimer = null;
    }
    state.quizLocked = false;
    $('quiz-next-btn').hidden = true;

    const cfg = getQuizConfig();
    const previousTarget = state.quizQuestion ? state.quizQuestion.target.id : null;
    const candidates = cfg.pool.filter((c) => c.id !== previousTarget);
    const target = candidates[Math.floor(Math.random() * candidates.length)] || cfg.pool[0];

    const distractors = shuffle(cfg.pool.filter((c) => c.id !== target.id)).slice(0, cfg.count - 1);
    const options = shuffle([target, ...distractors]).map((color) => {
      const example = color.examples[Math.floor(Math.random() * color.examples.length)];
      return { color, example };
    });

    const isObjectMode = cfg.allowObjects && Math.random() < 0.45;
    state.quizQuestion = { target, options, isObjectMode };

    $('quiz-kind-label').textContent = isObjectMode ? 'Picture Match' : 'Color Match';
    const promptEl = $('quiz-prompt-text');
    const promptColor = target.isWhite ? '#475569' : target.id === 'yellow' ? '#B45309' : target.hex;
    promptEl.innerHTML = isObjectMode
      ? `Which picture is <strong id="quiz-target-word" style="color:${promptColor}">${target.name}</strong>?`
      : `Can you find <strong id="quiz-target-word" style="color:${promptColor}">${target.name}</strong>?`;

    const feedback = $('quiz-feedback');
    feedback.className = 'feedback-text';
    feedback.textContent = isObjectMode
      ? `Tap the ${target.name.toLowerCase()} picture to win a star!`
      : `Tap the ${target.name.toLowerCase()} card to win a star!`;

    renderQuizOptions();
    speakQuizPrompt();
  }

  function speakQuizPrompt() {
    if (!state.quizQuestion) return;
    const { target, isObjectMode } = state.quizQuestion;
    const phrase = isObjectMode
      ? `Which picture is ${target.name}?`
      : `Can you find ${target.name}?`;
    AUDIO.speak(phrase);
  }

  function renderQuizOptions() {
    const container = $('quiz-options');
    const { options, isObjectMode } = state.quizQuestion;
    container.className = `quiz-options ${options.length === 4 ? 'cols-2' : 'cols-3'}`;
    container.innerHTML = '';

    options.forEach(({ color, example }) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `quiz-opt-${color.id}`;
      btn.className = 'quiz-option-card';
      btn.setAttribute('aria-label', isObjectMode ? `${example.label}` : `Color choice`);

      const visual = isObjectMode
        ? `<span class="quiz-option-svg">${ART.getObject(example.id)}</span>`
        : `<span class="quiz-option-swatch ${color.isWhite ? 'is-white' : ''}" style="background-color: ${color.hex}"></span>`;

      const wordLabel = state.quizHints
        ? `<span class="quiz-option-word">${isObjectMode ? `${example.label} (${color.name})` : color.name}</span>`
        : isObjectMode
          ? `<span class="quiz-option-word">${example.label}</span>`
          : '';

      btn.innerHTML = `${visual}${wordLabel}`;
      btn.addEventListener('click', () => handleQuizAnswer(btn, color, example));
      container.appendChild(btn);
    });
  }

  function handleQuizAnswer(btn, color, example) {
    if (state.quizLocked || !state.quizQuestion) return;
    const { target, isObjectMode } = state.quizQuestion;
    const feedback = $('quiz-feedback');

    if (color.id === target.id) {
      state.quizLocked = true;
      state.quizStreak += 1;
      progress.quizCorrect += 1;
      addStars(1);
      $('quiz-streak-value').textContent = String(state.quizStreak);

      btn.classList.add('is-correct');
      btn.insertAdjacentHTML(
        'beforeend',
        `<span class="quiz-check-badge" aria-hidden="true">
           <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5L20 7"/></svg>
         </span>`
      );
      if (!state.quizHints && !isObjectMode) {
        btn.insertAdjacentHTML('beforeend', `<span class="quiz-option-word">${color.name}</span>`);
      }

      const praise = isObjectMode
        ? `Yay! The ${example.label.toLowerCase()} is ${color.name}!`
        : `Yay! You found ${color.name}!`;
      feedback.className = 'feedback-text is-good';
      feedback.textContent = praise;
      $('quiz-next-btn').hidden = false;

      AUDIO.playSuccess();
      AUDIO.speak(praise);
      CONFETTI.burst(48, 0.48);

      state.quizAutoTimer = setTimeout(() => {
        if (state.mode === 'quiz' && state.quizLocked) {
          nextQuizQuestion();
        }
      }, 2400);
    } else {
      state.quizStreak = 0;
      $('quiz-streak-value').textContent = '0';
      btn.classList.remove('is-wrong');
      void btn.offsetWidth;
      btn.classList.add('is-wrong');

      const msg = isObjectMode
        ? `Almost! That ${example.label.toLowerCase()} is ${color.name}. Try again!`
        : `Almost! That's ${color.name}. Try again!`;
      feedback.className = 'feedback-text is-try';
      feedback.textContent = msg;

      AUDIO.playWrong();
      AUDIO.speak(msg);
    }
  }

  /* ========================================================================
     MIX LAB
     ======================================================================== */

  function renderMixLab() {
    const jarsWrap = document.querySelector('.mix-jars');
    jarsWrap.innerHTML = '';

    MIX_JARS.forEach((jar) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = `mix-jar-${jar.id}`;
      btn.className = 'paint-jar-btn';
      if (state.mixSlot1 === jar.id || state.mixSlot2 === jar.id) {
        btn.classList.add('is-selected');
      }
      btn.setAttribute('aria-label', `Add ${jar.name} paint`);
      btn.innerHTML = `
        ${ART.getPaintJar(jar.hex, jar.isWhite)}
        <span class="jar-label">${jar.name}</span>
      `;
      btn.addEventListener('click', () => handleJarPick(jar.id));
      jarsWrap.appendChild(btn);
    });

    updateMixSlots();
    renderMixRecipes();
    updateMixChallengeUI();
  }

  function handleJarPick(jarId) {
    const jar = MIX_JARS.find((j) => j.id === jarId);
    if (!jar) return;
    AUDIO.playDrop();

    if (!state.mixSlot1) {
      state.mixSlot1 = jarId;
      $('mix-feedback').className = 'feedback-text';
      $('mix-feedback').textContent = `Great! Now pick a second color to mix with ${jar.name}!`;
      AUDIO.speak(jar.name);
    } else if (!state.mixSlot2) {
      state.mixSlot2 = jarId;
      evaluateMix();
    } else {
      // Starting a fresh mix right away keeps flow effortless for kids!
      state.mixSlot1 = jarId;
      state.mixSlot2 = null;
      resetMixBowlVisual();
      $('mix-feedback').className = 'feedback-text';
      $('mix-feedback').textContent = `Great! Now pick a second color to mix with ${jar.name}!`;
      AUDIO.speak(jar.name);
    }

    renderMixLab();
  }

  function updateMixSlots() {
    const slot1El = $('mix-slot-1');
    const slot2El = $('mix-slot-2');

    const j1 = MIX_JARS.find((j) => j.id === state.mixSlot1);
    const j2 = MIX_JARS.find((j) => j.id === state.mixSlot2);

    applySlotVisual(slot1El, j1, 'Pick 1st');
    applySlotVisual(slot2El, j2, 'Pick 2nd');
  }

  function applySlotVisual(el, jar, emptyLabel) {
    const drop = el.querySelector('.mix-slot-drop');
    const label = el.querySelector('.mix-slot-label');
    if (jar) {
      el.classList.add('has-color');
      drop.style.backgroundColor = jar.hex;
      label.textContent = jar.name;
    } else {
      el.classList.remove('has-color');
      drop.style.backgroundColor = '';
      label.textContent = emptyLabel;
    }
  }

  function resetMixBowlVisual() {
    const liquid = $('mix-liquid');
    const nameEl = $('mix-result-name');
    liquid.style.backgroundColor = '#F4EDE2';
    nameEl.textContent = '?';
    nameEl.style.color = 'var(--ink-muted)';
    $('mix-result-bowl').classList.remove('is-swirling');
  }

  function evaluateMix() {
    const j1 = MIX_JARS.find((j) => j.id === state.mixSlot1);
    const j2 = MIX_JARS.find((j) => j.id === state.mixSlot2);
    const bowl = $('mix-result-bowl');
    const liquid = $('mix-liquid');
    const nameEl = $('mix-result-name');
    const feedback = $('mix-feedback');

    const recipe = getRecipe(state.mixSlot1, state.mixSlot2);

    bowl.classList.remove('is-swirling');
    void bowl.offsetWidth;
    bowl.classList.add('is-swirling');

    if (state.mixSlot1 === state.mixSlot2) {
      liquid.style.backgroundColor = j1.hex;
      nameEl.textContent = j1.name;
      nameEl.style.color = j1.textHex;
      feedback.className = 'feedback-text is-try';
      feedback.textContent = `${j1.name} + ${j1.name} is still ${j1.name}! Try two different jars!`;
      AUDIO.speak(`Still ${j1.name}! Try mixing two different colors.`);
      return;
    }

    if (recipe) {
      liquid.style.backgroundColor = recipe.hex;
      nameEl.textContent = recipe.name;
      nameEl.style.color = recipe.textHex;

      const isNewDiscovery = !progress.mixes.includes(recipe.key);
      if (isNewDiscovery) {
        progress.mixes.push(recipe.key);
        addStars(2);
      }

      const matchedChallenge = state.mixChallenge && state.mixChallenge.key === recipe.key;
      if (matchedChallenge) {
        addStars(2);
        const msg = `You did it! ${j1.name} and ${j2.name} make ${recipe.name}!`;
        feedback.className = 'feedback-text is-good';
        feedback.textContent = msg;
        AUDIO.playSuccess();
        AUDIO.speak(msg);
        CONFETTI.burst(65, 0.45);
        setTimeout(() => {
          if (state.mixChallenge && state.mixChallenge.key === recipe.key) {
            pickMixChallenge();
          }
        }, 2200);
      } else {
        const msg = isNewDiscovery
          ? `New color discovered! ${j1.name} + ${j2.name} = ${recipe.name}!`
          : `${j1.name} + ${j2.name} = ${recipe.name}!`;
        feedback.className = 'feedback-text is-good';
        feedback.textContent = msg;
        AUDIO.playMixMagic();
        AUDIO.speak(`${j1.name} and ${j2.name} make ${recipe.name}!`);
        if (isNewDiscovery) CONFETTI.burst(42, 0.46);
      }
      return;
    }

    // Fallback for uncommon mixes not in the 9 core recipes (e.g., yellow + black = olive)
    liquid.style.backgroundColor = '#6B5B4B';
    nameEl.textContent = 'Muddy Mix';
    nameEl.style.color = '#FFFFFF';
    feedback.className = 'feedback-text';
    feedback.textContent = `Whoa, a silly muddy mix! Try another pair to find a recipe!`;
    AUDIO.speak('Ooh, a muddy mix! Try another pair!');
  }

  function clearMixBowl() {
    state.mixSlot1 = null;
    state.mixSlot2 = null;
    resetMixBowlVisual();
    $('mix-feedback').className = 'feedback-text';
    $('mix-feedback').textContent = 'Tap any two paint jars to mix them together!';
    AUDIO.playPop();
    renderMixLab();
  }

  function renderMixRecipes() {
    $('mix-progress-label').textContent = `${progress.mixes.length} / ${MIX_RECIPES.length} Mixes`;
    const grid = $('mix-recipes-grid');
    grid.innerHTML = '';

    MIX_RECIPES.forEach((recipe) => {
      const discovered = progress.mixes.includes(recipe.key);
      const jA = MIX_JARS.find((j) => j.id === recipe.a);
      const jB = MIX_JARS.find((j) => j.id === recipe.b);

      const chip = document.createElement('div');
      chip.className = `recipe-chip ${discovered ? 'is-discovered' : ''}`;
      chip.innerHTML = `
        <span class="recipe-dots">
          <span class="recipe-dot ${discovered ? '' : 'is-mystery'}" style="${discovered ? `background:${jA.hex}` : ''}"></span>
          <span>+</span>
          <span class="recipe-dot ${discovered ? '' : 'is-mystery'}" style="${discovered ? `background:${jB.hex}` : ''}"></span>
          <span>=</span>
          <span class="recipe-dot ${discovered ? '' : 'is-mystery'}" style="${discovered ? `background:${recipe.hex}` : ''}"></span>
        </span>
        <strong>${discovered ? recipe.name : '???'}</strong>
      `;
      grid.appendChild(chip);
    });
  }

  function pickMixChallenge() {
    const remaining = MIX_RECIPES.filter((r) => !state.mixChallenge || r.key !== state.mixChallenge.key);
    state.mixChallenge = remaining[Math.floor(Math.random() * remaining.length)];
    clearMixBowl();
    updateMixChallengeUI();
    AUDIO.speak(`Can you make ${state.mixChallenge.name}?`);
  }

  function updateMixChallengeUI() {
    const banner = $('mix-challenge-banner');
    if (state.mixChallenge) {
      banner.hidden = false;
      $('mix-challenge-text').innerHTML = `Can you make <strong>${state.mixChallenge.name}</strong>?`;
    } else {
      banner.hidden = true;
    }
  }

  /* ========================================================================
     SORT IT GAME
     ======================================================================== */

  function startSortRound() {
    state.sortSelectedItemId = null;
    state.sortComplete = false;
    $('sort-next-round-btn').hidden = true;

    const corePool = COLORS.filter((c) => c.group === 'core');
    const chosenColors = shuffle(corePool).slice(0, state.sortBasketCount);
    state.sortColors = chosenColors;
    state.sortPlaced = {};
    chosenColors.forEach((c) => {
      state.sortPlaced[c.id] = [];
    });

    const items = [];
    chosenColors.forEach((color) => {
      const picks = shuffle(color.examples).slice(0, 2);
      picks.forEach((ex) => {
        items.push({
          uid: `${color.id}-${ex.id}`,
          colorId: color.id,
          colorName: color.name,
          id: ex.id,
          label: ex.label,
        });
      });
    });

    state.sortItems = shuffle(items);
    const feedback = $('sort-feedback');
    feedback.className = 'feedback-text';
    feedback.textContent = 'Pick a picture and put it in its color basket!';

    renderSortUI();
    AUDIO.speak(`Sort the pictures into ${chosenColors.map((c) => c.name).join(' and ')} baskets!`);
  }

  function renderSortUI() {
    const tray = $('sort-tray');
    tray.innerHTML = '';

    if (state.sortItems.length === 0) {
      tray.innerHTML = `<div class="sort-tray-empty">All sorted! Fantastic job!</div>`;
    } else {
      state.sortItems.forEach((item) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.id = `sort-item-${item.uid}`;
        btn.className = 'sort-item-btn';
        if (state.sortSelectedItemId === item.uid) {
          btn.classList.add('is-selected');
        }
        btn.draggable = true;
        btn.setAttribute('aria-label', `${item.label}. Tap then choose a basket.`);
        btn.innerHTML = `
          <span class="sort-item-svg">${ART.getObject(item.id)}</span>
          <span class="sort-item-name">${item.label}</span>
        `;

        btn.addEventListener('click', () => {
          state.sortSelectedItemId = state.sortSelectedItemId === item.uid ? null : item.uid;
          AUDIO.playPop();
          if (state.sortSelectedItemId) {
            AUDIO.speak(item.label);
            $('sort-feedback').className = 'feedback-text';
            $('sort-feedback').textContent = `Now tap the right basket for the ${item.label.toLowerCase()}!`;
          }
          renderSortUI();
        });

        btn.addEventListener('dragstart', (e) => {
          state.sortDraggingItemId = item.uid;
          state.sortSelectedItemId = item.uid;
          if (e.dataTransfer) {
            e.dataTransfer.setData('text/plain', item.uid);
          }
        });

        btn.addEventListener('dragend', () => {
          state.sortDraggingItemId = null;
        });

        tray.appendChild(btn);
      });
    }

    const basketsWrap = $('sort-baskets');
    basketsWrap.className = `sort-baskets cols-${state.sortColors.length}`;
    basketsWrap.innerHTML = '';

    state.sortColors.forEach((color) => {
      const basket = document.createElement('button');
      basket.type = 'button';
      basket.id = `sort-basket-${color.id}`;
      basket.className = 'sort-basket';
      basket.style.borderColor = color.hex;
      basket.setAttribute('aria-label', `${color.name} basket`);

      const placedItems = state.sortPlaced[color.id] || [];
      const miniHtml = placedItems
        .map((it) => `<span class="basket-mini-item" title="${it.label}">${ART.getObject(it.id)}</span>`)
        .join('');

      basket.innerHTML = `
        <span class="basket-rim ${color.isWhite ? 'is-white' : ''}" style="background:${color.hex}; color:${color.textHex}">${color.name}</span>
        <span class="basket-items">${miniHtml}</span>
      `;

      basket.addEventListener('click', () => {
        if (!state.sortSelectedItemId) {
          AUDIO.speak(`${color.name} basket! Pick a picture first.`);
          $('sort-feedback').className = 'feedback-text';
          $('sort-feedback').textContent = `Tap a picture above, then tap the ${color.name} basket!`;
          return;
        }
        tryPlaceSortItem(state.sortSelectedItemId, color, basket);
      });

      basket.addEventListener('dragover', (e) => {
        e.preventDefault();
        basket.classList.add('is-dragover');
      });

      basket.addEventListener('dragleave', () => {
        basket.classList.remove('is-dragover');
      });

      basket.addEventListener('drop', (e) => {
        e.preventDefault();
        basket.classList.remove('is-dragover');
        const uid = (e.dataTransfer && e.dataTransfer.getData('text/plain')) || state.sortDraggingItemId;
        if (uid) {
          tryPlaceSortItem(uid, color, basket);
        }
      });

      basketsWrap.appendChild(basket);
    });
  }

  function tryPlaceSortItem(uid, basketColor, basketEl) {
    const item = state.sortItems.find((it) => it.uid === uid);
    if (!item) return;

    const feedback = $('sort-feedback');
    if (item.colorId === basketColor.id) {
      state.sortItems = state.sortItems.filter((it) => it.uid !== uid);
      state.sortPlaced[basketColor.id].push(item);
      state.sortSelectedItemId = null;

      if (state.sortItems.length === 0) {
        state.sortComplete = true;
        progress.sortRounds += 1;
        addStars(3);
        feedback.className = 'feedback-text is-good';
        feedback.textContent = 'Awesome sorting! You earned 3 bonus stars!';
        $('sort-next-round-btn').hidden = false;
        AUDIO.playSuccess();
        AUDIO.speak('Awesome sorting! You put every picture in the right basket!');
        CONFETTI.burst(72, 0.45);
      } else {
        feedback.className = 'feedback-text is-good';
        feedback.textContent = `Yes! The ${item.label.toLowerCase()} goes in ${basketColor.name}!`;
        AUDIO.playDrop();
        AUDIO.speak(`Yes! ${basketColor.name}!`);
      }

      renderSortUI();
      const updatedBasket = $(`sort-basket-${basketColor.id}`);
      if (updatedBasket) {
        updatedBasket.classList.add('is-pop');
      }
    } else {
      basketEl.classList.remove('is-wrong');
      void basketEl.offsetWidth;
      basketEl.classList.add('is-wrong');
      feedback.className = 'feedback-text is-try';
      feedback.textContent = `Oops! Look closely at the ${item.label.toLowerCase()}—is it ${basketColor.name}?`;
      AUDIO.playWrong();
      AUDIO.speak(`Try another basket for the ${item.label.toLowerCase()}!`);
    }
  }

  /* ========================================================================
     STICKER BOOK MODAL
     ======================================================================== */

  function openStickerBook() {
    AUDIO.playPop();
    $('stat-stars').textContent = String(progress.stars);
    $('stat-colors').textContent = `${progress.explored.length}/${COLORS.length}`;
    $('stat-mixes').textContent = `${progress.mixes.length}/${MIX_RECIPES.length}`;

    const colorsGrid = $('sticker-colors-grid');
    colorsGrid.innerHTML = '';
    COLORS.forEach((c) => {
      const earned = progress.explored.includes(c.id);
      const cell = document.createElement('div');
      cell.className = `sticker-color-cell ${earned ? 'is-earned' : ''}`;
      cell.innerHTML = `
        <span class="sticker-swatch" style="background:${c.hex}"></span>
        <span>${c.name}</span>
      `;
      colorsGrid.appendChild(cell);
    });

    const badgesGrid = $('sticker-badges-grid');
    badgesGrid.innerHTML = '';
    BADGES.forEach((b) => {
      const earned = b.check(progress);
      const card = document.createElement('div');
      card.className = `badge-card ${earned ? 'is-earned' : ''}`;
      card.innerHTML = `
        <span class="badge-icon">${ART.getBadgeIcon(b.id)}</span>
        <span class="badge-copy">
          <strong>${b.title}</strong>
          <span>${earned ? 'Earned!' : b.desc}</span>
        </span>
      `;
      badgesGrid.appendChild(card);
    });

    $('sticker-modal').hidden = false;
    $('close-stickers-btn').focus();
  }

  function closeStickerBook() {
    $('sticker-modal').hidden = true;
    $('open-stickers-btn').focus();
  }

  /* ========================================================================
     WIRE EVENTS & BOOT
     ======================================================================== */

  function initEvents() {
    $('brand-home-btn').addEventListener('click', () => setMode('explore'));

    $('toggle-voice-btn').addEventListener('click', () => {
      progress.voice = !progress.voice;
      saveProgress();
      syncAudioToggles();
      if (progress.voice) AUDIO.speak('Voice on!');
    });

    $('toggle-sfx-btn').addEventListener('click', () => {
      progress.sfx = !progress.sfx;
      saveProgress();
      syncAudioToggles();
      if (progress.sfx) AUDIO.playPop();
    });

    $('open-stickers-btn').addEventListener('click', openStickerBook);
    $('close-stickers-btn').addEventListener('click', closeStickerBook);
    $('sticker-done-btn').addEventListener('click', closeStickerBook);
    $('sticker-modal').addEventListener('click', (e) => {
      if (e.target === $('sticker-modal')) closeStickerBook();
    });

    $('reset-progress-btn').addEventListener('click', () => {
      if (window.confirm('Reset all collected stars, colors, and badges on this device?')) {
        const keepVoice = progress.voice;
        const keepSfx = progress.sfx;
        progress = { ...defaultProgress(), voice: keepVoice, sfx: keepSfx };
        saveProgress();
        updateStarCounter(false);
        renderExploreGrid();
        renderMixLab();
        openStickerBook();
      }
    });

    document.querySelectorAll('.mode-tab').forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.mode));
    });

    // Explore toggles
    [$('set-core-btn'), $('set-all-btn')].forEach((btn) => {
      btn.addEventListener('click', () => {
        state.exploreSet = btn.dataset.set;
        $('set-core-btn').classList.toggle('is-active', state.exploreSet === 'core');
        $('set-core-btn').setAttribute('aria-pressed', String(state.exploreSet === 'core'));
        $('set-all-btn').classList.toggle('is-active', state.exploreSet === 'all');
        $('set-all-btn').setAttribute('aria-pressed', String(state.exploreSet === 'all'));
        AUDIO.playPop();
        if (state.spotlightColorId) {
          const exists = getExploreColors().some((c) => c.id === state.spotlightColorId);
          if (exists) {
            openSpotlight(state.spotlightColorId);
            return;
          }
          closeSpotlight();
        }
        renderExploreGrid();
      });
    });

    $('spotlight-close-btn').addEventListener('click', closeSpotlight);
    $('spotlight-prev-btn').addEventListener('click', () => stepSpotlight(-1));
    $('spotlight-next-btn').addEventListener('click', () => stepSpotlight(1));
    $('spotlight-blob-btn').addEventListener('click', () => {
      const color = findColor(state.spotlightColorId);
      if (!color) return;
      jiggleElement($('spotlight-blob'));
      AUDIO.playPop();
      AUDIO.speak(color.name);
    });
    $('spotlight-speak-btn').addEventListener('click', () => {
      const color = findColor(state.spotlightColorId);
      if (!color) return;
      jiggleElement($('spotlight-blob'));
      AUDIO.playPop();
      AUDIO.speak(`${color.name}! ${color.fact}`);
    });

    // Quiz controls
    ['easy', 'medium', 'hard'].forEach((diff) => {
      $(`diff-${diff}-btn`).addEventListener('click', () => {
        state.quizDiff = diff;
        ['easy', 'medium', 'hard'].forEach((d) => {
          const b = $(`diff-${d}-btn`);
          b.classList.toggle('is-active', d === diff);
          b.setAttribute('aria-pressed', String(d === diff));
        });
        AUDIO.playPop();
        nextQuizQuestion();
      });
    });

    $('quiz-hints-btn').addEventListener('click', () => {
      state.quizHints = !state.quizHints;
      const btn = $('quiz-hints-btn');
      btn.classList.toggle('is-on', state.quizHints);
      btn.setAttribute('aria-pressed', String(state.quizHints));
      AUDIO.playPop();
      if (state.quizQuestion && !state.quizLocked) {
        renderQuizOptions();
      }
    });

    $('quiz-repeat-btn').addEventListener('click', () => {
      AUDIO.playPop();
      speakQuizPrompt();
    });

    $('quiz-next-btn').addEventListener('click', () => {
      AUDIO.playPop();
      nextQuizQuestion();
    });

    // Mix Lab controls
    $('mix-clear-btn').addEventListener('click', clearMixBowl);
    $('mix-challenge-btn').addEventListener('click', () => {
      AUDIO.playPop();
      pickMixChallenge();
    });
    $('mix-challenge-exit').addEventListener('click', () => {
      state.mixChallenge = null;
      updateMixChallengeUI();
      AUDIO.playPop();
    });

    // Sort It controls
    [$('sort-2-btn'), $('sort-3-btn')].forEach((btn) => {
      btn.addEventListener('click', () => {
        state.sortBasketCount = Number(btn.dataset.baskets);
        $('sort-2-btn').classList.toggle('is-active', state.sortBasketCount === 2);
        $('sort-2-btn').setAttribute('aria-pressed', String(state.sortBasketCount === 2));
        $('sort-3-btn').classList.toggle('is-active', state.sortBasketCount === 3);
        $('sort-3-btn').setAttribute('aria-pressed', String(state.sortBasketCount === 3));
        AUDIO.playPop();
        startSortRound();
      });
    });

    $('sort-new-btn').addEventListener('click', () => {
      AUDIO.playPop();
      startSortRound();
    });

    $('sort-next-round-btn').addEventListener('click', () => {
      AUDIO.playPop();
      startSortRound();
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (!$('sticker-modal').hidden) {
          closeStickerBook();
        } else if (state.mode === 'explore' && state.spotlightColorId) {
          closeSpotlight();
        }
      } else if (state.mode === 'explore' && state.spotlightColorId && $('sticker-modal').hidden) {
        if (e.key === 'ArrowRight') stepSpotlight(1);
        if (e.key === 'ArrowLeft') stepSpotlight(-1);
      }
    });
  }

  function boot() {
    CONFETTI.init();
    syncAudioToggles();
    updateStarCounter(false);
    initEvents();
    renderExploreGrid();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
