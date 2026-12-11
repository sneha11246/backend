import express from "express"
import { customerrouter } from "./Customer/customer.route.js"

const app = express()

app.use(express.json());
app.use(customerrouter)

app.get('/',(req,res)=>{
    res.send("started")
})

app.listen(5000,()=>{
    console.log("server started")
})

export default customer;