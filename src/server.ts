import type { Request, Response } from "express";
import app from "./app";
import config from "./config";
import { initDB } from "./config/db";


app.get('/', (req:Request, res:Response) => {
  res.send('Hello World!')
})
const main = () => {
initDB()  
app.listen(config.port, () => {
  console.log(`Example app listening on port ${config.port}`)
})
}
main()