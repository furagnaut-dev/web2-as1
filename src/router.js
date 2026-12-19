import * as handlers from "./handlers.js"
import { sendJson } from "./utils.js";

const routes = [
    { method: "GET", path: "/", handler: handlers.getApiInfo },
    { method: "GET", path: "/api/events", handler: handlers.listRecords },
    { method: "GET", path: "/api/events/:id", handler: handlers.getRecord },
    { method: "POST", path: "/api/events", handler: handlers.createRecord },
    { method: "PUT", path: "/api/events/:id", handler: handlers.replaceRecord },
    { method: "PATCH", path: "/api/events/:id", handler: handlers.updateRecord },
    { method: "DELETE", path: "/api/events/:id", handler: handlers.deleteRecord },
];

function matchPath(pattern, pathname) {
    const patternBlocks = pattern.split('/').filter(Boolean);
    const pathnameBlocks = pathname.split('/').filter(Boolean);
    if (patternBlocks.length != pathnameBlocks.length) {
        return null;
    }
    const params = {};

    for (let i = 0; i < patternBlocks.length; i++) {
        const patternBlock = patternBlocks[i];
        const pathnameBlock = pathnameBlocks[i];
        if (patternBlock.startsWith(":")) {
            const param = patternBlock.slice(1);
            params[param] = pathnameBlock;
        } else if (patternBlock !== pathnameBlock) {
            return null;
        }
    }
    return params;
}

export async function route(req, res) {
    const url = new URL(req.url, "http://localhost")
    const methods = []
    for (const entry of routes) {
        const params = matchPath(entry.path, url.pathname)
        if (params === null) {
            continue
        }
        methods.push(entry.method)
        if (entry.method === req.method) {
            await entry.handler(req, res, params, url.searchParams)
            return
       }   
    }
        if (methods.length > 0) {sendJson(res, 405, { error: { status: 405, message: "Method Not Allowed" } },{ Allow: methods.join(", ") });
        return;
    }

    sendJson(res, 404, { error: { status: 404, message: "Not Found" } });
}