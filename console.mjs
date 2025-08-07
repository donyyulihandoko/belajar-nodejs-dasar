import { Console } from "console";
import fs from 'fs';

const file = fs.createWriteStream("application.log");

const log = new Console({
    stdout: file,
    stderr: file
})

log.log("hello world");
log.error("Ups");

const person = {
    firstName: "Dony",
    lastName: "Handoko"
}

log.table(person);