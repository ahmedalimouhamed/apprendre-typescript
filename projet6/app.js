"use strict";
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
    produits.push(produit);
    sauvgarder();
    afficherProduits();
    form.reset();
});
searchInput.addEventListener('input', () => {
    afficherProduits(searchInput.value.toLowerCase());
});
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
