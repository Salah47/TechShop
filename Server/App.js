
const express = require("express");
const bodyparser = require('body-parser');
const user = require ("./routers/user");
const Iterms = require('./routers/Iterms');
const connectDB = require('./connected')

const app = express();
app.use(bodyparser.json())

app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader(
      'Access-Control-Allow-Headers',
      'Origin, X-Requested-With, Content-Type, Accept, Authorization'
    );
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PATCH, DELETE');
  
    next();
  });
connectDB()
app.use('/api/iterms',Iterms)
app.use('/api/user',user)
const PORT = process.env.PORT || 4000;

app.listen(PORT, ()=>{
    console.log("connected to server")
});