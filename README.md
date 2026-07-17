# Dummy API

A minimal zero-dependency Node.js API that serves pre-generated JSON files from
the `responses/` folder. Useful for testing clients against payloads of varying
size, nesting depth, and field count.

## Run

```bash
node server.js
```

Server starts at http://localhost:3000. Use a different port with
`PORT=8080 node server.js`.

## Endpoints

Each endpoint takes a path param that replaces `X` in the corresponding file
template. A missing file returns `404` with a JSON error.

### `GET /size/:x`

Returns `responses/size-XMB.json` — a payload of roughly `x` megabytes.

Available: `0`, `1`, `2_999`, `3`, `5`, `10`

```bash
curl http://localhost:3000/size/1
```

### `GET /nested/:x`

Returns `responses/nested-X-deep.json` — a payload nested `x` levels deep.

Available: `50`, `100`, `150`, `250`, `500`

```bash
curl http://localhost:3000/nested/50
```

### `GET /shallow/:x`

Returns `responses/shallow-X-fields.json` — a flat payload with `x` fields.

Available: `1000`, `5000`, `10000`, `15000`, `25000`, `50000`

### `GET /malformed`

Returns `responses/malformed.json` — an invalid JSON payload.

```bash
curl http://localhost:3000/shallow/1000
```

## Adding responses

Drop a matching JSON file into `responses/` following the naming pattern above
(`size-XMB.json`, `nested-X-deep.json`, `shallow-X-fields.json`) and it becomes
available immediately — no server restart needed.
