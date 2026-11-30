import app from "./app";
import config from "./config";
import { initDB } from "./config/db";

const main = async () => {
  initDB();
  app.listen(config.port, () => {
    console.log(`App is running on port ${config.port}`);
  });
};

main();
