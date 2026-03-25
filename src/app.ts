import { CreateTaskScreen } from "./createTaskScreen";
import { ClassicUiFactory } from "./ui/classic";
import { UiFactory } from "./ui/components";
import { ModernUiFactory } from "./ui/modern";

declare const process: { argv: string[] };

type UiMode = "classic" | "modern";

function createFactory(mode: UiMode): UiFactory {
  switch (mode) {
    case "classic":
      return new ClassicUiFactory();
    case "modern":
      return new ModernUiFactory();
    default: {
      const neverMode: never = mode;
      throw new Error(`Neznámý režim UI: ${neverMode}`);
    }
  }
}

function readModeFromArgs(): UiMode {
  const argument = process.argv[2]?.toLowerCase();
  return argument === "modern" ? "modern" : "classic";
}

function run(): void {
  const mode = readModeFromArgs();
  console.log(`Spouštím aplikaci v režimu: ${mode.toUpperCase()}`);

  const uiFactory = createFactory(mode);
  const screen = new CreateTaskScreen(uiFactory);

  screen.render();

  screen.fillForm("Dokončit semestrální projekt", true);
  screen.setConfirmationResponse(true);
  screen.clickSave();

  screen.fillForm("", false);
  screen.clickSave();

  screen.clickCancel();
}

run();
