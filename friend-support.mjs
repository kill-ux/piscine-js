
import { readdir, readFile } from "fs/promises";
import { createServer } from "http";
import path from "path";

const GUESTS_DIR = "guests";
const PORT = 5000;

const server = createServer(async (req, res) => {
  const guestName = req.url.slice(1);

  try {
    const guestFiles = await readdir(GUESTS_DIR);
    const matchingFile = guestFiles.find(
      (file) => file.toLowerCase() === `${guestName.toLowerCase()}.json`
    );

    if (!matchingFile) {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "guest not found" }));
      return;
    }

    const filePath = path.join(GUESTS_DIR, matchingFile);
    const data = await readFile(filePath, "utf-8");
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

