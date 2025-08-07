import util from "util";


const name = "Dony";

console.info(`Nama: ${name}`);
console.info(util.format("Nama: %s", name));

const person = {
    firstName: "Dony",
    lastName: "Handoko"
}

console.info(`Person: ${JSON.stringify(person)}`);
console.info("Person: %j", person);
