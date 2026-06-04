const WebSocket = require("ws");

// WebSocket server for Unity + Browser clients
const wss = new WebSocket.Server({ port: 8080 });

let unityClient = null;

console.log("WebSocket server running on ws://localhost:8080");

wss.on("connection", (ws) => {
  console.log("Client connected");

  ws.on("message", (message) => {
    const msg = message.toString();

    // If Unity connects, tag it
    if (msg === "UNITY") {
      unityClient = ws;
      console.log("Unity registered");
      return;
    }

    // Otherwise treat as control data from browser
    if (unityClient) {
      console.log("Forwarding to Unity:", msg); // 👈 ADD THIS
      unityClient.send(msg);
    } else {
      console.log("No Unity connected yet");
    }
  });

  ws.on("close", () => {
    if (ws === unityClient) {
      unityClient = null;
      console.log("Unity disconnected");
    }
  });
});
