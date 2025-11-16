import express from 'express';
import multer from 'multer';
import {
  createComplaint,
  getAllComplaints,
  getUserComplaints,
  updateComplaint,
  deleteComplaint,
} from '../controllers/complaintController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

const upload = multer({ dest: 'uploads/' });

router.post('/', protect, upload.single('image'), createComplaint);
router.get('/', protect, authorize('admin'), getAllComplaints);
router.get('/user', protect, getUserComplaints);
router.put('/:id', protect, authorize('admin'), updateComplaint);
router.delete('/:id', protect, authorize('admin'), deleteComplaint);

export default router;
