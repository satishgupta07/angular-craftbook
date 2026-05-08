import { TruncatePipe } from './truncate-pipe';

describe('TruncatePipe', () => {
  let pipe: TruncatePipe;
  beforeEach(() => { pipe = new TruncatePipe(); });

  it('returns an empty string for null/undefined', () => {
    expect(pipe.transform(null)).toBe('');
    expect(pipe.transform(undefined)).toBe('');
  });

  it('returns the input unchanged when shorter than the limit', () => {
    expect(pipe.transform('hello', 30)).toBe('hello');
  });

  it('truncates and appends the default ellipsis', () => {
    expect(pipe.transform('Hello world', 5)).toBe('Hello…');
  });

  it('respects a custom ellipsis', () => {
    expect(pipe.transform('Hello world', 5, '...')).toBe('Hello...');
  });

  it('trims trailing whitespace before appending the ellipsis', () => {
    expect(pipe.transform('Hello  world', 6)).toBe('Hello…');
  });
});
