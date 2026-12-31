# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])

```

## Testy integracyjne edytora

Edytor wyświetla w podglądzie kalkulator jako komponent `<donation-calculator>`. Jego kod źródłowy znajduje się w osobnym repozytorium [KlubJagiellonski/kalkulator-darowizn](https://github.com/KlubJagiellonski/kalkulator-darowizn).

Domyślnie Playwright pobiera kalkulator z CDN (jsDelivr, gałąź `main`), nawet gdy lokalny `index.html` wskazuje na `localhost`. Przed uruchomieniem testów Playwright odczytuje aktualny commit gałęzi `main` przez Git i pobiera z CDN pliki tej wersji. Dzięki temu wszystkie testy korzystają z tego samego widgetu, także podczas odświeżania pamięci podręcznej CDN.

Testy sprawdzają m.in. synchronizację kroków między edytorem a kalkulatorem.

Przy pierwszym uruchomieniu zainstaluj zależności i Chromium w katalogu edytora.

```bash
npm ci
npx playwright install chromium
```

Uruchom testy. Playwright sam buduje edytor i uruchamia serwer na porcie 4189.

```bash
npm run test:editor
```

Jeśli korzystasz z zainstalowanego Google Chrome, możesz pominąć instalację Chromium i użyć `PLAYWRIGHT_CHANNEL=chrome npm run test:editor`.

### Testowanie lokalnej wersji kalkulatora

Jeśli chcesz sprawdzić nieopublikowane zmiany, sklonuj repozytorium kalkulatora i uruchom `npm ci` w jego katalogu. Następnie w terminalu przejdź do katalogu edytora i uruchom testy, podając w `CALCULATOR_DIR` ścieżkę do katalogu kalkulatora. Playwright zbuduje widget i użyje lokalnych plików.

```bash
CALCULATOR_DIR="/ścieżka/do/kalkulator-darowizn" npm run test:editor
```
