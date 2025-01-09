import { readdir, readFile } from "fs/promises";
import { createServer } from "http";
import path from "path";

const GUESTS_DIR = "guests"; // Directory containing guest JSON files
const PORT = 5000;

const server = createServer(async (req, res) => {
  if (req.method !== "GET") {
    res.writeHead(405, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "method not allowed" }));
    return;
  }

  const guestName = req.url.slice(1); // Extract guest name from URL
  if (!guestName) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "bad request" }));
    return;
  }

  try {
    const guestFiles = await readdir(GUESTS_DIR); // Read all guest files
    const matchingFile = guestFiles.find(
      (file) => file.toLowerCase() === `${guestName.toLowerCase()}.json`
    );

    if (!matchingFile) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "guest not found" }));
      return;
    }

    const filePath = path.join(GUESTS_DIR, matchingFile);
    const data = await readFile(filePath, "utf-8"); // Read the matching file
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(data);
  } catch (error) {
    console.error("Server error:", error.message);
    res.writeHead(500, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "server failed" }));
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}/`);
});
