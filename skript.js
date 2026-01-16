//GLOBAL
let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let skepHealth;
let inventory = ['stick'];
let currentSkep;

//QUERIES
const butt1 = document.querySelector("#butt1");
const butt2 = document.querySelector("#butt2");
const butt3 = document.querySelector("#butt3");
const text = document.querySelector("#text");
const xpText = document.querySelector("#xptext");
const healthText = document.querySelector("#healthtext");
const goldText = document.querySelector("#goldtext");
const skepName = document.querySelector("#skepName");
const skepHealthText = document.querySelector("#skepHealth");
const skepImg = document.querySelector("#skepimg");

//WEAPONS
const weapons = [
    {name: 'stick', attack: 5},
    {name: 'sword', attack: 10},
    {name: 'axe', attack: 20},
];

//MISC SKEPS
const boss = {type: 'karskep', health: 300, attack: 20,level: 20, img: 'img/eVIL_kARSKEP.png', alt: 'The one and only.'};
const princess = {type: 'princess', img: 'img/princess_karskep.png', alt: 'The lovely princess.'};

//MONSTERS
const skeps = [
    {type: 'burntskep', health: 10, attack: 5, level: 1, img: 'img/burnt_karskep.png', alt: 'A burning Karskep'},
    {type: 'censorskep', health: 20, attack: 10, level: 3, img: 'img/censor_karskep.png', alt: 'A censored Karskep'},
    {type: 'crispskep', health: 30, attack: 8, level: 5, img: 'img/crisp_karskep.png', alt: 'A crispy Karskep'},
    {type: 'corruptedskep', health: 50, attack: 12, level: 8, img: 'img/corrupted_karskep.png', alt: 'A corrupted Karskep'},
];

//LOCATIONS
const locations = [
    {
        name: 'town', 
        "button text": ['Fight', 'Shop','Fight ME'], 
        "button function": [goFight, goStore, goBoss],
        text: 'You are in Funkytown. You see a store and a scary Karskep looming in the distance.'
    },
    {
        name: 'store',
        "button text": ['Buy 10 health (10 gold)', 'Buy weapon (30 gold)', 'Go back to town'],
        "button function": [buyHealth, buyWeapon, goTown],
        text: 'You are in the store. You can buy health or a new weapon, or go back to Funkytown.'
    },
    {
        name: 'fight',
        "button text": ['Attack', 'Dodge', 'Run away'],
        "button function": [attack, dodge, goTown],
        text: `You are fighting a ${currentSkep}.`
    },
    {
        name: 'kill skep',
        "button text": ['Go to town', 'Go to town', 'Go to town'],
        "button function": [goTown, goTown, goTown],
        text: `You have defeated the ${currentSkep}!`
    },
    {
        name: 'go boss',
        "button text": ['Fight', 'Dodge', 'Go to town'],
        "button function": [attack, dodge, goTown],
        text: 'You are fighting the eVIL kARSKEP! The one and only!!!'
    },
    {
        name: 'win',
        "button text": ['Replay?', 'Replay?', 'Replay?'],
        "button function": [restart, restart, restart],
        text: 'You defeated the eVIL kARSKEP! The Princess is saved and thanks you for your bravery!'
    },
    {
        name: 'lose',
        "button text": ['Replay?', 'Replay?', 'Replay?'],
        "button function": [restart, restart, restart],
        text: 'You have been defeated by the eVIL kARSKEP. The Princess is doomed forever...'
    }
]

//MAKE BOSS LOCATION BUTESSAINTIALLY DIFFERENT FROM MONSTER LOCATION
//ALSO MAKE THE RANDOM MONSTER SELECTOR A FUNCTION SO IT CAN BE CALLED AGAIN

//INITIALIZE GAME
butt1.onclick = goFight
butt2.onclick = goStore;
butt3.onclick = goBoss;

//UPDATE LOCATIONS
function update(location) {
    butt1.innerText = location["button text"][0];
    butt2.innerText = location["button text"][1];
    butt3.innerText = location["button text"][2];
    butt1.onclick = location["button function"][0];
    butt2.onclick = location["button function"][1];
    butt3.onclick = location["button function"][2];
    text.innerText = location.text;
}

function goTown() {
    update(locations[0]);
}

function goStore() {
    update(locations[1]);
}

function goBoss() {
    fighting = boss;
    skepHealth = boss.health;
    skepImg.src = boss.img;
    skepImg.alt = boss.alt;
    update(locations[4]);
}

//STORE FUNCTIONS
function buyHealth() {
    if (gold >= 10) {
        gold -= 10;
        health += 10;
        goldText.innerText = gold;
        healthText.innerText = health;
    } else {
        text.innerText = "You don't have enough gold to buy health.";
    }
}

function buyWeapon() {
    if (currentWeapon < weapons.length - 1) {
        if (gold >= 30) {
            gold -= 30;
            currentWeapon++;
            goldText.innerText = gold;
            let newWeapon = weapons[currentWeapon].name;
            inventory.push(newWeapon);
            text.innerText = `You bought a ${newWeapon}. You now have: ${inventory.join(', ')}.`;
        } else{
            text.innerText = "Flies begin to fly out of your wallet. You don't have enough gold to buy a new weapon.";
        }
    } else{
        text.innerText = "You already have the most powerful weapon!";
        butt2.innerText = "Sell weapon (15 gold)";
        butt2.onclick = sellWeapon;
    }
}

function sellWeapon() {
    if (inventory.length > 1) {
        gold += 15;
        goldText.innerText = gold;
        let currentWeapon = inventory.shift();
        text.innerText = `You sold your ${inventory[currentWeapon]}. You now have: ${inventory.join(', ')}.`;
    } else {
        text.innerText = "You can't fight me with only your hands dummy! :)";
    }
}

// //SKEP GENERATOR
// function genSkep(){
//     const randomSkep= Skeps[Math.floor(Math.random() * Skeps.length)];
//     return randomSkep;
// }

/*I NEED TO INTRODUCE SKEP GENERATOR INTO THE FIGHTING THING, SO MAYBE MAKING A GLOBAL THING SO ITS CHEKING IF THERE IS A CURRENT ONE AND ONCE IT DIES GET RID OF IT.*/

//FIGHTING FUNCTIONS

function showSkep(currentSkep){
    document.getElementById("skepimg").style.display = "block";
    document.getElementById("text").innerText = `A wild ${currentSkep} has appeared!`;
    document.getElementById("skepimg").src = currentSkep.img;
    document.getElementById("skepHealth").textContent = currentSkep.health;
    document.getElementById("skepimg").alt = currentSkep.alt;
}


function goFight() {
    fighting = skeps[Math.floor(Math.random() * skeps.length)];
    showSkep(fighting);
    skepHealth = fighting.health;
    skepImg.src = fighting.img;
    skepImg.alt = fighting.alt;
    update(locations[2]);
    text.innerText = `You are fighting a ${fighting.type}.`;
    skepName.innerText = fighting.type;
    skepHealthText.innerText = skepHealth;
}

function attack(currentSkep) {
    Text.innerText += `The ${currentSkep} attacked you for ${getSkepAttackValue(fighting)} damage!`;
    Text.innerText += `You attack it with your ${weapons[currentWeapon].name} for ${weapons[currentWeapon].attack} damage!`;
    health -= getSkepAttackValue(currentSkep.level);
    if(isSkephit()){
        skepHealth -= weapons[currentWeapon].power + Math.floor(Math.random() * xp) + 1;
    }else{
        Text.innerText += `Big Misser!!!`;
    }
    healthText.innerText = health;
    skepHealthText.innerText = skepHealth;
    if(health <= 0){
        lose();
    }else if(skepHealth <= 0){
        if(fighting === boss){
            win();
        } else {
            defeatSkep();
        }
    }
    if(Math.random()<= .1 && inventory.length !== 1){
        text.innerText = `Your ${inventory.pop()} snapped in half...`;
        currentWeapon--;
    }
}

function getSkepAttackValue(currentSkep) {
    const hit = (currentSkep.level * 5) - (Math.floor(Math.random() * xp));
    console.log(hit);
    return hit > 0 ? hit : 0;
}

function isSkepHit(){
    return Math.random() > 0.2 || health < 20;
}

function dodge(){
    text.innerText = `You dodged the attack from the ${currentSkep[fighting].name}!`;
}
function defeatSkep(){
    gold += Math.floor(currentSkep[fighting].level / 2);
}

function lose(){
    update(locations[6]);
}

function winGame(){
    update(locations[5]);
}

function restart(){
    xp = 0;
    health = 100;
    gold = 50;
    currentWeapon = 0;
    inventory = ['stick'];
    healthText.innerText = health;
    goldText.innerText = gold;
    xpText.innerText = xp;
    goTown();
}


