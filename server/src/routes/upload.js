const express = require('express');
const multer = require('multer');
const { storage, isCloudinaryConfigured } = require('../utils/cloudinary');

const router = express.Router();
const upload = multer({ storage });

router.post('/', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'Please upload an image' });
  }
  
  let imageUrl;
  if (isCloudinaryConfigured) {
    // Cloudinary returns the full URL in req.file.path
    imageUrl = req.file.path;
  } else {
    // Local storage: construct URL from filename
    const backendUrl = process.env.BACKEND_URL || `http://localhost:${process.env.PORT || 5000}`;
    imageUrl = `${backendUrl}/uploads/${req.file.filename}`;
  }
  
  res.json({ imageUrl });
});

module.exports = router;
