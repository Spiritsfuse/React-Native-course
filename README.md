# CampusStore

A campus-essentials browsing app built with Expo, Expo Router and TypeScript.

## Assignment 1: Static Home shell

- Notebook-style header with app name, tagline ("Ready for your next class") and campus location in a `flexDirection: 'row'` layout.
- Uncontrolled search `TextInput` with a campus-specific placeholder.
- `ScrollView` with the "Shop by Category" title and intro text.
- All styles live in `StyleSheet.create`; shared colours and fonts are in `src/constants/theme.ts`.
- `SafeAreaView` from `react-native-safe-area-context`; every string is inside `<Text>`.

## Run

```bash
npm install
npx expo start
```

| Home | Explore |
| --- | --- |
| ![Home](docs/screenshots/a1-home.png) | ![Explore](docs/screenshots/a1-explore.png) |
