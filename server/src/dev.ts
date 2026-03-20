import app from "./index";
import { env } from "./config/env";

app.listen(env.SERVER_PORT, () => {
  console.log(`Server listening on port ${env.SERVER_PORT}`);
});