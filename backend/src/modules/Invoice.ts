// import mongoose, { Schema, Document } from 'mongoose';

// export interface IInvoice extends Document {
//   invoice_no: string;
//   invoice_date: Date;
//   parent_name: string;
//   child_name: string;
//   service_type: string;
//   invoice_amount: number;
//   total_paid: number;    // <--- Ye add kiya (Saara jama kiya hua paisa)
//   pending_amount: number;
//   status: string;
// }

// const InvoiceSchema: Schema = new Schema({
//   invoice_no: { type: String, required: true }, 
//   invoice_date: { type: Date, required: true },
//   parent_name: { type: String, required: true },
//   child_name: { type: String, required: true },
//   service_type: { type: String, required: true },
//   invoice_amount: { type: Number, required: true }, 
//   total_paid: { type: Number, default: 0 },    // <--- Interface se match karne ke liye
//   pending_amount: { type: Number, required: true },
//   status: { type: String, enum: ['Paid', 'Partial', 'Pending'], default: 'Pending' }
// }, { 
//   timestamps: true,
//   autoIndex: false 
// });

// const Invoice = mongoose.model<IInvoice>('Invoice', InvoiceSchema);

// // Purane unique indexes hatane ke liye
// Invoice.collection.dropIndexes().catch(() => console.log("Old indexes cleared"));

// export default Invoice;


import mongoose from "mongoose";

const { Schema } = mongoose;

export interface IInvoice extends mongoose.Document {
  invoice_no: string;
  invoice_date: Date;
  parent_name: string;
  child_name: string;
  service_type: string;
  invoice_amount: number;
  total_paid: number;
  pending_amount: number;
  status: string;
}

const InvoiceSchema = new Schema(
  {
    invoice_no: { type: String, required: true },
    invoice_date: { type: Date, required: true },
    parent_name: { type: String, required: true },
    child_name: { type: String, required: true },
    service_type: { type: String, required: true },
    invoice_amount: { type: Number, required: true },

    total_paid: { type: Number, default: 0 },

    // ✅ IMPORTANT FIX
    pending_amount: { type: Number, default: 0 },

    status: {
      type: String,
      enum: ["Paid", "Partial", "Pending"],
      default: "Pending",
    },
  },
  {
    timestamps: true,
  }
);

const Invoice = mongoose.model<IInvoice>("Invoice", InvoiceSchema);

export default Invoice;