// import { readdir, readFile } from "fs/promises";
// import { createServer } from "http";
// import path from "path";

// const server = createServer(async (req, res) => {
//   let guests;
//   try {
//     guests = await readdir("guests");
//     guests = guests.map((file) => file.toLowerCase());
//   } catch (error) {
//     console.error("Failed to read guests directory:", error.message);
//     res.writeHead(500, { "content-type": "application/json" });
//     res.end(JSON.stringify({ error: "server failed" }));
//     return;
//   }

//   const nemFile = req.url.slice(1).toLowerCase();
//   if (!guests.includes(nemFile + ".json")) {
//     res.writeHead(404, { "content-type": "application/json" });
//     res.end(JSON.stringify({ error: "guest not found" }));
//     return;
//   }
//   const nameFile = req.url.slice(1);
//   try {
//     const data = await readFile(
//       path.join("guests", nameFile + ".json"),
//       "utf-8"
//     );
//     res.writeHead(200, { "content-type": "application/json" });
//     res.end(data);
//   } catch (error) {
//     res.writeHead(500, { "content-type": "application/json" });
//     res.end(JSON.stringify({ error: "server failed" }));
//   }
// });

// console.log("http://localhost:5000/");
// server.listen("5000");



////////////////////////


import { readdir, readFile } from "fs/promises";
import { createServer } from "http";
import path from "path";

const GUESTS_DIR = "guests"; // Directory containing guest JSON files
const PORT = 5000;

const server = createServer(async (req, res) => {
  const guestName = req.url.slice(1); // Extract guest name from URL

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

