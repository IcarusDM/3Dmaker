// Bundles the editor into Web/studio.js. Run: npm run build
import {build} from 'esbuild'
import {fileURLToPath} from 'node:url'
const here=p=>fileURLToPath(new URL(p,import.meta.url))
await build({entryPoints:[here('src/editor.js')],outfile:here('../Web/studio.js'),bundle:true,format:'esm',target:'es2022',minify:true,legalComments:'eof',logLevel:'info'})
