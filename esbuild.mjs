import esbuild from 'esbuild'

const building = async () => {
    await esbuild.build({
    entryPoints: ['app.jsx'],
    bundle: true,
    minify: true,
    sourcemap: true,
    target: ['chrome58', 'firefox57', 'safari11', 'edge16'],
    outfile: 'dist/out.js',
    platform: 'node',
    })

console.log("Finished")

}

building()
