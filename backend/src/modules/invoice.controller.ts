import { Request, Response } from 'express';
import Invoice from './Invoice';

// 1. Get ALL Invoices (Reports page ke liye)
export const getInvoices = async (req: Request, res: Response) => {
  try {
    const data = await Invoice.find().sort({ createdAt: -1 });
    res.status(200).json(data);
  } catch (err: any) {
    res.status(500).json({ message: "Failed to load invoices!", error: err.message });
  }
};

// 2. Get SINGLE Invoice by ID (Edit page par data dikhane ke liye - ZAROORI)
export const getInvoiceById = async (req: Request, res: Response) => {
  try {
    const data = await Invoice.findById(req.params.id);
    if (!data) {
      return res.status(404).json({ message: "Invoice nahi mila!" });
    }
    res.status(200).json(data);
  } catch (err: any) {
    res.status(500).json({ message: "Data load karne mein error!", error: err.message });
  }
};

// 3. Create NEW Invoice
export const createInvoice = async (req: Request, res: Response) => {
  try {
    const newInvoice = new Invoice(req.body);
    const savedInvoice = await newInvoice.save();
    res.status(201).json(savedInvoice);
  } catch (err: any) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Invoice Number pehle se maujood hai!" });
    }
    res.status(400).json({ message: "Data save nahi ho saka!", details: err.message });
  }
};

// 4. Update EXISTING Invoice (Edit ke baad save karne ke liye - ZAROORI)
export const updateInvoice = async (req: Request, res: Response) => {
  try {
    const updatedInvoice = await Invoice.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true } // new: true se updated data wapas milta hai
    );
    if (!updatedInvoice) {
      return res.status(404).json({ message: "Update karne ke liye invoice nahi mila!" });
    }
    res.status(200).json(updatedInvoice);
  } catch (err: any) {
    if (err.code === 11000) {
      return res.status(400).json({ message: "Yeh Invoice Number kisi aur ka hai!" });
    }
    res.status(400).json({ message: "Update fail ho gaya!", error: err.message });
  }
};

// 5. Delete Invoice
export const deleteInvoice = async (req: Request, res: Response) => {
  try {
    const result = await Invoice.findByIdAndDelete(req.params.id);
    if (!result) {
      return res.status(404).json({ message: "Invoice nahi mila!" });
    }
    res.status(200).json({ message: "Invoice deleted successfully!" });
  } catch (err: any) {
    res.status(500).json({ message: "Error deleting invoice!", error: err.message });
  }
};