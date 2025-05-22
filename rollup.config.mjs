import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";

export default {
  input: "index.ts",
  output: [
    {
      file: "dist/index.js",
      format: "cjs",
      exports: "named",
      sourcemap: false,
    },
    {
      file: "dist/index.mjs",
      format: "esm",
      sourcemap: false,
    },
  ],
  plugins: [
    resolve(),
    commonjs(),
    typescript({
      tsconfig: "./tsconfig.json",
      declaration: true,
      declarationDir: "dist",
      rootDir: ".",
      exclude: ["**/__tests__", "**/*.test.tsx", "**/*.test.ts"],
    }),
  ],
  external: ["react", "rxjs"],
};
