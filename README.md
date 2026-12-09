# Viora Studio UI for React Native

[![npm version](https://img.shields.io/npm/v/@viora-studio/ui-react-native?logo=npm)](https://www.npmjs.com/package/@viora-studio/ui-react-native)

Shared React Native components, utilities and Uniwind styles for Viora Studio applications.

This package targets **React Native projects using Uniwind**. It is separate from [`@viora-studio/ui-react`](https://github.com/viora-studio/ui-react), which targets React on the web.

## Requirements

- React 19+
- React Native 0.81+
- Uniwind 1+
- React Native Reanimated 4+
- React Native Safe Area Context 5+
- React Native SVG 15+

The consuming application must configure Uniwind and its Tailwind CSS setup. This package does not configure Expo, Expo Router or application navigation.

## Installation

```bash
pnpm add @viora-studio/ui-react-native
```

Install and configure the peer dependencies in your application according to their respective installation guides.

## Styles

Import the package stylesheet from your application's global CSS entry after configuring Tailwind CSS and Uniwind:

```css
@import "tailwindcss";
@import "uniwind";
@import "tw-animate-css";
@import "@viora-studio/ui-react-native/styles.css";
```

## Usage

```tsx
import { Button, Text } from "@viora-studio/ui-react-native";

export function Example() {
  return (
    <Button onPress={() => console.log("Pressed")}>
      <Text>Continue</Text>
    </Button>
  );
}
```

## Development

```bash
pnpm install
pnpm typecheck
pnpm build
```

## Package boundaries

- UI primitives and shared utilities belong in this package.
- Expo configuration, Expo Router, navigation, app entry points and native application setup belong in consuming applications.
- Components should remain compatible with React Native and Uniwind rather than depending on a specific Expo application.

## License

MIT
