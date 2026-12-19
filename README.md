
# Words auth

This is ver 3.0 of this program.
- adapting service worker
  + dotenv

## Dependency updates and deployment

Dependabot checks npm dependencies weekly and opens pull requests. Minor and patch updates are grouped; major updates are opened separately. The CI workflow installs dependencies and runs a production build for pull requests to `master`.

To enable security update pull requests, enable the dependency graph, Dependabot alerts, and Dependabot security updates under the repository's **Settings > Code security and analysis**. Require the `CI / verify` status check and pull requests before merging to `master`.

Configure the Render service to deploy this repository's `master` branch automatically on each commit. Merged dependency updates will then deploy after the required CI check passes.
