export const MessageStructe = (myid,message,id,time)=>{
    return `
     <div class="content-message">
            <h3>${myid==id ? "you":id}</h3>
            <h2>${message}</h2>
            <p>${time}</p>
        </div>
    
    `
    
}

