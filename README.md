# CampusStore

A campus-essentials browsing app built with Expo, Expo Router and TypeScript.

## Assignment 1: Static Home shell

- Notebook-style header with app name, tagline ("Ready for your next class") and campus location in a `flexDirection: 'row'` layout.
- Uncontrolled search `TextInput` with a campus-specific placeholder.
- `ScrollView` with the "Shop by Category" title and intro text.
- All styles live in `StyleSheet.create`; shared colours and fonts are in `src/constants/theme.ts`.
- `SafeAreaView` from `react-native-safe-area-context`; every string is inside `<Text>`.

## Assignment 2: Interactive Home + data-driven categories

- `searchQuery` state makes the search box a controlled `TextInput`; a CLEAR button appears only when the input is non-empty.
- A "Searching for: ..." preview shows when `searchQuery.trim()` is non-empty (no filtering yet).
- `src/data/categories.ts` exports the `Category` type and six campus categories.
- `src/components/CategoryCard.tsx` takes `category` and an `onPress` callback and falls back to a letter tile if the photo fails.
- Home renders `categories.map(...)` into a two-column `flexWrap` grid; a tap shows an alert with that category's name.

| Category grid | Search preview |
| --- | --- |
| ![Home grid](docs/screenshots/a2-home.png) | ![Search preview](docs/screenshots/a2-search.png) |

## Run

```bash
npm install
npx expo start
```

| Home | Explore |
| --- | --- |
| ![Home](docs/screenshots/a1-home.png) | ![Explore](docs/screenshots/a1-explore.png) |
