import {env} from "./config/env.js";
import {connectDb} from "./config/db.js";
import {createApp} from "./app.js";

const port = env.port;
await connectDb();
const app = await createApp()

app.listen(port, () => {
    console.log(`Cooking API: http://localhost:${port}`);
});