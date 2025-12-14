const Sweet = require('../models/Sweet');
const { Op } = require('sequelize');

const getSweets = async (req, res) => {
  try {
    const sweets = await Sweet.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(sweets);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const getSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findByPk(req.params.id);
    
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    
    res.json(sweet);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const searchSweets = async (req, res) => {
  try {
    const { name, category, minPrice, maxPrice } = req.query;
    
    let whereClause = {};
    
    if (name) {
      whereClause.name = { [Op.like]: `%${name}%` };
    }
    
    if (category) {
      whereClause.category = category;
    }
    
    if (minPrice || maxPrice) {
      whereClause.price = {};
      if (minPrice) whereClause.price[Op.gte] = minPrice;
      if (maxPrice) whereClause.price[Op.lte] = maxPrice;
    }
    
    const sweets = await Sweet.findAll({ where: whereClause });
    res.json(sweets);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const createSweet = async (req, res) => {
  try {
    const { name, category, price, quantity, description } = req.body;
    
    const sweet = await Sweet.create({
      name,
      category,
      price,
      quantity,
      description
    });
    
    res.status(201).json(sweet);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const updateSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findByPk(req.params.id);
    
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    
    const { name, category, price, quantity, description } = req.body;
    
    await sweet.update({
      name: name || sweet.name,
      category: category || sweet.category,
      price: price || sweet.price,
      quantity: quantity !== undefined ? quantity : sweet.quantity,
      description: description || sweet.description
    });
    
    res.json(sweet);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const deleteSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findByPk(req.params.id);
    
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    
    await sweet.destroy();
    res.json({ message: 'Sweet deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const purchaseSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findByPk(req.params.id);
    
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    
    const { quantity } = req.body;
    
    if (sweet.quantity < quantity) {
      return res.status(400).json({ message: 'Insufficient quantity available' });
    }
    
    sweet.quantity -= quantity;
    await sweet.save();
    
    res.json({ message: 'Purchase successful', sweet });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

const restockSweet = async (req, res) => {
  try {
    const sweet = await Sweet.findByPk(req.params.id);
    
    if (!sweet) {
      return res.status(404).json({ message: 'Sweet not found' });
    }
    
    const { quantity } = req.body;
    
    sweet.quantity += quantity;
    await sweet.save();
    
    res.json({ message: 'Restock successful', sweet });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  getSweets,
  getSweet,
  searchSweets,
  createSweet,
  updateSweet,
  deleteSweet,
  purchaseSweet,
  restockSweet
};
