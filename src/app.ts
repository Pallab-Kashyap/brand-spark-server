import Express from "express"
import dotenv from "dotenv"
import cors from "cors"

dotenv.config()
const app = Express()

app.use(cors({
    origin: "*"
}));

export default app;
