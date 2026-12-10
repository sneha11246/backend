import {addCustomer,custodata,update,deletecust} from "./customer.service.js"
import { getdate,gettotalcustomer,getcustomerbyname ,addnewcustomer} from "../utils/db.js"


export const dateController=async (req,res)=>{
    const result=await getdate()
    return res.send(result)
}

export const addCustomerController=async (req,res)=>{
     const { name, total, Phone } = req.body
    const result=await addnewcustomer(name,total,Phone)
    return res.send(result)

}

export const totalcustController=async (req,res)=>{
    const result=await gettotalcustomer()
    return res.send(result)
}

export const custodataController=async(req,res)=>{
    const {name}=req.body
    const result= await getcustomerbyname(name)
    return res.send(result)

}

export  const updateController=(req,res)=>{
    const {Phone,id}=req.body
    const result=update(Phone,id)
    return res.send(result)


}

export const deleteController=(req,res)=>{
    const {Phone}=req.body
    const result=deletecust(Phone)
    return res.send(result)
}

export default dateController