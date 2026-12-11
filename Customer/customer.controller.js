import {addCustomer,custodata,update,deletecust} from "./customer.service.js"


export const dateController=async (req,res)=>{
    const result=await getdate()
    return res.send(result)
}

export const addCustomerController=async (req,res)=>{
     const { name, total, Phone } = req.body
    const result=await addCustomer(name,total,Phone)
    return res.send(result)

}

export const totalcustController=async (req,res)=>{
    const result=await gettotalcustomer()
    return res.send(result)
}

export const custodataController=async(req,res)=>{
    const {name}=req.body
    const result= await custodata(name)
    return res.send(result)

}

export  const updateController=async(req,res)=>{
    const {id,name,Rate,Last,Phone}=req.body
    const result=await update(id,name,Rate,Last,Phone)
    return res.send(result)
}

export const deleteController=async (req,res)=>{
    const {id}=req.body
    const result=deletecust(id)
    return res.send(result)
}

export default dateController