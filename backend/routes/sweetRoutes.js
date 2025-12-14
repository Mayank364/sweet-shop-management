const express = require('express');
const router = express.Router();
const {
  getSweets,
  getSweet,
  searchSweets,
  createSweet,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet
} = require('../controllers/sweetController');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/', protect, getSweets);
router.get('/search', protect, searchSweets);
router.get('/:id', protect, getSweet);
router.post('/', protect, adminOnly, createSweet);
router.put('/:id', protect, adminOnly, updateSweet);
router.delete('/:id', protect, adminOnly, deleteSweet);
router.post('/:id/purchase', protect, purchaseSweet);
router.post('/:id/restock', protect, adminOnly, restockSweet);

module.exports = router;
