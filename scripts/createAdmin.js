import 'dotenv/config';
import mongoose from 'mongoose';
import colors from 'colors';
import User from '../models/User.js';

const connectDB = async () => {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    throw new Error('MONGODB_URI is not defined in environment variables');
  }

  await mongoose.connect(mongoURI, {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
};

const createAdmin = async () => {
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    throw new Error('ADMIN_EMAIL and ADMIN_PASSWORD must be defined in .env');
  }

  const existingAdmin = await User.findOne({ role: 'admin' });
  if (existingAdmin) {
    console.log('Admin user already exists:'.yellow, existingAdmin.email);
    return;
  }

  const existingUser = await User.findOne({ email: adminEmail });
  if (existingUser) {
    existingUser.role = 'admin';
    existingUser.password = adminPassword;
    existingUser.isActive = true;
    await existingUser.save();

    console.log('Existing user promoted to admin:'.green, existingUser.email);
    return;
  }

  const admin = await User.create({
    name: 'Admin',
    email: adminEmail,
    password: adminPassword,
    role: 'admin'
  });

  console.log('Admin user created successfully:'.green.bold, admin.email);
};

const run = async () => {
  try {
    await connectDB();
    await createAdmin();
  } catch (error) {
    console.error('Failed to create admin user:'.red.bold, error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
    process.exit();
  }
};

run();
