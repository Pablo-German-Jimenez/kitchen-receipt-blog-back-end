import mongoose, { Schema } from 'mongoose';

const kitchenReceiptModelSchema = new Schema(
  {
    kitchenreceipt: {
      type: String, 
      required:true,
      minlength: 5,
      maxlength: 50,
      unique:true
      
    }
  },
  {
    timestamps: true
  }
);

const kitchenreceipt = mongoose.model('KitchenReceipt', kitchenReceiptModelSchema);

export default kitchenreceipt;
 