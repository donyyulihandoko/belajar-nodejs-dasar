import fs from 'node:fs';

const writer = fs.createWriteStream("coba.log")

writer.write("Dony\n");
writer.write("Yuli\n");
writer.write("Handoko");
writer.end();

const reader = fs.createReadStream("coba.log");
reader.addListener("data", (data) => console.info(data.toString()));

