import { MessageStructe } from "./messageComponent.js";
import socket from "./socket/socket.js";
 
 
let canIscrolle = true 

let leaving = false;
  const params = new URLSearchParams(window.location.search);
  const roomid = params.get("roomid");
history.pushState({ session: true }, "", location.href);

window.addEventListener("popstate", () => {
    if (leaving) return;

    leaving = true;

    console.log("Back detected");

    socket.emit("leaveSession" ,roomid);

    window.location.replace("http://localhost:3000/static/index.html");
});

window.addEventListener("DOMContentLoaded",()=>{
  //create room 





  let audio = new Audio('./audio/pop3.mp3');
  audio.play();


  


  
  document.getElementById("box-chat").onmouseenter = ()=>{
   
    canIscrolle = false
  }
  document.getElementById("box-chat").onmouseleave = ()=>{
 
    canIscrolle = true 
  //    const removeitemx = boxChat.querySelector(".notifcation");

  //           if (removeitemx) {
  //               removeitemx.removeChild(removeitemx);
  //           }
  // }
  }


 
  const params = new URLSearchParams(window.location.search);
  const roomid = params.get("roomid");
  socket.emit("joinSession",roomid)
 
 






  const myid =  Math.floor(Math.random()*100000)
  document.getElementById("myid").innerHTML = "<br/>my id "+String(myid)
  let roomName = `room:::${roomid}`

  const Message = document.getElementById("SendMessage")
  const InMessage = document.getElementById("Inmessage")
  const goToBottom = document.getElementById("box-chat");

  Message.onclick = ()=>{
      const valueMessage = InMessage.value 
      if(valueMessage.length==0)return
      const newData = new Date()
      const format = `${newData.getHours()}-${newData.getMinutes()}`
      
      emit(socket,"bordcast-room",{
          valueMessage ,
          id : myid ,
          roomName : roomid,
          time : format
      })

      // setInterval(() => {

      //      emit(socket,"bordcast-room",{
      //     valueMessage ,
      //     id : myid ,
      //     roomName : roomid,
      //     time : format
      // })
 
      // }, 1000);
 
      document.getElementById("Inmessage").value = ""

          
    
  }
  
  socket.on("getLastMessage",(data)=>{
    console.log(data)
    data.lastMessage.forEach(el =>{
        document.getElementById("box-chat").innerHTML+=MessageStructe(myid,el.valueMessage,el.id,`${el.time} pm`)
          scrolldawn()

    })
  })
  socket.on(`event:${roomid}`, (data) => {
      if(data.type=="LeftRoom"){
         

        const audio = new Audio("./audio/closeMeeting.mp3")
        audio.play()
        
        document.getElementById("pop-hangout").innerHTML = `

            <div class="hangout-card">
        <div class="hangout-header">
            <div class="mac-dots">
                <span></span>
                <span></span>
                <span></span>
            </div>
            <span class="window-title">Hangout</span>
        </div>

        <div class="hangout-content">
            <div class="hangout-icon">🔒</div>

            <h2>Room Closed</h2>

            <p class="hangout-message">
                This room has been closed by its owner.
            </p>

            <p class="hangout-submessage">
                You can no longer send or receive messages in this room.
            </p>

            
        </div>
    </div>
    
        
        `

        setTimeout(() => {
                 location.href = "http://localhost:3000/static/index.html"
        }, 1000);
  
      }
      if(data.type=="Welcome")
      {

            console.log(data)
            document.getElementById("connectedPeople").innerHTML = ""
            document.getElementById("roomid").innerHTML = `<br/>  roomId : ${roomid}`
            document.getElementById("usersNumber").innerHTML = data.users.length

            data.users.forEach(element => {
            
              document.getElementById("connectedPeople").innerHTML+=`<h1>${element}</h1>`
              
          });
      
      }

      if(data.type=="message"){
          console.log(data.message)

          if(data.message.id !=myid){
              let audio = new Audio('./audio/pop5.mp3');
              audio.play();
              console.log(" i do the sound")
          }
    
                    
          const newData = new Date()
        
          const format = `${newData.getHours()}-${newData.getMinutes()}`
          
          document.getElementById("box-chat").innerHTML+=MessageStructe(myid,data.message.valueMessage,data.message.id,`${format} pm`)
          scrolldawn()
         const boxChat = document.getElementById("boxAlert");
  
         if (!canIscrolle) {
            // Create notification
              const removeitemx = boxChat.querySelector(".notifcation");

            if (removeitemx) {
                boxChat.removeChild(notification);
            }


            const notification = document.createElement("div");
            notification.classList.add("notifcation");

            // Create image
            const img = document.createElement("img");
            img.src = "./img/person.png";

            // Append image to notification
            notification.appendChild(img);

            // Append notification to box-chat
            boxChat.appendChild(notification);

        } else {
            // Delete notification if it exists
            const notification = boxChat.querySelector(".notifcation");

            if (notification) {
                boxChat.removeChild(notification);
            }
        }


      
          

              
        
      }
  
  });  

  function scrolldawn(){

    if(!canIscrolle)return
    if(canIscrolle){
          goToBottom.scrollTo({
                top: goToBottom.scrollHeight,
                behavior: "smooth"
            });
    }
      

  }
 

 

function emit(socket,event,message){
    socket.emit(event,message)
    
}

window.addEventListener("keydown",(e)=>{
 
  if(e.key =="Enter"){
         const valueMessage = InMessage.value 
         if(valueMessage.length==0)  return
           
            const newData = new Date()
      
        const format = `${newData.getHours()}-${newData.getMinutes()}`
   
        emit(socket,"bordcast-room",{
            valueMessage ,
            id : myid,
            roomName : roomid,
            time :format
        })
 
  
    document.getElementById("Inmessage").value = ""
  }
})
 




 
document.getElementById("share").onclick = async () => {
  const url = window.location.href;
 
  try {
    await navigator.clipboard.writeText(url);
    console.log("URL copied:", url);
  } catch (err) {
    console.error("Failed to copy URL:", err);
  }
};

})

