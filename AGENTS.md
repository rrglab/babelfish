# Agent entry point — babelfish

`src/` implements structured intake and draft submission intents; `test/` gives working examples. Read [README.md](README.md) for project scope.

## Verify locally

Use Node.js 20+ from a clean checkout. Run only the fixture commands below; report the exact revision, results and any skips.

```sh
npm test
npm run demo
```

## Boundaries

Use synthetic caller-supplied facts. The demo checks required fields and produces an unsigned draft, not an authenticated, submitted, or approved application.
