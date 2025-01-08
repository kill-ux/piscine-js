import { readdir } from "fs/promises";

try {
  let path = process.argv[2] || ".";
  let files = await readdir(path);
  files.sort().map((file, index) => {
    const Name = file.split("_");
    console.log(`${index + 1}. ${Name[1].split(".")[0]} ${Name[0].split(".")[0]}`);
  });
} catch (error) {
  console.log(error.message);
}
