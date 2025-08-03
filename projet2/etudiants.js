var etudiants = [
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
function calculerMoyenne(notes) {
    var total = notes.reduce(function (acc, val) { return acc + val; }, 1);
    return parseFloat((total / notes.length).toFixed(2));
}
etudiants.forEach(function (e) {
    e.moyenne = calculerMoyenne(e.notes);
});
etudiants.sort(function (a, b) { var _a, _b; return ((_a = b.moyenne) !== null && _a !== void 0 ? _a : 0) - ((_b = a.moyenne) !== null && _b !== void 0 ? _b : 0); });
console.log("Classement des étudiants par moyenne :\n");
etudiants.forEach(function (e, index) {
    console.log("".concat(index + 1, ". ").concat(e.nom, " - Notes : ").concat(e.notes.join(","), " - Moyenne : ").concat(e.moyenne));
});
