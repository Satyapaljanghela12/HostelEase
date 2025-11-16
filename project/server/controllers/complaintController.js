import Complaint from '../models/Complaint.js';
import User from '../models/User.js';
import cloudinary from '../config/cloudinary.js';
import fs from 'fs';

export const createComplaint = async (req, res) => {
  try {
    const { category, description, roomNo } = req.body;
    const studentId = req.userId;

    if (!category || !description || !roomNo) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    let imageUrl = null;

    if (req.file) {
      try {
        const result = await cloudinary.uploader.upload(req.file.path, {
          folder: 'hostelease-complaints',
          resource_type: 'auto',
        });
        imageUrl = result.secure_url;
        fs.unlinkSync(req.file.path);
      } catch (error) {
        if (req.file.path) fs.unlinkSync(req.file.path);
        return res.status(500).json({ message: 'Image upload failed' });
      }
    }

    const complaint = new Complaint({
      studentId,
      category,
      description,
      roomNo,
      imageUrl,
    });

    await complaint.save();

    res.status(201).json({
      message: 'Complaint created successfully',
      complaint,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getAllComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate('studentId', 'name email roomNo')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    res.json({ complaints });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getUserComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({ studentId: req.userId })
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 });

    res.json({ complaints });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateComplaint = async (req, res) => {
  try {
    const { id } = req.params;
    const { status, assignedTo } = req.body;

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (status) {
      if (!['Pending', 'In Progress', 'Resolved'].includes(status)) {
        return res.status(400).json({ message: 'Invalid status' });
      }
      complaint.status = status;
    }

    if (assignedTo) {
      const worker = await User.findById(assignedTo);
      if (!worker || worker.role !== 'worker') {
        return res.status(400).json({ message: 'Invalid worker' });
      }
      complaint.assignedTo = assignedTo;
    }

    complaint.updatedAt = Date.now();
    await complaint.save();

    const updated = await complaint.populate([
      { path: 'studentId', select: 'name email roomNo' },
      { path: 'assignedTo', select: 'name email' },
    ]);

    res.json({
      message: 'Complaint updated successfully',
      complaint: updated,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const deleteComplaint = async (req, res) => {
  try {
    const { id } = req.params;

    const complaint = await Complaint.findById(id);
    if (!complaint) {
      return res.status(404).json({ message: 'Complaint not found' });
    }

    if (complaint.imageUrl) {
      const publicId = complaint.imageUrl.split('/').pop().split('.')[0];
      await cloudinary.uploader.destroy(`hostelease-complaints/${publicId}`);
    }

    await Complaint.findByIdAndDelete(id);

    res.json({ message: 'Complaint deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
