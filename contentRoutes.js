const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const postController = require('../controllers/postController.js');

router.get('/public', postController.getPublicContent);
router.post('/upload', authMiddleware, postController.uploadSubmission);
router.get('/admin/pending', authMiddleware, postController.getAdminPendingQueue);
router.post('/admin/moderate/:id', authMiddleware, postController.moderateSubmission);

// FIXED DELETION NETWORK INTERFACE LINK
router.delete('/admin/delete/:id', authMiddleware, postController.deleteSubmission);

module.exports = router;
