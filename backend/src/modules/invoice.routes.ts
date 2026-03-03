import { Router } from 'express';
import { 
  getInvoices, 
  createInvoice, 
  deleteInvoice, 
  getInvoiceById, 
  updateInvoice   
} from './invoice.controller';
const router = Router();

router.get('/', getInvoices);

router.get('/:id', getInvoiceById); 

router.post('/', createInvoice);

router.put('/:id', updateInvoice);

router.delete('/:id', deleteInvoice);
export default router;