import { Request, Response } from 'express';
import Parent from './parent.model'; // सुनिश्चित करें कि आपके मॉडल का नाम यही है

// 1. Create Parent
export const createParent = async (req: Request, res: Response): Promise<any> => {
  try {
    const newParent = new Parent(req.body);
    await newParent.save();
    return res.status(201).json(newParent);
  } catch (error: any) {
    return res.status(500).json({ message: "Error creating parent", error: error.message });
  }
};

// 2. Get All Parents
export const getAllParents = async (req: Request, res: Response): Promise<any> => {
  try {
    const parents = await Parent.find().sort({ createdAt: -1 });
    return res.status(200).json(parents);
  } catch (error: any) {
    return res.status(500).json({ message: "Error fetching parents", error: error.message });
  }
};

// 3. Get Parent By ID
export const getParentById = async (req: Request, res: Response): Promise<any> => {
  try {
    const parent = await Parent.findById(req.params.id);
    if (!parent) return res.status(404).json({ message: "Parent not found" });
    return res.status(200).json(parent);
  } catch (error: any) {
    return res.status(500).json({ message: "Error fetching parent", error: error.message });
  }
};

// 4. Update Parent
export const updateParent = async (req: Request, res: Response): Promise<any> => {
  try {
    const updatedParent = await Parent.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedParent) return res.status(404).json({ message: "Parent not found" });
    return res.status(200).json(updatedParent);
  } catch (error: any) {
    return res.status(500).json({ message: "Error updating parent", error: error.message });
  }
};

// 5. Delete Parent
export const deleteParent = async (req: Request, res: Response): Promise<any> => {
  try {
    const deletedParent = await Parent.findByIdAndDelete(req.params.id);
    if (!deletedParent) return res.status(404).json({ message: "Parent not found" });
    return res.status(200).json({ message: "Parent deleted successfully" });
  } catch (error: any) {
    return res.status(500).json({ message: "Error deleting parent", error: error.message });
  }
};