import path from 'node:path'
import fs from 'node:fs/promises'
import { sendResponse } from './sendResponse.js'
import { getContentType } from './getContentType.js'

export async function serveStatic(req, res, baseDirectory) {

    const publicDir = path.join(baseDirectory, 'public')

    const filePath = path.join(publicDir,
        req.url === '/' ? 'index.html' :
        req.url === '/read' ? 'read.html' :
        req.url === '/upload' ? 'upload.html' :
        req.url
    )

    const ext = path.extname(filePath)

    const contentType = getContentType(ext)

    try {
        const content = await fs.readFile(filePath)
        sendResponse(res, 200, contentType, content)
    } catch (err) {
        console.log(err)
    }
}