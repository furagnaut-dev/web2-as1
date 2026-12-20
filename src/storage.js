import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
const dir_path = path.join(import.meta.dirname, "..", "data");
const file_path = path.join(import.meta.dirname, "..","data","events.json");
export async function readAll(defaultData = {}) {
    try {
        const rawString = await readFile(file_path, 'utf-8');
        return JSON.parse(rawString);
    } catch (error) {
        if (error.code === 'ENOENT') {
            await writeAll(defaultData);
            return;
        }
        throw error;
    }
}

export async function writeAll(data) {
    const json = JSON.stringify(data, null, 2);
    await mkdir(dir_path, { recursive: true });
    await writeFile(file_path, json, 'utf-8');
}

console.log(await readAll())