import Router from "express"
import {dateController, custodataController,addCustomerController,totalcustController, updateController, deleteController} from "./customer.controller.js"
  

const router=Router()

router.get('/date',dateController)
router.post('/addCustomer',addCustomerController)
router.get('/totalcust',totalcustController)
router.get('/custodata',custodataController)
router.put('/update',updateController)
router.delete('/delete',deleteController)

export {router as customerrouter}
export default router

