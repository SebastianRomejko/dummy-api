const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const JSON_FILE_SIZE_TEMPLATE = "responses/size-XMB.json";
const JSON_FILE_NESTED_TEMPLATE = "responses/nested-X-deep.json";
const JSON_FILE_SHALLOW_TEMPLATE = "responses/shallow-X-fields.json";
const JSON_FILE_MALFORMED_TEMPLATE = "responses/malformed.json";

const ROUTES = {
  size: JSON_FILE_SIZE_TEMPLATE,
  nested: JSON_FILE_NESTED_TEMPLATE,
  shallow: JSON_FILE_SHALLOW_TEMPLATE,
};

function serveFile(res, fileName) {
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
}

const server = http.createServer((req, res) => {
  const paramMatch = req.url.match(/^\/([^/?#]+)\/([^/?#]+)$/);

  if (req.method === "GET" && req.url === "/malformed") {
    serveFile(res, JSON_FILE_MALFORMED_TEMPLATE);
  } else if (req.method === "GET" && paramMatch && ROUTES[paramMatch[1]]) {
    const param = decodeURIComponent(paramMatch[2]);
    serveFile(res, ROUTES[paramMatch[1]].replace("X", param));
  } else {
    res.writeHead(404, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Not found. Try GET /size/:x, /nested/:x, /shallow/:x or /malformed" }));
  }
});

server.listen(PORT, () => {
  console.log(`Dummy API running at http://localhost:${PORT}`);
  console.log("  GET /size/:x     -> responses/size-XMB.json");
  console.log("  GET /nested/:x   -> responses/nested-X-deep.json");
  console.log("  GET /shallow/:x  -> responses/shallow-X-fields.json");
  console.log("  GET /malformed   -> responses/malformed.json");
});
