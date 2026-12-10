import customer from '../index.js'
import {  getdate, gettotalcustomer} from '../utils/db.js'
//
export const date =async () => {
    try {
         const customer=await getdate()
        const date = new Date(Date.now()).toISOString().slice(0, 10)
        const temp = [

        ]
        customer.forEach((na) => {
            const d1 = date;
            const d2 = new Date(na.Last);

            const diffDays = Math.abs((d2 - d1) / (1000 * 60 * 60 * 24));

            temp.push(na.name) // true
        })
        return  temp
    }
    catch (err) {
        console.log(err)
        throw err
    }
}

export const addCustomer = (name, total, Phone) => {
    try {
        const date = new Date(Date.now()).toISOString().slice(0, 10)

        if (!/^[0-9]{10}$/.test(Phone)) {
            return false
        }
        const temp =
        {
            "id": customer.length + 1,
            "name": name,
            "total": total,
            "Rate": 80,
            "Last": date,
            "Phone": Phone
        }

        


        customer.push(temp);

        return true
    }
    catch (err) {
        console.log(err)

    }
}
//
export const totalcust = async() => {
    return  gettotalcustomer
}
//

export const getcustomerbyname = async (name) => {
    const temp = await collection.find({ name: name }).toArray();
    return temp;
};

export const custodata = async(name) => {
    try {
        const customer=await getcustomerbyname(name)
        const temp = [

        ]
        customer.forEach((na) => {
            if (na.name === name) {
                temp.push(na.name, na.Rate, na.total, na.Last)
            }
        })
        return temp
    }
    catch (err) {
        console.log(err)

    }
}

export const update = (Phone, id) => {
    try {
        const cust = customer.find((cust) => cust.id === id)
        if (!cust) {
            return false
        }
        if (cust) {
            cust.Phone = Phone

        }
        return true
    }
    catch (err) {
        console.log(err)

    }
}

export const deletecust = (Phone) => {
    try {
        const cust = customer.findIndex((cust) => cust.Phone === Phone)
        if (cust === -1) {
            return false
        }

        customer.splice(cust, 1);
        return true;
    }
    catch (err) {
        console.log(err)

    }
}