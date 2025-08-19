


console.log("Starting the customer microservice with node.js");


    
const fs = require('fs');
fs.writeFile("output.txt","Writing to a file", (err) =>{
    if(err){
        console.log("Error writing to a file:",err)
    }
    else console.log('File written successfully');
})