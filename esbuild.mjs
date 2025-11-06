import * as esbuild from 'esbuild'
import fs from 'fs';

const html = `
    <!DOCTYPE html>
    <html lang="ru">
    <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My App</title>
    </head>
    <body>
    <div id="root"></div>
    <script src="/index.js"></script>
    </body>
    </html>
`;

fs.writeFileSync('dist/index.html', html);

const options = {
    entryPoints: ['src/index.jsx'],
    bundle: true,
    minify: false,
    sourcemap: true,
    outdir: 'dist',
    platform: 'node',
    define: {
        "process.env.NODE_ENV": "'development'"
    },
    loader: {
        '.svg': 'file'
    }
}

const isDevMode = process.argv.includes("--dev")

if(isDevMode) {

    (async () => {
    const ctx = await esbuild.context(options);
    await ctx.watch();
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