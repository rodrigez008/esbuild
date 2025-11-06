import * as esbuild from 'esbuild'

const options = {
    entryPoints: ['src/index.jsx'],
    bundle: true,
    minify: false,
    sourcemap: true,
    outdir: 'dist/out.js',
    platform: 'node',
    define: {
        "process.env.NODE_ENV": "'development'"
    },
    loader: {
        '.svg': 'file'
    }
}

const isWatchingMode = process.argv.includes("--watch")

if(isWatchingMode) {
    (async () => {
    const ctx = await esbuild.context(options);
    console.log(ctx)
    await ctx.watch();
    console.log('Watching for changes...');
    await ctx.serve({
        servedir: 'dist',
        port: 3000
    })
    console.log('🚀 Server running on http://localhost:3000');
  })();
} else {
    esbuild.build(options)
    .then(() => console.log('Build completed!'))
    .catch(() => process.exit(1));
}