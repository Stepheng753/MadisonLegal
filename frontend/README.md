# frontend

The whole site: React 19, Vite and strict TypeScript, styled with Tailwind CSS.

```bash
npm ci
npm run dev        # dev server with reload
npm test           # Vitest + Testing Library (jsdom)
npm run typecheck  # tsc --noEmit
npm run lint
npm run build      # type check, then build into dist/
```

| Path | Contents |
| :--- | :--- |
| `src/pages/` | One component per route |
| `src/pages/demo/` | The demo workflows; `types.ts` holds their shared types |
| `src/components/` | Layout and UI components |
| `src/content/` | Privacy policy and terms, imported as text (`privacy.md`, `T&S.md`) |
| `src/__tests__/` | Route and demo tests |
| `public/demo-assets/` | Sample inputs and canned outputs used by the demo |

The demo is a simulation. It only reads files from `public/demo-assets/` and waits a few seconds; the Meeting to Clio steps also embed a sample Google Sheet and Doc.
