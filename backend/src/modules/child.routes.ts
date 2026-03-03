import { Router } from 'express';

/**
 * FINAL FIX: Path mein 'controller' ka 'c' small hona chahiye.
 */
import { 
  getChildren, 
  createChild, 
  getChildById, 
  updateChild, 
  deleteChild 
} from './temp.controller'; 

const router = Router();

// Routes definition
router.get('/', getChildren);           
router.post('/', createChild);          
router.get('/:id', getChildById);       
router.put('/:id', updateChild);       
router.delete('/:id', deleteChild);     

export default router;