import socket from "./socket/socket.js";
const createBtn =  document.getElementById("createBtn")

socket.on("rooms",(rooms)=>{
    console.log(rooms)
    document.getElementById("rooms").innerHTML =""
    rooms.forEach(element => {
        document.getElementById("rooms").innerHTML +=`<h1>${element}</h1>`
    });
    
})
 
socket.emit("filterListes")
socket.on("listRooms",(data)=>{
    console.log("oui",data)
        document.getElementById("rooms").innerHTML =""
         data.forEach(element => {
        document.getElementById("rooms").innerHTML +=`<h1>${element}</h1>`
    });


})
createBtn.onclick = () => {
  
           
             
        

          window.location.href = "http://localhost:3000/createRoom";
};

 