# CampusStore

**CampusStore** is a mobile app for browsing campus essentials: stationery, snacks and drinks, study gear, bottles and mugs, and hostel-room essentials. It is built with **Expo**, **Expo Router** and **TypeScript**, using only React Native core components and local mock data.

It is a browsing interface, not a shop: there is no checkout, cart, login or backend. The **ADD** button only shows a "cart coming soon" alert for that product.

The look is a **college notebook page**: cream ruled paper, navy ink, a red margin line, yellow highlighter accents, stamped labels and index-card style tiles with a heavy bottom border.

| Home | Category (FlatList) | Empty shelf | Invalid id |
| --- | --- | --- | --- |
| ![Home](docs/screenshots/a5-home.png) | ![Stationery](docs/screenshots/a5-stationery.png) | ![Empty](docs/screenshots/a5-empty.png) | ![Not found](docs/screenshots/a5-notfound.png) |

---

## Contents

1. [Run the app](#run-the-app)
2. [Milestones and tags](#milestones-and-tags)
3. [Navigation flow](#navigation-flow)
4. [Folder tree](#folder-tree)
5. [TypeScript models](#typescript-models)
6. [Test scenarios](#test-scenarios)
7. [Screenshots](#screenshots)
8. [Concept notes (viva)](#concept-notes-viva)

---

## Run the app

Requirements: Node.js 20 or later, and the Expo Go app on a phone or an Android/iOS emulator.

```bash
git clone https://github.com/Spiritsfuse/React-Native-course.git
cd "React-Native-course/[Assignment-1] CampusStore"
npm install
npx expo start          # scan the QR code with Expo Go, or press a / i / w
```

Checks:

```bash
npx tsc --noEmit        # type check
npx expo lint           # lint
```

| Tech | Version |
| --- | --- |
| Expo SDK | 58 |
| React Native | 0.88 |
| Expo Router | 58 (Stack + NativeTabs, typed routes) |
| TypeScript | 6 (strict) |

---

## Milestones and tags

Each assignment builds on the previous one in this same repository. The git tags mark each submission.

| Tag | Milestone | What was added |
| --- | --- | --- |
| `assignment-1` | Static home shell | Notebook header with app name, tagline ("Ready for your next class") and campus location in a `flexDirection: 'row'` layout; uncontrolled search `TextInput`; `ScrollView` with the "Shop by Category" intro; `StyleSheet.create`; `SafeAreaView`. |
| `assignment-2` | Interactive home + category grid | Controlled search with `useState`; CLEAR button only when the input is non-empty; a "Searching for: ..." preview when the trimmed text is non-empty (no filtering); `Category` type and data; reusable `CategoryCard` with an `onPress` callback; two-column `flexWrap` grid from `categories.map`; alert on tap. |
| `assignment-3` | Category navigation | Root `Stack` + `(tabs)` native tabs; one dynamic route `category/[id].tsx`; `router.push` with params; typed `useLocalSearchParams`; `categories.find`; title set with `category?.name ?? 'Category'`; "Category not found" for unknown ids. |
| `assignment-4` | Products + reusable cards | `Product` type and 16 products linked by `categoryId`; reusable `ProductCard` with a typed `onAdd` callback; `products.filter` by category; `ScrollView` + `map` listing; product-specific ADD alert. |
| `assignment-5` | FlatList catalogue + polish | Two-column `FlatList` (`data`, `renderItem`, `keyExtractor`, `numColumns`, `columnWrapperStyle`); `ListHeaderComponent` with the title and item count; `ListEmptyComponent` for a valid empty category; a separate full-screen 404 view for an invalid id; this README. |

**Extras beyond the brief, all within the Class 1 and 2 concepts:**

- If a remote image fails to load, the category and product cards show a letter tile instead (`onError` + `useState`), as the brief's optional accessibility polish suggests.
- `Alert.alert` does nothing on React Native Web, so `src/utils/show-alert.ts` uses `window.alert` on web and `Alert.alert` on phones.
- On web there is no native tab bar, so `src/components/app-tabs.web.tsx` draws one styled like the rest of the app.

---

## Navigation flow

```text
RootLayout (Stack)                              src/app/_layout.tsx
├── (tabs)  NativeTabs                          src/app/(tabs)/_layout.tsx
│   ├── Home      /                             src/app/(tabs)/index.tsx
│   │    ├─ search TextInput (useState) ── "Searching for: ..." preview
│   │    └─ categories.map → CategoryCard
│   │          └─ onPress(category)
│   │               └─ router.push({ pathname: '/category/[id]', params: { id } })
│   └── Explore   /explore                      src/app/(tabs)/explore.tsx
│
└── Category  /category/[id]   (pushed on top of the tabs, has a back button)
         src/app/category/[id].tsx
         ├─ useLocalSearchParams<{ id: string }>()
         ├─ categories.find(c => c.id === id)
         │     ├─ undefined → full-screen "Category not found" (404) → Back to Home
         │     └─ Category  → products.filter(p => p.categoryId === id)
         │                    └─ FlatList (numColumns = 2)
         │                         ├─ ListHeaderComponent: banner, name, item count
         │                         ├─ renderItem → ProductCard → onAdd → alert
         │                         └─ ListEmptyComponent: "This shelf is empty for now"
         └─ Stack header title = category?.name ?? 'Category'
```

- The tabs are visible on Home and Explore. The category screen opens in the root Stack, above the tabs.
- The header back arrow (or the hardware back button) returns to Home. The "Back to Home" button on the 404 screen calls `router.back()`, or `router.replace('/')` when there is no history.

---

## Folder tree

```text
CampusStore/
├── app.json                      Expo config (name, scheme, icons, splash)
├── package.json
├── tsconfig.json                 strict TS + "@/..." path alias to src/
├── eslint.config.js
├── assets/images/                app icons, splash, tab icons
├── docs/screenshots/             screenshots for every milestone
└── src/
    ├── app/
    │   ├── _layout.tsx           root Stack
    │   ├── (tabs)/
    │   │   ├── _layout.tsx       tab navigator (uses AppTabs)
    │   │   ├── index.tsx         Home: header, search, category grid
    │   │   └── explore.tsx       Explore: campus store notes
    │   └── category/
    │       └── [id].tsx          dynamic category screen + FlatList
    ├── components/
    │   ├── CategoryCard.tsx      reusable category tile
    │   ├── ProductCard.tsx       reusable product card with ADD
    │   ├── app-tabs.tsx          NativeTabs (iOS / Android)
    │   └── app-tabs.web.tsx      bottom tab bar for web
    ├── constants/
    │   └── theme.ts              palette, fonts, spacing
    ├── data/
    │   ├── categories.ts         Category type + 6 categories
    │   └── products.ts           Product type + 16 products
    └── utils/
        └── show-alert.ts         Alert that also works on web
```

---

## TypeScript models

```ts
// src/data/categories.ts
export type Category = {
  id: string;
  name: string;
  image: string;
};

// src/data/products.ts
export type Product = {
  id: string;
  categoryId: string; // refers to Category.id
  name: string;
  price: number;      // number in data; the UI adds the ₹ sign
  quantity: string;   // pack size, e.g. "750 ml", "10 pcs"
  image: string;
};

// Component props
type CategoryCardProps = {
  category: Category;
  onPress: (category: Category) => void;
};

type ProductCardProps = {
  product: Product;
  onAdd: (product: Product) => void;
};
```

### Catalogue

| Category id | Name | Products |
| --- | --- | --- |
| `stationery` | Stationery | Spiral ruled notebook, gel pen + highlighter kit, A4 paper ream |
| `snacks` | Snacks & Drinks | Masala chips, brownie bites, orange juice, vanilla cupcake |
| `study-gear` | Study Gear | Scientific calculator, over-ear headphones, wireless mouse |
| `bottles` | Bottles & Mugs | Steel water bottle, gym shaker, ceramic mug |
| `room` | Room Essentials | LED desk lamp, study chair, moisturising cream |
| `merch` | Campus Merch | *(none, on purpose: this is the valid-but-empty category)* |

That is 6 categories and 16 products. Every `categoryId` matches an existing category id.

---

## Test scenarios

All scenarios were run against the final build (tag `assignment-5`) in a 390 × 844 phone viewport.

| # | Scenario | Steps | Expected result | Result |
| --- | --- | --- | --- | --- |
| 1 | App launch | Open the app | Home shows the header, search box and category grid without crashing | Pass |
| 2 | Controlled search | Type "  graph sheets " | CLEAR appears; the preview shows "Searching for: graph sheets" (trimmed) | Pass |
| 3 | Clear search | Tap CLEAR | Input empties; CLEAR and the preview disappear | Pass |
| 4 | Whitespace only | Type "   " | CLEAR shows; no preview, because the trimmed text is empty | Pass |
| 5 | Category routing | Tap each of the 6 cards | Opens `/category/<id>` with the matching header title and banner | Pass |
| 6 | Correct filtering | Open Snacks & Drinks | Only the 4 snack products appear; none appear in other categories | Pass |
| 7 | Two-column grid | Open Stationery (3 items) | Two cards per row; the lone third card is the same width | Pass |
| 8 | ADD alert | Tap ADD on Wireless Mouse | Alert: "Cart coming soon / Wireless Mouse (1 unit) ..."; no state changes | Pass |
| 9 | Valid empty category | Open Campus Merch | Header shows "0 items"; dashed "This shelf is empty for now" message | Pass |
| 10 | Invalid category | Go to `/category/999` | Separate pink 404 screen: "Category not found" + Back to Home | Pass |
| 11 | Back navigation | Back arrow on a category screen | Returns to Home with the tabs visible | Pass |
| 12 | Tabs | Tap Explore, then Home | Both tabs work; tabs are hidden on the category screen | Pass |
| 13 | Image failure | Block the image host and reload | Cards show a letter tile instead of a broken image | Pass |
| 14 | Static checks | `npx tsc --noEmit` and `npx expo lint` | No errors | Pass |

---

## Screenshots

| Home | Search preview | Explore |
| --- | --- | --- |
| ![Home](docs/screenshots/a5-home.png) | ![Search](docs/screenshots/a5-search.png) | ![Explore](docs/screenshots/a5-explore.png) |

| Stationery | Snacks & Drinks | Room Essentials |
| --- | --- | --- |
| ![Stationery](docs/screenshots/a5-stationery.png) | ![Snacks](docs/screenshots/a5-snacks.png) | ![Room](docs/screenshots/a5-room.png) |

| Valid empty category | Invalid category id |
| --- | --- |
| ![Empty](docs/screenshots/a5-empty.png) | ![404](docs/screenshots/a5-notfound.png) |

Screenshots from earlier milestones are kept in [`docs/screenshots/`](docs/screenshots) with the prefixes `a1-` to `a4-`.

---

## Concept notes (viva)

- **Text instead of raw text:** a native `View` cannot render strings; only `Text` creates a native text node, so a bare string inside a `View` throws an error.
- **Controlled search:** `value={searchQuery}` together with `onChangeText={setSearchQuery}` makes React state the single source of truth for what the input shows.
- **Typed callbacks:** `onAdd: (product: Product) => void` means `ProductCard` only reports which product was tapped; the category screen decides what happens (an alert).
- **`[id]` route:** one file serves every category. `useLocalSearchParams` reads the `id` from the URL, and `find` returns `undefined` for an unknown id, which the screen handles.
- **`find` vs `filter`:** a category id matches exactly one category, so `find` returns one object. Many products share a `categoryId`, so `filter` returns an array.
- **`router.push` in the press callback:** navigation should happen only when the user taps. Calling it during render would navigate on every render.
- **FlatList props:** `renderItem` receives `{ item, index }` and returns one card. `keyExtractor` returns a stable string key (`item.id`). `numColumns={2}` builds the rows, and `columnWrapperStyle` styles each row.
- **FlatList vs ScrollView + map:** FlatList renders only what is near the screen, so it scales to large catalogues. ScrollView renders every child at once.
- **ADD is only an alert:** cart state, quantities and persistence need Context or storage, which are beyond Classes 1 and 2.
