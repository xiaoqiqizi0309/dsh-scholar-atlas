# Publishing Scholar Atlas

This repository is a zero-dependency DSH bundle. Release artifacts need no compilation because the browser bundle (`client.js`) is committed.

## One-time repository setup

1. Create a public GitHub repository named `dsh-scholar-atlas` and push `main`.
2. Add the `dsh-plugin` topic so the repository is discoverable by plugin catalogs.
3. Fill in `repository`, `homepage`, and `bugs` in `package.json`.
4. Tag `v1.0.0` and attach a packaged tarball to a GitHub Release:

   ```sh
   pnpm pack
   gh release create v1.0.0 dsh-scholar-atlas-1.0.0.tgz --generate-notes
   ```

## Custom DSH market index (no npm required)

The built-in **Discover** feed of DSH reads format-1 plugin market indexes. This repository ships its own index at `market/index.json`:

1. Commit the code first.
2. Run `node scripts/market-index.mjs` — it pins the full current Git commit, generates `market/index.json`, and copies `icon.svg` beside it.
3. Commit `market/index.json` and `market/icon.svg`, then push.
4. In DSH use **Plugins → Discover → Add index source** and add:

   - raw: `https://raw.githubusercontent.com/xiaoqiqizi0309/dsh-scholar-atlas/main/market/index.json`
   - jsDelivr: `https://cdn.jsdelivr.net/gh/xiaoqiqizi0309/dsh-scholar-atlas@main/market/index.json`

Users need Git installed because the custom-index install source is Git. Alternatively, they can install the release tarball directly:

```sh
dsh plugin --profile <profile> add https://github.com/xiaoqiqizi0309/dsh-scholar-atlas/releases/download/v1.0.0/dsh-scholar-atlas-1.0.0.tgz
```

On DSH Desktop, use **Plugins → Add plugin** with the GitHub URL or tarball URL; the desktop profile is managed by the app.

## Releasing a new version

1. Update `version` in `package.json`.
2. Run `npm test` and `node scripts/build.mjs` if client sources changed.
3. Commit the code.
4. Run `node scripts/market-index.mjs` and commit the regenerated market files.
5. Tag and push: `git tag vX.Y.Z && git push --follow-tags`.
6. Pack and upload the tarball to the GitHub Release with the same version.

The market index points at the code commit recorded before the index commit, so installs remain reproducible.

## Default Discover catalog (optional, needs npm)

The Awesome DSH Plugin catalog at `cdn.jsdelivr.net/npm/dsh-plugin-catalog/index.json` only exposes installable versions for packages published to npm. To make Scholar Atlas one-click installable from the default Discover feed:

1. Publish the package: `npm publish` (name `dsh-scholar-atlas` is currently unclaimed).
2. Open a PR to `awesome-dsh-plugin/awesome-dsh-plugin` adding `data/plugins/xiaoqiqizi0309__dsh-scholar-atlas.yml` with the repository URL, name, category `ui`, and a one-line description.
3. Wait for the catalog's automated checks and maintainer review.

This is optional and independent of the custom-index route above.
