let heroName = "Higino";
let heroXP = 20000;
let classHero = "";



if(heroXP < 1000) {
    classHero = "Ferro";
} else if(heroXP <= 2000) {
    classHero = "Bronze";
}else if(heroXP <= 5000) {
    classHero = "Prata";
}else if(heroXP <= 7000) {
    classHero = "Ouro";
}else if(heroXP <= 8000) {
    classHero = "Platina";
}else if(heroXP <= 9000) {
    classHero = "Ascendente";
}else if(heroXP <= 10000) {
    classHero = "Imortal";
}else {
    classHero = "Radiante"; 
}

console.log(`The hero ${heroName} your class is ${classHero}`);