type Tache = {
    id: number;
    titre: string;
    terminee: boolean;
};

let taches: Tache[] = [];

let id = 1;

function ajouterTache(titre: string):void{
    const nouvelleTache: Tache = {
        id: id++,
        titre,
        terminee: false
    };

    taches.push(nouvelleTache);
    console.log(`Tache ajoutée : "${titre}"`);
}

function afficherTaches(): void{
    console.log("\nListe les Taches : ");
    taches.forEach(tache => {
        const statut = tache.terminee? "Terminée" : "Non terminée";
        console.log(`[${statut}] ${tache.id} - ${tache.titre}`);
    })
}

function termineeTache(id: number):void{
    const tache: Tache | undefined = taches.find(tache => tache.id === id);
    if(tache){
        tache.terminee = true;
        console.log(`Tache "${tache.titre}" marquée comme terminée.`)
    }else{
        console.log(`Tache ${id} non trouvée.`)
    }
}

function supprimerTache(id: number): void{
    taches = taches.filter(tache => tache.id !== id);
    console.log(`Tache ${id} supprimée.`)
}

ajouterTache("Apprendre TypeScript");
ajouterTache("Faire les courses");
ajouterTache("Faire le ménage");

afficherTaches();

termineeTache(2);
afficherTaches();

supprimerTache(1);
afficherTaches();
