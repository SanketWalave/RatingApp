import express from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import { configDotenv } from 'dotenv';
import router from "./router/UserRouter.js";  
import adminRouter from "./router/AdminRouter.js";  
import storeRouter from "./router/StoreOwnerRoute.js";  

const app = express();
configDotenv();

// ✅ Middleware
app.use(bodyParser.json());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(bodyParser.urlencoded({ extended: true }));

// ✅ Static files (only if needed for images)
app.use('/uploads', express.static('uploads'));

// ✅ Allow React (Vite) frontend
app.use(cors({
  origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

// ✅ Test API
app.get("/api/test", (req, res) => {
  res.json({ message: "Backend connected with React 🚀" });
});

// ✅ Routes
app.use('/api/normaluser', router);
app.use("/api/admin", adminRouter);
app.use('/api/storeowner', storeRouter);

export default app;
