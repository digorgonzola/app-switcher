import { defineConfig } from 'vitest/config'

export default defineConfig({
  // .github/actions has a plain Node test, which ci.yml runs with node.
  test: { environment: 'jsdom', include: ['test/**/*.test.{ts,tsx}'] },
})
