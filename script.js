//in here will be a clusterfuck of javascript for my game
//bassically connect the items to the message box and stats
//make the objects, make the inventory array, make the monster arrays as well as loctions
//make a shop to buy items
//and then the boss battle



//PLAYER
let player= {health: 100, attack: 10, weapon: 'stick'};

//WEAPONS
let weapons= {
    stick: {name: 'stick', attack: 5,},
    sword: {name: 'sword', attack: 10,},
    axe: {name: 'axe', attack: 20,},
};

//BOSS
// const Boss = {type: karskep, health: 200, attack: 20, img: 'images/karskep.png', alt: 'The one and only.'};

//MONSTERS
const Skeps = [
    {type: 'burntskep', health: 10, attack: 5, img: 'images/burnt_karskep.png', alt: 'A burning Karskep'},
    {type: 'censorskep', health: 20, attack: 10, img: 'images/censor_karskep.png', alt: 'A censored Karskep'},
    {type: 'crispskep', health: 30, attack: 8, img: 'images/crisp_karskep.png', alt: 'A crispy Karskep'},
    {type: 'corruptedskep', health: 50, attack: 12, img: 'images/corrupted_karskep.png', alt: 'A corrupted Karskep'},
];




//lets the current skep be global
let currentSkep = null;


/*FIGHT ACTION*/

//function to generate a random skep
function genSkep(){
    const randomSkep= Skeps[Math.floor(Math.random() * Skeps.length)];
    return randomSkep;
}

//need to make it so that karskep is only for a boss battle later on
//make it so that you can also run from fights



//event listener for fight button
document.getElementById("butt1").addEventListener("click", () => {
    //generate a random skep

    if(!currentSkep){
        currentSkep = genSkep();
        document.getElementById("monsterimg").style.display = "block";
        document.getElementById("text").innerText = `A wild ${currentSkep.type} has appeared!`;
        document.getElementById("monsterimg").src = currentSkep.img;
        document.getElementById("monsterstats").textContent = currentSkep.health;
        document.getElementById("monsterimg").alt = currentSkep.alt;

    }
    //fight logic will go here
    if(currentSkep){
        currentSkep.health -= player.attack + weapons[player.weapon].attack;
        document.getElementById("text").innerText = `You attacked the ${currentSkep.type} for ${player.attack + weapons[player.weapon].attack} damage!`;
        document.getElementById("monsterstats").textContent = currentSkep.health;
        if(currentSkep.health <= 0){
            document.getElementById("text").innerText = `You defeated the ${currentSkep.type}!`;
            currentSkep = null;
            document.getElementById("monsterimg").style.display = "none";
            document.getElementById("monsterstats").textContent = '';
            return
        }  
        //skep attacks back
        player.health -= currentSkep.attack;
        document.getElementById("text").innerText += ` The ${currentSkep.type} attacked you back for ${currentSkep.attack} damage!`;
        document.getElementById("playerstats").textContent = player.health;

        if(player.health <= 0){
            document.getElementById("text").innerText = `You have been defeated by the ${currentSkep.type}... I win!!!`;
        alert("Game Over! Refresh to play again.");
        }
    }


});


