import express from "express";
import cors from "cors";
import logRoutes from "./routes/logRoutes";

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use("/api", logRoutes);

export default app;
