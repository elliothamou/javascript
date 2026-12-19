function affiche(nom) {

    let home = document.getElementById("home")
    let perso = document.getElementById("personage")
    let cart = document.getElementById("cart")
    if (nom == "home") {
        home.style.display = "block";
        perso.style.display = "none";
        cart.style.display = "none";
    }
    else if (nom == "personage") {
        home.style.display = "none"
        perso.style.display = "block"
        cart.style.display = "none";
    }
    else {
        home.style.display = "none"
        perso.style.display = "none"
        cart.style.display = "block";
    }

}

let pv_kate = document.getElementById("pv_kate")
let pv_raven = document.getElementById("pv_raven")
let box = document.getElementById("box")
let kate = 3
let raven = 3


function joueur(choix) {
    let raven_ia = Math.floor(Math.random() * 3) + 1; // 1, 2 ou 3  
    let resulta = (choix - raven_ia + 3) % 3;
    if (resulta == 1) {
        pv_raven.textContent = raven -1
        raven -= 1
        box.textContent = "touché"
        box.style.backgroundColor = "green"   
    }
    else if (resulta == 2) { 
        pv_kate.textContent = kate -1
        kate -= 1   
        box.textContent = "frapé" 
        box.style.backgroundColor = "orange"
    }
    else {
        box.textContent = "meme signe"
        box.style.backgroundColor = "white"

    }
    if (raven == 0) {
        box.textContent = "gangé bravo!"
        box.style.backgroundColor = "yellow" 
        debutJeu()
    }
    else if (kate == 0) {
        box.textContent = "perdu."
        box.style.backgroundColor = "red"
        debutJeu()
    }
}

function debutJeu() {
    kate = 3
    raven = 3
    pv_kate.textContent = 3
    pv_raven.textContent = 3
}

let estVert = false;

function green() {
    let fond = "";
    let tete = "";
    let bordure = "";
    let bouton = "";

    estVert = !estVert;

    if (estVert) {
        fond = "linear-gradient(180deg, #0d2a17, #1b4b2f, #0d2a17)";
        tete = "linear-gradient(135deg, #003312, #03a447, #027d35)";
        bordure = "rgb(0, 200, 90)";
        bouton = "#0353a4";
    }
    document.body.style.background = fond;
    document.querySelector(".tete").style.background = tete;
    document.querySelector(".mode").style.backgroundColor = bouton;
    let cadres = document.querySelectorAll(".image, .trailer_1, .trailer_2, .description_1, .description_2, .persopng, .persotext");
    for (let cadre of cadres) {
        cadre.style.borderColor = bordure;
    }
}