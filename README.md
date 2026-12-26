
# Words auth

This is ver 3.0 of this program.

## Requirements

- Node.js version pinned in `.nvmrc` (currently 26.15.1)
- npm 11.21.3 or later

## Setup

```sh
npm ci
npm run build
```

Bootstrap 5 CSS is installed and loaded through npm. `@ng-bootstrap/ng-bootstrap` provides Angular components, not Bootstrap's CSS.

## Commands

- `npm start` starts the server.
- `npm run build` creates the production build.
- `npm test` runs unit tests.
- `npm run lint` checks the source code.
- `npm run e2e` runs Playwright end-to-end tests.

## Dependency updates and deployment

Renovate checks npm dependencies and the Node.js version in `.nvmrc` weekly, then opens pull requests. npm minor and patch updates are grouped; major updates and Node.js version updates are opened separately. Install and enable the Renovate GitHub App for this repository. The CI workflow runs lint, tests, and a production build for pull requests to `master`.

Enable the dependency graph and Dependabot alerts under the repository's **Settings > Code security and analysis** to receive vulnerability alerts. Require the `CI / verify` status check and pull requests before merging to `master`.

Configure the Render service to deploy this repository's `master` branch automatically on each commit. Merged dependency updates will then deploy after the required CI check passes.
