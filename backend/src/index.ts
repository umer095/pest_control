import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './config/db';
import parentRoutes from './modules/parent.routes';
import childRoutes from './modules/child.routes'; // Naam fix kiya
import invoiceRoutes from './modules/invoice.routes';
// import paymentRoutes from './modules/payment.routes';

import paymentRoutes from './modules/payment.routes';
dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/parents', parentRoutes);
app.use('/api/children', childRoutes); 
app.use('/api/invoices', invoiceRoutes);
app.use('/api/payments', paymentRoutes); // Ab ye sahi payment.routes ko point karega

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});