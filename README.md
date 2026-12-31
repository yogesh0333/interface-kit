# Interface Kit

[Live component playground](https://yogesh0333.github.io/interface-kit/)

An interactive React and TypeScript design operations playground. Manage a review queue, explore component variants and validation, and adjust theme tokens. Review changes persist in browser storage using fictional data.

## Run

Use Node.js 22. Run `npm ci` then `npm run dev` and open the URL printed by Vite.

## Evidence

- [Controls](src/Components.tsx) expose typed native button and input props.
- [Playground](src/main.tsx) demonstrates variants and status feedback.
- [Component tests](src/Components.test.tsx) cover disabled state and label association.
- [Styles](src/style.css) include visible keyboard focus.

Run `npm test` for component checks and `npm run build` for the production build. This is a small example library, with no claim of complete WCAG conformance.
