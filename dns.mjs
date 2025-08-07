import dns from "node:dns/promises";

const addres = await dns.lookup("www.google.com");

console.info(addres);