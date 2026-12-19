export const sendJson = (res, statusCode, data) => {
    res.writeHead(statusCode, { "Content-Type": "application/json; charset=utf-8"});
    return res.end(JSON.stringify(data));
}
