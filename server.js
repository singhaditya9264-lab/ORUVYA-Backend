import http from "node:http";
import "./config/env.js"; // loads dotenv first
import { env } from "./config/env.js";
import app from "./app.js";
import { connectDB } from "./config/db.js";
import { initSocket } from "./socket.js";
import { getFirebaseAuth, getFirebaseProjectId } from "./config/firebase.js";
const cors = require("cors"); // ES modules ho to: import cors from "cors";

app.use(cors({
  origin: ["http://localhost:5173", "https://oruvya.netlify.app"],
  credentials: true,
}));

const start = async () => {
  try {
    getFirebaseAuth();
    console.log(`Firebase Admin ready (project: ${getFirebaseProjectId()})`);
  } catch (err) {
    console.error("\n!! Firebase Admin is NOT configured correctly:", err.message);
    console.error("!! Login/registration will fail until the Firebase key in server/.env is fixed.\n");
  }
  await connectDB();
  const server = http.createServer(app);
  initSocket(server);
  server.listen(env.port, () => console.log(`ORUVYA server running on port ${env.port}`));
};

start();