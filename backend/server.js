
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '50mb' }));

// Logging middleware
app.use((req, res, next) => {
  console.log(`${req.method} ${req.path}`);
  next();
});

// MongoDB Connection
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://TheWardrobePlug:thewardrobeplug@thewardrobeplugcluster.vtaoa0n.mongodb.net/wardrobe-plug?appName=TheWardrobePlugCluster';

mongoose.connect(MONGODB_URI)
  .then(() => console.log('✅ Connected to Wardrobe Plug DB'))
  .catch(err => {
    console.error('❌ DB Connection Error:', err.message);
    process.exit(1);
  });

// --- Schemas ---
const UserSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  avatar: String,
  gender: { type: String, enum: ['male', 'female', 'other'], default: 'other' }
});

const ClothingItemSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  name: String,
  description: String,
  condition: String,
  category: String,
  imageUrl: String,
  images: [String],
  tags: [String],
  color: String,
  isPublic: { type: Boolean, default: true },
  gender: String,
  ownerName: String,
  ownerAvatar: String
});

const SwapRequestSchema = new mongoose.Schema({
  fromUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  toUserId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  requestedItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'ClothingItem' },
  offeredItemId: { type: mongoose.Schema.Types.ObjectId, ref: 'ClothingItem' },
  status: { type: String, enum: ['pending', 'accepted', 'declined'], default: 'pending' },
  timestamp: { type: Date, default: Date.now }
});

const ChatMessageSchema = new mongoose.Schema({
  swapId: { type: mongoose.Schema.Types.ObjectId, ref: 'SwapRequest' },
  senderId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  text: String,
  timestamp: { type: Date, default: Date.now }
});

const User = mongoose.model('User', UserSchema);
const ClothingItem = mongoose.model('ClothingItem', ClothingItemSchema);
const SwapRequest = mongoose.model('SwapRequest', SwapRequestSchema);
const ChatMessage = mongoose.model('ChatMessage', ChatMessageSchema);

// --- Routes ---

// Auth
app.post('/api/auth/register', async (req, res) => {
  console.log('🚀 Register request body:', req.body); // <-- log incoming data
  try {
    const user = new User(req.body);
    await user.save();
    console.log('✅ Saved user to DB:', user); // <-- confirm save
    res.status(201).json(user);
  } catch (err) { 
    console.error('❌ Error saving user:', err.message);
    res.status(400).json({ error: err.message }); 
  }
});
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password });
    if (user) res.json(user);
    else res.status(401).json({ error: 'Invalid email or password' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Wardrobe
app.get('/api/items/:userId', async (req, res) => {
  try {
    const items = await ClothingItem.find({ userId: req.params.userId }).sort({ _id: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/items', async (req, res) => {
  try {
    const item = new ClothingItem(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) { 
    res.status(400).json({ error: err.message }); 
  }
});

app.delete('/api/items/:id', async (req, res) => {
  try {
    await ClothingItem.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Swap Feed
app.get('/api/swaps/feed', async (req, res) => {
  try {
    const { gender, userId } = req.query;
    const query = { isPublic: true };
    if (userId) query.userId = { $ne: userId };
    if (gender && gender !== 'other') query.gender = gender;
    
    const items = await ClothingItem.find(query);
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Swap Logic
app.post('/api/swaps/request', async (req, res) => {
  try {
    const swap = new SwapRequest(req.body);
    await swap.save();
    res.status(201).json(swap);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.get('/api/swaps/inbox/:userId', async (req, res) => {
  try {
    const requests = await SwapRequest.find({ 
      $or: [
        { toUserId: req.params.userId },
        { fromUserId: req.params.userId }
      ]
    }).sort({ timestamp: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/swaps/:id', async (req, res) => {
  try {
    const { status } = req.body;
    const swap = await SwapRequest.findByIdAndUpdate(req.params.id, { status }, { new: true });
    res.json(swap);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Messaging
app.get('/api/messages/:swapId', async (req, res) => {
  try {
    const messages = await ChatMessage.find({ swapId: req.params.swapId }).sort({ timestamp: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/messages', async (req, res) => {
  try {
    const msg = new ChatMessage(req.body);
    await msg.save();
    res.status(201).json(msg);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));
