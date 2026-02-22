
const EventEmitter = require("events");
const events = new EventEmitter();

function sendMessage(userName, message, emitter) {
    emitter.emit("message", userName, message);
}


events.on("message", (userName, message) => {
    console.log(`${userName}: ${message}`);
});


sendMessage("Alice", "Hello everyone!", events);
sendMessage("Bob", "Hi Alice!", events);
sendMessage("Charlie", "Good morning!", events);