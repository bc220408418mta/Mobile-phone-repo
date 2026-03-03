const router = require('express').Router();
const Mobile = require('../models/Mobile');

// INSERT a mobile phone record
router.post('/', async (req, res) => {
  try {
    const mobile = new Mobile(req.body);
    await mobile.save();
    res.json({ success: true, message: 'Mobile added successfully', mobile });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// RETRIEVE ALL mobile phone records
router.get('/', async (req, res) => {
  try {
    const mobiles = await Mobile.find().sort({ createdAt: -1 });
    res.json(mobiles);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Records where price > 10,000 AND < 20,000
router.get('/range', async (req, res) => {
  try {
    const mobiles = await Mobile.find({ price: { $gt: 10000, $lt: 20000 } }).sort({ price: 1 });
    res.json(mobiles);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// Records where price > 20,000
router.get('/premium', async (req, res) => {
  try {
    const mobiles = await Mobile.find({ price: { $gt: 20000 } }).sort({ price: 1 });
    res.json(mobiles);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// DELETE a mobile record
router.delete('/:id', async (req, res) => {
  try {
    await Mobile.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
