export interface Button {
  setOnClick(handler: () => void): void;
  click(): void;
  render(): void;
}

export interface TextField {
  setValue(value: string): void;
  getValue(): string;
  render(): void;
}

export interface Checkbox {
  setChecked(checked: boolean): void;
  isChecked(): boolean;
  render(): void;
}

export interface ConfirmDialog {
  setResponse(response: boolean): void;
  confirm(message: string): boolean;
}

export interface UiFactory {
  createButton(label: string): Button;
  createTextField(placeholder: string): TextField;
  createCheckbox(label: string): Checkbox;
  createConfirmDialog(title: string): ConfirmDialog;
}
