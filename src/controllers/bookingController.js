import Booking from '../models/Booking.js';
import Experience from '../models/Experience.js';

// Generate unique booking reference ID
const generateBookingRef = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 8; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

// POST /api/bookings - Create new booking
export const createBooking = async (req, res) => {
  try {
    const { experienceId, date, time, quantity, fullName, email, promoCode } = req.body;

    // Validate required fields
    if (!experienceId || !date || !time || !quantity || !fullName || !email) {
      return res.status(400).json({
        success: false,
        message: 'All fields are required'
      });
    }

    // Find experience
    const experience = await Experience.findById(experienceId);
    if (!experience) {
      return res.status(404).json({
        success: false,
        message: 'Experience not found'
      });
    }

    // Find slot
    const slot = experience.slots.find(s => s.date === date && s.time === time);
    if (!slot) {
      return res.status(404).json({
        success: false,
        message: 'Slot not found'
      });
    }

    // Check availability
    if (slot.availableSlots < quantity) {
      return res.status(400).json({
        success: false,
        message: `Only ${slot.availableSlots} slots available`
      });
    }

    // Calculate pricing
    const subtotal = slot.price * quantity;
    const taxes = Math.round(subtotal * 0.05); // 5% tax
    let discount = 0;

    // Apply promo code
    if (promoCode) {
      if (promoCode === 'SAVE10') {
        discount = Math.round(subtotal * 0.10); // 10% discount
      } else if (promoCode === 'FLAT100') {
        discount = 100; // Flat 100 discount
      }
    }

    const total = subtotal + taxes - discount;

    // Create booking
    const booking = await Booking.create({
      experienceId,
      experienceName: experience.name,
      fullName,
      email,
      date,
      time,
      quantity,
      subtotal,
      taxes,
      discount,
      total,
      promoCode,
      bookingRefId: generateBookingRef(),
      status: 'confirmed'
    });

    // Update slot availability
    slot.availableSlots -= quantity;
    await experience.save();

    res.status(201).json({
      success: true,
      message: 'Booking confirmed',
      data: booking
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating booking',
      error: error.message
    });
  }
};

// GET /api/bookings/:id - Get booking by ID
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    
    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.status(200).json({
      success: true,
      data: booking
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching booking',
      error: error.message
    });
  }
};
