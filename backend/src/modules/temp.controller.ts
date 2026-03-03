
import { Request, Response } from 'express';
// Aapki model file ka naam 'Child.ts' hai
import Child from './Child';

export const getChildren = async (req: Request, res: Response) => {
  try {
    const data = await Child.find().sort({ createdAt: -1 });
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ message: "Data not load !" });
  }
};

export const createChild = async (req: Request, res: Response) => {
  try {
    const newEntry = new Child(req.body);
    await newEntry.save();
    res.status(201).json(newEntry);
  } catch (err) {
    res.status(400).json({ message: "Error saving data!" });
  }
};

export const getChildById = async (req: Request, res: Response) => {
  try {
    const item = await Child.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Not found" });
    res.status(200).json(item);
  } catch (err) {
    res.status(500).json({ message: "Error fetching data" });
  }
};

export const updateChild = async (req: Request, res: Response) => {
  try {
    const updated = await Child.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updated);
  } catch (err) {
    res.status(400).json({ message: "Error saving data!" });
  }
};

export const deleteChild = async (req: Request, res: Response) => {
  try {
    await Child.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Entry delete suceesfully" });
  } catch (err) {
    res.status(500).json({ message: "Error while deleting.!" });
  }
};