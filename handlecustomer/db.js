const { MongoClient } = require('mongodb');

let dbConnection

module.exports ={

    connectToDb:(cb) =>{
        MongoClient.connect('mongodb://localhost:27017/hungrypandausers')
        .then((client)=>{
            dbConnection= client.db()
            return cb(null)
        })
        .catch(err=>{
            console.log(err);
            return cb(err)
        })
    },
    getDB:() => dbConnection
}