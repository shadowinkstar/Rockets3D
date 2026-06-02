import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import { preview } from 'vite'

const outDir = (await readFile(resolve('.rocket-build', 'latest.txt'), 'utf8')).trim()

const server = await preview({
  build: {
    outDir,
  },
  preview: {
    host: '127.0.0.1',
    port: 4173,
    strictPort: false,
  },
})

server.printUrls()
