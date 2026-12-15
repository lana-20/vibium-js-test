import { expect } from 'vitest';
import { registerMatchers } from './src/matchers';

registerMatchers(expect);

// Keeps the emitted .d.ts a module, so the block below extends 'vitest' instead of replacing it.
export type { Assertion } from 'vitest';

declare module 'vitest' {
  interface Assertion<T = any> {
    toBeVisible(): Promise<void>;
    toBeHidden(): Promise<void>;
    toBeEnabled(): Promise<void>;
    toBeDisabled(): Promise<void>;
    toBeChecked(): Promise<void>;
    toHaveText(expected: string | RegExp): Promise<void>;
    toHaveAttribute(name: string, value?: string): Promise<void>;
    toHaveURL(expected: string | RegExp): Promise<void>;
    toHaveTitle(expected: string | RegExp): Promise<void>;
    toHaveCount(expected: number): Promise<void>;
  }
}
