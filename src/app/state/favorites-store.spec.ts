import { TestBed } from '@angular/core/testing';
import { FavoritesStore } from './favorites-store';

describe('FavoritesStore', () => {
  let store: FavoritesStore;

  beforeEach(() => {
    // TestBed gives us a clean Angular injector per test, ensuring a fresh store.
    TestBed.configureTestingModule({});
    store = TestBed.inject(FavoritesStore);
  });

  it('starts empty', () => {
    expect(store.count()).toBe(0);
    expect(store.isEmpty()).toBe(true);
  });

  it('toggle adds and then removes an id', () => {
    store.toggle(7);
    expect(store.has(7)).toBe(true);
    expect(store.count()).toBe(1);

    store.toggle(7);
    expect(store.has(7)).toBe(false);
    expect(store.count()).toBe(0);
  });

  it('clear removes everything', () => {
    store.toggle(1);
    store.toggle(2);
    expect(store.count()).toBe(2);

    store.clear();
    expect(store.isEmpty()).toBe(true);
  });
});
