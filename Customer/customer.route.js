import Router from "express"
import {dateController, custodataController,addCustomerController,totalcustController} from "./customer.controller.js"
  

const router=Router()

router.get('/date',dateController)
router.post('/addCustomer',addCustomerController)
router.get('/totalcust',totalcustController)
router.get('/custodata',custodataController)

export {router as customerrouter}
export default router

