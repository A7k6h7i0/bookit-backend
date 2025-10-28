import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Experience from './src/models/Experience.js';

dotenv.config();

const sampleExperiences = [
  {
    name: "Kayaking",
    location: "Udupi",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800",
    basePrice: 999,
    about: "Scenic routes, trained guides, and safety briefing. Minimum age 10. Helmet and life jackets along with an expert will accompany in kayaking.",
    minAge: 10,
    slots: [
      { date: "Oct 22", time: "07:00 am", availableSlots: 4, totalSlots: 10, price: 999 },
      { date: "Oct 22", time: "09:00 am", availableSlots: 2, totalSlots: 10, price: 999 },
      { date: "Oct 22", time: "11:00 am", availableSlots: 5, totalSlots: 10, price: 999 },
      { date: "Oct 22", time: "01:00 pm", availableSlots: 0, totalSlots: 10, price: 999 },
      { date: "Oct 23", time: "07:00 am", availableSlots: 8, totalSlots: 10, price: 999 },
      { date: "Oct 23", time: "09:00 am", availableSlots: 6, totalSlots: 10, price: 999 },
      { date: "Oct 24", time: "07:00 am", availableSlots: 10, totalSlots: 10, price: 999 },
      { date: "Oct 25", time: "09:00 am", availableSlots: 7, totalSlots: 10, price: 999 }
    ]
  },
  {
    name: "Kayaking",
    location: "Udupi, Karnataka",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    image: "https://images.unsplash.com/photo-1517649763962-0c623066013b?w=800",
    basePrice: 999,
    about: "Paddle through serene backwaters surrounded by mangroves. Perfect for beginners and experienced paddlers alike.",
    minAge: 10,
    slots: [
      { date: "Oct 22", time: "06:00 am", availableSlots: 5, totalSlots: 8, price: 999 },
      { date: "Oct 22", time: "08:00 am", availableSlots: 3, totalSlots: 8, price: 999 },
      { date: "Oct 23", time: "06:00 am", availableSlots: 8, totalSlots: 8, price: 999 },
      { date: "Oct 24", time: "06:00 am", availableSlots: 6, totalSlots: 8, price: 999 }
    ]
  },
  {
    name: "Nandi Hills Sunrise",
    location: "Bangalore",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800",
    basePrice: 899,
    about: "Experience the breathtaking sunrise from Nandi Hills. Includes guided trek and breakfast.",
    minAge: 12,
    slots: [
      { date: "Oct 22", time: "04:00 am", availableSlots: 10, totalSlots: 15, price: 899 },
      { date: "Oct 23", time: "04:00 am", availableSlots: 12, totalSlots: 15, price: 899 },
      { date: "Oct 24", time: "04:00 am", availableSlots: 15, totalSlots: 15, price: 899 },
      { date: "Oct 25", time: "04:00 am", availableSlots: 8, totalSlots: 15, price: 899 }
    ]
  },
  {
    name: "Coffee Trail",
    location: "Coorg",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    image: "https://images.unsplash.com/photo-1447933601403-0c6688de566e?w=800",
    basePrice: 1299,
    about: "Walk through lush coffee plantations, learn about coffee cultivation, and taste fresh brew.",
    minAge: 8,
    slots: [
      { date: "Oct 22", time: "09:00 am", availableSlots: 6, totalSlots: 12, price: 1299 },
      { date: "Oct 22", time: "02:00 pm", availableSlots: 4, totalSlots: 12, price: 1299 },
      { date: "Oct 23", time: "09:00 am", availableSlots: 10, totalSlots: 12, price: 1299 },
      { date: "Oct 24", time: "09:00 am", availableSlots: 12, totalSlots: 12, price: 1299 }
    ]
  },
  {
    name: "Boat Cruise",
    location: "Sunderban",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
    basePrice: 999,
    about: "Cruise through the mangrove forests and spot wildlife. Includes lunch and safety equipment.",
    minAge: 5,
    slots: [
      { date: "Oct 22", time: "10:00 am", availableSlots: 20, totalSlots: 30, price: 999 },
      { date: "Oct 22", time: "03:00 pm", availableSlots: 15, totalSlots: 30, price: 999 },
      { date: "Oct 23", time: "10:00 am", availableSlots: 25, totalSlots: 30, price: 999 }
    ]
  },
  {
    name: "Bunjee Jumping",
    location: "Manali",
    description: "Curated small-group experience. Certified guide. Safety first with gear included.",
    image: "https://images.unsplash.com/photo-1519748771451-a94c596fad67?auto=format&fit=crop&w=800&q=80",
    basePrice: 999,
    about: "Take the ultimate leap of faith from 50 meters. Professional instructors and safety gear provided.",
    minAge: 18,
    slots: [
      { date: "Oct 22", time: "11:00 am", availableSlots: 5, totalSlots: 10, price: 999 },
      { date: "Oct 22", time: "02:00 pm", availableSlots: 3, totalSlots: 10, price: 999 },
      { date: "Oct 23", time: "11:00 am", availableSlots: 8, totalSlots: 10, price: 999 }
    ]
  }
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Experience.deleteMany({});
    console.log('🗑️  Cleared existing experiences');

    // Insert sample data
    await Experience.insertMany(sampleExperiences);
    console.log('✅ Sample experiences added successfully');

    console.log(`📊 Total experiences: ${sampleExperiences.length}`);
    
    mongoose.connection.close();
    console.log('👋 Database connection closed');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
