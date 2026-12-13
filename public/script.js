import { MessageStructe } from "./messageComponent.js";

const socket  = io()
 
let canIscrolle = true 
window.addEventListener("DOMContentLoaded",()=>{
  //create room 
  let audio = new Audio('./audio/pop3.mp3');
  audio.play();


  


  
  document.getElementById("box-chat").onmouseenter = ()=>{
    console.log("he working dont woryy")
    canIscrolle = false
  }
  document.getElementById("box-chat").onmouseleave = ()=>{
    console.log("mouse live")
    canIscrolle = true 
     const removeitemx = boxChat.querySelector(".notifcation");

            if (removeitemx) {
                removeitemx.removeChild(removeitemx);
            }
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

