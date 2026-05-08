import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Highlight } from './highlight';

@Component({
  imports: [Highlight],
  template: `<p [appHighlight]="'#abcdef'">hover me</p>`,
})
class HostCmp {}

describe('Highlight directive', () => {
  it('sets the host element background colour on mouseenter', async () => {
    await TestBed.configureTestingModule({ imports: [HostCmp] }).compileComponents();
    const fixture = TestBed.createComponent(HostCmp);
    fixture.detectChanges();

    const p = fixture.nativeElement.querySelector('p') as HTMLElement;
    p.dispatchEvent(new Event('mouseenter'));
    expect(p.style.backgroundColor).toBeTruthy();

    p.dispatchEvent(new Event('mouseleave'));
    expect(p.style.backgroundColor).toBe('');
  });
});
