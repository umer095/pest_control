import express from 'express';
import { 
  createParent, 
  getAllParents, 
  getParentById, 
  updateParent, 
  deleteParent 
} from './parent.controller';

const router = express.Router();

router.get('/', getAllParents);
router.get('/:id', getParentById);
router.post('/', createParent);
router.put('/:id', updateParent);
router.delete('/:id', deleteParent);

export default router;