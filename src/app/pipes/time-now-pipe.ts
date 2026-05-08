import { Pipe, PipeTransform } from '@angular/core';

/**
 * timeNow — IMPURE pipe. Returns the current time on every change-detection tick.
 *
 * `pure: false` opts out of the default memoization. The pipe's transform()
 * runs every CD cycle, regardless of whether its input changed. This is rarely
 * what you want — prefer signals, observables + async pipe, or computed() for
 * reactive values — but it's instructive to see it work.
 */
@Pipe({
  name: 'timeNow',
  pure: false,
})
export class TimeNowPipe implements PipeTransform {
  transform(_input: unknown): string {
    return new Date().toLocaleTimeString();
  }
}
