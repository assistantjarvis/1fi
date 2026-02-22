const mongoose = require('mongoose');

const emiPlanSchema = new mongoose.Schema({
  tenureMonths: {
    type: Number,
    required: true
  },
  monthlyAmount: {
    type: Number,
    required: true
  },
  interestRate: {
    type: Number,
    required: true,
    default: 0
  },
  cashback: {
    type: Number,
    default: 0
  },
  isCashbackApplicable: {
    type: Boolean,
    default: false
  },
  label: {
    type: String,
    default: ''
  }
});

const variantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  storage: {
    type: String,
    default: ''
  },
  color: {
    type: String,
    default: ''
  },
  finish: {
    type: String,
    default: ''
  },
  mrp: {
    type: Number,
    required: true
  },
  price: {
    type: Number,
    required: true
  },
  images: [String],
  emiPlans: [emiPlanSchema],
  inStock: {
    type: Boolean,
    default: true
  }
});

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true
    },
    brand: {
      type: String,
      required: true
    },
    category: {
      type: String,
      required: true
    },
    description: {
      type: String,
      default: ''
    },
    variants: [variantSchema],
    colorOptions: [String],
    storageOptions: [String],
    seller: {
      type: String,
      default: 'Balaji Infocom'
    },
    shippingInfo: {
      type: String,
      default: 'Dispatch in less than 48 hours and delivery in 3-7 working days after dispatch'
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  {
    timestamps: true
  }
);

productSchema.index({ slug: 1 });
productSchema.index({ category: 1 });
productSchema.index({ brand: 1 });

module.exports = mongoose.model('Product', productSchema);
