var money = 0;
var total_money = 0;
var money_per_click = 1;
var auto_increment = 0;

var seconds = 60;   // how often ingredients appear on the belt in seconds

var purchase_belt = false;   // whether the belt has been bought or not

// best money per click upgrade bought
// 1 = extra cheese, 2 = tomato, 3 = onion, 4 = bell pepper, 5 = mushroom, 6 = black olive, 7 = pineapple, 8 = spinach, 9 = jalapenos, 10 = pepperoni, 11 = ham, 12 = bacon, 13 = sausage, 14 = chicken, 15 = ground beef, 16 = salami, 17 = cheddar cheese, 18 = feta cheese, 19 = ricotta cheese, 20 = mozzarella cheese, 21 = salmon, 22 = truffle, 23 = caviar, 24 = lobster, 25 = edible gold flakes
var best_click_upgrade = 1;

let clickCount = 0;
const clickTier = {};   // btnId → its position in the list (1, 2, 3...)

const amounts = {};   // btnId → how much that upgrade gives

// Current cost and number of purchases for every upgrade button
let costs = {};
let levels = {};

let toppingPos = {};

const belt = document.getElementById("belt");

// Path along the belt, as fractions of its width and height:
// start at the top-right end → left to the corner → down to the bottom end
// corner curve settings
const cornerX = 0.06;   // where the down part is (left/right)
const topY = 0.08;      // where the top part is (up/down)
const radius = 0.10;    // how wide the curve is
const curvePoints = 10; // more = smoother

const beltPath = [[0.95, topY]];   // start at the top-right end

// add points around a quarter circle for the corner
for (let i = 0; i <= curvePoints; i++) {
  const a = (Math.PI / 2) * (i / curvePoints);   // 0 → 90 degrees
  beltPath.push([
    cornerX + radius - radius * Math.sin(a),
    topY + radius - radius * Math.cos(a)
  ]);
}

beltPath.push([cornerX, 0.93]);    // end at the bottom

let nudgeX = 50;  // + moves right, - moves left
let nudgeY = 25;  // + moves down,  - moves up

function sendIngredient(src) {
  const item = document.createElement("img");
  item.src = src;
  item.className = "belt-item";
  belt.appendChild(item);
  
  let caught = false;
  item.addEventListener("click", () => {
    caught = true;
    item.remove();
    money_per_click += amounts[src.replace(".png", "") + "Btn"] || 0;
    showStats();
    save();
  });

  const w = belt.offsetWidth;
  const h = belt.offsetHeight;
  const pts = beltPath.map(([px, py]) => [px * w + nudgeX, py * h + nudgeY]);

  const speed = 80;      // pixels per second
  const stopEarly = 0;  // pixels cut off the end; raise it to disappear sooner

  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    total += Math.hypot(pts[i+1][0] - pts[i][0], pts[i+1][1] - pts[i][1]);
  }

  let seg = 0;
  let dist = 0;          // set above 0 to start further along the belt
  let traveled = dist;
  let last = performance.now();

  // place it on the belt immediately, before the first frame
  item.style.left = pts[0][0] + "px";
  item.style.top = pts[0][1] + "px";

  function step(now) {
    if (caught) return;
    const move = speed * (now - last) / 1000;
    last = now;
    dist += move;
    traveled += move;

    if (traveled >= total - stopEarly) {
      item.remove();
      return;
    }

    let [x1, y1] = pts[seg];
    let [x2, y2] = pts[seg + 1];
    let len = Math.hypot(x2 - x1, y2 - y1);

    while (dist >= len) {
      dist -= len;
      seg++;
      if (seg >= pts.length - 1) {
        item.remove();
        return;
      }
      [x1, y1] = pts[seg];
      [x2, y2] = pts[seg + 1];
      len = Math.hypot(x2 - x1, y2 - y1);
    }

    const f = dist / len;
    item.style.left = x1 + (x2 - x1) * f + "px";
    item.style.top = y1 + (y2 - y1) * f + "px";

    requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}
// ===== Save / Load =====
const SAVE_KEY = "pizzaSave";
let resetting = false;

function save() {
  if (resetting) return;
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      money,
      total_money,
      money_per_click,
      auto_increment,
      costs,
      levels,
      toppingPos,
      best_click_upgrade,
      purchase_belt,
    }));
  } catch (e) {
    console.warn("Save failed:", e);
  }
}

function load() {
  try {
    const s = JSON.parse(localStorage.getItem(SAVE_KEY));
    if (!s) return;
    money = s.money ?? money;
    total_money = s.total_money ?? total_money;
    money_per_click = s.money_per_click ?? money_per_click;
    auto_increment = s.auto_increment ?? auto_increment;
    costs = s.costs ?? {};
    levels = s.levels ?? {};
    toppingPos = s.toppingPos ?? {};
    best_click_upgrade = s.best_click_upgrade ?? best_click_upgrade;
    purchase_belt = s.purchase_belt ?? purchase_belt;
  } catch (e) {
    console.warn("Load failed:", e);
  }
}

load(); // must run BEFORE the makeUpgrade(...) lines below

// save every second, plus when the page is hidden or closed
setInterval(save, 1000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") save();
});
window.addEventListener("pagehide", save);

function Text(...values) {   // ✅ takes any number of values
  document.getElementById("text").innerText = values.join("\n");
}

// Pizza click
document.getElementById("imgBtn").addEventListener("click", () => {
  money += money_per_click;
  showStats();
});

function showStats() {
  Text("Money: " + money, "Money per click: " + money_per_click, "Money per second: " + auto_increment);
}

let beltTimer = null;

function sendRandomIngredient() {
  if (best_click_upgrade > 3) {
    sendIngredient(toppingNum[best_click_upgrade - Math.floor(Math.random() * 4)] + ".png");
  }
}

function beltSeconds() {
  // each level makes the wait 20% shorter, never below 5 seconds
  return Math.max(5, seconds * Math.pow(0.8, levels.beltSpeedBtn || 0));
}

function restartBelt() {
  clearInterval(beltTimer);
  beltTimer = setInterval(sendRandomIngredient, beltSeconds() * 1000);
}

function startBelt() {
  belt.style.display = "block";
  document.getElementById("beltBtn").style.display = "none";
  document.getElementById("beltSpeedBtn").style.display = "block";
  if (beltTimer) return;
  sendRandomIngredient();
  beltTimer = setInterval(sendRandomIngredient, beltSeconds() * 1000);
}

function resetBelt() {
  purchase_belt = false;
  delete levels.beltBtn;
  delete levels.beltSpeedBtn;
  costs.beltBtn = 5_000_000;
  costs.beltSpeedBtn = 10_000_000;
  save();
  location.reload();
}

function resetAll() {
  resetting = true;
  localStorage.removeItem("pizzaSave");
  location.reload();
}

function makeUpgrade(btnId, costId, startCost, amount, type) {
  amounts[btnId] = amount;
  if (type === "click") clickTier[btnId] = ++clickCount;
  if (costs[btnId] == null || btnId === "beltBtn") costs[btnId] = startCost;
  document.getElementById(costId).textContent = costs[btnId].toLocaleString();

  document.getElementById(btnId).addEventListener("click", () => {
    const cost = costs[btnId];
    if (money >= cost) {
      money -= cost;
      if (type === "click") {
        best_click_upgrade = Math.max(best_click_upgrade, clickTier[btnId]);
        money_per_click += amount;
      } else if (type === "auto") {
        auto_increment += amount;
      } else if (type === "other") {
        if (btnId === "beltBtn") { purchase_belt = true; startBelt(); }
      }
      costs[btnId] = Math.round(cost * 1.5);
      levels[btnId] = (levels[btnId] || 0) + 1;
      if (btnId === "beltSpeedBtn") restartBelt();
      document.getElementById(costId).textContent = costs[btnId].toLocaleString();
      showStats();
      showTopping(btnId);
      save();
    }
  });
}

// Per click (left)
makeUpgrade("extracheeseBtn", "extracheeseCost", 50, 1, "click");
makeUpgrade("tomatoBtn", "tomatoCost", 200, 3, "click");
makeUpgrade("onionBtn", "onionCost", 2_500, 10, "click");
makeUpgrade("bellpepperBtn", "bellpepperCost", 7_500, 25, "click");
makeUpgrade("mushroomBtn", "mushroomCost", 30_000, 100, "click");
makeUpgrade("blackoliveBtn", "blackoliveCost", 175_000, 500, "click");
makeUpgrade("pineappleBtn", "pineappleCost", 1_000_000, 2_000, "click");
makeUpgrade("spinachBtn", "spinachCost", 7_500_000, 10_000, "click");
makeUpgrade("jalapenosBtn", "jalapenosCost", 50_000_000, 50_000, "click");
makeUpgrade("pepperoniBtn", "pepperoniCost", 500_000_000, 300_000, "click");
makeUpgrade("hamBtn", "hamCost", 2_500_000_000, 1_000_000, "click");
makeUpgrade("baconBtn", "baconCost", 15_000_000_000, 5_000_000, "click");
makeUpgrade("sausageBtn", "sausageCost", 75_000_000_000, 20_000_000, "click");
makeUpgrade("chickenBtn", "chickenCost", 500_000_000_000, 100_000_000, "click");
makeUpgrade("groundbeefBtn", "groundbeefCost", 2_000_000_000_000, 350_000_000, "click");
makeUpgrade("salamiBtn", "salamiCost", 7_500_000_000_000, 1_000_000_000, "click");
makeUpgrade("cheddarcheeseBtn", "cheddarcheeseCost", 30_000_000_000_000, 3_500_000_000, "click");
makeUpgrade("fetacheeseBtn", "fetacheeseCost", 150_000_000_000_000, 15_000_000_000, "click");
makeUpgrade("ricottacheeseBtn", "ricottacheeseCost", 700_000_000_000_000, 50_000_000_000, "click");
makeUpgrade("mozzarellaBtn", "mozzarellaCost", 3_000_000_000_000_000, 200_000_000_000, "click");
makeUpgrade("salmonBtn", "salmonCost", 17_500_000_000_000_000, 1_000_000_000_000, "click");
makeUpgrade("truffleBtn", "truffleCost", 80_000_000_000_000_000, 4_000_000_000_000, "click");
makeUpgrade("caviarBtn", "caviarCost", 400_000_000_000_000_000, 20_000_000_000_000, "click");
makeUpgrade("lobsterBtn", "lobsterCost", 2_500_000_000_000_000_000, 100_000_000_000_000, "click");
makeUpgrade("ediblegoldflakesBtn", "ediblegoldflakesCost", 50_000_000_000_000_000_000, 1_000_000_000_000_000, "click");

// Per second (right)
makeUpgrade("cashierBtn", "cashierCost", 25, 1, "auto");
makeUpgrade("selfPayBtn", "selfPayCost", 150, 5, "auto");
makeUpgrade("multiBtn", "multiCost", 1_000, 20, "auto");
makeUpgrade("autoSellBtn", "autoSellCost", 3_000, 55, "auto");
makeUpgrade("driveThruBtn", "driveThruCost", 15_000, 220, "auto");
makeUpgrade("robotBtn", "robotCost", 100_000, 1_000, "auto");
makeUpgrade("droneBtn", "droneCost", 750_000, 5_000, "auto");
makeUpgrade("flashBtn", "flashCost", 3_000_000, 20_000, "auto");
makeUpgrade("teleporterBtn", "teleporterCost", 20_000_000, 100_000, "auto");
makeUpgrade("cloneBtn", "cloneCost", 150_000_000, 500_000, "auto");
makeUpgrade("planetBtn", "planetCost", 1_000_000_000, 2_000_000, "auto");
makeUpgrade("solarSystemBtn", "solarSystemCost", 7_500_000_000, 10_000_000, "auto");
makeUpgrade("galaxyBtn", "galaxyCost", 70_000_000_000, 70_000_000, "auto");
makeUpgrade("universeBtn", "universeCost", 750_000_000_000, 500_000_000, "auto");
makeUpgrade("interBtn", "interCost", 10_000_000_000_000, 5_000_000_000, "auto");

// Other upgrades
makeUpgrade("beltBtn", "beltCost", 5_000_000, 0, "other");
makeUpgrade("beltSpeedBtn", "beltSpeedCost", 10_000_000, 0, "other");

const toppingNum = {
  1: "extracheese",
  2: "tomato",
  3: "onion",
  4: "bellpepper",
  5: "mushroom",
  6: "blackolive",
  7: "pineapple",
  8: "spinach",
  9: "jalapenos",
  10: "pepperoni",
  11: "ham",
  12: "bacon",
  13: "sausage",
  14: "chicken",
  15: "groundbeef",
  16: "salami",
  17: "cheddarcheese",
  18: "fetacheese",
  19: "ricottacheese",
  20: "mozzarella",
  21: "salmon",
  22: "truffle",
  23: "caviar",
  24: "lobster",
  25: "ediblegoldflakes",
}

const toppings = {
  extracheeseBtn: ["extracheeseone", "extracheesetwo", "extracheesethree", "extracheesefour", "extracheesefive", "extracheesesix"],
  tomatoBtn: ["tomatoone", "tomatotwo", "tomatothree", "tomatofour", "tomatofive", "tomatosix"],
  onionBtn: ["onionone", "oniontwo", "onionthree", "onionfour", "onionfive", "onionsix"],
  bellpepperBtn: ["bellpepperone", "bellpeppertwo", "bellpepperthree", "bellpepperfour", "bellpepperfive", "bellpeppersix"],
  mushroomBtn: ["mushroomone", "mushroomtwo", "mushroomthree", "mushroomfour", "mushroomfive", "mushroomsix"],
  blackoliveBtn: ["blackoliveone", "blackolivetwo", "blackolivethree", "blackolivefour", "blackolivefive", "blackolivesix"],
  pineappleBtn: ["pineappleone", "pineappletwo", "pineapplethree", "pineapplefour", "pineapplefive", "pineapplesix"],
  spinachBtn: ["spinachone", "spinachtwo", "spinachthree", "spinachfour", "spinachfive", "spinachsix"],
  jalapenosBtn: ["jalapenosone", "jalapenostwo", "jalapenosthree", "jalapenosfour", "jalapenosfive", "jalapenossix"],
  pepperoniBtn: ["pepperonione", "pepperonitwo", "pepperonithree", "pepperonifour", "pepperonifive", "pepperonisix"],
  hamBtn: ["hamone", "hamtwo", "hamthree", "hamfour", "hamfive", "hamsix"],
  baconBtn: ["baconone", "bacontwo", "baconthree", "baconfour", "baconfive", "baconsix"],
  sausageBtn: ["sausageone", "sausagetwo", "sausagethree", "sausagefour", "sausagefive", "sausagesix"],
  chickenBtn: ["chickenone", "chickentwo", "chickenthree", "chickenfour", "chickenfive", "chickensix"],
  groundbeefBtn: ["groundbeefone", "groundbeeftwo", "groundbeefthree", "groundbeeffour", "groundbeeffive", "groundbeefsix"],
  salamiBtn: ["salamione", "salamitwo", "salamithree", "salamifour", "salamifive", "salamisix"],
  cheddarcheeseBtn: ["cheddarcheeseone", "cheddarcheesetwo", "cheddarcheesethree", "cheddarcheesefour", "cheddarcheesefive", "cheddarcheesesix"],
  fetacheeseBtn: ["fetacheeseone", "fetacheesetwo", "fetacheesethree", "fetacheesefour", "fetacheesefive", "fetacheesesix"],
  ricottacheeseBtn: ["ricottacheeseone", "ricottacheesetwo", "ricottacheesethree", "ricottacheesefour", "ricottacheesefive", "ricottacheesesix"],
  mozzarellaBtn: ["mozzarellaone", "mozzarellatwo", "mozzarellathree", "mozzarellafour", "mozzarellafive", "mozzarellasix"],
  salmonBtn: ["salmonone", "salmontwo", "salmonthree", "salmonfour", "salmonfive", "salmonsix"],
  truffleBtn: ["truffleone", "truffletwo", "trufflethree", "trufflefour", "trufflefive", "trufflesix"],
  caviarBtn: ["caviarone", "caviartwo", "caviarthree", "caviarfour", "caviarfive", "caviarsix"],
  lobsterBtn: ["lobsterone", "lobstertwo", "lobsterthree", "lobsterfour", "lobsterfive", "lobstersix"],
  ediblegoldflakesBtn: ["ediblegoldflakesone", "ediblegoldflakestwo", "ediblegoldflakesthree", "ediblegoldflakesfour", "ediblegoldflakesfive", "ediblegoldflakessix"],
};

const shown = {};

function showTopping(btnId) {
  const list = toppings[btnId];
  if (!list) return;                       // not a topping button (e.g. cashier)
  const i = shown[btnId] || 0;
  if (i >= list.length) return;            // all 6 already showing

  const item = document.getElementById(list[i]);
  const pizza = document.getElementById("pizzaImg");
  const btn = document.getElementById("imgBtn");

  item.style.display = "block";            // show first so we can measure it
  const size = item.offsetWidth;

  const p = pizza.getBoundingClientRect();
  const b = btn.getBoundingClientRect();

  const cx = p.left - b.left + p.width / 2;   // pizza center inside the button
  const shiftY = 15;   // move toppings down; try 10–30
  const cy = p.top - b.top + p.height / 2 + shiftY;
  const maxR = Math.min(p.width, p.height) / 2 - size / 2 - 10;  // 40 = crust

  let pos = toppingPos[list[i]];

  if (!pos) {
    // first time: pick a random spot and remember it
    const angle = Math.random() * 2 * Math.PI;
    const r = Math.sqrt(Math.random()) * maxR;
    pos = {
      left: cx + r * Math.cos(angle) - size / 2,
      top: cy + r * Math.sin(angle) - size / 2,
      rotation: Math.random() * 360
    };
    toppingPos[list[i]] = pos;
  }

  item.style.left = pos.left + "px";
  item.style.top = pos.top + "px";
  item.style.transform = `rotate(${pos.rotation}deg)`;

  shown[btnId] = i + 1;
}


// Adds auto_increment every second
setInterval(() => {
  money += auto_increment;
  showStats();
}, 1000);

document.getElementById("leftToggle").addEventListener("click", () => {
  document.querySelector(".shop-left").classList.toggle("open");
});

document.getElementById("rightToggle").addEventListener("click", () => {
  document.querySelector(".shop-right").classList.toggle("open");
});

// ===== Start =====
showStats(); // show the loaded numbers right away

// Put back the toppings you already bought (after images load so sizes are known)
window.addEventListener("load", () => {
  for (const btnId in levels) {
    const max = toppings[btnId] ? toppings[btnId].length : 0;
    const n = Math.min(levels[btnId], max);
    for (let i = 0; i < n; i++) showTopping(btnId);
  }
});

window.addEventListener("load", () => {
  if (purchase_belt || levels.beltBtn > 0) {
    purchase_belt = true;
    startBelt();
  }
});