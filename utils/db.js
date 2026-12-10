import {MongoClient} from "mongodb";

const uri='mongodb://localhost:27017/'
const client=new MongoClient(uri)
const connectiondatabase=async()=>{
 try{
    await client.connect()
    const db=client.db("customer")
    const collection=db.collection("allcustomer")
    return collection
 }
 catch(err){
    console.log(err)
    throw err
 }
}
 const collection=await connectiondatabase()

 export const  getdate =async()=>{
    const temp=await collection.find({}).toArray()
    return temp
 }

 export const gettotalcustomer=async()=>{
    const temp=await collection.find({}).toArray()
    return temp.length
 }

 export const getcustomerbyname=async(name)=>{
    
    const temp=await collection.find({"name":name}).toArray()
    return temp
}

export const addnewcustomer=async(name, total, Phone)=>{
    const temple=await gettotalcustomer()
    const temp=await collection.insertOne({"id":temple.length+1,"name":name,"total":total,"Phone":Phone})
    return temp
}
