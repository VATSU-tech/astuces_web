 
console.log(
  "%c⚠️ Attention !",
  "color: red; font-size: 30px; font-weight: bold;"
);
console.log( 
  "%cCette console est destinée aux développeurs. Ne copiez/collez pas de code ici si vous ne savez pas ce que vous faites.",
  "color: gray; font-size: 16px;"
);  
  console.log(
    "%c⚠️ Attention !",
    "color: red; font-size: 30px; font-weight: bold;"
  );
  console.log(
    "%cCette console est destinée aux développeurs. Ne copiez/collez pas de code ici si vous ne savez pas ce que vous faites.",
    "color: gray; font-size: 16px;"
  ); 

  console.log("%cMessage stylé", "color: green; font-size: 20px; font-weight: bold;");

  console.table([{ nom: "Alice", âge: 25 }, { nom: "Bob", âge: 30 }]);

console.group("Détails");
console.log("Ligne 1");
console.log("Ligne 2");
console.groupEnd();

function maFonction() {
  console.trace("Ici, on voit d'où vient cet appel");
}
maFonction();

console.time("chargement");
// du code...
console.timeEnd("chargement");

console.count("Appel");
console.count("Appel");

const obj = { nom: "Site", version: "1.0" };
console.dir(obj);

console.log(
  "%c⚠️ Attention développeur !",
  "color: red; font-size: 24px; font-weight: bold;"
);
console.log(
  "%cNe collez pas de code ici si vous ne savez pas ce que vous faites.",
  "color: gray; font-size: 16px;"
);

// Démarrer un chrono
console.time("Traitement");

// Simuler des données (ex : utilisateurs)
const users = [
  { id: 1, nom: "Alice", role: "Admin" },
  { id: 2, nom: "Bob", role: "Modérateur" },
  { id: 3, nom: "Charlie", role: "Utilisateur" },
];

// Affichage en tableau
console.table(users);

// Regrouper des infos
console.group("Analyse des rôles");
users.forEach((u) => {
  console.log(`Utilisateur u.nom est{u.role}`);
});
console.groupEnd();

// Mesure du temps
console.timeEnd("Traitement");

// Compteur de test
console.count("Chargement console");