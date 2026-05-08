import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ScopedCounter } from './scoped-counter';

describe('ScopedCounter', () => {
  let component: ScopedCounter;
  let fixture: ComponentFixture<ScopedCounter>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ScopedCounter],
    }).compileComponents();

    fixture = TestBed.createComponent(ScopedCounter);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
