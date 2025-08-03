interface Produit{
    nom: string;
    prix: number;
};

let panier: Produit[] = [];

const form = document.getElementById("product-form") as HTMLFormElement;
const nameInput = document.getElementById("name") as HTMLInputElement;
const priceInput = document.getElementById("price") as HTMLInputElement;
const cartList = document.getElementById("cart-list") as HTMLUListElement;
const totalDisplay = document.getElementById("total") as HTMLSpanElement;

form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nom = nameInput.value.trim();
    const prix = parseFloat(priceInput.value);

    if(!nom || isNaN(prix) || prix < 0) return;

    const product: Produit = {
        nom,
        prix,
    };

    panier.push(product);

    nameInput.value = "";
    priceInput.value = "";

    afficherPanier();
});

function afficherPanier(): void{
    cartList.innerHTML = "";

    let total = 0;

    panier.forEach((produit, index) => {
        const li = document.createElement("li");
        li.textContent = `${produit.nom} - ${produit.prix} MAD`;

        const btn = document.createElement("button");
        btn.textContent = "Supprimer";

        btn.onclick = () => {
            panier.splice(index, 1);
            afficherPanier();
        };

        li.appendChild(btn);
        cartList.appendChild(li);

        total += produit.prix;
    });

    totalDisplay.textContent = total.toFixed(2);
}