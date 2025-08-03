interface Contact {
    nom: string;
    email: string;
    phone: string;
}

let contacts: Contact[] = JSON.parse(localStorage.getItem("contacts")|| "[]");

const form = document.getElementById("contact-form") as HTMLFormElement;
const nomInput = document.getElementById('nom') as HTMLInputElement;
const emailInput = document.getElementById('email') as HTMLInputElement;
const phoneInput = document.getElementById('phone') as HTMLInputElement;
const searchInput = document.getElementById('search') as HTMLInputElement;
const contactList = document.getElementById('contact-list') as HTMLUListElement;

form.addEventListener('submit', e => {
    e.preventDefault();

    const nouveauContact: Contact = {
        nom: nomInput.value,
        email: emailInput.value,
        phone: phoneInput.value,
    }

    contacts.push(nouveauContact);
    sauvgarder();
    afficherContacts();
    form.reset();
});

searchInput.addEventListener('input', () => {
    afficherContacts(searchInput.value.toLowerCase());
})

function afficherContacts(filter:string = ""){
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

function sauvgarder(): void{
    localStorage.setItem("contacts", JSON.stringify(contacts));
}

afficherContacts();