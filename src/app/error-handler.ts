import { ErrorHandler, Injectable, inject } from '@angular/core';
import { Logger } from './services/logger';

/**
 * AppErrorHandler — replaces Angular's default ErrorHandler.
 *
 * Any uncaught error in templates, lifecycle hooks, effects, RxJS subscriptions
 * (without a manual error handler), or HttpClient calls funnels through here.
 * In a real app you'd send the error to Sentry / Datadog / your logger of choice.
 *
 * Wire up in app.config.ts:
 *   { provide: ErrorHandler, useClass: AppErrorHandler }
 *
 * Closest React analogue: an Error Boundary at the root, plus window.onerror.
 */
@Injectable()
export class AppErrorHandler implements ErrorHandler {
  private readonly logger = inject(Logger);

  handleError(error: unknown): void {
    const message = error instanceof Error ? error.message : String(error);
    this.logger.log(`UNCAUGHT: ${message}`, 'error');
    // Still surface in the console for dev visibility.
    // eslint-disable-next-line no-console
    console.error(error);
  }
}
