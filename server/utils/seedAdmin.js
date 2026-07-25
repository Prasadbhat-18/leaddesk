const User = require('../models/User');

const seedAdmin = async () => {
  try {
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@leaddesk.com';
    const adminPassword = process.env.ADMIN_PASSWORD || 'AdminPassword123!';

    const existingAdmin = await User.findOne({ email: adminEmail });
    if (!existingAdmin) {
      await User.create({
        name: 'LeadDesk Administrator',
        email: adminEmail,
        password: adminPassword,
        role: 'admin'
      });
      console.log(`[Seed Success] Default Admin created with email: ${adminEmail}`);
    } else {
      console.log(`[Seed Info] Admin user already exists: ${adminEmail}`);
    }
  } catch (error) {
    console.error('[Seed Error] Failed to seed default admin:', error.message);
  }
};

module.exports = seedAdmin;
