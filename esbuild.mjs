import * as esbuild from 'esbuild'

try {
     await esbuild.build({
        entryPoints: ['src/index.jsx'],
        bundle: true,
        minify: false,
        sourcemap: true,
        target: ['esnext'],
        outdir: 'dist/out.js',
        platform: 'node',
        define: {
            "process.env.NODE_ENV": "'development'"
        }
    })

} catch (e) {
    console.error("An error accurred", e);
    proccess.exit(1);
}
