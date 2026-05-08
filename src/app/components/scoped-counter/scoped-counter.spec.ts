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
    fixture.componentRef.setInput('label', 'Test');
    fixture.detectChanges();
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('starts at 0 and increments through the scoped counter service', () => {
    expect(component.counter.count()).toBe(0);
    component.counter.inc();
    expect(component.counter.count()).toBe(1);
  });
});
