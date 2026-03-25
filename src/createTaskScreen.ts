import {
  Button,
  Checkbox,
  ConfirmDialog,
  TextField,
  UiFactory,
} from "./ui/components";

type SavePayload = {
  title: string;
  urgent: boolean;
};

export class CreateTaskScreen {
  private readonly taskTitleField: TextField;
  private readonly urgentCheckbox: Checkbox;
  private readonly saveButton: Button;
  private readonly cancelButton: Button;
  private readonly confirmDialog: ConfirmDialog;

  constructor(private readonly uiFactory: UiFactory) {
    this.taskTitleField = this.uiFactory.createTextField("Název úkolu");
    this.urgentCheckbox = this.uiFactory.createCheckbox("Urgentní úkol");
    this.saveButton = this.uiFactory.createButton("Uložit");
    this.cancelButton = this.uiFactory.createButton("Zrušit");
    this.confirmDialog = this.uiFactory.createConfirmDialog("Potvrzení");

    this.saveButton.setOnClick(() => this.handleSave());
    this.cancelButton.setOnClick(() => this.handleCancel());
  }

  render(): void {
    console.log("\n=== Obrazovka: Vytvořit úkol ===");
    this.taskTitleField.render();
    this.urgentCheckbox.render();
    this.saveButton.render();
    this.cancelButton.render();
    console.log("===============================\n");
  }

  fillForm(title: string, urgent: boolean): void {
    this.taskTitleField.setValue(title);
    this.urgentCheckbox.setChecked(urgent);
  }

  setConfirmationResponse(response: boolean): void {
    this.confirmDialog.setResponse(response);
  }

  clickSave(): void {
    this.saveButton.click();
  }

  clickCancel(): void {
    this.cancelButton.click();
  }

  private handleSave(): void {
    const payload: SavePayload = {
      title: this.taskTitleField.getValue().trim(),
      urgent: this.urgentCheckbox.isChecked(),
    };

    if (!this.isValid(payload)) {
      console.log("[Business] Chyba validace: Název úkolu nesmí být prázdný.");
      return;
    }

    const accepted = this.confirmDialog.confirm(
      `Opravdu chcete uložit úkol \"${payload.title}\"?`,
    );

    if (!accepted) {
      console.log("[Business] Uložení bylo zrušeno uživatelem.");
      return;
    }

    this.saveTask(payload);
  }

  private handleCancel(): void {
    console.log("[Business] Formulář byl zrušen.");
  }

  private isValid(payload: SavePayload): boolean {
    return payload.title.length > 0;
  }

  private saveTask(payload: SavePayload): void {
    console.log(
      `[Business] Ukládám úkol: název=\"${payload.title}\", urgentní=${payload.urgent}`,
    );
  }
}
