"use strict";
var StockStatus;
(function (StockStatus) {
    StockStatus["OK"] = "OK";
    StockStatus["LOW"] = "Stock faible";
    StockStatus["OUT"] = "Epuis\u00E9";
})(StockStatus || (StockStatus = {}));
let produits = JSON.parse(localStorage.getItem("produits") || "[]");
const form = document.getElementById("product-form");
const nameInput = document.getElementById("name");
const categoryInput = document.getElementById("category");
const quantityInput = document.getElementById("quantity");
const productList = document.getElementById("product-list");
const searchInput = document.getElementById("search");
form.addEventListener('submit', e => {
    e.preventDefault();
    const produit = {
        id: Date.now(),
        nom: nameInput.value.trim(),
        categorie: categoryInput.value.trim(),
        quantite: parseInt(quantityInput.value)
    };
    dispatcher({ type: "AJOUT", data: produit });
    form.reset();
});
searchInput.addEventListener('input', () => {
    afficherProduits(searchInput.value.toLowerCase());
});
function dispatcher(action) {
    switch (action.type) {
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
function getStatus(quantite) {
    if (quantite === 0)
        return StockStatus.OUT;
    if (quantite < 5)
        return StockStatus.LOW;
    return StockStatus.OK;
}
function afficherProduits(filter = "") {
    productList.innerHTML = "";
    produits
        .filter(p => p.nom.toLowerCase().includes(filter) ||
        p.categorie.toLowerCase().includes(filter))
        .forEach(p => {
        const tr = document.createElement("tr");
        let statut = "";
        let classe = "";
        if (p.quantite === 0) {
            statut = "Epuisé";
            classe = "out-of-stock";
        }
        else if (p.quantite < 5) {
            statut = "Stock faible";
            classe = "low-stock";
        }
        else {
            statut = "OK";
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
    });
}
function sauvgarder() {
    localStorage.setItem("produits", JSON.stringify(produits));
}
window.supprimerProduit = (id) => {
    produits = produits.filter(p => p.id !== id);
    sauvgarder();
    afficherProduits(searchInput.value.toLowerCase());
};
afficherProduits();
