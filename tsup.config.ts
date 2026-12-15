import { defineConfig } from 'tsup';

export default defineConfig({
  entry: {
    index: 'src/index.ts',
    'vitest.setup': 'vitest.setup.ts',
    'jest.setup': 'jest.setup.ts',
  },
  format: ['cjs', 'esm'],
  dts: true,
  clean: true,
  external: ['vibium', 'vitest', 'jest', '@jest/globals'],
});
