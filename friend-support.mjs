import { readdir, readFile } from "fs/promises";
import { createServer } from "http";
import path from "path";
let guests;
try {
  guests = await readdir("guests");
  guests = guests.map((file) => file.toLowerCase())
} catch (error) {
  console.log(error.message);
}

const server = createServer(async (req, res) => {
  const nemFile = req.url.slice(1).toLowerCase();
  if (guests == undefined) {
    res.writeHead(500, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "server failed" }));
    return;
  }
  console.log(!guests.includes(nemFile + ".json"));
  if (!guests.includes(nemFile + ".json")) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "guest not found" }));
    return;
  }
  const nameFile = req.url.slice(1);
  try {
    const data = await readFile(
      path.join("guests", nameFile + ".json"),
      "utf-8"
    );
    res.writeHead(200, { "content-type": "application/json" });
    res.end(data);
  } catch (error) {
    res.writeHead(500, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "server failed" }));
  }
});

console.log("http://localhost:5000/");
server.listen("5000");
