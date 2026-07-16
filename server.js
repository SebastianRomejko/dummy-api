const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const JSON_FILE_SIZE_TEMPLATE = "responses/size-XMB.json";
const JSON_FILE_NESTED_TEMPLATE = "responses/nested-X-deep.json";
const JSON_FILE_SHALLOW_TEMPLATE = "responses/shallow-X-fields.json";

const ROUTES = {
  size: JSON_FILE_SIZE_TEMPLATE,
  nested: JSON_FILE_NESTED_TEMPLATE,
  shallow: JSON_FILE_SHALLOW_TEMPLATE,
};

const server = http.createServer((req, res) => {
  const match = req.url.match(/^\/([^/?#]+)\/([^/?#]+)$/);

  if (req.method === "GET" && match && ROUTES[match[1]]) {
    const param = decodeURIComponent(match[2]);
    const fileName = ROUTES[match[1]].replace("X", param);
    const filePath = path.join(__dirname, fileName);

    fs.readFile(filePath, "utf8", (err, data) => {
      if (err) {
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: `Could not read ${fileName}` }));
        return;
      }
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(data);
    });
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found. Try GET /size/:x, /nested/:x or /shallow/:x" }));
  }
});

server.listen(PORT, () => {
  console.log(`Dummy API running at http://localhost:${PORT}`);
  console.log("  GET /size/:x     -> responses/size-XMB.json");
  console.log("  GET /nested/:x   -> responses/nested-X-deep.json");
  console.log("  GET /shallow/:x  -> responses/shallow-X-fields.json");
});
