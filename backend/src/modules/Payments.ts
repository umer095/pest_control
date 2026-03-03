import mongoose, { Schema, Document } from "mongoose";

export interface IPayment extends Document {
  // invoice_id ko optional (?) kiya taaki direct entry ho sake
  invoice_id?: mongoose.Types.ObjectId; 
  parent_name: string;
  child_name: string;
  invoice_no?: string; // Record track karne ke liye achha rehta hai
  invoice_amount: number;
  paid_amount: number;
  total_paid: number;
  pending_amount: number;
  payment_date: Date;
  payment_mode: string;
  status: string;
}

const PaymentSchema: Schema = new Schema({
  // 1. Isse required: false kiya taaki direct payment save ho sake
  invoice_id: { type: Schema.Types.ObjectId, ref: "Invoice", required: false },
  
  parent_name: { type: String, required: true },
  child_name: { type: String, required: true },
  invoice_no: { type: String }, 
  
  invoice_amount: { type: Number, required: true }, // Total amount kitna tha
  paid_amount: { type: Number, required: true },    // Aaj kitna diya
  total_paid: { type: Number, required: true },     // Ab tak total kitna jama hua
  pending_amount: { type: Number, required: true },  // Kitna bacha hai
  
  payment_date: { type: Date, default: Date.now },
  payment_mode: { type: String, default: "Cash", enum: ["Cash", "UPI", "Bank Transfer", "Cheque"] },
  
  // Status ko default "Partial" ya "Paid" rakh sakte hain
  status: { type: String, required: true, default: "Paid" }
}, { timestamps: true });

export default mongoose.model<IPayment>("Payment", PaymentSchema);