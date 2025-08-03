enum Role{
    DEVELOPEPEUR = "Développeur",
    MANAGER = "Manager",
    RH = "Resource Humaine"
};

type EmployeeTuple = [string, Role, number];

interface Employee{
    readonly id: number;
    infos: EmployeeTuple;
}

type Action = {type: "AJOUT"; data: Employee} | {type: "SUPPRESSION"; id: number};

let employees: Employee[] = [];

function dispatcher(action: Action) : void{
    switch(action.type){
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

function sauvgarder(){
    localStorage.setItem("employees", JSON.stringify(employees));
}

function cherger(){
    const data = localStorage.getItem("employees");
    if(data){
        employees = JSON.parse(data);
    }
}

const form = document.getElementById("form-emp") as HTMLFormElement;
const inputNom = document.getElementById("nom") as HTMLInputElement;
const selectRole = document.getElementById("role") as HTMLSelectElement;
const inputSalaire = document.getElementById("salaire") as HTMLInputElement;
const liste = document.getElementById("employee-list") as HTMLTableSectionElement;
const searchInput = document.getElementById("search") as HTMLInputElement;

form.addEventListener("submit", e => {
    e.preventDefault();

    const tuple: EmployeeTuple = [
        inputNom.value.trim(),
        selectRole.value as Role,
        parseFloat(inputSalaire.value)
    ];

    const nouvelEmploye: Employee = {
        id: Date.now(),
        infos: tuple
    }

    dispatcher({type: "AJOUT", data: nouvelEmploye});
    form.reset();
});

searchInput.addEventListener("input", () => {
    render(searchInput.value.toLowerCase());
});

function render(filter: string = ""){
    liste.innerHTML = "";

    employees 
        .filter(e => 
            e.infos[0].toLowerCase().includes(filter) || 
            e.infos[1].toLowerCase().includes(filter)
        )
        .forEach(e => {
            const tr = document.createElement("tr");
            const [nom, role, salaire] = e.infos;

            tr.innerHTML = `
                <td>${nom}</td>
                <td>${role}</td>
                <td>${salaire}</td>
                <td><button onclick="supprimer(${e.id})">Supprimer</button></td>
            `
            liste.appendChild(tr);
        })
}

(window as any).supprimer = (id: number) => {
    dispatcher({type: "SUPPRESSION", id})
}

cherger();
render();
