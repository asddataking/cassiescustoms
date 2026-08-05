import * as Sentry from "@sentry/nextjs";

Sentry.init({
  dsn:
    process.env.NEXT_PUBLIC_SENTRY_DSN ||
    "https://c6b2de19d22c8d1c72a42a80ab1dec21@o4510163240615936.ingest.us.sentry.io/4510163246972928",
  tracesSampleRate: 0.1,
  _experiments: {
    enableLogs: true,
  },
  integrations: [Sentry.consoleLoggingIntegration({ levels: ["warn", "error"] })],
});

export const onRouterTransitionStart = Sentry.captureRouterTransitionStart;
