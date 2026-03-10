# React + TypeScript + Vite – Notes

**Vite + React** – minimal setup for a fast start with HMR.

**React plugin:**
- `@vitejs/plugin-react` → Babel (standard Fast Refresh)
- `@vitejs/plugin-react-swc` → SWC (faster builds)

**React Compiler** – enabled; may slow down dev and build.

**ESLint + TS** – recommended for production: type-checked and stylistic rules (`recommendedTypeChecked`, `strictTypeChecked`)

**Optional React plugins** – `react-x` and `react-dom` for extra lint rules

## How to manage the project

1. Go to the project directory and run:
   ```bash
   npm install
2. Make sure your Node version (via nvm) is at least v22.

3. Start the development server:
    ```bash
   npm run dev
4. Now you can see the project on localhost:5173