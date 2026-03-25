import {
  Button,
  Checkbox,
  ConfirmDialog,
  TextField,
  UiFactory,
} from "./components";

class ClassicButton implements Button {
  private onClick: (() => void) | null = null;

  constructor(private readonly label: string) {}

  setOnClick(handler: () => void): void {
    this.onClick = handler;
  }

  click(): void {
    console.log(`[Classic] Klik na tlačítko "${this.label}"`);
    this.onClick?.();
  }

  render(): void {
    console.log(`[Classic] [Button: ${this.label}]`);
  }
}

class ClassicTextField implements TextField {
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
      `[Classic] [TextField: ${this.placeholder}] hodnota="${this.value}"`,
    );
  }
}

class ClassicCheckbox implements Checkbox {
  private checked = false;

  constructor(private readonly label: string) {}

  setChecked(checked: boolean): void {
    this.checked = checked;
  }

  isChecked(): boolean {
    return this.checked;
  }

  render(): void {
    console.log(`[Classic] [Checkbox: ${this.label}] ${this.checked ? "[x]" : "[ ]"}`);
  }
}

class ClassicConfirmDialog implements ConfirmDialog {
  private response = true;

  constructor(private readonly title: string) {}

  setResponse(response: boolean): void {
    this.response = response;
  }

  confirm(message: string): boolean {
    console.log(`[Classic] [Dialog: ${this.title}] ${message}`);
    console.log(`[Classic] Simulovaná odpověď: ${this.response ? "ANO" : "NE"}`);
    return this.response;
  }
}

export class ClassicUiFactory implements UiFactory {
  createButton(label: string): Button {
    return new ClassicButton(label);
  }

  createTextField(placeholder: string): TextField {
    return new ClassicTextField(placeholder);
  }

  createCheckbox(label: string): Checkbox {
    return new ClassicCheckbox(label);
  }

  createConfirmDialog(title: string): ConfirmDialog {
    return new ClassicConfirmDialog(title);
  }
}
