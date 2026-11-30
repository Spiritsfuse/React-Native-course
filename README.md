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

## Assignment 3: Category navigation

- `src/app/_layout.tsx` is a root `Stack`; `(tabs)/_layout.tsx` keeps the native Home/Explore tabs.
- One dynamic route, `src/app/category/[id].tsx`, serves every category.
- Home calls `router.push({ pathname: '/category/[id]', params: { id: category.id } })` inside the card's press callback.
- The screen reads `id` with typed `useLocalSearchParams<{ id: string }>()` and uses `categories.find(...)`.
- The header title is `category?.name ?? 'Category'`; `/category/999` shows "Category not found" and a button back to Home.

| Category detail | Invalid id |
| --- | --- |
| ![Category](docs/screenshots/a3-category.png) | ![Not found](docs/screenshots/a3-notfound.png) |

## Run

```bash
npm install
npx expo start
```

| Home | Explore |
| --- | --- |
| ![Home](docs/screenshots/a1-home.png) | ![Explore](docs/screenshots/a1-explore.png) |
