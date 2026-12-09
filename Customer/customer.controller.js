import {date,addCustomer,totalcust,custodata,update,deletecust} from "./customer.service.js"


export const dateController=(req,res)=>{
    const result=date()
    return res.send(result)
}

export const addCustomerController=(req,res)=>{
     const { name, total, Phone } = req.body
    const result=addCustomer(name,total,Phone)
    return res.send(result)

}

export const totalcustController=(req,res)=>{
    const result=totalcust()
    return res.send(result)
}

export const custodataController=(req,res)=>{
    const {name}=req.body
    const result=custodata(name)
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