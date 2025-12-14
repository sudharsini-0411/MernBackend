const Recharge = require('../models/rechargeModel');
const User = require('../models/userModel');

exports.createRecharge = async (req, res) => {
  try {
    const { userId, productId, amount, accountNumber } = req.body;
    
    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ error: 'User not found' });
    
    const product = await require('../models/productModel').findById(productId);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    
    const rechargeAmount = amount || product.price;
    
    if (user.balance < rechargeAmount) {
      return res.status(400).json({ error: 'Insufficient balance' });
    }

    const transactionId = 'TXN' + Date.now() + Math.random().toString(36).substr(2, 5);
    
    const recharge = new Recharge({
      userId, productId, amount: rechargeAmount, accountNumber, transactionId
    });
    
    await recharge.save();
    
    user.balance -= rechargeAmount;
    await user.save();
    
    recharge.status = 'success';
    await recharge.save();
    
    res.status(201).json(recharge);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

exports.getRecharges = async (req, res) => {
  try {
    const recharges = await Recharge.find()
      .populate('userId', 'name email')
      .populate('productId', 'name provider');
    res.json(recharges);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getUserRecharges = async (req, res) => {
  try {
    const recharges = await Recharge.find({ userId: req.params.userId })
      .populate('productId', 'name provider');
    res.json(recharges);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};