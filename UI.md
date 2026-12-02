# UI architecture

Bearnie is the underlying Astro UI primitive layer for this starter.

## Dependency direction

```text
pages / features
      ↓
src/components/site
      ↓
src/components/ui
      ↓
src/components/bearnie
      ↓
src/styles/tokens.stylex.ts
```

### Bearnie layer

`src/components/bearnie/` contains copied Bearnie primitives. Treat this as vendor source.

- Add/update components with the Bearnie CLI.
- Do not import this layer directly from pages, layouts, site components, or features.
- Keep project-specific design decisions out of this layer where possible.

### Application UI layer

`src/components/ui/` is the only public primitive API for the application.

Use:

```ts
import { Button, Card, Input } from "@/components/ui";
```

When adding a Bearnie primitive, expose only the components the app actually uses through `src/components/ui/index.ts`.

### Site layer

`src/components/site/` contains composed product/site components such as Header, Hero, PricingCard, FeatureGrid, SearchForm, AccountMenu, and Footer.

These components compose `@/components/ui`. They must not reach directly into `@/components/bearnie`.

## Rules

1. Check Bearnie before building a new primitive.
2. Do not write a custom button, input, dialog, tabs, sheet, menu, tooltip, card, badge, table, etc. when Bearnie already provides it.
3. Pages should mainly compose site/feature components.
4. Prefer semantic tokens from `src/styles/tokens.stylex.ts` (`colors.background`, `colors.foreground`, `colors.mutedForeground`, `colors.border`, `colors.primary`).
5. Avoid arbitrary hex colors and one-off radius values in site components.
6. Accessibility behavior belongs in the primitive layer.
7. Business/product behavior belongs in site/feature components.
8. Use `sx()` from `@/utils/sx` for StyleX attribute composition in `.astro` files, and `xstyle` props for style overrides.
9. Keep `@/components/ui` small and intentional; do not export all Bearnie components automatically.
10. Run `npm run ui:diff` before updating vendor primitives that have local changes.

## CLI workflow

```bash
npm run ui:list
npm run ui:add -- dialog tabs tooltip
npm run ui:diff
npm run ui:update
```

After `npm run ui:add -- <component>`, export the required primitives from `src/components/ui/index.ts` before using them elsewhere.

## Theme

Semantic design tokens and themes live at:

```text
src/styles/tokens.stylex.ts
src/styles/themes.stylex.ts
```

Base CSS reset lives in `src/styles/global.css` (`@layer reset`), imported by `src/layouts/BaseLayout.astro`. StyleX atomic CSS is compiled and injected automatically by `@stylexjs/unplugin` with `useCSSLayers: { before: ['reset'] }`.

## Impeccable

Impeccable is the design-quality layer above this component architecture.

Use Impeccable to decide hierarchy, information density, spacing rhythm, typography, color relationships, motion, responsive behavior, accessibility refinements, and visual consistency.

Use Bearnie to implement reusable primitives after the design decision is clear.

Impeccable should not encourage bypassing the `@/components/ui` boundary or duplicating a Bearnie primitive.
