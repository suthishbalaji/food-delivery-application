const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Food = require('./models/Food');

dotenv.config();

const sampleFoods = [
    {
        name: "Classic Cheeseburger",
        description: "Juicy beef patty with sharp cheddar, lettuce, tomato, and our secret sauce.",
        price: 12.99,
        category: "Burgers",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=800",
        rating: 4.5
    },
    {
        name: "Margherita Pizza",
        description: "Fresh mozzarella, San Marzano tomatoes, and basil on a hand-stretched crust.",
        price: 15.50,
        category: "Pizza",
        image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&q=80&w=800",
        rating: 4.8
    },
    {
        name: "Caesar Salad",
        description: "Crisp romaine lettuce, garlic croutons, and Parmesan cheese with creamy Caesar dressing.",
        price: 9.25,
        category: "Salads",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&q=80&w=800",
        rating: 4.2
    },
    {
        name: "Spicy Tuna Roll",
        description: "Fresh tuna with spicy mayo, cucumber, and avocado in a seaweed wrap.",
        price: 14.00,
        category: "Sushi",
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&q=80&w=800",
        rating: 4.7
    },
    {
        name: "Pasta Carbonara",
        description: "Traditional Italian pasta with pancetta, eggs, Pecorino Romano, and black pepper.",
        price: 16.75,
        category: "Pasta",
        image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&q=80&w=800",
        rating: 4.6
    },
    {
        name: "Tandoori Chicken",
        description: "Chicken marinated in yogurt and spices, roasted to perfection in a tandoor.",
        price: 18.00,
        category: "Indian",
        image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&q=80&w=800",
        rating: 4.9
    },
    {
        name: "Avocado Toast",
        description: "Sourdough bread topped with mashed avocado, chili flakes, and a poached egg.",
        price: 11.50,
        category: "Breakfast",
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&q=80&w=800",
        rating: 4.4
    },
    {
        name: "Greek Salad",
        description: "Cucumbers, tomatoes, olives, and feta cheese with extra virgin olive oil.",
        price: 10.50,
        category: "Salads",
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&q=80&w=800",
        rating: 4.3
    },
    {
        name: "BBQ Chicken Wings",
        description: "Crispy wings tossed in smokey barbecue sauce, served with ranch dressing.",
        price: 13.99,
        category: "Appetizers",
        image: "https://images.unsplash.com/photo-1567620832903-9fc6debc209f?auto=format&fit=crop&q=80&w=800",
        rating: 4.6
    },
    {
        name: "Steak Frites",
        description: "Grilled ribeye steak served with crispy golden fries and herb butter.",
        price: 24.50,
        category: "Main Course",
        image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&q=80&w=800",
        rating: 4.9
    },
    {
        name: "Chocolate Lava Cake",
        description: "Warm chocolate cake with a molten center, served with vanilla ice cream.",
        price: 8.50,
        category: "Desserts",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&q=80&w=800",
        rating: 4.8
    },
    {
        name: "Iced Caramel Macchiato",
        description: "Rich espresso with creamy milk and a sweet caramel drizzle over ice.",
        price: 5.25,
        category: "Beverages",
        image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?auto=format&fit=crop&q=80&w=800",
        rating: 4.7
    },
    {
        name: "Sushi Boat Deluxe",
        description: "Assorted nigiri, sashimi, and specialty rolls served on a wooden boat.",
        price: 45.00,
        category: "Sushi",
        image: "https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&q=80&w=800",
        rating: 4.9
    },
    {
        name: "Mousaka",
        description: "Layers of eggplant, spiced meat, and béchamel sauce, baked to perfection.",
        price: 18.50,
        category: "Greek",
        image: "https://images.unsplash.com/photo-1544124499-58912cbddaad?auto=format&fit=crop&q=80&w=800",
        rating: 4.6
    },
    {
        name: "Dim Sum Basket",
        description: "Variety of steamed dumplings including shrimp, pork, and vegetable.",
        price: 14.50,
        category: "Chinese",
        image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?auto=format&fit=crop&q=80&w=800",
        rating: 4.5
    },
    {
        name: "Pad Thai",
        description: "Stir-fried rice noodles with tofu, shrimp, peanuts, and bean sprouts.",
        price: 13.99,
        category: "Thai",
        image: "https://images.unsplash.com/photo-1559311648-d46f4d8593d8?auto=format&fit=crop&q=80&w=800",
        rating: 4.7
    }
];

const seedDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB for seeding...');

        await Food.deleteMany({});
        console.log('Cleared existing food items.');

        await Food.insertMany(sampleFoods);
        console.log('Sample food items seeded successfully.');

        mongoose.connection.close();
    } catch (error) {
        console.error('Error seeding database:', error);
    }
};

seedDB();
