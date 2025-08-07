import http from "http";

const server = http.createServer((request, response) => {
    if(request.method === "POST"){
       request.addListener("data", (data) => {
         response.setHeader("Content-Type", "application.json");
         response.write(data);
         response.end();
       })
    }else{
        if(request.url === "/eko"){
            response.write("Hallo HTTP Eko");
        }else{
            response.write("Hallo Http Request")
        }
        response.end();
    }
})

server.listen(3000);