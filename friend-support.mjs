import { readdir, readFile } from "fs/promises";
import { createServer } from "http";
import path from "path";

const server = createServer(async (req, res) => {
  let guests;
  let nameFile = req.url.slice(1);
  try {
    guests = await readdir("guests");
  } catch (error) {
    console.error("Failed to read guests directory:", error.message);
    res.writeHead(500, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "server failed" }));
    return;
  }

  const exactName = guests.find(
    (file) => file.toLowerCase() === `${nameFile.toLowerCase()}.json`
  );
  if (!exactName) {
    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "guest not found" }));
    return;
  }

  try {
    const filePath = path.join("guests", exactName);
    const data = await readFile(filePath, "utf-8");
    res.writeHead(200, { "content-type": "application/json" });
    res.end(data);
  } catch (error) {
    res.writeHead(500, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "server failed" }));
  }
});

console.log("http://localhost:5000/");
server.listen(5000);
