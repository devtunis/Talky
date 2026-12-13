import express from "express"
import http from "http"
import { Server } from "socket.io";
import crypto from "crypto"
const app = express()
app.use(express.json())
app.use("/static",express.static('public'));
let allrooms = [] 

const httpServer =    http.createServer(app)

const io = new Server(httpServer, {
  cors: {
    origin: "*", 
    methods: ["GET", "POST"],
    
    
  },
  pingTimeout:3000,
  pingInterval:5000 
  
});

const lastMessageRoom = new Map()
const TrackOwner = new Map()
const idTracker = new Map()
io.on('connection', (socket) => {
    

      io.emit("rooms",allrooms)


      socket.on("joinSession",(roomName)=>{
        console.log("i enter here again")

            socket.join(`room:::${roomName}`);
           
            if(!TrackOwner.has(socket.id)){
              TrackOwner.set(socket.id ,roomName)
              
             
            }

            if(!idTracker.has(roomName))
            {

               idTracker.set(roomName  ,socket.id)
              


            }
            
    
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

        console.log(TrackOwner,idTracker)
      }) 
 
      socket.on("leaveSession",(roomIdLeft)=>{
         if(idTracker.has(roomIdLeft)){
          if(idTracker.get(roomIdLeft) == socket.id){
            // delte the connection from the socket and make all pople out of this room
            const clients =   io.sockets.adapter.rooms.get(`room:::${roomIdLeft}`);



            console.log(clients ,"this people connteced here ?? i think log out all people")
           
             socket.to(`room:::${roomIdLeft}`).emit(`event:${roomIdLeft}`,{
              type:"LeftRoom",
              message: "hello"
          });
            allrooms = allrooms.filter(item=>item!=TrackOwner.get(socket.id))
     

          }
      
        }
      })
    
        
      socket.on("filterListes",()=>{
          io.emit("listRooms",allrooms.filter(item=>item!=TrackOwner.get(socket.id)))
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
  
 
 
 //LgcuvNrDLybM-yIVAAAE
  socket.on('disconnect', () => {
    
    console.log(socket.id,' user disconnected');

    const getRoomSocketHeFllow = TrackOwner.get(socket.id)
    console.log("you follow the room",getRoomSocketHeFllow)

        //  socket.to(`room:::${TrackOwner.get(socket.id)}`).emit(`event:${TrackOwner.get(socket.id)}`,{
        //       type:"LeftRoom",
        //       message: "hello"
        //   });
        //     allrooms = allrooms.filter(item=>item!=TrackOwner.get(socket.id))
        //        io.in(`room:::${TrackOwner.get(socket.id)}`).socketsLeave(`room:::${TrackOwner.get(socket.id)}`);





    TrackOwner.delete(socket.id)

    if(socket.id == idTracker.get(getRoomSocketHeFllow)){
      idTracker.delete(getRoomSocketHeFllow)





    }


   
   
    
    
    
  

    

     
           
            



    // if(TrackOwner.has(socket.id)){
         
    //      console.log(io.sockets.adapter.rooms,"this all rooms")

    //          socket.to(`room:::${TrackOwner.get(socket.id)}`).emit(`event:${TrackOwner.get(socket.id)}`,{
    //           type:"LeftRoom",
    //           message: "hello"
    //       });
    //         allrooms = allrooms.filter(item=>item!=TrackOwner.get(socket.id))
    //           io.in(`room:::${TrackOwner.get(socket.id)}`).socketsLeave(`room:::${TrackOwner.get(socket.id)}`);



            
    //    if(!idTracker.has(TrackOwner.has(socket.id)))
    //         {

              
    //            idTracker.delete(TrackOwner.get(socket.id))
              


    //         }


    //   console.log("this socket id owner left the chat with room ",socket.id,TrackOwner.get(socket.id))
    //     if(TrackOwner.has(socket.id)){
    //            TrackOwner.delete(socket.id)
    //            console.log("we delte you and need new id to connect wiht it ")
             
    //         }

    // }
  });
});
 



app.get("/chat",(req,res)=>{
   
    res.status(200).json({
        message : [1,2,3]
    })
})

  

app.get("/createRoom", (req, res) => {
    const roomId = crypto.randomBytes(10).toString("hex");
    allrooms.push(roomId)
    res.redirect(`/static/chat.html?roomid=${roomId}`);
});


httpServer.listen(3000,()=>console.log("server working 3000"))