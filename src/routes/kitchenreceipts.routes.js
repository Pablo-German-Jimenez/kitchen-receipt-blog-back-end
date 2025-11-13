import {Router} from 'express';
import { getKitchenReceipt, createKitchenReceipt, getKitchenReceiptById, requestGet } from '../controllers/kitchenreceipt.controllers.js';
import { deleteModel } from 'mongoose';

const router = Router() 

router.route('/').get(requestGet)
router.route('/create').post(createKitchenReceipt).get(getKitchenReceipt)
router.route('/:id').get(getKitchenReceiptById).delete(deleteModel)


export default router;