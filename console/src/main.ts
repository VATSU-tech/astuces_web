import { ConsoleTeacher } from "./ConsoleTeacher.js";

const teacher = new ConsoleTeacher({
  appName: "Console Learning",
  version: "1.0",
  mode: "DEV",
  permissions: {
    logs: true,
    tables: true,
    traces: true,
    commands: true,
  },
});

teacher.success("Application démarrée");

teacher.group("Utilisateurs", () => {
  teacher.table([
    { id: 1, nom: "Alice", role: "Admin" },
    { id: 2, nom: "Bob", role: "User" },
  ]);
});

teacher.time("Calcul", () => {
  for (let i = 0; i < 300000; i++) {}
});

teacher.trace("Point critique");
teacher.assert(false, "Utilisateur non authentifié");

(window as any).teacher = teacher;
