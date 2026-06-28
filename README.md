# Biome `useUnifiedTypeSignatures` Reproduction

This repo shows `lint/style/useUnifiedTypeSignatures` applying an unsafe fix that changes TypeScript overload reflection.

```sh
bun install
bun run check
bun run format
bun run check
```

Expected: formatting should not introduce a TypeScript error.

Actual with Biome 2.5.1:

```ts
interface Api {
	run(): void;
	run(input: string): void;
}
```

is rewritten to:

```ts
interface Api {
	run(input?: string): void;
}
```

That changes `Parameters<Api["run"]>` from `[input: string]` to `[input?: string | undefined]`, so a previously-valid TypeScript check starts failing.
