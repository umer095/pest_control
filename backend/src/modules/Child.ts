import mongoose, { Schema, Document } from 'mongoose';

export interface IChild extends Document {
  parent_id: string;
  child_name: string;
  contact_person: string;
  service_type: string;
  service_charge: number;
  create_date: Date;
  final_date: Date;
}

const ChildSchema: Schema = new Schema({
  parent_id: { type: String, required: true },
  child_name: { type: String, required: true },
  contact_person: { type: String, required: true },
  service_type: { type: String, required: true },
  service_charge: { type: Number, required: true },
  create_date: { type: Date, required: true },
  final_date: { type: Date, required: true }
}, { timestamps: true });

export default mongoose.model<IChild>('Child', ChildSchema);