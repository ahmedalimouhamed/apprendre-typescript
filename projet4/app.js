"use strict";
let contacts = JSON.parse(localStorage.getItem("contacts") || "[]");
const form = document.getElementById("contact-form");
const nomInput = document.getElementById('nom');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const searchInput = document.getElementById('search');
const contactList = document.getElementById('contact-list');
form.addEventListener('submit', e => {
    e.preventDefault();
    const nouveauContact = {
        nom: nomInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
    };
    contacts.push(nouveauContact);
    sauvgarder();
    afficherContacts();
    form.reset();
});
searchInput.addEventListener('input', () => {
    afficherContacts(searchInput.value.toLowerCase());
});
function afficherContacts(filter = "") {
    contactList.innerHTML = "";
    contacts
        .filter(c => c.nom.toLowerCase().includes(filter))
        .forEach((c, index) => {
        const li = document.createElement("li");
        li.innerHTML = `<strong>${c.nom}</strong> | ${c.email} | ${c.phone}`;
        const btn = document.createElement("button");
        btn.textContent = "Supprimer";
        btn.onclick = () => {
            contacts.splice(index, 1);
            sauvgarder();
            afficherContacts(filter);
        };
        li.appendChild(btn);
        contactList.appendChild(li);
    });
}
function sauvgarder() {
    localStorage.setItem("contacts", JSON.stringify(contacts));
}
afficherContacts();
