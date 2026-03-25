# Návrhové vzory v TypeScriptu – Create Task UI

Tento projekt ukazuje řešení zadání s dvěma variantami UI (`Classic`, `Modern`) pro desktopovou aplikaci.
Obrazovka **„Vytvořit úkol“** obsahuje:
- textové pole,
- checkbox,
- dvě tlačítka (`Uložit`, `Zrušit`),
- potvrzovací dialog.

Logika obrazovky (validace + ukládání) je stejná pro oba styly. Liší se pouze konkrétní instance UI prvků.

## Použitý návrhový vzor

Použit je **Abstract Factory**.

### Proč právě Abstract Factory?
Zadání vyžaduje, aby:
1. se komponenty mezi styly nemíchaly,
2. styl byl určen při startu aplikace,
3. obrazovka neobsahovala `if/else` větvení podle stylu,
4. obrazovka dostala celou sadu kompatibilních komponent najednou.

Abstract Factory přesně řeší tvorbu **rodiny souvisejících objektů** (Button, TextField, Checkbox, ConfirmDialog) bez závislosti na konkrétních třídách.

## Struktura projektu

- `src/ui/components.ts` – společná rozhraní komponent + `UiFactory`
- `src/ui/classic.ts` – Classic implementace komponent + `ClassicUiFactory`
- `src/ui/modern.ts` – Modern implementace komponent + `ModernUiFactory`
- `src/createTaskScreen.ts` – obrazovka „Vytvořit úkol“, používá pouze rozhraní
- `src/app.ts` – bootstrap aplikace, výběr režimu při startu

## Jak to funguje

1. V `app.ts` se při startu zvolí režim (`classic` nebo `modern`).
2. Podle režimu vznikne konkrétní factory (`ClassicUiFactory` / `ModernUiFactory`).
3. `CreateTaskScreen` dostane factory v konstruktoru a vytvoří si všechny UI prvky přes jednotné API.
4. Business logika (`isValid`, `saveTask`) je stejná bez ohledu na styl.

## Spuštění

### 1) Instalace
```bash
npm install
```

### 2) Build
```bash
npm run build
```

### 3) Spuštění
Classic (výchozí):
```bash
npm start
```
nebo
```bash
node dist/app.js classic
```

Modern:
```bash
node dist/app.js modern
```

## Shrnutí

Řešení splňuje zadání tím, že odděluje:
- **co** obrazovka dělá (validace, ukládání),
- **jak** vypadá UI (Classic/Modern).

Díky Abstract Factory lze snadno přidat další styl UI bez úprav business logiky obrazovky.
