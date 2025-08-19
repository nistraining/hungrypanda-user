const handleCustomerRegistration = (req, res) => {
  let body = "";
  req.on("data", (chunk) => {
    console.log("Received chunk:", chunk); //receved data chunk
    body += chunk.toString();
  });
  //end of data event
  req.on("end", () => {
    try {
      const userData = JSON.parse(body);
      console.log("Received registration data:", userData);

      //logic to handle registration can be added here.
      res.writeHead(200, { "content-type": "application/json" });
      res.end(
        JSON.stringify({ message: "Registration successful", user: userData })
      );
    } catch (error) {
      console.error("Error parsing JSON:", error);
      res.writeHead(400, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: "Invalid JSON format" }));
    }
  });
};
module.exports = handleCustomerRegistration;