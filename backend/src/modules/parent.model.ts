import mongoose, { Schema, Document } from 'mongoose';

export interface IParent extends Document {
  name: string;
  contactPerson: string;
  mobile: string;
  city: string;
  address: string;
}

const ParentSchema: Schema = new Schema({
  name: { type: String, required: true, trim: true },
  contactPerson: { type: String, required: true, trim: true },
  mobile: { type: String, required: true, unique: true }, // Unique ज़रुरी है
  city: { type: String, required: true },
  address: { type: String, required: true }
}, { timestamps: true });

export default mongoose.model<IParent>('Parent', ParentSchema);