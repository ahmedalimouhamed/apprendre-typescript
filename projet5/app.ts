interface LigneFacture{
    produit: string;
    quantite: number;
    prix: number;
}

let lignes: LigneFacture[] = [];

const form = document.getElementById("ligne-form") as HTMLFormElement;
const produitInput = document.getElementById("produit") as HTMLInputElement;
const quantiteInput = document.getElementById("quantite") as HTMLInputElement;
const prixInput = document.getElementById('prix') as HTMLInputElement;
const factureBody = document.getElementById("facture-tbody") as HTMLTableSectionElement;
const totalHT = document.getElementById("total-ht") as HTMLSpanElement;
const totalTVA = document.getElementById("total-tva") as HTMLSpanElement;
const totalTTC = document.getElementById("total-ttc") as HTMLSpanElement;
const btnPdf = document.getElementById("btn-pdf") as HTMLButtonElement;
declare var html2pdf: any;

form.addEventListener("submit" , e => {
    e.preventDefault();

    const ligne : LigneFacture = {
        produit: produitInput.value,
        quantite : parseInt(quantiteInput.value),
        prix : parseFloat(prixInput.value)
    }

    lignes.push(ligne);
    form.reset();
    render();
});

function render(){
    factureBody.innerHTML = "";

    let ht = 0;

    lignes.forEach((ligne, index) => {
        const tr = document.createElement('tr');

        const total = ligne.quantite * ligne.prix;
        ht += total;

        tr.innerHTML = `
        <td>${ligne.produit}</td>
        <td>${ligne.quantite}</td>
        <td>${ligne.prix}</td>
        <td>${total}</td>
        <td><button type="button" onclick="supprimer(${index})">Supprimer</button></td>
        `;

        factureBody.appendChild(tr);
    })

    const tva = ht * 0.2;
    const ttc = ht + tva;

    totalHT.textContent = ht.toFixed(2);
    totalTVA.textContent = tva.toFixed(2);
    totalTTC.textContent = ttc.toFixed(2);
}

(window as any).supprimer = (index: number) => {
    lignes.splice(index, 1);
    render();
}

btnPdf.addEventListener("click" , () => {
    const elementToPrint = document.getElementById("print") as HTMLElement;
    html2pdf()
        .from(elementToPrint)
        .save("facture.pdf");
});
