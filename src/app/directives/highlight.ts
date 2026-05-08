import { Directive, ElementRef, HostListener, inject, input } from '@angular/core';

/**
 * appHighlight — toggles a background colour on the host element on hover.
 * Usage: <p appHighlight>...</p> · <p [appHighlight]="'gold'">...</p>
 *
 * A directive is "a component without a template" — it attaches behaviour to an
 * existing element. The selector convention `[appHighlight]` means "match any
 * element that has this attribute".
 */
@Directive({
  selector: '[appHighlight]',
})
export class Highlight {
  // The directive's input — accept a colour, default to a soft yellow.
  // input() works in directives the same way as in components.
  readonly colour = input<string>('#fff3a3', { alias: 'appHighlight' });

  // ElementRef is the host element wrapper. Inject it to get the DOM node.
  private readonly host = inject(ElementRef<HTMLElement>);

  // @HostListener wires DOM events on the host element to methods on this class.
  @HostListener('mouseenter') onEnter() {
    this.setBg(this.colour());
  }

  @HostListener('mouseleave') onLeave() {
    this.setBg(null);
  }

  private setBg(value: string | null) {
    this.host.nativeElement.style.backgroundColor = value ?? '';
  }
}
