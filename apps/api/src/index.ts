import "dotenv/config";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import morgan from "morgan";

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") ?? ["http://localhost:3000"],
    credentials: true
  })
);
app.use(express.json());
app.use(morgan("dev"));

const PORT = process.env.PORT || 4000;

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.get("/posts", (_req, res) => {
  res.json({ items: [], page: 1, total: 0 });
});

app.get("/posts/:slug", (req, res) => {
  res.status(404).json({ message: `Post ${req.params.slug} not found` });
});

app.listen(PORT, () => {
  console.log(`API server listening on port ${PORT}`);
});
