import { createServer } from "node:http";
import { sendJson } from "./utils.js";

const PORT = process.env.PORT || 3000;
const data = {
    name: "Muratov Anuar",
    group: "SE-2534",
    variant: 5,
    resource: "events",
    endpoints: [
        {method: "GET", path: "/"},
        {method: "GET", path: "/api/events"},
        {method: "GET", path: "/api/events/:id"},
        {method: "POST", path: "/api/events"},
        {method: "PUT", path: "/api/events/:id"},
        {method: "PATCH", path: "/api/events/:id"},
        {method: "DELETE", path: "/api/events/:id"},
    ],
}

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