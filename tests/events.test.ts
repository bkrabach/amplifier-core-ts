import { describe, it, expect } from 'vitest';
import { Events, ALL_EVENTS, EventName } from '../src/events.js';

describe('Events', () => {
  it('should export at least 30 events', () => {
    expect(Object.keys(Events).length).toBeGreaterThanOrEqual(30);
  });
  
  it('should have no duplicate event values', () => {
    const values = Object.values(Events);
    const uniqueValues = new Set(values);
    expect(uniqueValues.size).toBe(values.length);
  });
  
  it('should follow domain:action naming convention', () => {
    Object.values(Events).forEach(event => {
      const colonCount = (event.match(/:/g) || []).length;
      expect(colonCount).toBe(1);
      expect(event).toMatch(/^[a-z_]+:[a-z_]+$/);
    });
  });
  
  it('should have frozen Events object', () => {
    expect(Object.isFrozen(Events)).toBe(true);
  });
  
  it('ALL_EVENTS should contain every event value', () => {
    const eventValues = Object.values(Events);
    expect(ALL_EVENTS).toEqual(eventValues);
  });
});
