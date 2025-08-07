import {EventEmitter} from "node:events";

const emitter = new EventEmitter();

emitter.addListener("hello", (name) => console.info(`Hello ${name}`));
emitter.addListener('hello', (name) => console.info(`Hai ${name}`));

emitter.emit("hello", "Dony");