import {Router} from 'express';
import kitchenReceipt from './kitchenreceipts.routes.js';


const router = Router();

router.use('/kitchenreceipt',kitchenReceipt);


export default router;