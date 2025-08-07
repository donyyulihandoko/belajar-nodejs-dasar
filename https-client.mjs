import https from "https";

const endpoint = "https://api.webhookinbox.com/i/aESWPiYC/in/";

const request = https.request(endpoint, {
    method: "POST",
    headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
        
    }
},  function(response){
    response.addListener("data", function(data){
        console.info(`Received Data : ${data.toString()} `);
    })
})

const body = JSON.stringify({
    firstName: "Dony",
    lastName: "Handoko"
})

request.write(body);
request.end();