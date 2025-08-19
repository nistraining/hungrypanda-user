const http = require("http");
const { buffer } = require("stream/consumers");
const url = require("url");
//const express = require('express');
const PORT = 3001;

//const app = express();
//app.listen(PORT);

const handleCustomerRegistration = require("./internaluserregistration");
const handleCustomerEnquiry = require("./enquiry");
const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  if (req.method === "POST" && parsedUrl.pathname === "/api/register") {
    handleCustomerRegistration(req, res);
  }

  if(req.method==='POST' && parsedUrl.pathname==='/api/enquiry'){
    handleCustomerEnquiry(req,res);
  }
});
server.listen(PORT, () => {
  console.log(
    "Hungry Panda Server is running on address http://localhost:" + PORT
  );
});
