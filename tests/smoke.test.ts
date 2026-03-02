import { describe, it, expect } from 'vitest';
import { VERSION, RUST_AVAILABLE } from '../src/index.js';

describe('Smoke Tests', () => {
  it('should export correct version', () => {
    expect(VERSION).toBe('0.1.0'); // Updated from 0.0.1
  });

  it('should export RUST_AVAILABLE as false', () => {
    expect(RUST_AVAILABLE).toBe(false);
  });
});
