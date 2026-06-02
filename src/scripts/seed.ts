import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User } from '../models/User';
import { Employee } from '../models/Employee';
import { Inspection } from '../models/Inspection';
import { Assignment } from '../models/Assignment';
import { Report } from '../models/Report';
import { Notification } from '../models/Notification';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27717/project_monitoring';

const seed = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB.');

    console.log('Cleaning existing data...');
    await User.deleteMany({});
    await Employee.deleteMany({});
    await Inspection.deleteMany({});
    await Assignment.deleteMany({});
    await Report.deleteMany({});
    await Notification.deleteMany({});

    // Create Admin
    const admin = new User({
      name: 'System Admin',
      email: 'admin@epil.gov.in',
      password: 'password123',
      phone: '9876543210',
      role: 'Admin',
      status: 'active',
    });
    await admin.save();
    console.log('Created Admin User: admin@epil.gov.in / password123');

    // Create Requester
    const requester = new User({
      name: 'Project Client',
      email: 'requester@client.com',
      password: 'password123',
      phone: '9876543211',
      role: 'Requester',
      status: 'active',
    });
    await requester.save();
    console.log('Created Requester User: requester@client.com / password123');

    // Create EPIL Employee User
    const epilUser = new User({
      name: 'Rohan Sharma',
      email: 'rohan@epil.gov.in',
      password: 'password123',
      phone: '9876543212',
      role: 'EPIL Employee',
      status: 'active',
    });
    await epilUser.save();
    console.log('Created EPIL Employee User: rohan@epil.gov.in / password123');

    // Create Concius Employee User
    const conciusUser = new User({
      name: 'Amit Patel',
      email: 'amit@concius.com',
      password: 'password123',
      phone: '9876543213',
      role: 'Concius Employee',
      status: 'active',
    });
    await conciusUser.save();
    console.log('Created Concius Employee User: amit@concius.com / password123');

    // Create EPIL Employee profile
    const epilEmployee = new Employee({
      name: 'Rohan Sharma',
      department: 'Quality Assurance',
      designation: 'Senior Inspector',
      mobile: '9876543212',
      role: 'EPIL Employee',
      status: 'active',
      user: epilUser._id,
    });
    await epilEmployee.save();
    console.log('Created Employee profile for Rohan Sharma');

    // Create Concius Employee profile
    const conciusEmployee = new Employee({
      name: 'Amit Patel',
      department: 'Safety Auditing',
      designation: 'Site Assessor',
      mobile: '9876543213',
      role: 'Concius Employee',
      status: 'active',
      user: conciusUser._id,
    });
    await conciusEmployee.save();
    console.log('Created Employee profile for Amit Patel');

    console.log('🚀 Database seeding completed successfully.');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seed();
