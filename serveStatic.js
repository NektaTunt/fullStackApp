import path from 'node:path'
import fs from 'node:fs/promises'
import { sendResponse } from './sendResponse.js'



export async function serveStatic(baseDirectory) {
    const filePath = path.join(baseDirectory, 'index.html')


    try{
        const content = await fstat.readfile(filePath)
        sendResponse(res, 200, 'text/html', content)
    }catch(err){
        console.log(err)
    }


}