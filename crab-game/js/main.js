// === Game Data & State ===
const FOODS = [
  { id: 'f1', img: 'img/food_1.svg', exp: 1, hp: 0, minLevel: 1, name: 'プランクトン', size: 15, anim: 'wiggle', desc: '海を漂う小さな小さな命。' },
  { id: 'f2', img: 'img/food_2.svg', exp: 2, hp: 0, minLevel: 1, name: '海藻', size: 20, anim: 'none', desc: '海の植物。美味しくて栄養満点。' },
  { id: 'f3', img: 'img/food_3.svg', exp: 3, hp: 0, minLevel: 1, name: '小さな貝', size: 25, anim: 'none', desc: 'コリコリして美味しい二枚貝。' },
  { id: 'f4', img: 'img/food_4.svg', exp: 8, hp: 0, minLevel: 3, name: '星の砂', size: 25, anim: 'none', desc: '食べ物ではないが、食べると不思議と力が湧く。' },
  { id: 'f5', img: 'img/food_5.svg', exp: 15, hp: 0, minLevel: 3, name: 'クラゲ', size: 35, anim: 'wiggle', desc: 'フワフワ漂っている。刺されないように食べよう。' },
  { id: 'f6', img: 'img/food_6.svg', exp: 25, hp: 0, minLevel: 6, name: '小魚', size: 40, anim: 'swim', desc: '素早く泳ぎ回る。新鮮で非常に美味しい。' },
  { id: 'f7', img: 'img/food_7.svg', exp: 40, hp: 0, minLevel: 6, name: 'エビ', size: 45, anim: 'swim', desc: 'ピチピチ跳ねている。カニ本来の大好物。' },
  { id: 'f8', img: 'img/food_8.svg', exp: 80, hp: 1, minLevel: 10, name: 'フグ', size: 60, anim: 'wiggle', desc: '猛毒があるはずだが、進化したカニには効かない。' },
  { id: 'f9', img: 'img/food_9.svg', exp: 150, hp: 0, minLevel: 10, name: 'イカ', size: 70, anim: 'swim', desc: 'スミを吐きながら逃げる。旨味が強い。' },
  { id: 'f10', img: 'img/food_10.svg', exp: 300, hp: 1, minLevel: 15, name: '熱帯魚', size: 75, anim: 'swim', desc: '色鮮やかで美しいが、容赦なく食べる。' },
  { id: 'f11', img: 'img/food_11.svg', exp: 500, hp: 0, minLevel: 15, name: 'サンゴ', size: 85, anim: 'none', desc: '硬いが、立派なハサミなら砕いて食べられる。' },
  { id: 'f12', img: 'img/food_12.svg', exp: 1000, hp: 2, minLevel: 20, name: 'タコ', size: 100, anim: 'wiggle', desc: '吸盤が張り付く。タウリン豊富で滋養強壮に良い。' },
  { id: 'f13', img: 'img/food_13.svg', exp: 2500, hp: 2, minLevel: 25, name: '巨大エビ', size: 140, anim: 'swim', desc: '超巨大なエビ。食べ応え抜群の高級食材。' },
  { id: 'f14', img: 'img/food_14.svg', exp: 8000, hp: 5, minLevel: 30, name: 'サメ', size: 200, anim: 'swim', desc: '海のハンターを逆に狩る。狂気の沙汰。' },
  { id: 'f15', img: 'img/food_15.svg', exp: 20000, hp: 10, minLevel: 40, name: 'クジラ', size: 300, anim: 'swim', desc: 'この海で最大級の生物。もはや丸飲みにする。' },
  { id: 'f16', img: 'img/food_16.svg', exp: 80000, hp: 20, minLevel: 60, name: 'ダイオウイカ', size: 350, anim: 'swim', desc: 'カニとイカの頂上決戦。' },
  { id: 'f17', img: 'img/food_17.svg', exp: 250000, hp: 50, minLevel: 80, name: 'シーサーペント', size: 400, anim: 'wiggle', desc: '神話のウミヘビ。栄養価は桁外れに高い。' },
  { id: 'f18', img: 'img/food_18.svg', exp: 1000000, hp: 100, minLevel: 100, name: 'メガロドン', size: 450, anim: 'swim', desc: '古代の巨大ザメ。最強のエネルギー源。' },
  { id: 'f19', img: 'img/food_19.svg', exp: 5000000, hp: 500, minLevel: 150, name: '海神の宝玉', size: 100, anim: 'none', desc: '海の神が落としたエネルギーの結晶。' },
  { id: 'f20', img: 'img/food_20.svg', exp: 20000000, hp: 2000, minLevel: 180, name: '宇宙クジラ', size: 600, anim: 'swim', desc: '星の海を泳ぐクジラを飲み込む。生命の極致。' },
  { id: 'f_rare', img: 'img/food_rare.svg', exp: 50000, hp: 50, minLevel: 5, name: '黄金の魚', size: 80, anim: 'none', desc: 'めったにお目にかかれない幻の魚。食べると莫大な経験値。' }
];

const ADVENTURES = [
  { id: 'shallow', name: '近場の浅瀬', minLevel: 1, expBase: 10, hpRisk: 2, passRate: 0.8 },
  { id: 'coral', name: 'サンゴ礁', minLevel: 5, expBase: 50, hpRisk: 5, passRate: 0.7 },
  { id: 'shipwreck', name: '沈没船', minLevel: 10, expBase: 250, hpRisk: 10, passRate: 0.6 },
  { id: 'abyss', name: '暗い深海', minLevel: 20, expBase: 1500, hpRisk: 25, passRate: 0.5 },
  { id: 'volcano', name: '海底火山', minLevel: 30, expBase: 10000, hpRisk: 50, passRate: 0.4 },
  { id: 'legend', name: '伝説の海域', minLevel: 50, expBase: 80000, hpRisk: 100, passRate: 0.3 },
  { id: 'ancient', name: '古代の遺跡', minLevel: 80, expBase: 500000, hpRisk: 300, passRate: 0.2 },
  { id: 'space', name: '宇宙の果て', minLevel: 120, expBase: 5000000, hpRisk: 1000, passRate: 0.1 }
];

const EVOLUTIONS = {
  1: { id: 'baby', name: '生まれたてのカニ', desc: '海を漂着したばかりのゾエア幼生。とても小さい。', img: 'img/crab_lv1_baby.svg' },
  2: { id: 'normal', name: 'ノーマルカニ', desc: 'ごく普通のカニ。海辺でよく見かける。', img: 'img/crab_lv1_normal.svg' },
  3: { id: 'sawa', name: 'サワガニ', desc: '淡水に棲む小さな赤いカニ。愛嬌がある。', img: 'img/crab_lv3.svg' },
  5: { id: 'fiddler', name: 'シオマネキ', desc: '片方のハサミが異常に発達したカニ。ロマンがある。', img: 'img/crab_lv5.svg' },
  8: { id: 'hermit', name: 'ヤドカリ', desc: '貝殻を背負ったカニの仲間。引っ越しが趣味。', img: 'img/crab_lv8.svg' },
  12: { id: 'red', name: 'アカガニ', desc: '少し大きく赤くなったカニ。ハサミの力も強い。', img: 'img/crab_lv12.svg' },
  16: { id: 'mantis', name: 'シャコ', desc: 'カニを超えるパンチ力を持つ。もはやカニではない。', img: 'img/crab_lv16.svg' },
  20: { id: 'stone', name: 'イシガニ', desc: '石のように硬い甲羅を持つ。防御力が高い。', img: 'img/crab_lv20.svg' },
  25: { id: 'horseshoe', name: 'カブトガニ', desc: '生きた化石と呼ばれる。裏側はあまり見ないほうがいい。', img: 'img/crab_lv25.svg' },
  30: { id: 'lobster', name: 'イセエビ', desc: '高級食材。立派なヒゲを持つ海の王様。', img: 'img/crab_lv30.svg' },
  35: { id: 'ornate', name: 'ニシキエビ', desc: 'イセエビの仲間だが、非常にカラフルで美しい。', img: 'img/crab_lv35.svg' },
  40: { id: 'coconut', name: 'ヤシガニ', desc: '陸上生物として最大級。ヤシの木をよじ登る猛者。', img: 'img/crab_lv40.svg' },
  45: { id: 'spanner', name: 'アサヒガニ', desc: '縦長という奇妙な進化を遂げたカニ。前に歩ける。', img: 'img/crab_lv45.svg' },
  50: { id: 'snow', name: 'ズワイガニ', desc: '細く長い足が特徴。冬の味覚の王様として君臨。', img: 'img/crab_lv50.svg' },
  60: { id: 'spider', name: 'タカアシガニ', desc: 'とにかく足が長い。深海に潜む生きた化石。', img: 'img/crab_lv60.svg' },
  70: { id: 'king', name: 'タラバガニ', desc: 'トゲトゲの巨体を持つ。実はヤドカリの仲間らしい。', img: 'img/crab_lv70.svg' },
  80: { id: 'angler', name: 'チョウチンカニ', desc: '深海で発光器を使って獲物を誘き寄せる凶悪なカニ。', img: 'img/crab_lv80.svg' },
  90: { id: 'anomalocaris', name: 'アノマロカリス', desc: '古代の海を支配した頂点捕食者。DNAが先祖返りした。', img: 'img/crab_lv90.svg' },
  100: { id: 'mecha', name: 'メカガニ', desc: 'すべてを喰らい尽くした末、機械化したカニの究極形態。', img: 'img/crab_lv100.svg' },
  150: { id: 'golden', name: '黄金ガニ', desc: '全身が純金で覆われた幻の存在。神々しい輝きを放つ。', img: 'img/crab_lv150.svg' },
  200: { id: 'cosmic', name: '宇宙ガニ', desc: '進化の果てに宇宙の真理へ到達したカニ。概念そのもの。', img: 'img/crab_lv200.svg' }
};

let autoFoodTimer = null;
let isAdventuring = false;
let currentAdventure = null;

let gameState = {
  generation: 1,
  survivalBonus: 0,
  hp: 10,
  maxHp: 10,
  exp: 0,
  level: 1,
  form: 'baby',
  collection: ['baby'],
  foodCollection: []
};

const ui = {};

function init() {
  ui.scrTitle = document.getElementById('screen-title');
  ui.btnStart = document.getElementById('btn-start');
  ui.btnReset = document.getElementById('btn-reset');
  
  ui.level = document.getElementById('ui-level');
  ui.generation = document.getElementById('ui-generation');
  ui.deathModal = document.getElementById('death-modal');
  ui.deathCause = document.getElementById('death-cause');
  ui.deathLevel = document.getElementById('death-level');
  ui.deathBonus = document.getElementById('death-bonus');
  ui.btnRestart = document.getElementById('btn-restart');
  ui.hpText = document.getElementById('ui-hp-text');
  ui.expText = document.getElementById('ui-exp-text');
  ui.hpBar = document.getElementById('bar-hp');
  ui.expBar = document.getElementById('bar-exp');
  ui.crabImg = document.getElementById('crab-image');
  ui.logList = document.getElementById('log-list');
  ui.btnFood = document.getElementById('action-food');
  ui.btnAdventure = document.getElementById('action-adventure');
  ui.btnRest = document.getElementById('action-rest');
  ui.btnColl = document.getElementById('btn-collection');
  ui.scrMain = document.getElementById('screen-main');
  ui.scrColl = document.getElementById('screen-collection');
  ui.gridCrab = document.getElementById('grid-crab');
  ui.gridFood = document.getElementById('grid-food');
  ui.tabCrab = document.getElementById('tab-crab');
  ui.tabFood = document.getElementById('tab-food');
  ui.collDetails = document.getElementById('collection-details');
  ui.btnCloseDetails = document.getElementById('btn-close-details');
  ui.btnMain = document.getElementById('btn-main'); // Close btn on coll
  ui.detailImg = document.getElementById('detail-image');
  ui.detailName = document.getElementById('detail-name');
  ui.detailDesc = document.getElementById('detail-desc');
  ui.dmgContainer = document.getElementById('damage-text-container');
  
  ui.advModal = document.getElementById('adv-modal');
  ui.advList = document.getElementById('adv-list');
  ui.btnCloseAdv = document.getElementById('btn-close-adv');

  loadState();
  
  if (localStorage.getItem('crabGameState')) {
    ui.btnStart.innerHTML = 'つづきから';
    ui.btnReset.style.display = 'flex';
  } else {
    ui.btnStart.innerHTML = 'はじめから';
    ui.btnReset.style.display = 'none';
  }
  
  ui.btnStart.addEventListener('click', startGame);
  ui.btnReset.addEventListener('click', resetSaveData);
}

function startGame() {
  ui.scrTitle.classList.remove('active');
  ui.scrMain.classList.add('active');
  
  updateUI();
  renderCollection();
  bindEvents();
  
  if (!autoFoodTimer) {
    autoFoodTimer = setInterval(spawnAutoFood, 2000);
    spawnAutoFood();
    setInterval(crabWander, 3000);
  }
}

function resetSaveData() {
  if (confirm("本当に進行データと図鑑をすべて消去して最初からやり直しますか？")) {
    localStorage.removeItem('crabGameState');
    location.reload();
  }
}

function loadState() {
  const saved = localStorage.getItem('crabGameState');
  if (saved) {
    gameState = Object.assign(gameState, JSON.parse(saved));
  }
  if (!gameState.foodCollection) gameState.foodCollection = [];
  if (!gameState.collection.includes('baby')) gameState.collection.unshift('baby');
  if (gameState.level === 1) gameState.form = 'baby';
}

function saveState() {
  localStorage.setItem('crabGameState', JSON.stringify(gameState));
}

function crabWander() {
  if (gameState.hp <= 0 || isAdventuring) return;
  const crabWrapper = document.getElementById('crab-container');
  if(crabWrapper) {
    const targetX = (Math.random() * 80) - 40; 
    crabWrapper.style.transition = "transform 3s ease-in-out";
    crabWrapper.style.transform = `translate(${targetX}px, 0)`;
  }
}

function addExp(amount) {
  gameState.exp += amount;
  let didLevelUp = false;
  while (gameState.exp >= getNextLevelExp()) {
    gameState.exp -= getNextLevelExp();
    gameState.level++;
    gameState.maxHp += 2;
    gameState.hp = gameState.maxHp;
    didLevelUp = true;
  }
  
  if (didLevelUp) {
    logMessage(`🌟 レベルアップ！ Lv.${gameState.level} になった！`);
    checkEvolution();
    updateUI();
  }
}

function getNextLevelExp() {
  return Math.floor(10 * Math.pow(1.3, gameState.level - 1));
}

function checkEvolution() {
  const milestones = Object.keys(EVOLUTIONS).map(Number).sort((a,b) => b - a);
  for (let ms of milestones) {
    if (gameState.level >= ms && EVOLUTIONS[ms].id !== gameState.form) {
      const newFormInfo = EVOLUTIONS[ms];
      if (!gameState.collection.includes(newFormInfo.id)) {
        gameState.form = newFormInfo.id;
        gameState.collection.push(newFormInfo.id);
        logMessage(`✨ なんと！【${newFormInfo.name}】に進化した！`);
        playEvolveAnimation();
        renderCollection();
        break; 
      }
    }
  }
}

function modifyHp(amount, cause = "ナゾの死") {
  gameState.hp += amount;
  if (gameState.hp > gameState.maxHp) gameState.hp = gameState.maxHp;
  if (gameState.hp <= 0) {
    triggerDeath(cause);
  }
}

function triggerDeath(cause) {
  const bonus = Math.floor(gameState.level / 2);
  ui.deathCause.textContent = cause;
  ui.deathLevel.textContent = gameState.level;
  ui.deathBonus.textContent = bonus;
  ui.deathModal.style.display = 'flex';
  
  gameState.generation = (gameState.generation || 1) + 1;
  gameState.survivalBonus = (gameState.survivalBonus || 0) + bonus;
  gameState.level = 1;
  gameState.exp = 0;
  gameState.form = 'baby';
  gameState.maxHp = 10 + gameState.survivalBonus;
  gameState.hp = 0;
  saveState();
}

function restartGeneration() {
  gameState.hp = gameState.maxHp;
  ui.deathModal.style.display = 'none';
  logMessage(`✨ 第${gameState.generation}世代が誕生！ (ボーナス +${gameState.survivalBonus})`);
  
  const stage = document.querySelector('.crab-stage');
  const existingFood = stage.querySelectorAll('.food-item');
  existingFood.forEach(f => f.remove());
  
  updateUI();
  saveState();
}

// === Actions ===
function actionFood() {
  if (!canAct()) return;
  playActionAnimation();
  
  const num = Math.floor(Math.random() * 3) + 3;
  for(let i=0; i<num; i++) {
    spawnAutoFood();
  }
  
  logMessage(`🦐 波にのって色んな生き物が流れてきた！`);
  updateUI();
  saveState();
}

function spawnAutoFood() {
  if (!canAct()) return;
  const stage = document.querySelector('.crab-stage');
  if (!stage) return;
  const existingFood = stage.querySelectorAll('.food-item').length;
  if(existingFood >= 30) return; // Allow even more food for the grand scale
  
  // 5% chance for Rare Golden Fish if level >= 5
  let isRare = (gameState.level >= 5 && Math.random() < 0.05);
  let foodData;
  if (isRare) {
    foodData = FOODS.find(f => f.id === 'f_rare');
  } else {
    // Normal spawn
    const available = FOODS.filter(f => f.minLevel <= gameState.level && f.id !== 'f_rare');
    if(available.length === 0) return;
    foodData = available[Math.floor(Math.random() * available.length)];
  }
  
  const food = document.createElement('img');
  food.src = foodData.img;
  food.alt = foodData.name;
  
  let animClass = 'anim-float';
  if (foodData.anim === 'swim') animClass = 'anim-swim';
  if (foodData.anim === 'wiggle') animClass = 'anim-wiggle';
  food.classList.add('food-item');
  food.__foodData = foodData;
  food.__isRare = isRare;
  
  food.style.width = foodData.size + 'px';
  food.style.height = 'auto';
  
  if (isRare) {
    // Rare Golden Fish moves extremely fast and despawns
    food.style.left = `-100px`;
    food.style.top = `${20 + Math.random() * 60}%`;
    food.style.animation = `swim-rare 4s linear forwards`;
    stage.appendChild(food);
    // Destroy after passing
    setTimeout(() => { if (food.parentNode) food.remove(); }, 3800);
  } else {
    food.classList.add(animClass);
    // Random horizontal position for swim to work correctly
    const xPercent = 5 + Math.random() * 85; 
    const yPercent = 5 + Math.random() * 85;
    food.style.left = `${xPercent}%`;
    food.style.top = `${yPercent}%`;
    
    // If it's swimming, random flip and delay
    if(foodData.anim === 'swim') {
        food.style.animationDelay = `-${Math.random()*5}s`;
    }
    stage.appendChild(food);
  }
  
  food.addEventListener('click', () => {
    if (!canAct()) return;
    food.style.pointerEvents = 'none';
    moveCrabToEat(food, parseFloat(food.style.left) || 0, parseFloat(food.style.top) || 0, foodData, isRare);
  });
}

function moveCrabToEat(foodEl, x, y, foodData, isRare) {
  const crabWrapper = document.getElementById('crab-container');
  if(crabWrapper) {
    const stageRect = document.querySelector('.crab-stage').getBoundingClientRect();
    
    // Get actual pixel coordinate of the food since Rare food x is driven by CSS animation, 
    // it might be tricky. We just use getBoundingClientRect for extreme accuracy!
    const foodRect = foodEl.getBoundingClientRect();
    const targetX = foodRect.left + (foodRect.width/2) - (stageRect.left + stageRect.width/2);
    const targetY = foodRect.top + (foodRect.height/2) - (stageRect.top + stageRect.height/2);

    crabWrapper.style.transition = "transform 0.3s ease-out";
    crabWrapper.style.transform = `translate(${targetX}px, ${targetY}px)`;
  }
  
  setTimeout(() => {
    eatFood(foodEl, foodData);
    if(crabWrapper) crabWrapper.style.transform = `translate(0, 0)`;
  }, 300);
}

function eatFood(foodEl, foodData) {
  const stageRect = document.querySelector('.crab-stage').getBoundingClientRect();
  const foodRect = foodEl.getBoundingClientRect();
  const x = ((foodRect.left - stageRect.left) / stageRect.width) * 100;
  const y = ((foodRect.top - stageRect.top) / stageRect.height) * 100;
  
  foodEl.remove();
  
  addExp(foodData.exp);
  if(foodData.hp > 0) modifyHp(foodData.hp);
  
  if (!gameState.foodCollection.includes(foodData.id)) {
    gameState.foodCollection.push(foodData.id);
    renderCollection(); 
  }
  
  // Float text
  const floatText = document.createElement('div');
  floatText.className = 'float-exp';
  floatText.textContent = `+${foodData.exp} EXP`;
  floatText.style.left = `${x}%`;
  floatText.style.top = `${y}%`;
  document.querySelector('.crab-stage').appendChild(floatText);
  setTimeout(() => floatText.remove(), 1000);
  
  playActionAnimation();
  changeSprite('_joy', 1500);
  updateUI();
  saveState();
}

function actionAdventure() {
  if (!canAct()) return;
  
  if (!gameState.playedAdventures) gameState.playedAdventures = [];

  ui.advList.innerHTML = '';
  ADVENTURES.forEach(adv => {
    const btn = document.createElement('button');
    const isUnlocked = gameState.level >= adv.minLevel;
    const hasPlayed = gameState.playedAdventures.includes(adv.id);
    
    const displayName = hasPlayed ? adv.name : '???';
    const displayPassRate = hasPlayed ? `<small>生存率${Math.floor(adv.passRate*100)}%</small>` : `<small>生存率 ???%</small>`;
    
    btn.className = 'action-btn ' + (isUnlocked ? 'adventure' : '');
    btn.disabled = !isUnlocked;
    btn.innerHTML = `<img src="img/icon_adv.svg" style="width:24px; vertical-align:middle; margin-right:8px; image-rendering:pixelated;">${displayName} ${displayPassRate}`;
    
    if (isUnlocked) {
      if (!hasPlayed) btn.innerHTML += `<div style="font-size:0.7em; color:#fff;">未知の領域...</div>`;
      btn.addEventListener('click', () => {
        currentAdventure = adv;
        ui.advModal.style.display = 'none';
        executeAdventure();
      });
    } else {
      btn.innerHTML += `<div style="font-size:0.7em; color:#fff;">Lv${adv.minLevel}で解放</div>`;
    }
    ui.advList.appendChild(btn);
  });
  ui.advModal.style.display = 'flex';
}

function executeAdventure() {
  if (!canAct()) return;
  isAdventuring = true;
  ui.btnAdventure.disabled = true;
  ui.btnFood.disabled = true;
  ui.btnRest.disabled = true;
  
  if (!gameState.playedAdventures) gameState.playedAdventures = [];
  if (!gameState.playedAdventures.includes(currentAdventure.id)) {
    gameState.playedAdventures.push(currentAdventure.id);
  }
  
  const crabWrapper = document.getElementById('crab-container');
  playActionAnimation();
  logMessage(`⚔️ [${currentAdventure.name}] へ出発した...！（生還を祈ろう）`);
  
  crabWrapper.style.transition = "transform 1.5s ease-in";
  crabWrapper.style.transform = `translate(150vw, -20px)`;
  
  setTimeout(() => {
    const isEnemyDefeated = Math.random() < currentAdventure.passRate;
    
    crabWrapper.style.transition = "none";
    crabWrapper.style.transform = `translate(-150vw, -20px)`;
    
    void crabWrapper.offsetWidth; 
    
    setTimeout(() => {
      crabWrapper.style.transition = "transform 1.5s ease-out";
      crabWrapper.style.transform = `translate(0, 0)`;
      
      setTimeout(() => {
        isAdventuring = false;
        ui.btnAdventure.disabled = false;
        ui.btnFood.disabled = false;
        ui.btnRest.disabled = false;
        
        if (isEnemyDefeated) {
          const expGain = currentAdventure.expBase + Math.floor(Math.random() * currentAdventure.expBase * 0.5);
          logMessage(`✨ 大成功！ [${currentAdventure.name}] を制覇した！ (EXP+${expGain})`);
          addExp(expGain);
          changeSprite('_joy', 1500);
        } else {
          const hpLost = currentAdventure.hpRisk;
          logMessage(`💥 [${currentAdventure.name}] でやられて帰港... (HP-${hpLost})`);
          modifyHp(-hpLost, `[${currentAdventure.name}] での冒険`);
          playDamageAnimation();
        }
        
        finishAction();
        updateUI();
        saveState();
      }, 1500);
    }, 50);
  }, 1500);
}

function actionRest() {
  if (!canAct()) return;
  
  const heal = Math.floor(gameState.maxHp * 0.5);
  logMessage(`💤 岩陰でゆっくり休んだ。 (HP+${heal})`);
  modifyHp(heal);
  changeSprite('_joy', 1500);
  finishAction();
}

function canAct() {
  return gameState.hp > 0 && !isAdventuring;
}

function finishAction() {
  if (Math.random() > 0.9 && gameState.hp > 0) {
    setTimeout(() => {
      const hps = [-1, -2];
      const loss = hps[Math.floor(Math.random()*hps.length)];
      logMessage(`🌊 大きな波に流された！ (HP${loss})`);
      modifyHp(loss, "荒波に飲み込まれた");
      playDamageAnimation();
      updateUI();
      saveState();
    }, 1000);
  }
  
  updateUI();
  saveState();
}

// === UI Updates ===
function updateUI() {
  ui.generation.textContent = gameState.generation || 1;
  ui.level.textContent = gameState.level;
  ui.hpText.textContent = `${gameState.hp}/${gameState.maxHp}`;
  ui.expText.textContent = `${gameState.exp}/${getNextLevelExp()}`;
  
  const hpPercent = (gameState.hp / gameState.maxHp) * 100;
  const expPercent = (gameState.exp / getNextLevelExp()) * 100;
  
  ui.hpBar.style.width = `${hpPercent}%`;
  ui.expBar.style.width = `${expPercent}%`;
  
  // Dynamically scale crab size based on level up to max width
  // Base 30% width, adds 1.5% per level up to 120%
  const dynamicSize = Math.min(120, 30 + (gameState.level * 1.5));
  ui.crabImg.style.width = `${dynamicSize}%`;
  // Cap max-width appropriately
  ui.crabImg.style.maxWidth = `${Math.min(400, 150 + (gameState.level * 5))}px`;
  
  const formKey = Object.keys(EVOLUTIONS).reverse().find(k => EVOLUTIONS[k].id === gameState.form);
  if (formKey) {
    ui.crabImg.src = EVOLUTIONS[formKey].img;
  }
}

function logMessage(msg) {
  const li = document.createElement('li');
  li.textContent = msg;
  ui.logList.prepend(li);
  if (ui.logList.children.length > 20) {
    ui.logList.removeChild(ui.logList.lastChild);
  }
}

// === Animations ===
function playActionAnimation() {
  ui.crabImg.classList.remove('idle-anim');
  ui.crabImg.classList.add('action-anim');
  setTimeout(() => {
    ui.crabImg.classList.remove('action-anim');
    ui.crabImg.classList.add('idle-anim');
  }, 400);
}

function playDamageAnimation() {
  ui.crabImg.classList.remove('idle-anim');
  ui.crabImg.classList.add('damage-anim');
  setTimeout(() => {
    ui.crabImg.classList.remove('damage-anim');
    ui.crabImg.classList.add('idle-anim');
  }, 400);
}

function playEvolveAnimation() {
  ui.crabImg.classList.add('evolve-anim');
  setTimeout(() => {
    ui.crabImg.classList.remove('evolve-anim');
  }, 1500);
}

function changeSprite(suffix, duration) {
  const formKey = Object.keys(EVOLUTIONS).reverse().find(k => EVOLUTIONS[k].id === gameState.form);
  if (!formKey) return;
  const originalSrc = EVOLUTIONS[formKey].img;
  const newSrc = originalSrc.replace('.svg', suffix + '.svg');
  ui.crabImg.src = newSrc;
  setTimeout(() => {
    ui.crabImg.src = originalSrc;
  }, duration);
}

// === Collection ===
function renderCollection() {
  // Crabs
  ui.gridCrab.innerHTML = '';
  Object.values(EVOLUTIONS).forEach(evo => {
    const isUnlocked = gameState.collection.includes(evo.id);
    const div = document.createElement('div');
    div.className = `collection-item ${isUnlocked ? '' : 'locked'}`;
    const img = document.createElement('img');
    img.src = isUnlocked ? evo.img : 'img/crab_lv1_normal.svg';
    div.appendChild(img);
    if (isUnlocked) div.addEventListener('click', () => showDetails(evo));
    ui.gridCrab.appendChild(div);
  });

  // Foods
  ui.gridFood.innerHTML = '';
  FOODS.forEach(food => {
    const isUnlocked = gameState.foodCollection.includes(food.id);
    const div = document.createElement('div');
    div.className = `collection-item ${isUnlocked ? '' : 'locked'}`;
    const img = document.createElement('img');
    img.src = isUnlocked ? food.img : 'img/food_1.svg';
    div.appendChild(img);
    if (isUnlocked) div.addEventListener('click', () => showDetails(food));
    ui.gridFood.appendChild(div);
  });
}

function showDetails(data) {
  ui.detailImg.src = data.img;
  ui.detailName.textContent = data.name;
  ui.detailDesc.textContent = data.desc;
  ui.collDetails.style.display = 'block';
}

function hideDetails() {
  ui.collDetails.style.display = 'none';
}

// === Events Binding ===
function bindEvents() {
  const stage = document.querySelector('.crab-stage');
  function triggerFood(el) {
    if (el && el.classList.contains('food-item') && el.style.pointerEvents !== 'none') {
      el.style.pointerEvents = 'none';
      moveCrabToEat(el, 0, 0, el.__foodData, el.__isRare);
    }
  }
  stage.addEventListener('touchmove', (e) => {
    if (!canAct()) return;
    e.preventDefault(); // iOSなどのバウンススクロールを防止してスワイプ操作を快適にする
    const touch = e.touches[0];
    triggerFood(document.elementFromPoint(touch.clientX, touch.clientY));
  }, {passive: false});

  let isDragging = false;
  stage.addEventListener('mousedown', () => isDragging = true);
  window.addEventListener('mouseup', () => isDragging = false);
  stage.addEventListener('mousemove', (e) => {
    if (!isDragging || !canAct()) return;
    triggerFood(document.elementFromPoint(e.clientX, e.clientY));
  });

  ui.btnFood.addEventListener('click', actionFood);
  ui.btnAdventure.addEventListener('click', actionAdventure);
  ui.btnRest.addEventListener('click', actionRest);
  
  ui.btnMain.addEventListener('click', () => {
    ui.scrMain.classList.add('active');
    ui.scrColl.classList.remove('active');
  });
  
  ui.btnColl.addEventListener('click', () => {
    ui.scrMain.classList.remove('active');
    ui.scrColl.classList.add('active');
    hideDetails();
  });
  
  // Tabs for collection
  ui.tabCrab.addEventListener('click', () => {
    ui.tabCrab.classList.add('active');
    ui.tabFood.classList.remove('active');
    ui.gridCrab.style.display = 'grid';
    ui.gridFood.style.display = 'none';
  });

  ui.tabFood.addEventListener('click', () => {
    ui.tabFood.classList.add('active');
    ui.tabCrab.classList.remove('active');
    ui.gridFood.style.display = 'grid';
    ui.gridCrab.style.display = 'none';
  });
  
  ui.btnCloseDetails.addEventListener('click', hideDetails);
  ui.btnRestart.addEventListener('click', restartGeneration);
  ui.btnCloseAdv.addEventListener('click', () => { ui.advModal.style.display = 'none'; });
}

// Start game
init();
