/* =====================================================
   CONSOLE TOOLKIT – Démonstration avancée
   ===================================================== */
/* ---------- 1. Avertissement développeur ---------- */
function showSecurityWarning() {
    console.clear();
    console.log("%c⚠️ ATTENTION DÉVELOPPEUR !", "color: red; font-size: 28px; font-weight: bold;");
    console.log("%cCette console est réservée aux développeurs.\nNe copiez/collez jamais du code ici sans en comprendre l’impact.", "color: gray; font-size: 16px;");
}
/* ---------- 2. Logs stylés ---------- */
function styledLogs() {
    console.log("%c✔ Application chargée avec succès", "color: green; font-size: 18px; font-weight: bold;");
    console.log("%cℹ Mode développement actif", "color: blue; font-size: 14px;");
    console.log("%c⚠ Avertissement : données de test", "color: orange; font-size: 14px;");
    console.error("❌ Exemple d’erreur simulée");
}
function showUsersTable() {
    const users = [
        { id: 1, nom: "Alice", role: "Admin" },
        { id: 2, nom: "Bob", role: "Modérateur" },
        { id: 3, nom: "Charlie", role: "Utilisateur" },
    ];
    console.table(users);
    return users;
}
/* ---------- 4. Groupes et hiérarchie ---------- */
function analyseUsers(users) {
    console.group("🔍 Analyse des utilisateurs");
    users.forEach((u) => {
        console.group(`Utilisateur #${u.id}`);
        console.log("Nom :", u.nom);
        console.log("Rôle :", u.role);
        if (u.role === "Admin") {
            console.warn("⚠ Privilèges élevés");
        }
        console.groupEnd();
    });
    console.groupEnd();
}
/* ---------- 5. Chronométrage de performances ---------- */
function performanceTest() {
    console.time("⏱ Traitement lourd");
    let total = 0;
    for (let i = 0; i < 1_000_000; i++) {
        total += i;
    }
    console.timeEnd("⏱ Traitement lourd");
}
/* ---------- 6. Compteurs ---------- */
function callCounter() {
    console.count("📦 Fonction appelée");
    console.count("📦 Fonction appelée");
    console.count("📦 Fonction appelée");
}
/* ---------- 7. Traces d’exécution ---------- */
function traceExample() {
    function levelOne() {
        levelTwo();
    }
    function levelTwo() {
        console.trace("📍 Trace d’appel");
    }
    levelOne();
}
/* ---------- 8. Inspection avancée ---------- */
function inspectObjects() {
    const config = {
        app: "Console Demo",
        version: "1.0.0",
        debug: true,
        features: ["logs", "tables", "groups", "timers"],
    };
    console.dir(config);
}
/* ---------- 9. Assertions ---------- */
function assertions() {
    const isLoggedIn = false;
    console.assert(isLoggedIn, "❌ Utilisateur non connecté !");
}
/* ---------- 10. Lancement global ---------- */
function runConsoleDemo() {
    showSecurityWarning();
    styledLogs();
    const users = showUsersTable();
    analyseUsers(users);
    performanceTest();
    callCounter();
    traceExample();
    inspectObjects();
    assertions();
    console.log("%c🚀 Fin de la démonstration console", "color: purple; font-size: 18px; font-weight: bold;");
}
/* Exécution */
runConsoleDemo(); 
//# sourceMappingURL=app.js.map