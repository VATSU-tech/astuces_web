type Mode = "DEV" | "PROD";

export interface ConsoleTeacherConfig {
  appName: string;
  version: string;
  mode: Mode;
  permissions: {
    logs: boolean;
    tables: boolean;
    traces: boolean;
    commands: boolean;
  };
}

export class ConsoleTeacher {
  private config: ConsoleTeacherConfig;
  private historyKey = "__console_teacher_history__";

  constructor(config: ConsoleTeacherConfig) {
    this.config = config;

    if (this.config.mode === "DEV") {
      this.banner();
      this.securityMessage();
    }
  }

  private banner(): void {
    console.clear();
    console.log(
      `%c${this.config.appName} – v${this.config.version}`,
      "font-size:24px;font-weight:bold;color:#4CAF50;"
    );
  }

  private securityMessage(): void {
    console.log(
      "%c⚠️ Console pédagogique active",
      "color:red;font-size:18px;font-weight:bold;"
    );
    console.log(
      "%cN'exécute jamais du code que tu ne comprends pas.",
      "color:gray;"
    );
  }

  log(message: string): void {
    if (!this.config.permissions.logs) return;
    console.log(`ℹ ${message}`);
  }

  success(message: string): void {
    console.log(`✔ ${message}`);
  }

  warn(message: string): void {
    console.warn(`⚠ ${message}`);
  }

  error(message: string): void {
    console.error(`❌ ${message}`);
  }

  table(data: unknown[]): void {
    if (!this.config.permissions.tables) return;
    console.table(data);
  }

  group(title: string, callback: () => void): void {
    console.group(title);
    callback();
    console.groupEnd();
  }

  time(label: string, callback: () => void): void {
    console.time(label);
    callback();
    console.timeEnd(label);
  }

  trace(label: string): void {
    if (!this.config.permissions.traces) return;
    console.trace(label);
  }

  assert(condition: boolean, message: string): void {
    console.assert(condition, message);
  }

  command(cmd: string): void {
    if (!this.config.permissions.commands) return;
    this.saveCommand(cmd);

    switch (cmd) {
      case "help":
        console.log("Commandes: help, status, clear");
        break;
      case "status":
        console.table(this.config);
        break;
      case "clear":
        console.clear();
        break;
      default:
        console.warn("Commande inconnue");
    }
  }

  private saveCommand(cmd: string): void {
    const history =
      JSON.parse(localStorage.getItem(this.historyKey) || "[]");
    history.push({ cmd, date: new Date().toISOString() });
    localStorage.setItem(this.historyKey, JSON.stringify(history));
  }
}
