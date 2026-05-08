import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Greeting } from './greeting';

describe('Greeting', () => {
  let fixture: ComponentFixture<Greeting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Greeting],
    }).compileComponents();

    fixture = TestBed.createComponent(Greeting);
    // mood is input.required — must be set via setInput before detectChanges.
    fixture.componentRef.setInput('mood', 'happy');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should render the greeting with the provided mood', () => {
    const text = (fixture.nativeElement as HTMLElement).textContent ?? '';
    expect(text).toContain('happy');
    expect(text).toContain('stranger');
  });
});
