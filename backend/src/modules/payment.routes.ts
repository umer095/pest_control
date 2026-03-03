import { Router } from 'express';
import { 
  createDirectPayment, 
  getAllPayments, 
  updatePayment, 
  deletePayment 
} from './payment.controller';

const router = Router();

router.get('/', getAllPayments);           // URL: /api/payments
router.post('/direct', createDirectPayment); // URL: /api/payments/direct
router.put('/:id', updatePayment);          // URL: /api/payments/:id
router.delete('/:id', deletePayment);       // URL: /api/payments/:id  <-- Check this!

export default router;