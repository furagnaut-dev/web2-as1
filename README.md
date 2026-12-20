# Assignment 1 – Events API (pure Node.js)

- **Name:** Muratov Anuar
- **Group:** SE-2534
- **Last digit of student ID:** 5
- **Variant:** 5 – Events (`/api/events`), filter by `city`

## Install and run
```
npm install
npm start      # runs on PORT or 3000
npm run dev    # restarts on file changes
```

## Endpoints
| Method | Path | Description | Example |
|---|---|---|---|
| GET | `/` | API info | `curl http://localhost:3000/` |
| GET | `/api/events` | List events, optional `?city=` | `curl "http://localhost:3000/api/events?city=Astana"` |
| GET | `/api/events/:id` | Get one event | `curl http://localhost:3000/api/events/<id>` |
| POST | `/api/events` | Create an event | `curl -X POST http://localhost:3000/api/events -H "Content-Type: application/json" -d '{"title":"Meetup","city":"Astana","date":"2027-02-15","capacity":50}'` |
| PUT | `/api/events/:id` | Replace an event | `curl -X PUT http://localhost:3000/api/events/<id> -H "Content-Type: application/json" -d '{"title":"New","city":"Almaty","date":"2027-03-01"}'` |
| PATCH | `/api/events/:id` | Update some fields | `curl -X PATCH http://localhost:3000/api/events/<id> -H "Content-Type: application/json" -d '{"capacity":99}'` |
| DELETE | `/api/events/:id` | Delete an event | `curl -X DELETE http://localhost:3000/api/events/<id>` |