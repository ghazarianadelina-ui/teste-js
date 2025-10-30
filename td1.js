const PromptSync = require('prompt-sync')

const prompt = require('prompt-sync')()

// let nmbUser = prompt ("entre un nobre")

// if (nmbUser < 0){
//     console.log("negatif")
// }else if(nmbUser ==0){
//     console.log ("le nombre est egale a zero");
// }else{
//     console.log("le nombre est positif");
// }


// let motdepasse ="12345"

// if(motdepasse == "azerty"){
//     console.log("granted");

// }else{
//     console.log("refused");

// }

// let a = prompt("entre un nombre")
// let b = prompt("entre un second nombre")
// let c = prompt("entre un troisieme nombre")
// if (a > b && a > c){
//     console.log(a);

// }else if (b > a && b > c){
//     console.log(b);

// }else{
//     console.log(c);

// }
// let jourUser = parseFloat(prompt("entre un nomber  1 à 7"))

// if (jourUser === 1) {
//     console.log("lundi");

// }else if (jourUser===2) {
//     console.log("mardi")

// }else if (jourUser===3) {
//     console.log("mercredi")

// }else if (jourUser===4) {
//     console.log("jeudi")
// }else if (jourUser===5) {
//     console.log("vendredi")
// }else if (jourUser===6) {
//     console.log("samedi")

// }else if (jourUser===7) {
//     console.log("dimench")
// }else {
// console.log ("Nombre invalide")
// } 

// let jourUser = prompt("entrez un nombre 1 à 7")
// Nombre = jourUser
// switch (jourUser) {
//     case 1:
//         console.log("lundi");
//         break;
//     case 2:
//         console.log("mardi")
//         break;
//     case 3:
//         console.log("mercredi")

//         break;

//     case 4:
//         console.log("jeudi")

//         break;

//     case 5:
//         console.log("vendredi")

//         break;

//     case 6:
//         console.log("samedi")

//         break;
//     case 7:
//         console.log("dimanch")

//         break;
//     default:
//         console.log("nombre invalide");

//         break;
// }

// let temperature = prompt("temperature de l'eau")
// if (temperature <= 0) {
//     console.loge("glace")
    
// }else if (temperature >= 100) {
//     console.log("gaz")
    
// }else {
//     console.log (liquide)
// }

// //Utilisez une boucle for pour afficher les nombres de 1 à 10 
// for(let i=1; i<=10;i++){
//     console.log(i)
//     }

// //Utilisez une boucle for pour calculer la somme des nombres de 1 à 100
// let somme=0;
// for(let i=1;i<=100; i++){
//     somme=somme + i;
// }
// console.log("la somme des nombres de 1 à 100 est :", somme);

// //Demander à l'utilisateur d'entrer un nombre et affichez sa table de multiplication de 1 à 10

// let nombre = Number(prompt("entrez un nombre:"))
// let resultat =1 
// for (let i = 1; i <=10; i++) {
//      resultat = nombre * i;
//     console.log(nombre + "x"+ i +"= resultat");
    
// }

//Ecrivez un programme qui affiche une pyramide composée de chifres 1 a l'aide d'une boucle . Le pyramide doit avoir 5 étages
// let ligne = "";
// for (let i = 1; i <=5; i++) {
//     ligne = ligne +"1"
//     console.log(ligne);
// }

//TD 2 : Les structures itératives /Exercice 1 :

// const STOP = -1;
// let dossard = 0;
// let temps = 0;
// while (dossard != STOP) 
//     {dossard = prompt("entrez le numero de dossard (ou -1 pour arreter")
//     if (dossard== -1) {
//         break;
//     }
//     temps = prompt("entrez le temps du concurrent:")

// }
// console.log( "course terminee ")
   
//Exercice 2 :
// let min = parseFloat(prompt("entre les minutes"));
// let seconde = parseFloat (prompt("entre les secondes"))

// for (let i = min; i >=0;  i--) {
//     for (let j= seconde; j>= 0; j--){
//         console.log(i+"m"+j+"s");
//     }
//    seconde=59 
// }

//Exercice 3:

// let age = 9;
// let somme = 0;

// for(let i = 1; i<=age; i++){
//     somme = somme + (150 + 3 * i)
// }
// console.log(("a"+ age+ "ans, Paul aura"+somme +"euros"));

//Exercice 4:

// let max=0;
// let position=0;
// let nombre =0;

// for (let i = 1; i <= 20; i++) {
//     nombre=parseFloat(prompt("entre nombre"))
//         if (nombre>max) {
//           max=nombre
//           position=i  
//         }
//     } 

// console.log(max)
// console.log(position)

//Exercice 5:

// let compteur = 0;
// let taille;

// for (let i = 1; i <=6; i++) {
//     taille=parseFloat(prompt("entrez la taille de la personne"+ i + "en metres:"))
//     if (taille<2.10) {
//         compteur=compteur+1;
        
//     }
    
// }
// console.log("nombre de personnes < 2.10m", compteur);

// Créez une fonction appelée estAdulte qui prend un âge en paramètre et retourne true si la personne 
// est majeure (18 ans ou plus), sinon false.


// exercice lundi return
// ex:1
// Créez une fonction appelée inverserMot qui prend un mot en paramètre et retourne ce mot à 
// l'envers


// function inverserMot(mot) {
//     let motInverse = "";
//     for (let i = mot.length-1; i >=0; i--) {
//     motInverse += mot[i];
// }
// return motInverse;
// }
// console.log(inverserMot("bonjour"));


// ex:2
// Créez une fonction appelée genererNombreAleatoire qui génère et retourne un nombre aléatoire 
// entre 1 et 100 à chaque appel de la fonction.

// function genererNombreAleatoire() {
//   let nombre = Math.floor(Math.random() * 100) + 1;
//   return nombre;
// }

// console.log(genererNombreAleatoire());

// ex:3
//  Compteur de Lettres
// Créez une fonction countLetters qui prend une chaîne de caractères et retourne le nombre de lettres dans cette chaîne.

// function countLetters(phrase) {
//   return phrase.length;
// }

// let resultat = countLetters("salut les amis");
// console.log(resultat);

// ex:4
// Répétiteur de Mots
// Créez une fonction repeatWord qui prend un mot et un nombre en paramètres, et retourne le mot répété ce nombre de fois.

// function repeatWord(mot, nombre) {
//     let resultat ="";
//     for (let i = 0; i < nombre; i++) {
//         resultat += mot;
        
//     }
//     return resultat
// }
// console.log(repeatWord("bonjour", 3));


// ex:5
//  Inverser une Chaîne
// Créez une fonction reverseString qui prend une chaîne et retourne cette chaîne inversée.

// function reverseString(texte) {
//   let inverse = "";

//   for (let i = texte.length - 1; i >= 0; i--) {
//     inverse += texte[i];
//   }

//   return inverse;
// }
// console.log(reverseString("merci"));

// ex:6
// Calcul IMC
// Créez une fonction calculIMC qui prend le poids (en kg) et la taille (en m) d'une personne et retourne son IMC.

// function calculIMC(poids, taille) {
//   let imc = poids / (taille * taille);
//   return imc;
// }
// let resultat = calculIMC(56, 1.55);
// console.log(resultat);

// ex:7
// Générateur de Pseudo
// Créez une fonction genererPseudo qui prend le nom, prénom et l'année de naissance d'une personne et retourne un pseudo.
// exemple Nom = "Merveille", Prenom = "Alice" AnneeDeNaissance = 1989, la fonction retournera "MerveilleAlice1989"

// nom = "Merveille"
// prenom = "Alice"
// annee = 1989

// function genererPseudo(nom, prenom, annee) {
//   return nom + prenom + annee;
// }
// console.log(genererPseudo("Merveille", "Alice", 1989));

// ex:8
// Générateur de Salutations Personnalisées
// Créez une fonction saluerPersonne qui prend un nom et une heure en paramètres et retourne une salutation appropriée selon l'heure de la journée.
// exemple : Nom = toto, heure = 9, la fonction retournera // Salut toto ! Bon debut de journée. 

// function saluerPersonne(nom, heure) {
//     if (heure >=5 && heure < 12) {
//         return "salut " + nom + " bon debut de jounee";
//     }else if (heure>=12 && heure < 18) {
//         return "salut " + nom + " bon apres-midi";
        
//     }else if (heure>=18 && heure <=23) {
//         return "salut " + nom + " bonne soiree"
//     }
    
// }
//     console.log(saluerPersonne("toto", 9));
//     console.log(saluerPersonne("lily", 15));
//     console.log(saluerPersonne("marc", 20));


// ex:9
//  Compteur de Voyelles
// Créez une fonction compterVoyelles qui prend une chaîne de caractères et retourne le nombre de voyelles.

// function compterVoyelles(texte) {
//   let compteur = 0;
//   let voyelles = "aeiouy"; // toutes les voyelles possibles

//   for (let i = 0; i < texte.length; i++) {
//     if (voyelles.includes(texte[i])) {
//       compteur++;
//     }
//   }

//   return compteur;
// }
// console.log(compterVoyelles("salut les amis"));

// Créez une fonction appelée sommeTableau qui prend un tableau d'entiers en paramètre et retourne 
// la somme de tous les éléments du tableau.

// function sommeTableau(array){
// let sum = 0
// for (let i = 0; i< array.length; i++) {
//     sum += array [i]  
// }
// return sum
// }

// console.log(sommeTableau([5,10,15,20,25]))

// Créez une fonction appelée filtrerPairs qui prend un tableau d'entiers en paramètre et retourne un 
// nouveau tableau contenant uniquement les nombres pairs du tableau d'origine.

// function filtrerPairs(array){
//     let pairs = []
//     for (let i = 0; i < array.length; i++) {
//       if (array[i] % 2 ===0){
//         pairs.push(array[i])
//       }  
        
//     }
//     return pairs
// }
// console.log(filtrerPairs([1,2,3,4,5,6,7,8,9,10]));

// Créez une fonction appelée trouverMaximum qui prend un tableau d'entiers en paramètre et 
// retourne le nombre maximum dans le tableau. 

// Créez une fonction appelée trouverMaximum qui prend un tableau
// et retourne le nombre maximum dans le tableau.

// function trouverMaximum(array) {
//   let max = array[0];

//   for (let i = 1; i < array.length; i++) {
//     if (array[i] > max) {
//       max = array[i];
//     }
//   }

//   return max;
// }

// console.log(trouverMaximum([2, 5, 6, 7, 12]));

// Créez une fonction appelée inverserTableau qui prend un tableau en paramètre et retourne un 
// nouveau tableau contenant les éléments du tableau d'origine inversés.

// function inverserTableau(array) {
//     let inverse = [];

//     for (let i = array.length - 1; i >= 0; i--) {
//         inverse.push(array[i])
        
//     }
//     return inverse;
// }
// console.log(inverserTableau([1,2,3,4,5]))

// Écrire un algorithme permettant de saisir 5 réelles au clavier, les stocker dans un tableau,
// calculer leur somme et les afficher avec leur somme à l’écran.

// function calculerSomme(){
//     let nombres = [2,5,8,3,10];
//     let somme = 0;

//     for (let i = 0; i < nombres.length; i++) {
//         somme += nombres[i];
        
//     }
//     console.log("les nombres saisis sont :", nombres);
//     console.log("la somme des nombres est ", somme);
// }

// calculerSomme();


// Écrire un algorithme permettant de calculer la somme, produit et moyenne des éléments d’un
// tableau.

// let array = [2,5,8];
// let somme = 0;
// let produit = 1;

// for (let i = 0; i < array.length; i++) {
//     somme = somme + array[i];
//     produit = produit * array[i];
// }
// console.log("Somme=", somme);
// console.log("Produit=", produit);

// Écrire un algorithme permettant de calculer le nombre de fois pour lesquelles un élément
// apparaît dans un tableau.

// let array = [2,5,8,2,10,3,2]
// let valeur = 2;
// let compteur = 0; 

// for (let i = 0; i < array.length; i++) {
//    if (array [i] === valeur){
//     compteur = compteur + 1;
//    }

// }
// console.log("la valeur",valeur, "apparait", compteur, "fois")

// Écrire un algorithme permettant d’insérer un élément dans un tableau (au début, au milieu
// ou à la fin)

// let array =[15, 10, 25, 5, 12]

// array.unshift (3);
// console.log ("dedut:", array)

// array.push (29)
// console.log("fin:", array)

// array.splice(2, 0, 17); 
// console.log("milieu", array);


// Écrire un algorithme permettant de supprimer un élément dans un tableau.

// let array =[10, 15, 20, 25, 35]
// array.pop ();
// console.log ("supprime a la fin:", array);

// array.shift();
// console.log("supprime au debut:", array)

// array.splice(1,1);
// console.log("supprime au milieu:", array)

// Écrire un algorithme permettant de trier par ordre croissant les éléments d’un tableau.

// let array = [10, 15, 20, 25, 30];
// let supprimerValeur = 20;

// for (let i = 0; i < array.length; i++) {
//    if (array[i]=== supprimerValeur) {
//     array.splice(i,1); 
//     break
//    }
    
// }
// console.log(array);

// Écrivez un algorithme constituant un tableau, à partir de deux tableaux de même longueur 
// préalablement saisis. Le nouveau tableau sera la somme des éléments des deux tableaux de 
// départ. 

// let arrayA = [2, 4, 6 ];
// let arrayB = [1, 3, 5 ];
// let arrayC = [];

// for (let i = 0; i < arrayA.length; i++) {
//     arrayC.push(arrayA[i] + arrayB[i]);
    
// }
// console.log(arrayC);

// Toujours à partir de deux tableaux précédemment saisis, écrivez un algorithme qui calcule le 
// schtroumpf des deux tableaux. Pour calculer le schtroumpf, il faut multiplier chaque élément 
// du tableau 1 par chaque élément du tableau 2, et additionner le tout. Par exemple si l'on a :

// let arrayA = [2, 4, 6]
// let arrayB = [1, 3, 5, 7]
// let schtroumpf = 0;

// for (let i = 0; i < arrayA.length; i++) {
// for (let j = 0; j < arrayB.length; j++) {
//     schtroumpf = schtroumpf +(arrayA[i] * arrayB[j]);
    
// }
    
// }
// console.log("le schtroumpf est", schtroumpf);

// Écrire un algorithme permettant de saisir les notes d'une classe, renvoie la plus grande valeur 
// en précisant quelle position elle occupe dans le tableau et renvoie le nombre de notes 
// supérieures à la moyenne de la classe.

// let arrayNotes = [12, 8, 15, 9, 17];
// let max = arrayNotes[0];
// let position = 0;

// for (let i = 0; i < arrayNotes.length; i++) {
//     if (arrayNotes[i]> max ) {
//         max = arrayNotes[i];
//         position = i;
        
//     }
    
// }
// console.log("la plus grand note est:", max);
// console.log("elle se trouve a la position:", position);


