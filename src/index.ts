interface Api {
	run(): void;
	run(input: string): void;
}

type RunArgs = Parameters<Api["run"]>;

const args = ["value"] as RunArgs;
const requiredArgs: [string] = args;

console.log(requiredArgs);
