
import socket from "./socket/socket.js";

const createBtn = document.getElementById("createBtn");
const roomsContainer = document.getElementById("rooms");

// Render rooms
function renderRooms(rooms) {
    roomsContainer.innerHTML = "";

    rooms.forEach(element => {
        const roomName = String(element);

        const room = document.createElement("a");
        room.href = `/static/chat.html?roomid=${encodeURIComponent(roomName)}`;

        room.style.cssText = `
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: #2b2d31;
            color: #f2f3f5;
            padding: 16px 20px;
            margin-bottom: 10px;
            border-radius: 10px;
            text-decoration: none;
            font-family: Arial, sans-serif;
            font-size: 15px;
            font-weight: 600;
            border: 1px solid #383a40;
            transition: 0.2s ease;
        `;

        room.innerHTML = `
            <span>
                <span style="color:#949ba4; margin-right:10px;">#</span>
                ${escapeHTML(roomName)}
            </span>
            <span style="color:#949ba4; font-size:13px;">
                Join →
            </span>
        `;

        room.addEventListener("mouseenter", () => {
            room.style.background = "#35373c";
            room.style.borderColor = "#5865f2";
        });

        room.addEventListener("mouseleave", () => {
            room.style.background = "#2b2d31";
            room.style.borderColor = "#383a40";
        });

        roomsContainer.appendChild(room);
    });
}

// Prevent HTML injection in room names
function escapeHTML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

// Receive all rooms
socket.on("rooms", (rooms) => {
    console.log(rooms);
    renderRooms(rooms);
});

// Receive filtered rooms
socket.on("listRooms", (data) => {
    console.log("oui", data);
    renderRooms(data);
});

// Request rooms
socket.emit("filterListes");

// Create room
createBtn.onclick = () => {
    window.location.href = "/createRoom";
};
