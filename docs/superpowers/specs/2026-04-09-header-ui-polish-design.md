# Header UI Polish Design

## Summary

Polish the app header and list results indicator so the UI is more consistent with the new shadcn/base component layer.

This change removes the `REST API` and `SPA` header pills, makes the theme and language controls larger and less pill-shaped, replaces the custom theme toggle with a shadcn/base `Switch`, and moves the list results pill onto a shadcn/base `Badge`.

The intent is visual and accessibility-oriented polish only. Theme persistence, language persistence, routing, and list-query behavior stay unchanged.

## Goals

- Remove low-value header chrome that does not help users navigate or use the app.
- Make the theme and language controls easier to scan and easier to hit.
- Continue the migration toward the shared shadcn/base UI layer.
- Preserve the current color system and existing light/dark theme behavior.

## Non-Goals

- No broader header redesign.
- No change to language-switching behavior.
- No change to theme resolution or persistence logic.
- No change to routing, API calls, or list-page logic beyond presentational markup.

## Affected Areas

- `src/App.tsx`
- `src/components/ThemeToggle.tsx`
- `src/components/LanguageToggle.tsx`
- `src/pages/CharacterListPage.tsx`
- `src/App.css`
- `src/index.css`
- `src/lib/theme.ts` for behavior reuse only, not logic changes
- new shadcn/base UI files if needed, such as `src/components/ui/switch.tsx` and `src/components/ui/badge.tsx`

## Design

### 1. Header Actions

Remove the `REST API` and `SPA` pills from the header actions row in `App.tsx`.

The actions row will contain:

- the language control
- the theme control

This simplifies the header and gives the interactive controls more visual priority.

### 2. Theme Control

Replace the current custom thumb-track button in `ThemeToggle.tsx` with a shadcn/base `Switch`.

Requirements:

- keep the current `ThemeToggle` public interface:
  - `theme: Theme`
  - `onToggle: () => void`
- preserve the accessible label text:
  - `Switch to dark theme`
  - `Switch to light theme`
- preserve persistence and root `data-theme` updates through existing `App.tsx` and `lib/theme.ts`
- wrap the switch in a larger control shell so it visually matches the language button

The switch should read as part of the app’s current visual language rather than default shadcn neutral styling. Styling should come from the existing CSS-variable theme tokens bridged through Tailwind tokens in `index.css`.

### 3. Language Control

Keep language switching as a single control that toggles between `en` and `ru`, but restyle it to be:

- larger
- more square
- visually aligned with the new theme control

The recommended presentation is a segmented-style button that still behaves as one toggle action. The current `EN` and `RU` chips remain a good mental model, but the outer shell should be less pill-shaped and more button-like.

Requirements:

- keep existing persistence behavior
- keep the current accessible label behavior
- keep the `EN` and `RU` state visible at a glance
- maintain clean wrapping and usable sizing on mobile

### 4. Results Badge

Replace the current custom `page-pill` in `CharacterListPage.tsx` with a shadcn/base `Badge`.

Requirements:

- preserve current live text behavior:
  - count text when results exist
  - fallback `liveSearch` text otherwise
- keep `aria-live="polite"`
- theme the badge using the current app palette instead of default neutral styling

This should move the count surface onto the same shared component layer already used by the filters.

### 5. Styling Strategy

Do not introduce a second visual language.

Use the current CSS-variable palette as the source of truth, and expose any additional semantic tokens needed by `Switch` and `Badge` through `src/index.css`.

For `src/App.css`:

- remove the obsolete header pill styling tied only to `REST API` and `SPA`
- increase theme/language control height to roughly `56px` or greater
- reduce the extreme pill radius so the controls feel more square
- preserve focus visibility and hover feedback
- keep responsive behavior intact on narrower breakpoints

## Accessibility

- Theme control must remain keyboard operable and screen-reader labeled.
- Language control must remain keyboard operable and screen-reader labeled.
- Results badge remains passive text with `aria-live="polite"`.
- Larger control size should improve touch targeting rather than reduce it.

## Testing

Add or update tests to verify:

- theme toggle still changes theme and persists selection
- language toggle still changes language and persists selection
- the list page still renders the results indicator correctly
- browser smoke coverage continues to pass for theme and language persistence

Testing should focus on behavior, not internal component implementation.

## Risks

- The shadcn/base `Switch` can look visually disconnected from the existing header if token mapping is incomplete.
- Mobile wrapping can regress if control width grows without responsive constraints.
- Header changes should not accidentally remove or weaken accessible labels.

## Rollout

Implement as a single UI polish pass.

Because this is a presentational change only, rollout risk is low once lint, unit tests, build, and Playwright smoke tests pass.
