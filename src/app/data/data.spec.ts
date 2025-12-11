import { INTRO_CARDS, SECURITY_CARDS, RESEARCH_CARDS } from './data';

describe('Data groups', () => {
  it('intro cards should exist', () => {
    expect(Array.isArray(INTRO_CARDS)).toBe(true);
    expect(INTRO_CARDS.length).toBeGreaterThan(0);
  });

  it('security cards should exist', () => {
    expect(Array.isArray(SECURITY_CARDS)).toBe(true);
    expect(SECURITY_CARDS.length).toBeGreaterThan(0);
    expect(SECURITY_CARDS[0].title).toContain('Security');
  });

  it('research cards should exist', () => {
    expect(Array.isArray(RESEARCH_CARDS)).toBe(true);
  });
});
