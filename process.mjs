import process from "node:process";

process.addListener("exit", (code) => console.info(`Node exit with Code : ${code}`));

console.info(process.version);
console.table(process.argv);
