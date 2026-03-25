import {
  Button,
  Checkbox,
  ConfirmDialog,
  TextField,
  UiFactory,
} from "./components";

class ModernButton implements Button {
  private onClick: (() => void) | null = null;

  constructor(private readonly label: string) {}

  setOnClick(handler: () => void): void {
    this.onClick = handler;
  }

  click(): void {
    console.log(`[Modern] ► Tap na "${this.label}"`);
    this.onClick?.();
  }

  render(): void {
    console.log(`[Modern] ◇ Button("${this.label}")`);
  }
}

class ModernTextField implements TextField {
  private value = "";

  constructor(private readonly placeholder: string) {}

  setValue(value: string): void {
    this.value = value;
  }

  getValue(): string {
    return this.value;
  }

  render(): void {
    console.log(
      `[Modern] ◇ TextField(placeholder="${this.placeholder}", value="${this.value}")`,
    );
  }
}

class ModernCheckbox implements Checkbox {
  private checked = false;

  constructor(private readonly label: string) {}

  setChecked(checked: boolean): void {
    this.checked = checked;
  }

  isChecked(): boolean {
    return this.checked;
  }

  render(): void {
    console.log(`[Modern] ◇ Toggle("${this.label}") => ${this.checked ? "ON" : "OFF"}`);
  }
}

class ModernConfirmDialog implements ConfirmDialog {
  private response = true;

  constructor(private readonly title: string) {}

  setResponse(response: boolean): void {
    this.response = response;
  }

  confirm(message: string): boolean {
    console.log(`[Modern] ◇ Modal("${this.title}") ${message}`);
    console.log(`[Modern] Simulovaná odpověď: ${this.response ? "CONFIRM" : "CANCEL"}`);
    return this.response;
  }
}

export class ModernUiFactory implements UiFactory {
  createButton(label: string): Button {
    return new ModernButton(label);
  }

  createTextField(placeholder: string): TextField {
    return new ModernTextField(placeholder);
  }

  createCheckbox(label: string): Checkbox {
    return new ModernCheckbox(label);
  }

  createConfirmDialog(title: string): ConfirmDialog {
    return new ModernConfirmDialog(title);
  }
}
