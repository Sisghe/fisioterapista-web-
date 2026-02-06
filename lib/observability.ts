import * as Sentry from "@sentry/nextjs";

const sentryEnabled = Boolean(
  process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN
);

export function captureException(
  error: unknown,
  context?: Record<string, unknown>
) {
  if (!sentryEnabled) {
    return;
  }
  Sentry.captureException(error, {
    extra: context
  });
}
