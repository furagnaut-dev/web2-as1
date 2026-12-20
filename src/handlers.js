import { readAll, writeAll } from "./storage.js";
import { parseBody, sendJson } from "./utils.js";
import { randomUUID } from "node:crypto";
import { pickFields, validateEvent } from "./validate.js";
import { write } from "node:fs";

const info = {
    name: "Muratov Anuar",
    group: "SE-2534",
    variant: 5,
    resource: "events",
    endpoint: [
        {method: "GET", path: "/"},
        {method: "GET", path: "/api/events"},
        {method: "GET", path: "/api/events/:id"},
        {method: "POST", path: "/api/events"},
        {method: "PUT", path: "/api/events/:id"},
        {method: "PATCH", path: "/api/events/:id"},
        {method: "DELETE", path: "/api/events/:id"},
    ]
}

function notFound(res) {
    sendJson(res, 404, { error: { status: 404, message: "Event not found" } });
}

export async function getApiInfo(req, res, params, query) {
    sendJson(res, 200, {data: info})
}
export async function listRecords(req, res, params, query) {
    const records = await readAll()
    const city = query.get("city")
    let result = records
    if (city) {
        result = records.filter((value) => value.city.toLowerCase() === city.toLowerCase());
    }
    sendJson(res, 200, {data: result})
}
export async function getRecord(req, res, params, query) {
    const records = await readAll()
    const record = records.find((value) => value.id === params.id)
    if (!record) return notFound(res);
    sendJson(200, res, record)
}
export async function createRecord(req, res, params, query) {
    const body = await parseBody(req);
    if (body === null) {
        sendJson(res, 400, { error: { status: 400, message: "Invalid JSON"}})
        return
    }
    const err = validateEvent(body)
    if (err.length > 0) {
        sendJson(res, 400, {error: {status:400, message:"Validation Failed", err: err}})
        return
    }
    const now = new Date().toISOString()
    const event = {id: randomUUID(), ...pickFields(body), createdAt:now, updatedAt:now}
    const records = await readAll()
    records.push(event)
    await writeAll(records)
    sendJson(res, 201, {data: event}, { Location: `api/events/${event.id}`})
}
export async function replaceRecord(req, res, params, query) {}
export async function updateField(req, res, params, query) {}
export async function deleteRecord(req, res, params, query) {}