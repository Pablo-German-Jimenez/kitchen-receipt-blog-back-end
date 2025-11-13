import kitchenReceipt from '../models/kitchenreceiptmodels.js';

 export const requestGet = (req,res)=>{
    console.log(`Request received!`);
    res.status(200).json(`Message from controllers.js! dude!`);
}


 export const createKitchenReceipt = async (req,res)=>{
try{
const taskNew = new kitchenReceipt(req.body);
await taskNew.save();
res.status(201).json({message:'Task created successfully bro!'});
}catch(error){
console.error(error);
res.status(500).json({mensaje:'Error creating kitchen receipt dude!'})
}
}

export const getKitchenReceipt = async(req,res)=>{
    try{
        const tasks = await kitchenReceipt.find();
        res.status(200).json(tasks);
    }catch(error){
        console.error(error)
    }
}

export const getKitchenReceiptById = async(req,res)=>{
    try{
        const taskById = await kitchenReceipt.findById(req.params.id);
        res.status(200).json(taskById);;
        if(!taskById){
            res.status(404).json({message:'Task not found'});
            await kitchenReceipt.findByIdAndDelete(req.params.id);
            res.send({message:'Task deleted successfully'})
        }
        }catch(error){
        console.log(`Error answering the request by ID: ${error}`)
    }
}