var lignes = [];
var form = document.getElementById("ligne-form");
var produitInput = document.getElementById("produit");
var quantiteInput = document.getElementById("quantite");
var prixInput = document.getElementById('prix');
var factureBody = document.getElementById("facture-tbody");
var totalHT = document.getElementById("total-ht");
var totalTVA = document.getElementById("total-tva");
var totalTTC = document.getElementById("total-ttc");
var btnPdf = document.getElementById("btn-pdf");
form.addEventListener("submit", function (e) {
    e.preventDefault();
    var ligne = {
        produit: produitInput.value,
        quantite: parseInt(quantiteInput.value),
        prix: parseFloat(prixInput.value)
    };
    lignes.push(ligne);
    form.reset();
    render();
});
function render() {
    factureBody.innerHTML = "";
    var ht = 0;
    lignes.forEach(function (ligne, index) {
        var tr = document.createElement('tr');
        var total = ligne.quantite * ligne.prix;
        ht += total;
        tr.innerHTML = "\n        <td>".concat(ligne.produit, "</td>\n        <td>").concat(ligne.quantite, "</td>\n        <td>").concat(ligne.prix, "</td>\n        <td>").concat(total, "</td>\n        <td><button type=\"button\" onclick=\"supprimer(").concat(index, ")\">Supprimer</button></td>\n        ");
        factureBody.appendChild(tr);
    });
    var tva = ht * 0.2;
    var ttc = ht + tva;
    totalHT.textContent = ht.toFixed(2);
    totalTVA.textContent = tva.toFixed(2);
    totalTTC.textContent = ttc.toFixed(2);
}
window.supprimer = function (index) {
    lignes.splice(index, 1);
    render();
};
btnPdf.addEventListener("click", function () {
    var elementToPrint = document.getElementById("print");
    html2pdf()
        .from(elementToPrint)
        .save("facture.pdf");
});
