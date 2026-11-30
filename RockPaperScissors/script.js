/* Game: Rock Paper Scissors
Assigne 2 playes = human and computer
Computer playes first
getcomputerchoice
gethumanchoice
show result*/

// Function getcomputer choice doit faire un choix au hazard en 3 constante
// Utilisation de Math.random 1 à 3 avec return de la const equivalente au nombre choisi
// Affichage du choix de l'ordinateur
// Affichage des choix du joueur
// Comparaison choix joueur VS ordinateur 
// Equivalence choix / nombre
// 1 = Rock, 2 = Paper, 3 = Scissors
// If 1 = 2 humanwin
// Else computer win
// Afficher le gagnant



function getcomputerchoice () {
    const randomNumber = Math.random();

    if (randomNumber < 1 / 3) {
        return "rock";
    } else if (randomNumber < 2 / 3) {
        return "paper";
    } else {
        return "scissors";
    }
    }

   //console.log (getcomputerchoice());

function gethumanchoice () {
    let humanchoice = prompt("Make your choice: Rock, Paper, Scissors ?");       //ouverture fenetre avec un choix à taper

    // Si le joueur clique sur "Annuler", choix vaut null
    if (humanchoice === null) {
        return null
    }
     // On met tout en minuscules et on enlève les espaces inutiles
    humanchoice = humanchoice.toLowerCase().trim();

    if (humanchoice === "rock" || humanchoice === "paper" || humanchoice === "scissors") {
        return humanchoice;
    } else {
        alert("Invalide choice ! Please enter rock, paper or scissors.");
        return gethumanchoice(); // On redemande tant que ce n'est pas valide
    }
}

    //console.log (gethumanchoice());

    //creation de 2 variables pour les scores
    //initalisation des scores à 0
let humanscore = 0;
let computerscore = 0;

    // fonction playround pour un tour de jeu
function playround(humanchoice, computerchoice) {
    // comparaison des choix
    // egalité
    if (humanchoice === computerchoice) 
    {
        console.log("Egalité ! Vous avez tous les deux choisi " + humanchoice +".");
    } 
    // comparaison des autres choix
    else if ((humanchoice === "rock" && computerchoice === "scissors") || (humanchoice === "paper" && computerchoice === "rock") || (humanchoice === "scissors" && computerchoice === "paper"))
    { humanscore++; //ajoute 1 point au joueur
    console.log("Vous gagnez !!!" + humanchoice + " bat " + computerchoice +".");
    }
    else 
    { computerscore++; //ajoute 1 point à l'ordinateur
    console.log("Vous perdez !!!" + computerchoice + " bat " + humanchoice +".");
    }
}    
const humanSelection = gethumanchoice();
const computerSelection = getcomputerchoice();

// playround(humanSelection, computerSelection); // appel de la fonction playround = jouer la manche (je l'elimine sinon le playgame à 6 manches)

    // création de la fonction playgame pour un gagnant en 5 manches
function playgame()
{   // executer 5 manches
    playround(gethumanchoice(), getcomputerchoice());
    playround(gethumanchoice(), getcomputerchoice());
    playround(gethumanchoice(), getcomputerchoice());
    playround(gethumanchoice(), getcomputerchoice());
    playround(gethumanchoice(), getcomputerchoice());
    // affichage du score et du vainqueur final
    console.log(" --- FIN DE LA PARTIE ---");
    console.log("Score final --> Player:" + humanscore + " | Computer: " + computerscore);

    if (humanscore > computerscore) {
        console.log("Félicitations, vous avez gagné la partie !");
    }
    else if (computerscore > humanscore) {
        console.log("Dommage, l'ordinateur remporte la partie !");
    }
    else {
        console.log("Match nul !");
    }
}

    // lancer la partie
    playgame(); 

    