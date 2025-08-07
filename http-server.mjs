import http from "http";

const server = http.createServer(function(request, response){
    console.info(request.method);
    console.info(request.url);

    if(request.url === "/eko"){
        response.write("Hallo HTTP Eko");
    }else{
        response.write("Hallo Http Request")
    }
     response.end();
})

server.listen(3000);