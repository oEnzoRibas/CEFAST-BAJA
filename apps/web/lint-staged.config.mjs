export default {
  "*.{js,mjs,cjs,ts,tsx,jsx}": ["eslint --fix --max-warnings=0", "prettier --write"],
  "*.{json,css,html,md,yml,yaml}": "prettier --write",
};
