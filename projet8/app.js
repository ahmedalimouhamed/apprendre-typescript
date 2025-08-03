"use strict";
var Role;
(function (Role) {
    Role["DEVELOPEPEUR"] = "D\u00E9veloppeur";
    Role["MANAGER"] = "Manager";
    Role["RH"] = "Resource Humaine";
})(Role || (Role = {}));
;
let employees = [];
function dispatcher(action) {
    switch (action.type) {
        case "AJOUT":
            employees.push(action.data);
            break;
        case "SUPPRESSION":
            employees = employees.filter(e => e.id !== action.id);
            break;
    }
    render(searchInput.value.toLowerCase());
    sauvgarder();
}
function sauvgarder() {
    localStorage.setItem("employees", JSON.stringify(employees));
}
function cherger() {
    const data = localStorage.getItem("employees");
    if (data) {
        employees = JSON.parse(data);
    }
}
const form = document.getElementById("form-emp");
const inputNom = document.getElementById("nom");
const selectRole = document.getElementById("role");
const inputSalaire = document.getElementById("salaire");
const liste = document.getElementById("employee-list");
const searchInput = document.getElementById("search");
form.addEventListener("submit", e => {
    e.preventDefault();
    const tuple = [
        inputNom.value.trim(),
        selectRole.value,
        parseFloat(inputSalaire.value)
    ];
    const nouvelEmploye = {
        id: Date.now(),
        infos: tuple
    };
    dispatcher({ type: "AJOUT", data: nouvelEmploye });
    form.reset();
});
searchInput.addEventListener("input", () => {
    render(searchInput.value.toLowerCase());
});
function render(filter = "") {
    liste.innerHTML = "";
    employees
        .filter(e => e.infos[0].toLowerCase().includes(filter) ||
        e.infos[1].toLowerCase().includes(filter))
        .forEach(e => {
        const tr = document.createElement("tr");
        const [nom, role, salaire] = e.infos;
        tr.innerHTML = `
                <td>${nom}</td>
                <td>${role}</td>
                <td>${salaire}</td>
                <td><button onclick="supprimer(${e.id})">Supprimer</button></td>
            `;
        liste.appendChild(tr);
    });
}
window.supprimer = (id) => {
    dispatcher({ type: "SUPPRESSION", id });
};
cherger();
render();
