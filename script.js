var money = 0;
var total_money = 0;
var money_per_click = 1;
var auto_increment = 0;

var clickCost = 10;
var autoCost = 25;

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

function makeUpgrade(btnId, costId, cost, amount, type) {
  document.getElementById(btnId).addEventListener("click", () => {
    if (money >= cost) {
      money -= cost;
      if (type === "click") {
        money_per_click += amount;
        showStats();
      } else {
        auto_increment += amount;
        showStats();
      }
      cost = Math.round(cost * 1.5);
      document.getElementById(costId).textContent = cost.toLocaleString();
      showStats();
      showTopping(btnId);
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

  const angle = Math.random() * 2 * Math.PI;
  const r = Math.sqrt(Math.random()) * maxR;

  item.style.left = cx + r * Math.cos(angle) - size / 2 + "px";
  item.style.top  = cy + r * Math.sin(angle) - size / 2 + "px";

  const rotation = Math.random() * 360;
  item.style.transform = `rotate(${rotation}deg)`;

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