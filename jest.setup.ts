import { expect } from '@jest/globals';
import { registerMatchers } from './src/matchers';

registerMatchers(expect);

// Keeps the emitted .d.ts a module, so the block below extends 'expect' instead of replacing it.
export type { Matchers } from 'expect';

declare module 'expect' {
  interface Matchers<R extends void | Promise<void>, T = unknown> {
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
