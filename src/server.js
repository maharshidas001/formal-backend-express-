import { Server } from "node:http";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { initializeSocketServer } from "./socket/socket.js";
import { globalErrorHandler } from "./middlewares/globalErrorHandler.js";
import { ENV_CONF } from "./utils/env.js";

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true,
}));
app.use(express.json());
app.use(cookieParser())
app.use(express.urlencoded());

// HTTP server
const server = new Server(app);

// Initialize socket
initializeSocketServer(server);

// Routers
import homeRouter from "./routes/home.route.js";
import authRouter from "./routes/auth.route.js";
app.use('/', homeRouter);
app.use('/api/v1/auth', authRouter);

app.use(globalErrorHandler);

const PORT = ENV_CONF.port || 3000;

server.listen(PORT, () => {
  console.log(`Server started at http://localhost:${PORT}\n`);
});