import { readdir, readFile, writeFile } from "fs/promises";

try {
  let path = process.argv[2] || ".";
  let files = await readdir(path);
  let res = files
    .filter(async (file) => {
      const data = await readFile(file, { encoding: "utf-8" });
      const answer = JSON.parse(data).answer.toLowerCase();
      return answer == "yes";
    })
    .map((file) => {
      const Name = file.split("_");
      return `${Name[1] ? Name[1].split(".")[0] : ""} ${
        Name[0] ? Name[0].split(".")[0] : ""
      }`;
    });
  let data;
  res.sort().forEach((value, index) => {
    data += `${index + 1}. ${value}\n`;
  });
  writeFile("vip.txt", data);
} catch (error) {
  console.log(error.message);
}
