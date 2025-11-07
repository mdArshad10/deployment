import "dotenv/config";
import app from "./app.js";

const PORT = process.env.PORT ?? 3000;

const serverStart = () => {
  app.listen(PORT, () => {
    console.log(`The server is running at port => ${PORT}`);
  });
};

serverStart();
