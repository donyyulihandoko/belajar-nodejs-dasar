import timers from "timers/promises";

// console.info(new Date());
// const name = await timers.setTimeout(1000, "Eko");
// console.info(new Date());
// console.info(name);


for await (const startTime of timers.setInterval(2000, new Date())){
    console.info(new Date());
}