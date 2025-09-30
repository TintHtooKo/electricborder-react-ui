# ⚡ Electric Border UI

A modern React + TypeScript UI project with TailwindCSS, ShadCN, and the Electric Border animation component.

📚 Tech Stack

⚛️ React 18 + TypeScript

🎨 TailwindCSS

🧩 ShadCN UI

✨ ReactBits Electric Border Animation

---

## 🚀 Getting Started

Follow the steps below to set up the project.

### 1. Create Vite Project

```bash
npm create vite@latest
```

Choose React
Choose TypeScript


### 2. Install TailwindCSS
```bash
npm install tailwindcss @tailwindcss/vite
```

### 3. Update tsconfig.json
Add custom path aliases for cleaner imports

```bash
{
  "files": [],
  "references": [
    { "path": "./tsconfig.app.json" },
    { "path": "./tsconfig.node.json" }
  ],
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    }
  }
}
```

#### Also update in vite.config.ts
```bash
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss()],
  resolve:{
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
})
```

### 4. Install Node Types
```bash
npm install -D @types/node
```

### 5. Initialize ShadCn Ui
```bash
npx shadcn@latest init
```

When prompted:
Which color would you like to use as base color? > Neutral

### 6. Go to React Bit link
[ReactBits Electric Border](https://reactbits.dev/animations/electric-border)


### 7. Add Electric Border Component
```bash
npx shadcn@latest add https://reactbits.dev/r/ElectricBorder-TS-CSS
```
Change the imported file extension from .jsx to tsx

### 8. Development
```bash
npm run dev
```
