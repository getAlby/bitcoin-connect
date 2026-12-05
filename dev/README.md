# Dev Projects

- [vite](vite/README.md)

## Check package declarations

From the repository root, install the dependencies and build both packages first
(`yarn build` and `(cd react && yarn build)`). Then compile a separate ESM
consumer against the packed packages:

```sh
check_dir=$(mktemp -d)
npm pack --ignore-scripts --pack-destination "$check_dir"
npm pack --ignore-scripts --pack-destination "$check_dir" ./react
cp dev/types/consumer.mts dev/types/tsconfig.json "$check_dir/"
(
  cd "$check_dir" &&
  npm install --no-save --no-package-lock --ignore-scripts ./*.tgz typescript@5.9.3 @types/react@18 &&
  npx tsc -p tsconfig.json &&
  npx tsc -p tsconfig.json --module Node16 --moduleResolution Node16 &&
  npx tsc -p tsconfig.json --module ESNext --moduleResolution Bundler
)
```

The fixture checks that the public exports resolve and that the provider and
React component types do not fall back to `any`. Keep the `.js` extensions on
relative imports that appear in emitted declarations.
