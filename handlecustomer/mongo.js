
const express = require('express');
const {ObjectId} = require('mongodb');
const PORT=3002
const { connectToDb, getDB} = require('./db')
const app=express();
app.use(express.json());

//db connection
let db
connectToDb((err) =>{
   if(!err){
    app.listen(PORT, ()=>{
    console.log('Listening on port ' + PORT);
})
 db = getDB()
   }
})


//routes

app.get('/users', async (req,res)=>{
let users = []
    db.collection('users')
    .find() //cursor
    .sort({username:1})
    .forEach(user => users.push(user))
    .then(() =>{
        res.status(200).json(users)
    })
    .catch(() =>{
        res.status(500).json({error: 'Could not fetch the users'})})
})

app.get('/users/:username',(req,res) =>{

    db.collection('users')
    .findOne({username: req.params.username})
    .then(doc =>{
        res.status(200).json(doc)
    })
    .catch(() =>{
        res.status(500).json({error: 'Could not fetch the user'})
    })  
});

app.get('/users/by-firstname/:firstname',(req,res) =>{
    console.log(req.params.firstname)
    db.collection('users')
    .findOne({firstname:req.params.firstname})
    .then(doc =>{
        res.status(200).json(doc)
    })
    .catch(() =>{
        res.status(500).json({error: 'Could not fetch the user'})
    })
});

app.get('/users/by-id/:id',(req,res) =>{

    if(ObjectId.isValid(req.params.id)){

        db.collection('users')
    .findOne({_id: ObjectId(req.params.id)})
    .then(doc =>{
        res.status(200).json(doc)
    })
    .catch(() =>{
        res.status(500).json({error: 'Could not fetch the user'})
    })  

    }else{
        res.status(400).json({error: 'Invalid Id Format'})
    }
    
});

app.post('/users', (req, res) => {
  const user = req.body;

  db.collection('users')
    .insertOne(user)
    .then(result => {
      res.status(201).json(result);
    })
    .catch(() => {
      res.status(500).json({ error: 'Could Not Create The User' });
    })
})

app.delete('/users/:id', (req, res) => {
  const id = req.params.id;

  if (!ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid ID format' });
  }

  db.collection('users')
    .deleteOne({ _id: new ObjectId(id) })
    .then(result => {
      if (result.deletedCount === 0) {
        return res.status(404).json({ error: 'User not found' });
      }
      res.status(200).json({ message: 'User deleted successfully' });
    })
    .catch(err => {
      console.error('Delete error:', err);
      res.status(500).json({ error: 'Could not delete the user' });
    });
});