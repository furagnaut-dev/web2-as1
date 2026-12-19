export const sendJson = (res, statusCode, data, headers = {}) => {
    res.writeHead(statusCode, {
        ...headers,
        "Content-Type": "application/json; charset=utf-8",
    });
    res.end(JSON.stringify(data));
};