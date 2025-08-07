import net from 'net';

const client = net.createConnection({
    port: 3000,
    host: "localhost"
})

client.on("data", function(data){
    console.info(`Received Data From Server : ${data.toString()}`);
})

setInterval(() => client.write(`Eko\r\n`), 3000 );