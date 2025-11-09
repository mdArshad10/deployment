import "dotenv/config";
import express from "express";
import morgan from "morgan";
import cors from "cors";
import helmet from "helmet";

const app = express();

app.use(express.urlencoded({ limit: "true", extended: true }));
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));
app.use(helmet());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      // add production url
    ],
    methods: ["GET", "POST", "DELETE", "PUT", "PATCH"],
    credentials: true,
  })
);

app.get("/api/message", (req, res) => {
  res.status(200).json({ message: "hello from chai code server" });
});

const PORT = process.env.PORT ?? 4000;

const serverStart = () => {
  app.listen(PORT, "0.0.0.0", () => {
    console.log(`The server is running at port => ${PORT}`);
  });
};

serverStart();
