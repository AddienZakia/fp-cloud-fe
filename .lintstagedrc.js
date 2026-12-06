module.exports = {
  '**/*.(ts|tsx|js)': () => 'pnpm check:write',
  '**/*.(md|json)': () => 'pnpm exec biome format --write .',
};
