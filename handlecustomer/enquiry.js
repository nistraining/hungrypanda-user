const handleEnquiry =  (req,res)=>{
    let body ="";
    req.on('data', (chunk)=>{
        console.log('Received chunk data:',chunk);
        body+=chunk.toString();
    });

    //ending the enquiry event
    req.on('end', () =>{

        try{
            const enquiryData = JSON.parse(body);
            console.log('Received enquiry data:',enquiryData);
            res.writeHead(200,{'content-type':'application/json'});
            res.end(JSON.stringify({message: 'Enquiry received successfully',enquiryData}));
        }catch(error){
            console.log('Error parsing JSON:',error);
            res.writeHead(400,{'Content-type':'application/json'});
            res.end(JSON.stringify({error: 'Invalid JSON format'}));
        }

    });
};

module.exports=handleEnquiry