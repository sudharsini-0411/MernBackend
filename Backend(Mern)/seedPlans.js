const mongoose = require('mongoose');
const Product = require('./src/models/productModel');
require('dotenv').config();

const plans = [
  { "operator": "jio", "price": 61, "description": "6GB Data Add-on", "category": "data" },
  { "operator": "jio", "price": 121, "description": "12GB Data Add-on", "category": "data" },
  { "operator": "airtel", "price": 98, "description": "5GB Data Add-on", "category": "data" },
  { "operator": "airtel", "price": 148, "description": "15GB Data Add-on", "category": "data" },
  { "operator": "vi", "price": 75, "description": "4GB Data Pack", "category": "data" },
  { "operator": "vi", "price": 199, "description": "20GB Data Booster", "category": "data" },
  { "operator": "bsnl", "price": 56, "description": "3GB Data Add-on", "category": "data" },
  { "operator": "bsnl", "price": 98, "description": "10GB Data Booster", "category": "data" },
  { "operator": "jio", "price": 10, "description": "₹7.47 Talktime", "category": "talktime" },
  { "operator": "jio", "price": 20, "description": "₹14.95 Talktime", "category": "talktime" },
  { "operator": "airtel", "price": 20, "description": "₹14.95 Talktime", "category": "talktime" },
  { "operator": "airtel", "price": 50, "description": "₹39.37 Talktime", "category": "talktime" },
  { "operator": "vi", "price": 10, "description": "₹7.47 Talktime", "category": "talktime" },
  { "operator": "vi", "price": 30, "description": "₹22.42 Talktime", "category": "talktime" },
  { "operator": "bsnl", "price": 20, "description": "₹15 Talktime", "category": "talktime" },
  { "operator": "bsnl", "price": 50, "description": "₹39 Talktime", "category": "talktime" },
  { "operator": "jio", "price": 119, "description": "1.5GB/Day + Talktime + SMS, 14 Days", "category": "combo" },
  { "operator": "jio", "price": 199, "description": "2GB/Day + 100 SMS/Day, 23 Days", "category": "combo" },
  { "operator": "airtel", "price": 155, "description": "Unlimited Calls + 1GB + SMS, 24 Days", "category": "combo" },
  { "operator": "airtel", "price": 199, "description": "1GB/Day + Calls + Benefits, 24 Days", "category": "combo" },
  { "operator": "vi", "price": 149, "description": "1GB Total + Calls, 20 Days", "category": "combo" },
  { "operator": "vi", "price": 199, "description": "1GB/Day + Calls, 28 Days", "category": "combo" },
  { "operator": "bsnl", "price": 187, "description": "2GB/Day + Calls, 28 Days", "category": "combo" },
  { "operator": "bsnl", "price": 247, "description": "3GB/Day + Calls, 30 Days", "category": "combo" },
  { "operator": "jio", "price": 249, "description": "1.5GB/Day + Unlimited Calls, 28 Days", "category": "unlimited" },
  { "operator": "jio", "price": 666, "description": "1.5GB/Day + Unlimited + OTT, 84 Days", "category": "unlimited" },
  { "operator": "airtel", "price": 299, "description": "1.5GB/Day + Unlimited Calls, 28 Days", "category": "unlimited" },
  { "operator": "airtel", "price": 719, "description": "1.5GB/Day + Unlimited Calls, 84 Days", "category": "unlimited" },
  { "operator": "vi", "price": 289, "description": "Unlimited Calls + Night Free + 4GB", "category": "unlimited" },
  { "operator": "vi", "price": 475, "description": "1.5GB/Day + Unlimited + Weekend Rollover", "category": "unlimited" },
  { "operator": "bsnl", "price": 429, "description": "1GB/Day + Unlimited Calls, 84 Days", "category": "unlimited" },
  { "operator": "bsnl", "price": 599, "description": "5GB/Day + OTT + Unlimited", "category": "unlimited" },
  { "operator": "jio", "price": 155, "description": "2GB Total Data + Calls, 28 Days", "category": "combo" },
  { "operator": "airtel", "price": 455, "description": "6GB Data + Unlimited Calls, 84 Days", "category": "unlimited" },
  { "operator": "vi", "price": 129, "description": "Data Add-on, 10GB", "category": "data" },
  { "operator": "bsnl", "price": 395, "description": "Unlimited Calls + 2GB/Day, 71 Days", "category": "unlimited" }
];

async function seedPlans() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/rechargeapp');
    console.log('Connected to MongoDB');
    
    await Product.deleteMany({});
    console.log('Cleared existing plans');
    
    await Product.insertMany(plans);
    console.log(`Added ${plans.length} plans successfully`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding plans:', error);
    process.exit(1);
  }
}

seedPlans();