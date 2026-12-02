# UI architecture

`src/components/ui/` contains the source-owned Astro UI primitives styled with StyleX.

## Dependency direction

```text
pages / features
      ↓
src/components/site
      ↓
src/components/ui
      ↓
src/styles/tokens.stylex.ts
```

### Application UI layer

`src/components/ui/` is the public primitive API for the application.

Use:

```ts
import { Button, Card, Input } from "@/components/ui";
```

### Site layer

`src/components/site/` contains composed product/site components such as Header, Hero, PricingCard, FeatureGrid, SearchForm, AccountMenu, and Footer.

These components compose `@/components/ui`.

## Rules

1. Check `src/components/ui` before building a new primitive.
2. Pages should mainly compose site/feature components.
3. Prefer semantic tokens from `src/styles/tokens.stylex.ts` (`colors.background`, `colors.foreground`, `colors.mutedForeground`, `colors.border`, `colors.primary`).
4. Avoid arbitrary hex colors and one-off radius values in site components.
5. Accessibility behavior belongs in the primitive layer.
6. Business/product behavior belongs in site/feature components.
7. Use `sx()` from `@/utils/sx` for StyleX attribute composition in `.astro` files, and `xstyle` props for style overrides.
8. Keep `@/components/ui` small and intentional.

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
