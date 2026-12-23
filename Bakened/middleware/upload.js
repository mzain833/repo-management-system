import multer from 'multer';
import path from 'path';
import fs from 'fs';

const ALLOWED_IMAGE_TYPES = /jpeg|jpg|png|gif|webp/;

fs.mkdirSync('uploads', { recursive: true });

const storage = multer.diskStorage({
  destination: 'uploads/',
  filename: (req, file, cb) => cb(null, `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`),
});

const fileFilter = (req, file, cb) => {
  const extname = ALLOWED_IMAGE_TYPES.test(path.extname(file.originalname).toLowerCase());
  const mimetype = ALLOWED_IMAGE_TYPES.test(file.mimetype);
  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error('Only image files (jpeg, jpg, png, gif, webp) are allowed'), false);
  }
};

export default multer({ storage, limits: { fileSize: 5 * 1024 * 1024 }, fileFilter });
