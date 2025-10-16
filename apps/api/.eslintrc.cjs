module.exports = {
  root: true,
  parserOptions: {
    ecmaVersion: "latest",
    sourceType: "module"
  },
  env: {
    node: true,
    es2021: true
  },
  extends: ["../../packages/config/eslint.base.cjs"],
  ignorePatterns: ["dist"],
  rules: {}
};
