const http = require("http");
http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end("Hello from the Node.js container!\n");
}).listen(3000, "0.0.0.0", () => console.log("Node app on port 3000"));
