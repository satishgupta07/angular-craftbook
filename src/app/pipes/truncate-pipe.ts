import { Pipe, PipeTransform } from '@angular/core';

/**
 * truncate — shortens a string to N chars, appending an ellipsis if cut.
 * Usage: {{ longText | truncate:40 }} or {{ longText | truncate:40:' ...' }}
 *
 * Pure pipe (default): only re-runs when the input *identity* changes —
 * an in-place mutation of an object/array is invisible to it. That's what
 * makes pipes cheap to use everywhere.
 */
@Pipe({
  name: 'truncate',
})
export class TruncatePipe implements PipeTransform {
  transform(value: string | null | undefined, max = 30, ellipsis = '…'): string {
    if (value == null) return '';
    if (value.length <= max) return value;
    return value.slice(0, max).trimEnd() + ellipsis;
  }
}
