import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { build } from 'vite'

const stamp = new Date().toISOString().replace(/[:.]/g, '-')
const outDir = resolve('.rocket-build', `build-${stamp}`)

await mkdir(resolve('.rocket-build'), { recursive: true })

await build({
  build: {
    emptyOutDir: false,
    outDir,
  },
})

await writeFile(resolve('.rocket-build', 'latest.txt'), `${outDir}\n`, 'utf8')
console.log(`Built Rockets3D to ${outDir}`)
