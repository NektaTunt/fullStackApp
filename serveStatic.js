import path from 'node:path'



export function serveStatic(baseDirectory) {
    const filePath = path.join(baseDirectory, 'index.html')
    return filePath
}