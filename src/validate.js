const FIELDS = ["title", "city", "date", "capacity"];

function isRealDate(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
    const date = new Date(`${value}T00:00:00Z`);
    return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

function isNonEmptyString(value) {
    return typeof value === "string" && value.trim() !== "";
}

export function validateEvent(body, partial = false) {
    const errors = [];

    for (const field of ["title", "city"]) {
        if (body[field] === undefined) {
            if (!partial) errors.push(`${field} is required`);
        } else if (!isNonEmptyString(body[field])) {
            errors.push(`${field} must be a non-empty string`);
        }
    }

    if (body.date === undefined) {
        if (!partial) errors.push("date is required");
    } else if (!isRealDate(body.date)) {
        errors.push("date must be a real date in YYYY-MM-DD format");
    }

    if (body.capacity !== undefined &&
        (!Number.isInteger(body.capacity) || body.capacity <= 0)) {
        errors.push("capacity must be an integer greater than 0");
    }

    return errors;
}

export function pickFields(body) {
    const result = {};
    for (const field of FIELDS) {
        if (body[field] !== undefined) result[field] = body[field];
    }
    return result;
}