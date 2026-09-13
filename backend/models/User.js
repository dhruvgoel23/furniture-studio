const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, 'Name is required'] },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
  type: String,
  required: true,
  minlength: 8,
  validate: {
    validator: function(v) {
      return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(v);
    },
    message: 'Password must contain uppercase, lowercase, and a number'
  }
},
  role: {
    type: String,
    enum: ['user', 'admin'],
    default: 'user'
  },
 
  refreshToken: 
  { type: String,
     default: null
 },
  
 wishlist: 
 [
  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', 
    default: []
   }
  ]


}, { timestamps: true });

userSchema.pre('save', async function() {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);