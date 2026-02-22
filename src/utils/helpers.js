export const formatCurrency = (amount) => {
  if (amount === undefined || amount === null) return '₹0';
  return '₹' + Number(amount).toLocaleString('en-IN');
};

export const getDiscountPercent = (mrp, price) => {
  if (!mrp || !price || mrp <= price) return 0;
  return Math.round(((mrp - price) / mrp) * 100);
};

export const getSavings = (mrp, price) => {
  if (!mrp || !price || mrp <= price) return 0;
  return mrp - price;
};

export const getColorMap = () => ({
  'Silver': '#C0C0C0',
  'Black Titanium': '#2C2C2C',
  'Desert Titanium': '#C4A882',
  'Titanium Gray': '#8E8E93',
  'Titanium Black': '#1C1C1E',
  'Titanium Blue': '#4A90D9',
  'Midnight Ocean': '#1A3A5C',
  'Arctic Dawn': '#E8F4F8',
  'Obsidian Midnight': '#1A1A2E',
  'White': '#FFFFFF',
  'Black': '#1A1A1A',
  'Blue': '#4A90D9',
  'Gold': '#FFD700',
  'Purple': '#7B2FBE',
  'Green': '#34C759',
  'Red': '#FF3B30',
  'Pink': '#FF2D55',
  'Yellow': '#FFCC00',
  'Orange': '#FF9500'
});

export const getMonthName = () => {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const d = new Date();
  d.setDate(3);
  return months[d.getMonth()];
};
