import { URL } from "url";

const url = new URL("https://www.programmerzamannow/belajar?kelas=nodejs");


console.info(url.href);
console.info(url.protocol);
console.info(url.toString());
console.info(url.searchParams);