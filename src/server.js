import { createServer } from "node:http";
import { sendJson } from "./utils.js";
const PORT = process.env.PORT || 3000;

const server = createServer((req, res) => {
    logger(req, res);
    sendJson(res, 200, data);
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