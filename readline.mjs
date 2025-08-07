import readline from "node:readline";   
import process from "node:process";

const input = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

input.question("Input Your Name: ", (name) => {
    console.info(`Hallo ${name}`);

    input.close();
})
