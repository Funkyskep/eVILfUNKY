//in here will be a clusterfuck of javascript for my game
//bassically connect the items to the message box and stats
//make the objects, make the inventory array, make the monster arrays as well as loctions
//make a shop to buy items
//and then the boss battle



//monster objects and random generator

const Skeps = [
    {type: burntskep, health: 10, attack: 5, img: 'images/burnt_karskep.png', alt: 'A burning Karskep'},
    {type: censorskep, health: 20, attack: 10, img: 'images/censor_karskep.png', alt: 'A censored Karskep'},
    {type: crispskep, health: 30, attack: 8, img: 'images/crisp_karskep.png', alt: 'A crispy Karskep'},
    {type: corruptedskep, health: 50, attack: 12, img: 'images/corrupted_karskep.png', alt: 'A corrupted Karskep'},
    // {type: karskep, health: 100, attack: 15, img: 'images/karskep.png', alt: 'The one and only.'},
];

//function to generate a random skep
function genSkep(){
    const randomSkep= Skeps[Math.floor(Math.random() * Skeps.length)];
    return randomSkep;
}

//need to make it so that karskep is only for a boss battle later on
//make it so that you can also run from fights



//event listener for fight button
document.getElementById("butt1").addEventListener("click", () => {
    //gener
    currentSkep = genSkep();

    //changes text to show a skep has appeared
    document.getElementById("text").innerText = `A wild ${currentSkep.type} has appeared!`;

    //updates skep stats
    document.getElementById("monsterstats").textContent = currentSkep.health;

    //show skep image
    const monsterImg = document.getElementById("monsterimg");
    monsterImg.src = currentSkep.img;
    monsterImg.alt = currentSkep.alt;
    monsterImg.style.display = "block";

});
