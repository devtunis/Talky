import express from "express"
import http from "http"
import { Server } from "socket.io";
import crypto from "crypto"
const app = express()
app.use(express.json())
app.use("/static",express.static('public'));


const httpServer =    http.createServer(app)

const io = new Server(httpServer, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"],
    
    
  },
  pingTimeout:5000,
  pingInterval:3000 
  
});

const lastMessageRoom = new Map()

io.on('connection', (socket) => {
    console.log(socket.id,"connected")
 


   socket.on("joinSession",(roomName)=>{

        socket.join(`room:::${roomName}`);
 
        if(!lastMessageRoom.has(`room:::${roomName}` )){
          lastMessageRoom.set(`room:::${roomName}` , [])
        }
     
        const clients = io.sockets.adapter.rooms.get(`room:::${roomName}`);
    
   
        io.to(`room:::${roomName}`).emit(`event:${roomName}`,{
            type :"Welcome",
            message : `Hi welcome to room:::${roomName}`,
            users : [...clients],
            lastMessage :   lastMessageRoom.get(`room:::${roomName}`)
        });
        

        io.to(socket.id).emit(`getLastMessage`,{
            type :"lastMessages",
            lastMessage :   lastMessageRoom.get(`room:::${roomName}`)
        });


   })

   
 
  
  
    socket.on("bordcast-room",(data)=>{
          if(lastMessageRoom.has(`room:::${data.roomName}`)){
             lastMessageRoom.get(`room:::${data.roomName}`).push(data)
     
          }
       
         
          io.to(`room:::${data.roomName}`).emit(`event:${data.roomName}`,{
            type:"message",
            message: data
        });
  })
  
 
 
  socket.on('disconnect', () => {
    
    console.log('A user disconnected');
  });
});
 



app.get("/chat",(req,res)=>{
   
    res.status(200).json({
        message : [1,2,3]
    })
})

  

app.get("/createRoom", (req, res) => {
    const roomId = crypto.randomBytes(10).toString("hex");

    // Create your room here
    console.log("Room created:", roomId);

    res.redirect(`/static/chat.html?roomid=${roomId}`);
});


httpServer.listen(3000,()=>console.log("server working"))