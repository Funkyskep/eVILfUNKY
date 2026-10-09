//GLOBAL
let xp = 0;
let health = 100;
let gold = 50;
let currentWeapon = 0;
let fighting;
let skepHealth;
let inventory = ['stick'];
let currentSkep;

//SOUNDS
const deathSound = new Audio('sfx/death.mp3');
const gameoverSound = new Audio('sfx/gameover.mp3');
const victorySound = new Audio('sfx/win.mp3');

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
const boss = {type: 'karskep', health: 500, level: 10, img: 'img/eVIL_kARSKEP.png', alt: 'The one and only.', words: ['boss']};
const princess = {type: 'princess', img: 'img/princess_karskep.png', alt: 'The lovely princess.'};

//MONSTERS
const skeps = [
    {type: 'burntskep', health: 30, level: 4, img: 'img/burnt_karskep.png', alt: 'A burning Karskep', words: ['burn']},
    {type: 'censorskep', health: 50, level: 5, img: 'img/censor_karskep.png', alt: 'A censored Karskep', words: ['censor']},
    {type: 'crispskep', health: 100, level: 7, img: 'img/crisp_karskep.png', alt: 'A crispy Karskep', words:['crisp']},
    {type: 'corruptedskep', health: 100, level: 8, img: 'img/corrupted_karskep.png', alt: 'A corrupted Karskep', words: ['corrupt']},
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
    //this is just an idea, but i might need this ned scene to make ighting interactablt with wordplay, which removes buttons and leaves only the submission box and adds the question to the text box according to which skep is asking. each skep has its own questions which will be stored. after answering it will reward or punish player and then reset back to ighting stage or player to make anoither choice. it should then check to see if the skep/player is dead  and end the fight
    {
        name: 'wordstrife',
        text: ''
    },
    {
        name: 'kill skep',
        "button text": ['Go to town', 'Go to town', 'Go to town'],
        "button function": [goTown, goTown, goTown],
        text: ``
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
    skepImg.style.display = "none"; 
    update(locations[0]);
}

function goStore() {
    skepImg.style.display = "none";
    update(locations[1]);
}

function goBoss() {
    fighting = boss;
    showSkep(boss);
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

//FIGHTING FUNCTIONS

function showSkep(currentSkep){
    document.getElementById("skepimg").style.display = "block";
    document.getElementById("text").innerText = `A wild ${currentSkep.type} has appeared!`;
    document.getElementById("skepimg").src = currentSkep.img;
    document.getElementById("skepHealth").textContent = currentSkep.health;
    document.getElementById("skepimg").alt = currentSkep.alt;
}


function goFight() {
    fighting = skeps[Math.floor(Math.random() * skeps.length)];
    showSkep(fighting);
    skepHealth = fighting.health;
    skepHealthText.innerText = skepHealth;
    update(locations[2]);
    text.innerText = `You are fighting a ${fighting.type}.`;
    skepName.innerText = fighting.type;
    console.log("skep health", skepHealth);
}

function attack() {
    text.innerText = ` The ${fighting.type} attacked you for ${getSkepAttackValue(fighting)} damage!`;
    health -= getSkepAttackValue(fighting);
    if(isSkepHit()){
        const damage = weapons[currentWeapon].attack + Math.floor(Math.random() * xp) + 1;
        skepHealth -= damage;
        console.log("player attack damage:", damage);
        text.innerText = ` You attack it with your ${weapons[currentWeapon].name} for ${weapons[currentWeapon].attack} damage!`;
        console.log("skep health", skepHealth);
    }else{
        text.innerText = ` Big Misser!!!`;
    }
    healthText.innerText = health;
    skepHealthText.innerText = skepHealth;

    if(Math.random()<= .1 && inventory.length !== 1){
        text.innerText = `Your ${inventory.pop()} snapped in half...`;
        currentWeapon--;
    }

    if(health <= 0){
        lose();
    }else if(skepHealth <= 0){
        if(fighting === boss){
            winGame();
        } else {
            console.log(fighting.type);
            defeatSkep({...fighting});
        }
    }
}

function getSkepAttackValue(currentSkep) {
    const hit = (currentSkep.level * 5) - (Math.floor(Math.random() * xp));
    console.log("skep attack damage:", hit);
    return hit > 0 ? hit : 0;
}

function isSkepHit(){
    return Math.random() > 0.2 || health < 20;
}

//implement adding a little health when dodging, with a random chance o failing
function dodge(){
    const success = Math.random() > 0.5;
    if(!success){
        health -= getSkepAttackValue(fighting);
        healthText.innerText = health;
        text.innerText = `You failed to dodge the attack from the ${fighting.type}!`;
        if(health <= 0){
            lose();  
        }
    }else if(success){
        health += (Math.floor(Math.random() * 10) + 1);
        text.innerText = `You dodged the attack from the ${fighting.type}!`;
        healthText.innerText = health;
        if(health <= 0){
            lose();  
        }
    }
}

function defeatSkep(fighting){
    const {type, level} = fighting;
    const earnGold= gold += Math.floor(level * 8);
    const earnXp = xp += level * 5;
    deathSound.play();
    goldText.innerText = gold;
    xpText.innerText = xp;
    // console.log(fighting);
        update(locations[3]);
    text.innerText = `You defeated the ${type}! You gained ${earnGold} gold and ${earnXp} xp.`;
    skepImg.style.display = "none";
    // console.log("TEXT RIGHT NOW:", text.innerText);

}

function lose(){
    skepImg.style.display = "none";
    gameoverSound.play();
    update(locations[6]);
}


function winGame(){
    const loopEnds = 27.1;

    victorySound.play();
    victorySound.addEventListener('timeupdate', function() {
        if (victorySound.currentTime >= loopEnds) {
            victorySound.currentTime = 0;
            victorySound.play();
        }
    });



    showSkep(princess);
    update(locations[5]);
}

function restart(){
    victorySound.pause();
    victorySound.currentTime = 0;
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


