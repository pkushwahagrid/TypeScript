# TypeScript — ESLint setup

This repo contains small TypeScript and JavaScript example files. ESLint is set up to lint both `.ts` and `.js` files.

Quick commands

```bash
# install dependencies
npm install

# run linter
npm run lint

# automatically fix fixable issues
npm run lint:fix
```

Notes

- ESLint config lives in `.eslintrc.cjs` and a list of files/folders excluded from linting is in `.eslintignore`.
- A `.gitignore` was added to exclude node_modules, build outputs and other transient files.
- You may see a warning about TypeScript compatibility with @typescript-eslint. If you run into parser / rule issues, either update `@typescript-eslint/*` to a version that supports your TypeScript version, or install a TypeScript version compatible with the currently installed parser plugin.

If you'd like, I can also:

- add husky/githooks so lint runs on commit
- configure a CI job that runs ESLint
- tighten ESLint rules or add Prettier integration
