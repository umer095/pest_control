import { Request, Response } from 'express';
import Payment from './Payments'; // चेक करें कि फाइल का नाम Payments है या Payment

// 1. GET ALL: सभी पेमेंट्स लोड करने के लिए
export const getAllPayments = async (req: Request, res: Response): Promise<void> => {
  try {
    const payments = await Payment.find().sort({ createdAt: -1 });
    res.status(200).json(payments);
  } catch (err: any) {
    res.status(500).json({ message: "Data load nahi ho paya!", error: err.message });
  }
};

// 2. CREATE: नया पेमेंट सेव करने के लिए
export const createDirectPayment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { parent_name, child_name, invoice_no, total_amount, paid_amount, payment_mode, payment_date } = req.body;

    const totalPaid = Number(paid_amount);
    const invoiceAmt = Number(total_amount);
    const pendingAmount = invoiceAmt - totalPaid;

    const newPayment = new Payment({
      parent_name, child_name, invoice_no,
      invoice_amount: invoiceAmt,
      paid_amount: totalPaid,
      total_paid: totalPaid, // पहली बार में paid ही total_paid है
      pending_amount: pendingAmount,
      payment_mode, payment_date,
      status: pendingAmount <= 0 ? "Paid" : "Partial"
    });

    await newPayment.save();
    res.status(201).json({ message: "Payment saved successfully!", data: newPayment });
  } catch (err: any) {
    res.status(500).json({ message: "Error saving payment", error: err.message });
  }
};

// 3. UPDATE (Edit): पुरानी पेमेंट को सुधारने के लिए
export const updatePayment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { total_amount, paid_amount } = req.body;

    // कैलकुलेशन दोबारा करें ताकि बैलेंस सही रहे
    const invoiceAmt = Number(total_amount);
    const totalPaid = Number(paid_amount);
    const pendingAmount = invoiceAmt - totalPaid;

    const updatedData = {
      ...req.body,
      invoice_amount: invoiceAmt,
      paid_amount: totalPaid,
      total_paid: totalPaid,
      pending_amount: pendingAmount,
      status: pendingAmount <= 0 ? "Paid" : "Partial"
    };

    const updatedPayment = await Payment.findByIdAndUpdate(id, updatedData, { new: true });

    if (!updatedPayment) {
      res.status(404).json({ message: "Record nahi mila!" });
      return;
    }

    res.status(200).json({ message: "Payment updated successfully!", data: updatedPayment });
  } catch (err: any) {
    res.status(500).json({ message: "Update failed!", error: err.message });
  }
};

// 4. DELETE: पेमेंट डिलीट करने के लिए
export const deletePayment = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const deleted = await Payment.findByIdAndDelete(id);
    
    if (!deleted) {
      res.status(404).json({ message: "Record nahi mila!" });
      return;
    }
    
    res.status(200).json({ message: "Record deleted successfully!" });
  } catch (err: any) {
    res.status(500).json({ message: "Delete failed!", error: err.message });
  }
};