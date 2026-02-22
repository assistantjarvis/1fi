const Product = require('../models/Product');

const getAllProducts = async (req, res) => {
  const { category, brand, page = 1, limit = 12 } = req.query;
  const filter = { isActive: true };

  if (category) filter.category = { $regex: category, $options: 'i' };
  if (brand) filter.brand = { $regex: brand, $options: 'i' };

  const skip = (parseInt(page) - 1) * parseInt(limit);
  const total = await Product.countDocuments(filter);
  const products = await Product.find(filter)
    .select('name slug brand category variants colorOptions storageOptions')
    .skip(skip)
    .limit(parseInt(limit))
    .sort({ createdAt: -1 });

  const formatted = products.map((p) => {
    const firstVariant = p.variants[0] || {};
    return {
      _id: p._id,
      name: p.name,
      slug: p.slug,
      brand: p.brand,
      category: p.category,
      mrp: firstVariant.mrp,
      price: firstVariant.price,
      image: firstVariant.images && firstVariant.images[0] ? firstVariant.images[0] : '',
      colorOptions: p.colorOptions,
      storageOptions: p.storageOptions,
      variantCount: p.variants.length
    };
  });

  res.json({
    success: true,
    data: formatted,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      pages: Math.ceil(total / parseInt(limit))
    }
  });
};

const getProductBySlug = async (req, res) => {
  const { slug } = req.params;
  const product = await Product.findOne({ slug, isActive: true });

  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  res.json({ success: true, data: product });
};

const getProductById = async (req, res) => {
  const { id } = req.params;
  const product = await Product.findById(id);

  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  res.json({ success: true, data: product });
};

const getProductVariant = async (req, res) => {
  const { slug } = req.params;
  const { storage, color, finish } = req.query;

  const product = await Product.findOne({ slug, isActive: true });

  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  let variant = product.variants.find((v) => {
    let match = true;
    if (storage) match = match && v.storage === storage;
    if (color) match = match && v.color === color;
    if (finish) match = match && v.finish === finish;
    return match;
  });

  if (!variant) {
    variant = product.variants[0];
  }

  res.json({ success: true, data: variant });
};

const getEmiPlans = async (req, res) => {
  const { slug } = req.params;
  const { variantId } = req.query;

  const product = await Product.findOne({ slug, isActive: true });

  if (!product) {
    return res.status(404).json({ success: false, message: 'Product not found' });
  }

  let variant;
  if (variantId) {
    variant = product.variants.id(variantId);
  }
  if (!variant) {
    variant = product.variants[0];
  }

  res.json({
    success: true,
    data: {
      variantId: variant._id,
      variantName: variant.name,
      price: variant.price,
      mrp: variant.mrp,
      emiPlans: variant.emiPlans
    }
  });
};

module.exports = {
  getAllProducts,
  getProductBySlug,
  getProductById,
  getProductVariant,
  getEmiPlans
};
