const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductBySlug,
  getProductById,
  getProductVariant,
  getEmiPlans
} = require('../controllers/productController');

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

router.get('/', asyncHandler(getAllProducts));
router.get('/:slug/variant', asyncHandler(getProductVariant));
router.get('/:slug/emi-plans', asyncHandler(getEmiPlans));
router.get('/id/:id', asyncHandler(getProductById));
router.get('/:slug', asyncHandler(getProductBySlug));

module.exports = router;
