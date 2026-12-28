import path from 'node:path'
import fs from 'node:fs/promises'

export async function getData() {
    try {
        const pathJSON = path.join(import.meta.dirname, '../data/data.json')
        const data = await fs.readFile(pathJSON, 'utf8')
        const parsedDATA = JSON.parse(data)

        return parsedDATA

    } catch (err) {
        console.log(err)
        return []
    }
}