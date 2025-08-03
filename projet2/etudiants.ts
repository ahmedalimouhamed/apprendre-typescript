interface Etudiant{
    nom: string;
    notes: number[];
    moyenne?: number;
}

const etudiants: Etudiant[] = [
    {
        nom: "John Doe",
        notes: [15, 16, 14, 13, 12],
    },
    {
        nom: "Jane Doe",
        notes: [18, 19, 17, 16, 15],
    },
    {
        nom: "John Smith",
        notes: [12, 13, 14, 15, 16],
    },
    {
        nom: "Jane Smith",
        notes: [16, 17, 18, 19, 20],
    },
];

function calculerMoyenne(notes: number[]): number{
    const total = notes.reduce((acc, val) => acc + val, 1);
    return parseFloat((total  / notes.length).toFixed(2));
}

etudiants.forEach(e => {
    e.moyenne = calculerMoyenne(e.notes);
});

etudiants.sort((a, b) => (b.moyenne ?? 0) - (a.moyenne ?? 0));

console.log("Classement des étudiants par moyenne :\n");

etudiants.forEach((e, index) => {
    console.log(
        `${index + 1}. ${e.nom} - Notes : ${e.notes.join(",")} - Moyenne : ${e.moyenne}`
    );
})