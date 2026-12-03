import { defineConfig } from 'tsup';

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  dts: true,
  clean: true,
  splitting: false,
  treeshake: true,
  external: [
    'react',
    'react-native',
    'uniwind',
    'react-native-reanimated',
    'react-native-safe-area-context',
    'react-native-svg',
  ],
});
