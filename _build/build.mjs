// Compila js/astra/src/index.js → js/astra/astra-orb.js (un solo archivo, sin módulos)
// Uso:  cd _build  →  npm install  →  npm run build
import { build } from "esbuild";
await build({
  entryPoints: ["../js/astra/src/index.js"],
  outfile: "../js/astra/astra-orb.js",
  bundle: true,
  nodePaths: [new URL("./node_modules", import.meta.url).pathname],
  format: "iife",
  minify: true,
  target: ["es2019"],
  legalComments: "eof",
  banner: { js: "/* A.S.T.R.A orb — portado de desktop/src/orbe/Orbe.tsx. Código fuente en js/astra/src */" },
});
console.log("listo: js/astra/astra-orb.js");
