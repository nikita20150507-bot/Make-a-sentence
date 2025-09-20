/******** LEVELS ********/
const LEVELS = {
  elementary: { label: "Elementary", slots: 4 },
  intermediate: { label: "Intermediate", slots: 7 }
};

/******** POOLS (из наших предыдущих приложений) ********/
const POOL_ELEM = {
  Animals:["🐶","🐱","🐭","🐹","🐰","🐻","🐼","🐯","🐸","🐵","🐥","🐢","🐠","🐟","🐬"],
  Insects:["🦋","🐝","🐞","🐜","🐛","🪲","🦗","🦟"],
  Fruits:["🍎","🍏","🍊","🍋","🍌","🍉","🍇","🍑","🍍","🥝"],
  Vegetables:["🥕","🥦","🥔","🌽"],
  Foods:["🍔","🍟","🍕","🌭","🥪"],
  Desserts:["🍩","🍪","🍰","🧁","🍫","🍦","🍿","🥞","🧇"],
  Drinks:["🥤","🧃","🥛","🧋","🍵","☕"],
  "School/Study":["📚","📖","📝","✏️","🖍️","🧮","📐","📏"],
  Toys:["🧸","🪁","🎲","🎯","🪀","🪄"],
  "Sports/Games":["⚽","🏀","🏈","🎾","🏐","🏓","🏆"],
  Transport:["🚗","🚌","🚲","✈️","🚂","🛵"],
  Weather:["☀️","☁️","🌧️","❄️","⚡"],
  Nature:["🌸","🌼","🌻","🌷","🌳","🌲","🌴","🌊","🌙","⭐","🌈"],
  ArtMusic:["🎨","🎵","🎤","🎧"],
  Jobs:["👩‍🏫","👨‍🏫","👩‍⚕️","👨‍⚕️","👩‍🍳","👨‍🍳","👮","👩‍🚒","👷","👩‍🔬","👨‍💻"],
  Colors:["🔴","🟠","🟡","🟢","🔵","🟣","🟤","⚫","⚪"],
  Emotions:["😀","😢","😮"]
};
const POOL_INT = {
  Insects:["🦋","🐝","🐞","🐜","🐛","🪲","🦗","🦟","🕷️"],
  Fruits:["🍎","🍏","🍊","🍋","🍌","🍉","🍑","🍍","🥭","🥝","🍐","🍈","🥥"],
  Berries:["🍓","🫐","🍒","🍇"],
  Vegetables:["🥕","🌽","🥦","🥔","🥑","🍅","🥒","🧅","🧄","🥬","🫑","🍆"],
  Meals:["🍔","🍟","🌮","🌯","🥙","🍝","🍜","🍣","🍕","🍲","🥘","🥟"],
  Desserts:["🍩","🍪","🍰","🧁","🍦","🍫","🍿","🍭","🍬","🍮","🥧","🥞","🧇"],
  Drinks:["🥤","🧃","☕","🍵","🥛","🧋"],
  "School/Study":["📚","📖","📝","✏️","🧮","📐","📏","🎒","✂️","🖊️","📎"],
  Tech:["⌚","📱","💻","🖥️","🖨️","🎧","🎤","📷","🎥","🔭","🔬","🧪","⌨️","🖱️","🖲️","🔌","🔋","💿"],
  "Sports/Games":["⚽","🏀","🏈","⚾","🎾","🏐","🏓","🏸","🎯","🎳","🏆","🎮","🕹️","🎲","♟️","🧩","🥏","🥍","🏏","🥊","🥋","🛼","⛳️","🏒"],
  Transport:["🚗","🚕","🚌","🚎","🚓","🚑","🚒","🚚","🚜","🚲","🛴","🛵","🏍️","🚂","✈️","⛵","🚁","🚄","🚆","🚠","🚤","🛶","🚢"],
  SeaAnimals:["🐙","🦑","🦀","🦞","🦐","🐟","🐠","🐡","🐳","🐬"],
  Weather:["☀️","☁️","🌧️","🌩️","❄️","🌪️","🌫️"],
  Nature:["🍁","🍂","🌾","🍄","🌵","🌳","🌲","🏔️","🏕️","🌈"],
  Space:["🌙","⭐","🌍","🌎","🌏","🪐","☄️","🌌","🛰️","🚀","🛸"],
  Tools:["🧰","🪛","🔧","🔨","⚙️","🔑","🪚","🪓","📦","🧹","🪣","🛠️","⛏️","🧲","🪜","🔩"],
  Landmarks:["🗽","🗼","⛩️","🏰","🏛️","⛲","🗿","🏯","🏟️","🗺️"],
  Party:["🎉","🎊","🎈","🎁","🎂","🥳","🎆","🎇"],
  Jobs:["👩‍🏫","👨‍🏫","👩‍⚕️","👨‍⚕️","👩‍🍳","👨‍🍳","👮","👩‍🚒","👷","👩‍🔬","👨‍💻","👩‍✈️","👩‍🚀","👩‍🌾","👩‍🎨","👩‍⚖️"],
  Colors:["🔴","🟠","🟡","🟢","🔵","🟣","🟤","⚫","⚪"],
  Emotions:["😀","😁","😭","🤔","🤩","😱","😬","😢","😮","😡","😴"]
};

/******** ELEMENTS ********/
const menuView = document.getElementById("menuView");
const gameView = document.getElementById("gameView");
const backBtn  = document.getElementById("backBtn");
const levelBadge = document.getElementById("levelBadge");
const goBtn = document.getElementById("goBtn");
const board = document.getElementById("board");
const bwBtn = document.getElementById("bwBtn");

/******** STATE ********/
let level = "elementary";
let slots = 4;
let currentSet = [];

/******** NAV ********/
document.querySelectorAll(".menu-card[data-level]").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    level = btn.dataset.level;
    slots = LEVELS[level].slots;
    levelBadge.textContent = "Level: " + LEVELS[level].label;
    menuView.classList.remove("active");
    gameView.classList.add("active");
    buildEmptyRow();
  });
});
backBtn.addEventListener("click", ()=>{
  gameView.classList.remove("active");
  menuView.classList.add("active");
  // сброс B&W
  document.body.classList.remove("bw");
  bwBtn.setAttribute("aria-pressed","false");
});

/******** Black & White ********/
bwBtn.addEventListener("click", ()=>{
  const on = document.body.classList.toggle("bw");
  bwBtn.setAttribute("aria-pressed", on ? "true" : "false");
});

/******** CORE ********/
goBtn.addEventListener("click", ()=>{
  renderSet(pickSet());
});

function buildEmptyRow(){
  board.innerHTML = "";
  board.style.gridAutoFlow = "column";
  for(let i=0;i<slots;i++){
    const c = document.createElement("button");
    c.className = "cell empty";
    c.type="button";
    c.textContent = "";
    board.appendChild(c);
  }
}

function pickSet(){
  const pool = (level==="elementary") ? POOL_ELEM : POOL_INT;
  const cats = Object.keys(pool);

  // стараемся брать из разных категорий
  let chosen = [];
  const shuffledCats = shuffle([...cats]);
  for (const cat of shuffledCats){
    if (chosen.length >= slots) break;
    const list = pool[cat];
    if (!list?.length) continue;
    chosen.push({emoji: randItem(list), cat});
  }
  while (chosen.length < slots){
    const cat = randItem(cats);
    chosen.push({emoji: randItem(pool[cat]), cat});
  }
  currentSet = shuffle(chosen);
  return currentSet;
}

function renderSet(set){
  board.innerHTML = "";
  set.forEach(({emoji})=>{
    const cell = document.createElement("button");
    cell.className = "cell";
    cell.type = "button";
    cell.textContent = emoji;
    cell.addEventListener("click", ()=>{
      cell.classList.toggle("selected");
    });
    board.appendChild(cell);
  });
}

/******** UTILS ********/
function randItem(arr){ return arr[Math.floor(Math.random()*arr.length)]; }
function shuffle(arr){ return arr.sort(()=>Math.random()-0.5); }