const prompt = require("prompt-sync")();

// let chevalier = {
//     nom:"Cevalier d'Azur",
//     pv:100,
//     attaques:[
//         {nom:"Coupe Eclair", type:"degat", valeur: 10 },
//         {nom:"Lame Céleste", type:"degat", valeur:20 },
//         {nom:"Benediction Divine", type: "soin", valeur:15}
//     ],
    
// }

// let ombre = {
//     nom : "Ombre Nocturne",
//     pv: 100,
//     attaques: [
//         {nom: "Griffe Sombre", type: "degat", valeur: 10},
//         {nom:"Coup de l'Oubli", type: "degat", valeur: 20},
//         {nom: "Souffle Maudit", type: "soin", valeur: 15},
//     ],
   
// }

// function choiceattaque(){
//     console.log("Choisissez votre attaque :");
    
//     for (let i = 0; i < chevalier.attaques.length; i++) {
//     console.log((i +1) + "-" + chevalier.attaques[i].nom);
      
//     }

//     let choix = prompt("Entrez le numéro de l'attaque (1, 2,3):");

//     while (choix !=="1" && choix !=="2" && choix !=="3"){
//         console.log("choix invalide. Veuillez entre 1, 2, ou 3.");
//         choix = prompt ("Entrez le numéro de l'attaque (1,2,3):");  
//     }
//     return chevalier.attaques[parseInt(choix) - 1];
// }

// function attaqueAleatoir() {
//     let index = Math.floor(Math.random() * ombre.attaques.length);
//     return ombre.attaques[index];
    
// }
// function combat() {
//     while (chevalier.pv > 0 && ombre.pv > 0){
//         console.log("\n ---Tour actuel ---");   
//         console.log( chevalier.nom +":" + chevalier.pv + "PV" );
//         console.log(ombre.nom + ":" + ombre.pv + "PV");
        

//         let attaqueChevalier = choiceattaque ();
//         console.log(chevalier.nom + "utilise" + attaqueChevalier.nom + "!");
//         ombre.pv -= attaqueChevalier.valeur;
//         console.log(ombre.nom + "subit" + attaqueChevalier.valeur + "points de dégats.");

//         if (ombre.pv <= 0) {
//             console.log( "\n" + ombre.nom + "est vaincu !" + chevalier.nom + "remporte le combat.");
//             break; 
//         }
        
//         let attaqueOmbre = attaqueAleatoir();
//         console.log("\n" + ombre.nom + "utilise" + attaqueOmbre.nom + "!");
//         chevalier.pv -= attaqueOmbre.valeur;
//         console.log(chevalier.nom + "subit" + attaqueOmbre.valeur + "points de dégats.");
        
//         if (chevalier.pv <=0) {
//             console.log( "\n" + chevalier.nom + "est vaincu..." + ombre.nom + "remporte le combat.");
//             break;  
            
//         }
        
//     }
    
// }
   
// combat();


