export const sendJson = (res, statusCode, data, headers = {}) => {
    res.writeHead(statusCode, {
        ...headers,
        "Content-Type": "application/json; charset=utf-8",
    });
    res.end(JSON.stringify(data));
};

export async function parseBody(req) {
    let raw = "";
    for await (const chunk of req) {
        raw += chunk;
    }
    try {
        const body = JSON.parse(raw);
        if (body === null || typeof body !== "object" || Array.isArray(body)) {
            return null;
        }
        return body;
    } catch {
        return null;
    }
}