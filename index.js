import express from "express"
import Router from "express"
import { customerrouter } from "./Customer/customer.route.js"

const router=Router()
const app = express()

app.use(express.json());

app.use(customerrouter)


const book=[
    {
        "id":1,
        "name":"sneha",

    }
]
app.get('/',(req,res)=>{
    res.send(book)
})

app.listen(5000,()=>{
    console.log("server started")
})

const customer = [
    {
        "id": 1,
        "name": "sneha",
        "total": "2L",
        "Rate": "80",
        "Last": "2025-11-29",
        "Phone": "7082790954"

    },
    {
        "id": 2,
        "name": "yash",
        "total": "3L",
        "Rate": "80",
        "Last": "2025-10-25",
        "Phone": "7081790954"
    }
]
app.listen(5000, () => {
    console.log("server start");
})


app.use(express.json());


app.get('/', (req, res) => {
    res.send(customer)
})



export default customer;