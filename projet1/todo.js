var taches = [];
var id = 1;
function ajouterTache(titre) {
    var nouvelleTache = {
        id: id++,
        titre: titre,
        terminee: false
    };
    taches.push(nouvelleTache);
    console.log("Tache ajout\u00E9e : \"".concat(titre, "\""));
}
function afficherTaches() {
    console.log("\nListe les Taches : ");
    taches.forEach(function (tache) {
        var statut = tache.terminee ? "Terminée" : "Non terminée";
        console.log("[".concat(statut, "] ").concat(tache.id, " - ").concat(tache.titre));
    });
}
function termineeTache(id) {
    var tache = taches.find(function (tache) { return tache.id === id; });
    if (tache) {
        tache.terminee = true;
        console.log("Tache \"".concat(tache.titre, "\" marqu\u00E9e comme termin\u00E9e."));
    }
    else {
        console.log("Tache ".concat(id, " non trouv\u00E9e."));
    }
}
function supprimerTache(id) {
    taches = taches.filter(function (tache) { return tache.id !== id; });
    console.log("Tache ".concat(id, " supprim\u00E9e."));
}
ajouterTache("Apprendre TypeScript");
ajouterTache("Faire les courses");
ajouterTache("Faire le ménage");
afficherTaches();
termineeTache(2);
afficherTaches();
supprimerTache(1);
afficherTaches();
