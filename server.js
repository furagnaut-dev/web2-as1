const { createServer } = require("node:http")

const server = createServer((req, res) => {
    res.writeHead(200, { "Content-Type": 'application/json; charset=utf-8' });
    const data = { message: "hello" }
    res.end(JSON.stringify({url: req.url, method: req.method, data}));
})

server.listen(8080, ()=>{
    console.log("server is listening on http://127.0.0.1:8080")
})