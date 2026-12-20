import { createServer } from "node:http";
import { sendJson } from "./utils.js";
import {route} from "./router.js";
const PORT = process.env.PORT || 3000;

const server = createServer(async (req, res) => {
    logger(req, res);
    await route(req, res);
})

server.listen(PORT, ()=>{
    console.log(`server is listening on http://127.0.0.1:${PORT}`);
})

function logger(req, res) {
    const start = Date.now();
    const time = new Date().toISOString();
    res.on("finish", () => {
        const duration = Date.now() - start;
        console.log(`[${time}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`);
    });
}