// POST /api/promo/validate - Validate promo code
export const validatePromo = async (req, res) => {
  try {
    const { code, subtotal } = req.body;

    if (!code || !subtotal) {
      return res.status(400).json({
        success: false,
        message: 'Code and subtotal are required'
      });
    }

    let discount = 0;
    let discountType = '';

    if (code === 'SAVE10') {
      discount = Math.round(subtotal * 0.10);
      discountType = '10% OFF';
    } else if (code === 'FLAT100') {
      discount = 100;
      discountType = 'Flat ₹100 OFF';
    } else {
      return res.status(400).json({
        success: false,
        message: 'Invalid promo code'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Promo code applied successfully',
      data: {
        code,
        discount,
        discountType
      }
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error validating promo code',
      error: error.message
    });
  }
};
