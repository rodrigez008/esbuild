import * as esbuild from "esbuild"
import { sassPlugin } from "esbuild-sass-plugin"
import { esbuildHtmlPlugin } from "./esbuild-plugin/htmlPlugin.mjs"

const options = {
  entryPoints: ["src/index.jsx"],
  bundle: true,
  minify: false,
  sourcemap: true,
  outdir: "dist",
  platform: "node",
  define: {
    "process.env.NODE_ENV": "'development'",
  },
  loader: {
    ".svg": "file",
  },
  plugins: [sassPlugin(), esbuildHtmlPlugin],
}

const isDevMode = process.argv.includes("--dev")

if (isDevMode) {
  ;(async () => {
    const ctx = await esbuild.context(options)
    await ctx.watch()
    await ctx.serve({
      servedir: "dist",
      port: 3000,
    })
    console.log("🚀 Server running on http://localhost:3000")
  })()
} else {
  esbuild
    .build(options)
    .then(() => console.log("Build completed!"))
    .catch(() => process.exit(1))
}
