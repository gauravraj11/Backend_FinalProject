const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db.js')
const userRouter = require('./routes/userRoute.js')
dotenv.config();

const server = express();
let port = process.env.PORT;

// Database Connection
connectDB();

//built in middleware
// middlewares built-in
server.use(express.json())
// api endpoints
server.use("/api/user", userRouter)
//server.use("/api/cart", cartRouter)

server.get('/',(req,res)=>{
    res.send("welcome to env")

})


server.listen(port, ()=>{
    console.log(`Server running at ${port}`);
    
});


//application middleware
// server.use('/', (req,res,next)=>{

//     if(1){
//             console.log("kindly signup");
//             res.send("kindly signup kijiye")
            
//     }else{
//         next();
//     }

// })