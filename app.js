/* ==========================================================================
   Speech Topic Assigner - Main JavaScript Engine
   ========================================================================== */

// --- Default Topics Database ---
const PRESET_TOPICS = [
  // Technology & AI
  { id: 't1', title: 'Will Artificial Intelligence eradicate human creativity or elevate it?', cat: 'tech', diff: 'Medium', desc: 'Discuss how AI tools like generative art and LLMs affect artists, writers, and thinkers.', prep: 60, speech: 180 },
  { id: 't2', title: 'The Ethics of Brain-Computer Interfaces (e.g. Neuralink)', cat: 'tech', diff: 'Hard', desc: 'Should humans augment their cognitive abilities using implantable tech?', prep: 60, speech: 300 },
  { id: 't3', title: 'How Algorithmic Feeds Shape Public Opinion and Polarization', cat: 'tech', diff: 'Hard', desc: 'Examine social media recommendation loops and their impact on society.', prep: 60, speech: 300 },
  { id: 't4', title: 'Is Space Exploration worth the financial cost given Earth’s crises?', cat: 'tech', diff: 'Medium', desc: 'Weigh Mars colonization vs solving poverty, climate change, and health issues.', prep: 60, speech: 180 },
  { id: 't5', title: 'Cybersecurity in 2030: Protecting Privacy in an Interconnected World', cat: 'tech', diff: 'Medium', desc: 'What privacy rights will survive when every device is connected?', prep: 60, speech: 180 },
  { id: 't6', title: 'Quantum Computing: The next leap or hyped reality?', cat: 'tech', diff: 'Hard', desc: 'Break down quantum mechanics potential in encryption and computing.', prep: 60, speech: 180 },
  
  // Debate & Ethics
  { id: 'd1', title: 'Should Universal Basic Income (UBI) be implemented globally?', cat: 'debate', diff: 'Hard', desc: 'Argue the economic feasibility and human motivation under UBI.', prep: 60, speech: 300 },
  { id: 'd2', title: 'Is Social Media overall a net positive or net negative for youth?', cat: 'debate', diff: 'Easy', desc: 'Evaluate social connection versus mental health impacts.', prep: 30, speech: 180 },
  { id: 'd3', title: 'Should Higher Education be completely tuition-free?', cat: 'debate', diff: 'Medium', desc: 'Discuss access to education vs taxpayer funding models.', prep: 60, speech: 180 },
  { id: 'd4', title: 'Does true altruism exist, or are all good deeds self-serving?', cat: 'debate', diff: 'Hard', desc: 'Explore psychological egoism vs genuine selflessness.', prep: 60, speech: 180 },
  { id: 'd5', title: 'Should Remote Work remain a permanent right for employees?', cat: 'debate', diff: 'Easy', desc: 'Compare office collaboration with work-life flexibility.', prep: 30, speech: 180 },
  { id: 'd6', title: 'Are laws necessary for morality, or does morality shape laws?', cat: 'debate', diff: 'Hard', desc: 'Delve into legal philosophy and societal ethics.', prep: 60, speech: 300 },

  // Business & Leadership
  { id: 'b1', title: 'The secret ingredient to high-performing team culture', cat: 'business', diff: 'Medium', desc: 'Psychological safety vs high accountability in corporate environments.', prep: 60, speech: 180 },
  { id: 'b2', title: 'Fail Fast vs Build to Last: Which philosophy wins today?', cat: 'business', diff: 'Medium', desc: 'Compare rapid startup iteration against durable engineering values.', prep: 60, speech: 180 },
  { id: 'b3', title: 'How to lead effectively during an unpredictable crisis', cat: 'business', diff: 'Hard', desc: 'Key traits of calm, decisive leaders under severe pressure.', prep: 60, speech: 300 },
  { id: 'b4', title: 'The four-day work week: Hype or proven productivity booster?', cat: 'business', diff: 'Easy', desc: 'Analyze European trials and employee burnout prevention.', prep: 30, speech: 180 },
  { id: 'b5', title: 'Why customer empathy is more valuable than market data', cat: 'business', diff: 'Medium', desc: 'Direct qualitative insights vs big data analytics in product design.', prep: 60, speech: 180 },
  
  // Creative & Storytelling
  { id: 'c1', title: 'If you could witness one historical moment live, which would it be?', cat: 'creative', diff: 'Easy', desc: 'Describe the sights, sounds, and emotions of your chosen moment.', prep: 30, speech: 180 },
  { id: 'c2', title: 'Describe a world where humans sleep only 1 hour per day', cat: 'creative', diff: 'Medium', desc: 'How would culture, architecture, and daily life transform?', prep: 60, speech: 180 },
  { id: 'c3', title: 'The standard for a perfect day: A personal blueprint', cat: 'creative', diff: 'Easy', desc: 'Detail the morning routine, activities, and mindset of an ideal 24 hours.', prep: 30, speech: 180 },
  { id: 'c4', title: 'If your life was turned into a movie, what would the climax be?', cat: 'creative', diff: 'Medium', desc: 'Share a pivotal turning point or personal triumph story.', prep: 60, speech: 180 },
  { id: 'c5', title: 'An unexpected discovery in an abandoned room...', cat: 'creative', diff: 'Lightning', desc: 'Improvise a suspenseful narrative starting with this phrase.', prep: 30, speech: 60 },

  // Fun & Impromptu
  { id: 'f1', title: 'Convince the audience to buy a completely useless object', cat: 'fun', diff: 'Lightning', desc: 'Use high-energy sales tactics to pitch an absurd item.', prep: 30, speech: 60 },
  { id: 'f2', title: 'Why Pineapple on Pizza is a serious culinary masterpiece (or crime)', cat: 'fun', diff: 'Easy', desc: 'Take a passionate stance on the ultimate food debate.', prep: 30, speech: 120 },
  { id: 'f3', title: 'Explain Quantum Physics to a 5-year-old child', cat: 'fun', diff: 'Lightning', desc: 'Use analogies, silly terms, and simple stories.', prep: 30, speech: 60 },
  { id: 'f4', title: 'If animals could talk, which species would be the rudest?', cat: 'fun', diff: 'Easy', desc: 'Imitate voices and describe animal personalities.', prep: 30, speech: 120 },
  { id: 'f5', title: 'Your superhero alter-ego and your surprisingly mundane super-flaw', cat: 'fun', diff: 'Lightning', desc: 'Define your hero power and the funny catch that comes with it.', prep: 30, speech: 60 }
];

// Default Teams
const DEFAULT_TEAMS = [
  { id: 'team_1', name: 'Team Alpha', avatar: 'fa-shield-halved', color: '#6366f1' },
  { id: 'team_2', name: 'Cyber Knights', avatar: 'fa-user-ninja', color: '#ec4899' },
  { id: 'team_3', name: 'Innovation Squad', avatar: 'fa-rocket', color: '#06b6d4' },
  { id: 'team_4', name: 'Phoenix Speakers', avatar: 'fa-fire-flame-curved', color: '#f59e0b' },
  { id: 'team_5', name: 'Quantum Talkers', avatar: 'fa-atom', color: '#10b981' }
];

// --- App State ---
let state = {
  teams: [],
  activeTeamId: 'team_1',
  customTopics: [],
  history: [],
  soundEnabled: true,
  isSpinning: false,
  currentWinner: null
};

// --- Web Audio API Sound Synthesizer ---
class SoundEngine {
  constructor() {
    this.ctx = null;
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AudioCtx();
    }
  }

  playClick() {
    if (!state.soundEnabled) return;
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(120, this.ctx.currentTime + 0.04);
    
    gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.04);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + 0.04);
  }

  playFanfare() {
    if (!state.soundEnabled) return;
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6 chord
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = 'sine';
      osc.frequency.value = freq;

      const startTime = this.ctx.currentTime + (idx * 0.08);
      const duration = 0.6;

      gain.gain.setValueAtTime(0, startTime);
      gain.gain.linearRampToValueAtTime(0.2, startTime + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  }

  playBeep(freq = 600, duration = 0.15) {
    if (!state.soundEnabled) return;
    this.init();
    if (this.ctx.state === 'suspended') this.ctx.resume();

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, this.ctx.currentTime);

    gain.gain.setValueAtTime(0.2, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start();
    osc.stop(this.ctx.currentTime + duration);
  }
}

const sounds = new SoundEngine();

// --- Confetti Particle Generator ---
function triggerConfetti() {
  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const particles = [];
  const colors = ['#6366f1', '#ec4899', '#06b6d4', '#f59e0b', '#10b981', '#ffffff'];

  for (let i = 0; i < 90; i++) {
    particles.push({
      x: canvas.width / 2,
      y: canvas.height / 2 - 50,
      vx: (Math.random() - 0.5) * 16,
      vy: (Math.random() - 0.8) * 14,
      size: Math.random() * 8 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotSpeed: (Math.random() - 0.5) * 10,
      opacity: 1
    });
  }

  let startTime = null;

  function animate(timestamp) {
    if (!startTime) startTime = timestamp;
    const progress = timestamp - startTime;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    let activeCount = 0;
    particles.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.35; // gravity
      p.rotation += p.rotSpeed;
      p.opacity -= 0.012;

      if (p.opacity > 0) {
        activeCount++;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0, p.opacity);
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
        ctx.restore();
      }
    });

    if (activeCount > 0 && progress < 2500) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }

  requestAnimationFrame(animate);
}

// --- DOM Elements ---
const teamSelect = document.getElementById('teamSelect');
const teamNameDisplay = document.getElementById('teamNameDisplay');
const teamStatsDisplay = document.getElementById('teamStatsDisplay');
const teamAvatar = document.getElementById('teamAvatar');
const currentTeamHint = document.getElementById('currentTeamHint');

const categoryFilter = document.getElementById('categoryFilter');
const difficultyFilter = document.getElementById('difficultyFilter');

const assignTopicBtn = document.getElementById('assignTopicBtn');
const slotReelStrip = document.getElementById('slotReelStrip');
const slotReelViewport = document.getElementById('slotReelViewport');

const winningResultBox = document.getElementById('winningResultBox');
const resultTopicText = document.getElementById('resultTopicText');
const resultTopicDescription = document.getElementById('resultTopicDescription');
const resultCategory = document.getElementById('resultCategory');
const resultDifficulty = document.getElementById('resultDifficulty');
const prepTimeHint = document.getElementById('prepTimeHint');
const speechTimeHint = document.getElementById('speechTimeHint');

const recentHistoryList = document.getElementById('recentHistoryList');
const soundToggleBtn = document.getElementById('soundToggleBtn');
const soundIcon = document.getElementById('soundIcon');

// --- Initialization & Storage ---
function initApp() {
  loadLocalStorage();

  if (state.teams.length === 0) {
    state.teams = [...DEFAULT_TEAMS];
  }

  renderTeamSelector();
  updateActiveTeamUI();
  renderRecentHistory();
  setupEventListeners();
  buildInitialSlotStrip();
}

function loadLocalStorage() {
  try {
    const savedTeams = localStorage.getItem('speechspark_teams');
    if (savedTeams) state.teams = JSON.parse(savedTeams);

    const savedTopics = localStorage.getItem('speechspark_custom_topics');
    if (savedTopics) state.customTopics = JSON.parse(savedTopics);

    const savedHistory = localStorage.getItem('speechspark_history');
    if (savedHistory) state.history = JSON.parse(savedHistory);

    const savedSound = localStorage.getItem('speechspark_sound');
    if (savedSound !== null) state.soundEnabled = JSON.parse(savedSound);
  } catch (e) {
    console.warn('LocalStorage error:', e);
  }
}

function saveLocalStorage() {
  try {
    localStorage.setItem('speechspark_teams', JSON.stringify(state.teams));
    localStorage.setItem('speechspark_custom_topics', JSON.stringify(state.customTopics));
    localStorage.setItem('speechspark_history', JSON.stringify(state.history));
    localStorage.setItem('speechspark_sound', JSON.stringify(state.soundEnabled));
  } catch (e) {
    console.warn('LocalStorage save error:', e);
  }
}

// --- Team Management ---
function renderTeamSelector() {
  teamSelect.innerHTML = '';
  state.teams.forEach(team => {
    const opt = document.createElement('option');
    opt.value = team.id;
    opt.textContent = team.name;
    if (team.id === state.activeTeamId) opt.selected = true;
    teamSelect.appendChild(opt);
  });
}

function updateActiveTeamUI() {
  const activeTeam = state.teams.find(t => t.id === state.activeTeamId) || state.teams[0];
  if (!activeTeam) return;

  state.activeTeamId = activeTeam.id;
  teamNameDisplay.textContent = activeTeam.name;
  currentTeamHint.textContent = activeTeam.name;
  
  teamAvatar.innerHTML = `<i class="fa-solid ${activeTeam.avatar || 'fa-users'}"></i>`;
  teamAvatar.style.backgroundColor = activeTeam.color || '#6366f1';

  // Stats count
  const teamTopicCount = state.history.filter(h => h.teamId === activeTeam.id).length;
  teamStatsDisplay.textContent = `${teamTopicCount} topic${teamTopicCount === 1 ? '' : 's'} assigned`;
}

// --- Slot Reel Machine Scrolling Engine ---
function getAllFilteredTopics() {
  let list = [...PRESET_TOPICS];

  if (state.customTopics.length > 0) {
    list = [...list, ...state.customTopics];
  }

  const catVal = categoryFilter.value;
  const diffVal = difficultyFilter.value;

  if (catVal === 'custom') {
    list = state.customTopics;
  } else if (catVal !== 'ALL') {
    list = list.filter(t => t.cat === catVal);
  }

  if (diffVal !== 'ALL') {
    list = list.filter(t => t.diff === diffVal);
  }

  return list.length > 0 ? list : PRESET_TOPICS;
}

function buildInitialSlotStrip() {
  slotReelStrip.innerHTML = '';
  const initialCard = document.createElement('div');
  initialCard.className = 'slot-card placeholder';
  initialCard.innerHTML = `
    <i class="fa-solid fa-dharmachakra fa-spin spinner-icon"></i>
    <span>Touch ASSIGN to Roll Topic</span>
  `;
  slotReelStrip.appendChild(initialCard);
  slotReelStrip.style.transform = 'translateY(0px)';
}

function startReelScrollAnimation() {
  if (state.isSpinning) return;

  const topicsPool = getAllFilteredTopics();
  if (topicsPool.length === 0) {
    showToast('No topics available for selected filters!');
    return;
  }

  // Pick target winning topic
  const winnerTopic = topicsPool[Math.floor(Math.random() * topicsPool.length)];
  state.currentWinner = winnerTopic;
  state.isSpinning = true;

  assignTopicBtn.disabled = true;
  winningResultBox.classList.add('hidden');

  // Build strip sequence: 32 dummy/random cards + winner at target index
  const stripCards = [];
  const totalCardsCount = 35;
  const winnerIndex = 30; // Target settles on index 30

  for (let i = 0; i < totalCardsCount; i++) {
    if (i === winnerIndex) {
      stripCards.push(winnerTopic);
    } else {
      const randT = topicsPool[Math.floor(Math.random() * topicsPool.length)];
      stripCards.push(randT);
    }
  }

  // Render strip cards to DOM
  slotReelStrip.innerHTML = '';
  stripCards.forEach((topic, idx) => {
    const cardEl = document.createElement('div');
    cardEl.className = 'slot-card';
    if (idx === winnerIndex) cardEl.dataset.winner = 'true';

    const catEmoji = getCategoryEmoji(topic.cat);
    cardEl.innerHTML = `
      <span class="card-cat">${catEmoji} ${topic.cat.toUpperCase()} &bull; ${topic.diff}</span>
      <span class="card-title">${topic.title}</span>
    `;
    slotReelStrip.appendChild(cardEl);
  });

  // Calculate scrolling translation math
  const cardHeight = 130; // 110px height + 20px margins
  const viewportHeight = 240;
  // Center winner card in the frame
  const targetOffsetY = - (winnerIndex * cardHeight) + (viewportHeight / 2) - (cardHeight / 2);

  // Animation variables
  const startTime = performance.now();
  const duration = 3800; // 3.8s spin
  let lastTickIndex = 0;

  slotReelStrip.classList.add('spinning');

  function animateFrame(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Ease-out cubic deceleration curve
    const easeProgress = 1 - Math.pow(1 - progress, 4);

    const currentY = easeProgress * targetOffsetY;
    slotReelStrip.style.transform = `translateY(${currentY}px)`;

    // Audio click ticker per card passing
    const currentPassedIndex = Math.floor(Math.abs(currentY) / cardHeight);
    if (currentPassedIndex !== lastTickIndex) {
      sounds.playClick();
      lastTickIndex = currentPassedIndex;
    }

    if (progress < 1) {
      requestAnimationFrame(animateFrame);
    } else {
      // Reel Stop reached!
      slotReelStrip.classList.remove('spinning');
      state.isSpinning = false;
      assignTopicBtn.disabled = false;

      // Highlight winning card in reel
      const winnerCardEl = slotReelStrip.querySelector('[data-winner="true"]');
      if (winnerCardEl) winnerCardEl.classList.add('winner-active');

      // Audio victory sound & Confetti
      sounds.playFanfare();
      triggerConfetti();

      // Display result box & save history
      displayWinningTopicResult(winnerTopic);
      recordAssignmentHistory(winnerTopic);
    }
  }

  requestAnimationFrame(animateFrame);
}

function getCategoryEmoji(cat) {
  switch (cat) {
    case 'tech': return '💻';
    case 'debate': return '🗣️';
    case 'business': return '💼';
    case 'creative': return '🎨';
    case 'fun': return '🎉';
    default: return '✏️';
  }
}

// --- Result Display & History Recording ---
function displayWinningTopicResult(topic) {
  resultTopicText.textContent = topic.title;
  resultTopicDescription.textContent = topic.desc || 'Present your key points clearly and engage your audience.';
  
  resultCategory.textContent = `${getCategoryEmoji(topic.cat)} ${topic.cat.toUpperCase()}`;
  resultDifficulty.textContent = topic.diff;

  prepTimeHint.textContent = `${topic.prep >= 60 ? (topic.prep / 60) + ' min' : topic.prep + 's'}`;
  speechTimeHint.textContent = `${topic.speech >= 60 ? (topic.speech / 60) + ' mins' : topic.speech + 's'}`;

  winningResultBox.classList.remove('hidden');
  winningResultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function recordAssignmentHistory(topic) {
  const activeTeam = state.teams.find(t => t.id === state.activeTeamId);
  const entry = {
    id: Date.now(),
    teamId: state.activeTeamId,
    teamName: activeTeam ? activeTeam.name : 'Team',
    topicTitle: topic.title,
    category: topic.cat,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  };

  state.history.unshift(entry);
  if (state.history.length > 50) state.history.pop();

  saveLocalStorage();
  updateActiveTeamUI();
  renderRecentHistory();
}

function renderRecentHistory() {
  recentHistoryList.innerHTML = '';
  const recent = state.history.slice(0, 5);

  if (recent.length === 0) {
    recentHistoryList.innerHTML = `<div style="font-size: 0.8rem; color: var(--text-muted); text-align: center; padding: 10px;">No assignments yet</div>`;
    return;
  }

  recent.forEach(h => {
    const item = document.createElement('div');
    item.className = 'history-mini-item';
    item.innerHTML = `
      <span class="item-team">${h.teamName} &bull; ${h.timestamp}</span>
      <span class="item-topic">${h.topicTitle}</span>
    `;
    recentHistoryList.appendChild(item);
  });
}

// --- Toastmaster Speech Timer ---
let timerState = {
  active: false,
  mode: 'PREP', // 'PREP' or 'SPEECH'
  prepDuration: 60,
  speechDuration: 180,
  timeLeft: 60,
  totalModeTime: 60,
  intervalId: null
};

const timerModal = document.getElementById('timerModal');
const timerTeamBadge = document.getElementById('timerTeamBadge');
const timerTopicTitle = document.getElementById('timerTopicTitle');
const timerDigits = document.getElementById('timerDigits');
const timerModeLabel = document.getElementById('timerModeLabel');
const timerStatusMessage = document.getElementById('timerStatusMessage');
const timerProgressCircle = document.getElementById('timerProgressCircle');
const toggleTimerBtn = document.getElementById('toggleTimerBtn');
const timerPlayIcon = document.getElementById('timerPlayIcon');
const timerPlayText = document.getElementById('timerPlayText');

const sigGreen = document.getElementById('sigGreen');
const sigYellow = document.getElementById('sigYellow');
const sigRed = document.getElementById('sigRed');

function openTimerModal() {
  if (!state.currentWinner) return;

  const activeTeam = state.teams.find(t => t.id === state.activeTeamId);
  timerTeamBadge.textContent = activeTeam ? activeTeam.name : 'Team';
  timerTopicTitle.textContent = state.currentWinner.title;

  timerState.prepDuration = state.currentWinner.prep || 60;
  timerState.speechDuration = state.currentWinner.speech || 180;

  resetSpeechTimer();
  timerModal.classList.remove('hidden');
}

function resetSpeechTimer() {
  clearInterval(timerState.intervalId);
  timerState.active = false;
  timerState.mode = 'PREP';
  timerState.timeLeft = timerState.prepDuration;
  timerState.totalModeTime = timerState.prepDuration;

  timerModeLabel.textContent = 'Prep Time';
  timerStatusMessage.textContent = 'Organize your speech points!';
  
  toggleTimerBtn.className = 'btn btn-primary btn-large';
  timerPlayIcon.className = 'fa-solid fa-play';
  timerPlayText.textContent = 'Start Prep';

  updateTimerDisplay();
  updateSignals('RESET');
}

function toggleSpeechTimer() {
  if (timerState.active) {
    // Pause
    clearInterval(timerState.intervalId);
    timerState.active = false;
    timerPlayIcon.className = 'fa-solid fa-play';
    timerPlayText.textContent = 'Resume';
  } else {
    // Start
    timerState.active = true;
    timerPlayIcon.className = 'fa-solid fa-pause';
    timerPlayText.textContent = 'Pause';

    timerState.intervalId = setInterval(() => {
      timerState.timeLeft--;
      updateTimerDisplay();

      if (timerState.timeLeft <= 0) {
        clearInterval(timerState.intervalId);
        timerState.active = false;

        if (timerState.mode === 'PREP') {
          // Transition Prep -> Speech
          sounds.playBeep(800, 0.4);
          showToast('Prep Time Complete! Starting Speech...');
          startSpeechPhase();
        } else {
          // Speech Finished
          sounds.playBeep(400, 0.6);
          timerStatusMessage.textContent = 'Time Up! Thank you Speaker!';
          timerPlayIcon.className = 'fa-solid fa-rotate-left';
          timerPlayText.textContent = 'Restart';
        }
      }
    }, 1000);
  }
}

function startSpeechPhase() {
  timerState.mode = 'SPEECH';
  timerState.timeLeft = timerState.speechDuration;
  timerState.totalModeTime = timerState.speechDuration;

  timerModeLabel.textContent = 'Speech Time';
  timerStatusMessage.textContent = 'Delivering Speech...';

  toggleTimerBtn.className = 'btn btn-primary btn-large';
  timerPlayIcon.className = 'fa-solid fa-pause';
  timerPlayText.textContent = 'Pause';

  timerState.active = true;
  timerState.intervalId = setInterval(() => {
    timerState.timeLeft--;
    updateTimerDisplay();

    if (timerState.timeLeft <= 0) {
      clearInterval(timerState.intervalId);
      timerState.active = false;
      sounds.playBeep(400, 0.6);
      timerStatusMessage.textContent = 'Time Up! Wrap up!';
    }
  }, 1000);
}

function updateTimerDisplay() {
  const mins = Math.floor(Math.max(0, timerState.timeLeft) / 60);
  const secs = Math.max(0, timerState.timeLeft) % 60;
  timerDigits.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  // Update Progress Circle stroke
  const circumference = 534; // 2 * PI * 85
  const ratio = Math.max(0, timerState.timeLeft) / timerState.totalModeTime;
  const strokeOffset = circumference - (ratio * circumference);
  timerProgressCircle.style.strokeDashoffset = strokeOffset;

  // Toastmaster Signals (Green/Yellow/Red) during Speech Mode
  if (timerState.mode === 'SPEECH') {
    const elapsedRatio = 1 - ratio;
    if (elapsedRatio >= 1) {
      updateSignals('RED');
      timerProgressCircle.style.stroke = '#ef4444';
    } else if (elapsedRatio >= 0.75) {
      updateSignals('YELLOW');
      timerProgressCircle.style.stroke = '#f59e0b';
    } else if (elapsedRatio >= 0.5) {
      updateSignals('GREEN');
      timerProgressCircle.style.stroke = '#10b981';
    } else {
      updateSignals('NONE');
      timerProgressCircle.style.stroke = '#6366f1';
    }
  } else {
    updateSignals('NONE');
    timerProgressCircle.style.stroke = '#06b6d4';
  }
}

function updateSignals(status) {
  sigGreen.classList.remove('active');
  sigYellow.classList.remove('active');
  sigRed.classList.remove('active');

  if (status === 'GREEN') sigGreen.classList.add('active');
  if (status === 'YELLOW') sigYellow.classList.add('active');
  if (status === 'RED') sigRed.classList.add('active');
}

// --- Event Listeners Setup ---
function setupEventListeners() {
  // Team Selection Change
  teamSelect.addEventListener('change', (e) => {
    state.activeTeamId = e.target.value;
    updateActiveTeamUI();
  });

  // Assign Topic Button
  assignTopicBtn.addEventListener('click', startReelScrollAnimation);

  // Keyboard shortcut (Space key to trigger spin)
  document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !e.target.matches('input, textarea, select, button')) {
      e.preventDefault();
      startReelScrollAnimation();
    }
  });

  // Start Speech Timer Button
  document.getElementById('startTimerBtn').addEventListener('click', openTimerModal);

  // Copy Topic Text Button
  document.getElementById('copyTopicBtn').addEventListener('click', () => {
    if (state.currentWinner) {
      navigator.clipboard.writeText(state.currentWinner.title);
      showToast('Topic copied to clipboard!');
    }
  });

  // Sound Toggle
  soundToggleBtn.addEventListener('click', () => {
    state.soundEnabled = !state.soundEnabled;
    soundIcon.className = state.soundEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
    saveLocalStorage();
    showToast(state.soundEnabled ? 'Sound FX Enabled' : 'Sound FX Muted');
  });

  // Timer Modal Controls
  document.getElementById('closeTimerModalBtn').addEventListener('click', () => {
    clearInterval(timerState.intervalId);
    timerModal.classList.add('hidden');
  });

  toggleTimerBtn.addEventListener('click', toggleSpeechTimer);
  document.getElementById('resetTimerBtn').addEventListener('click', resetSpeechTimer);
  document.getElementById('skipPrepBtn').addEventListener('click', () => {
    clearInterval(timerState.intervalId);
    startSpeechPhase();
  });

  // Preset time buttons
  document.querySelectorAll('.btn-preset').forEach(btn => {
    btn.addEventListener('click', (e) => {
      document.querySelectorAll('.btn-preset').forEach(b => b.classList.remove('active'));
      e.target.classList.add('active');
      timerState.prepDuration = parseInt(e.target.dataset.prep, 10);
      timerState.speechDuration = parseInt(e.target.dataset.speech, 10);
      resetSpeechTimer();
    });
  });

  // Manage Teams Modal
  const teamsModal = document.getElementById('teamsModal');
  document.getElementById('teamsModalBtn').addEventListener('click', () => {
    renderTeamsModalList();
    teamsModal.classList.remove('hidden');
  });
  document.getElementById('addQuickTeamBtn').addEventListener('click', () => {
    renderTeamsModalList();
    teamsModal.classList.remove('hidden');
  });
  document.getElementById('closeTeamsModalBtn').addEventListener('click', () => {
    teamsModal.classList.add('hidden');
  });
  document.getElementById('createNewTeamBtn').addEventListener('click', handleCreateNewTeam);

  // Custom Topics Modal
  const topicsModal = document.getElementById('topicsModal');
  document.getElementById('customTopicsBtn').addEventListener('click', () => {
    renderCustomTopicsList();
    topicsModal.classList.remove('hidden');
  });
  document.getElementById('closeTopicsModalBtn').addEventListener('click', () => {
    topicsModal.classList.add('hidden');
  });
  document.getElementById('addCustomTopicForm').addEventListener('submit', handleAddCustomTopic);

  // History Modal
  const historyModal = document.getElementById('historyModal');
  document.getElementById('historyBtn').addEventListener('click', () => {
    renderFullHistoryTable();
    historyModal.classList.remove('hidden');
  });
  document.getElementById('closeHistoryModalBtn').addEventListener('click', () => {
    historyModal.classList.add('hidden');
  });
  document.getElementById('clearHistoryBtn').addEventListener('click', () => {
    if (confirm('Clear all topic assignment history?')) {
      state.history = [];
      saveLocalStorage();
      renderFullHistoryTable();
      renderRecentHistory();
      updateActiveTeamUI();
      showToast('History cleared');
    }
  });
}

// Teams Modal logic
function renderTeamsModalList() {
  const teamsList = document.getElementById('teamsList');
  teamsList.innerHTML = '';

  state.teams.forEach(team => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="team-name-group">
        <i class="fa-solid ${team.avatar || 'fa-users'}" style="color:${team.color || '#6366f1'}"></i>
        <span>${team.name}</span>
      </div>
      ${state.teams.length > 1 ? `<button class="btn-icon-small btn-delete-team" data-id="${team.id}" title="Delete Team"><i class="fa-solid fa-trash-can"></i></button>` : ''}
    `;
    teamsList.appendChild(li);
  });

  teamsList.querySelectorAll('.btn-delete-team').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.dataset.id;
      state.teams = state.teams.filter(t => t.id !== id);
      if (state.activeTeamId === id) state.activeTeamId = state.teams[0].id;
      saveLocalStorage();
      renderTeamSelector();
      updateActiveTeamUI();
      renderTeamsModalList();
    });
  });
}

function handleCreateNewTeam() {
  const input = document.getElementById('newTeamInput');
  const name = input.value.trim();
  if (!name) return;

  const avatars = ['fa-shield-halved', 'fa-user-ninja', 'fa-rocket', 'fa-fire-flame-curved', 'fa-atom', 'fa-crown', 'fa-bolt'];
  const colors = ['#6366f1', '#ec4899', '#06b6d4', '#f59e0b', '#10b981', '#a855f7', '#3b82f6'];

  const newTeam = {
    id: `team_${Date.now()}`,
    name: name,
    avatar: avatars[Math.floor(Math.random() * avatars.length)],
    color: colors[Math.floor(Math.random() * colors.length)]
  };

  state.teams.push(newTeam);
  state.activeTeamId = newTeam.id;

  input.value = '';
  saveLocalStorage();
  renderTeamSelector();
  updateActiveTeamUI();
  renderTeamsModalList();
  showToast(`Added team "${name}"`);
}

// Custom Topics logic
function renderCustomTopicsList() {
  const customTopicsList = document.getElementById('customTopicsList');
  customTopicsList.innerHTML = '';

  if (state.customTopics.length === 0) {
    customTopicsList.innerHTML = `<li style="color:var(--text-muted); font-size:0.85rem;">No custom topics added yet. Add one above!</li>`;
    return;
  }

  state.customTopics.forEach(t => {
    const li = document.createElement('li');
    li.innerHTML = `
      <div>
        <strong>${t.title}</strong>
        <br><small style="color:var(--text-muted);">${t.cat.toUpperCase()} &bull; ${t.diff}</small>
      </div>
      <button class="btn-icon-small btn-del-topic" data-id="${t.id}"><i class="fa-solid fa-trash-can"></i></button>
    `;
    customTopicsList.appendChild(li);
  });

  customTopicsList.querySelectorAll('.btn-del-topic').forEach(btn => {
    btn.addEventListener('click', (e) => {
      const id = e.currentTarget.dataset.id;
      state.customTopics = state.customTopics.filter(t => t.id !== id);
      saveLocalStorage();
      renderCustomTopicsList();
    });
  });
}

function handleAddCustomTopic(e) {
  e.preventDefault();
  const title = document.getElementById('customTopicTitle').value.trim();
  const cat = document.getElementById('customTopicCategory').value;
  const diff = document.getElementById('customTopicDifficulty').value;
  const desc = document.getElementById('customTopicDesc').value.trim();

  if (!title) return;

  const topic = {
    id: `cust_${Date.now()}`,
    title,
    cat,
    diff,
    desc,
    prep: 60,
    speech: 180
  };

  state.customTopics.push(topic);
  saveLocalStorage();

  document.getElementById('customTopicTitle').value = '';
  document.getElementById('customTopicDesc').value = '';

  renderCustomTopicsList();
  showToast('Custom speech topic added!');
}

// Full History Table
function renderFullHistoryTable() {
  const tbody = document.getElementById('historyTableBody');
  tbody.innerHTML = '';

  if (state.history.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:var(--text-muted);">No history records available</td></tr>`;
    return;
  }

  state.history.forEach(h => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${h.timestamp}</td>
      <td><strong>${h.teamName}</strong></td>
      <td>${h.topicTitle}</td>
      <td><span class="badge badge-category">${h.category.toUpperCase()}</span></td>
    `;
    tbody.appendChild(tr);
  });
}

// Utility Toast Notifications
function showToast(message) {
  const container = document.getElementById('toastContainer');
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="fa-solid fa-circle-info" style="color:var(--accent-cyan);"></i> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 2500);
}

// Start application
document.addEventListener('DOMContentLoaded', initApp);
