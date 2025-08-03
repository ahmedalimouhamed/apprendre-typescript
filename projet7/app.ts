type CategorieProduit = "Informatique" | "Electromenager" | "Papeterie";

type ActionProduit = {type: "AJOUT"; data: Produit} | {type: "SUPPRESSION"; id: number};

enum StockStatus{
    OK = "OK",
    LOW = "Stock faible",
    OUT = "Epuisé"
}

type Produit = {
    readonly id: number;
    nom: string;
    categorie: CategorieProduit;
    quantite: number;
}



let produits: Produit[] = JSON.parse(localStorage.getItem("produits") || "[]");

const form = document.getElementById("product-form") as HTMLFormElement;
const nameInput = document.getElementById("name") as HTMLInputElement;
const categoryInput = document.getElementById("category") as HTMLSelectElement;
const quantityInput = document.getElementById("quantity") as HTMLInputElement;
const productList = document.getElementById("product-list") as HTMLTableSectionElement;
const searchInput = document.getElementById("search") as HTMLInputElement;

form.addEventListener('submit', e => {
    e.preventDefault();

    const produit : Produit = {
        id: Date.now(),
        nom: nameInput.value.trim(),
        categorie: categoryInput.value.trim() as CategorieProduit,
        quantite: parseInt(quantityInput.value)

    }

    dispatcher({type: "AJOUT", data: produit});
    form.reset();
});

searchInput.addEventListener('input', () => {
    afficherProduits(searchInput.value.toLowerCase());
});

function dispatcher(action: ActionProduit){
    switch(action.type){
        case "AJOUT":
            produits.push(action.data);
            break;

        case "SUPPRESSION":
            produits = produits.filter(p => p.id !== action.id);
            break;
    }

    sauvgarder();
    afficherProduits(searchInput.value.toLowerCase());
}

function getStatus(quantite: number):StockStatus{
    if(quantite === 0) return StockStatus.OUT;
    if(quantite < 5) return StockStatus.LOW;
    return StockStatus.OK;
}

function afficherProduits(filter:string = ""){
    productList.innerHTML = "";

    produits
        .filter(p => 
            p.nom.toLowerCase().includes(filter)||
            p.categorie.toLowerCase().includes(filter)
        )
        .forEach(p => {
            const tr = document.createElement("tr");

            let statut = "";
            let classe = "";

            if(p.quantite === 0){
                statut = "Epuisé";
                classe = "out-of-stock";
            }else if(p.quantite < 5){
                statut = "Stock faible";
                classe = "low-stock";
            }else{
                statut = "OK"
            }

            tr.className = classe;

            tr.innerHTML = `
                <td>${p.nom}</td>
                <td>${p.categorie}</td>
                <td>${p.quantite}</td>
                <td>${statut}</td>
                <td><button onclick="supprimerProduit(${p.id})">supprimer</button></td>
            `;

            productList.appendChild(tr);
        })
    
}

function sauvgarder(){
    localStorage.setItem("produits", JSON.stringify(produits));
}

(window as any).supprimerProduit = (id:number) => {
    produits = produits.filter(p=> p.id !== id)
    sauvgarder();
    afficherProduits(searchInput.value.toLowerCase());
}

afficherProduits();



