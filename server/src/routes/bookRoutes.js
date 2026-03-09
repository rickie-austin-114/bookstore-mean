import express from 'express';
import {
  createBook,
  deleteBook,
  getBookById,
  getBooks,
  updateBook
} from '../controllers/bookController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect);

router.route('/').get(getBooks).post(createBook);
router.route('/:id').get(getBookById).put(updateBook).delete(deleteBook);

export default router;
