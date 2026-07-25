const mongoose = require('mongoose');

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      minlength: [2, 'Name must be at least 2 characters long']
    },
    email: {
      type: String,
      required: [true, 'Email address is required'],
      trim: true,
      lowercase: true,
      match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,})+$/, 'Please provide a valid email address']
    },
    budget: {
      type: String,
      required: [true, 'Budget range is required'],
      enum: {
        values: ['₹50,000–₹2,00,000', '₹2,00,000–₹5,00,000', '₹5,00,000–₹10,00,000', '₹10,00,000+'],
        message: '{VALUE} is not a supported budget option'
      }
    },
    message: {
      type: String,
      required: [true, 'Enquiry message is required'],
      trim: true,
      minlength: [10, 'Message must be at least 10 characters long']
    },
    status: {
      type: String,
      enum: ['New', 'Contacted', 'Closed'],
      default: 'New'
    }
  },
  {
    timestamps: true
  }
);

leadSchema.index({ createdAt: -1 });
leadSchema.index({ name: 'text', email: 'text' });

const Lead = mongoose.model('Lead', leadSchema);
module.exports = Lead;
