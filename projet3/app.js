;
var panier = [];
var form = document.getElementById("product-form");
var nameInput = document.getElementById("name");
var priceInput = document.getElementById("price");
var cartList = document.getElementById("cart-list");
var totalDisplay = document.getElementById("total");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    var nom = nameInput.value.trim();
    var prix = parseFloat(priceInput.value);
    if (!nom || isNaN(prix) || prix < 0)
        return;
    var product = {
        nom: nom,
        prix: prix,
    };
    panier.push(product);
    nameInput.value = "";
    priceInput.value = "";
    afficherPanier();
});
function afficherPanier() {
    cartList.innerHTML = "";
    var total = 0;
    panier.forEach(function (produit, index) {
        var li = document.createElement("li");
        li.textContent = "".concat(produit.nom, " - ").concat(produit.prix, " MAD");
        var btn = document.createElement("button");
        btn.textContent = "Supprimer";
        btn.onclick = function () {
            panier.splice(index, 1);
            afficherPanier();
        };
        li.appendChild(btn);
        cartList.appendChild(li);
        total += produit.prix;
    });
    totalDisplay.textContent = total.toFixed(2);
}
