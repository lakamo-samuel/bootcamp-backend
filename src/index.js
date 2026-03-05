import { configDotenv } from "dotenv";
import app from "./app.js"
import connectDB from "./db/index.js";
configDotenv();

const port = process.env.PORT || 3001;



connectDB()
.then(() => {
    app.listen(port, () => {
        console.log(`Example app listening to localhost:${port}`)
    })
})
.catch((err) => {
    console.error("MongoDB connection error")
})