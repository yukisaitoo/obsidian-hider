import typescript from "@rollup/plugin-typescript";

export default {
  input: "src/main.ts",
  output: {
    dir: "./dist",
    format: "cjs",
    exports: "default",
  },
  external: ["obsidian"],
  plugins: [typescript({ rootDir: "src", outDir: "./dist" })],
};
