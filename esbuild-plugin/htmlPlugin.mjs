import fs from "fs"

export const esbuildHtmlPlugin = {
  name: "html-builder",
  setup(build) {
    build.onEnd(() => {
      const html = `
<!doctype html>
  <html lang="ru">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Ebulder</title>
      <link rel="stylesheet" href="index.css" />
    </head>
    <body>
      <div id="root"></div>
      <script src="index.js"></script>
    </body>
  </html>
`

      if (!fs.existsSync("dist")) {
        fs.mkdirSync("dist")
      }

      fs.writeFileSync("dist/index.html", html)
    })
  },
}
