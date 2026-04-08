const mongoose = require('mongoose');
const bcryptjs = require('bcryptjs');
require('dotenv').config();

const { User, Grievance, Petition, Notification, Signature, AuditLog } = require('../models');

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/grievance';

// Sample data
const SAMPLE_USERS = [
  {
    name: 'Admin User',
    email: 'admin@gpms.local',
    passwordHash: bcryptjs.hashSync('password123', 10),
    phone: '+1234567890',
    role: 'admin',
    isVerified: true,
    isActive: true
  },
  {
    name: 'Officer John',
    email: 'officer1@gpms.local',
    passwordHash: bcryptjs.hashSync('password123', 10),
    phone: '+1234567891',
    role: 'officer',
    department: 'Public Works',
    isVerified: true,
    isActive: true
  },
  {
    name: 'Officer Sarah',
    email: 'officer2@gpms.local',
    passwordHash: bcryptjs.hashSync('password123', 10),
    phone: '+1234567892',
    role: 'officer',
    department: 'Water Board',
    isVerified: true,
    isActive: true
  },
  {
    name: 'John Citizen',
    email: 'citizen1@example.com',
    passwordHash: bcryptjs.hashSync('password123', 10),
    phone: '+1234567893',
    role: 'user',
    isVerified: true,
    isActive: true
  },
  {
    name: 'Jane Petitioner',
    email: 'citizen2@example.com',
    passwordHash: bcryptjs.hashSync('password123', 10),
    phone: '+1234567894',
    role: 'user',
    isVerified: true,
    isActive: true
  },
  {
    name: 'Officer Michael',
    email: 'officer3@gpms.local',
    passwordHash: bcryptjs.hashSync('password123', 10),
    phone: '+1234567895',
    role: 'officer',
    department: 'Police',
    isVerified: true,
    isActive: true
  },
  {
    name: 'Priya Advocate',
    email: 'citizen3@example.com',
    passwordHash: bcryptjs.hashSync('password123', 10),
    phone: '+1234567896',
    role: 'user',
    isVerified: true,
    isActive: true
  },
  {
    name: 'Rajesh Kumar',
    email: 'citizen4@example.com',
    passwordHash: bcryptjs.hashSync('password123', 10),
    phone: '+1234567897',
    role: 'user',
    isVerified: true,
    isActive: true
  }
];

const SAMPLE_GRIEVANCES = [
  {
    title: 'Street light not working',
    description: 'The street light at 5th cross near the market has been out since 2 weeks, causing safety issues at night',
    category: 'Infrastructure',
    priority: 'high',
    sentiment: 'negative',
    department: 'Public Works',
    status: 'Submitted',
    location: {
      area: '5th Cross Market',
      city: 'Springfield',
      coordinates: {
        type: 'Point',
        coordinates: [-73.9352, 40.7306] // [longitude, latitude]
      }
    },
    mlPredictions: {
      category: { predicted: 'Infrastructure', confidence: 0.89 },
      priority: { predicted: 'high', confidence: 1.0 }
    }
  },
  {
    title: 'Water supply interrupted',
    description: 'Water supply is frequently interrupted in sector 3 residential area. Very difficult for daily activities',
    category: 'Utilities',
    priority: 'high',
    sentiment: 'very_negative',
    department: 'Water Board',
    status: 'Under Review',
    location: {
      area: 'Sector 3 Residential',
      city: 'Springfield',
      coordinates: {
        type: 'Point',
        coordinates: [-73.9280, 40.7489]
      }
    },
    mlPredictions: {
      category: { predicted: 'Utilities', confidence: 0.85 },
      priority: { predicted: 'high', confidence: 1.0 }
    }
  },
  {
    title: 'Illegal vendor blocking footpath',
    description: 'Unlicensed vendor is blocking the footpath near the market, making it difficult for pedestrians',
    category: 'Public Safety',
    priority: 'medium',
    sentiment: 'negative',
    department: 'Police',
    status: 'Submitted',
    location: {
      area: 'Central Market',
      city: 'Springfield',
      coordinates: {
        type: 'Point',
        coordinates: [-73.9368, 40.7514]
      }
    },
    mlPredictions: {
      category: { predicted: 'Public Safety', confidence: 0.76 },
      priority: { predicted: 'medium', confidence: 0.95 }
    }
  },
  {
    title: 'Broken playground equipment',
    description: 'The swings at the community park are broken and unsafe for children to use',
    category: 'Public Works',
    priority: 'medium',
    sentiment: 'negative',
    department: 'Public Works',
    status: 'In Progress',
    location: {
      area: 'Community Park West',
      city: 'Springfield',
      coordinates: {
        type: 'Point',
        coordinates: [-73.9456, 40.7282]
      }
    },
    mlPredictions: {
      category: { predicted: 'Public Works', confidence: 0.82 },
      priority: { predicted: 'medium', confidence: 0.88 }
    }
  },
  {
    title: 'Excellent service from municipality',
    description: 'I want to commend the municipality for quickly resolving the pothole issue on Main Street',
    category: 'Public Service',
    priority: 'low',
    sentiment: 'positive',
    department: 'Admin',
    status: 'Resolved',
    location: {
      area: 'Main Street Downtown',
      city: 'Springfield',
      coordinates: {
        type: 'Point',
        coordinates: [-73.9352, 40.7580]
      }
    },
    mlPredictions: {
      category: { predicted: 'Public Service', confidence: 0.73 },
      priority: { predicted: 'low', confidence: 0.92 }
    }
  }
];

const SAMPLE_PETITIONS = [
  {
    title: 'Improve Public Transportation System',
    description: 'The current public transportation is unreliable and overcrowded. We need better bus routes and frequency.',
    background: 'Many citizens spend over 2 hours commuting daily due to inadequate public transport.',
    successStatement: 'Increase bus frequency to every 15 minutes and expand routes to underserved areas.',
    category: 'Infrastructure',
    target_signatures: 500,
    status: 'Open',
    tags: ['transport', 'infrastructure', 'public-service']
  },
  {
    title: 'Install Solar Panels on Public Buildings',
    description: 'Transition public buildings to renewable energy by installing solar panels',
    background: 'Climate change requires urgent action. Solar panels will reduce electricity costs and emissions.',
    successStatement: 'All government buildings use 50% renewable energy within 3 years.',
    category: 'Environment',
    target_signatures: 1000,
    status: 'In Review',
    tags: ['environment', 'energy', 'sustainability']
  },
  {
    title: 'Build Community Sports Complex',
    description: 'Create a comprehensive sports facility with courts, fields, and gymnasium for the community',
    background: 'Youth in our area lack proper sports facilities. A sports complex will promote health and unity.',
    successStatement: 'New modern sports complex operational with free access for students.',
    category: 'Public Service',
    target_signatures: 300,
    status: 'Open',
    tags: ['sports', 'recreation', 'community']
  }
];

async function clearCollections() {
  try {
    await User.deleteMany({});
    await Grievance.deleteMany({});
    await Petition.deleteMany({});
    await Notification.deleteMany({});
    await Signature.deleteMany({});
    await AuditLog.deleteMany({});
    console.log('✓ Cleared all collections');
  } catch (err) {
    console.error('Error clearing collections:', err.message);
    throw err;
  }
}

async function seedUsers() {
  try {
    const users = await User.insertMany(SAMPLE_USERS);
    console.log(`✓ Seeded ${users.length} users`);
    return users;
  } catch (err) {
    console.error('Error seeding users:', err.message);
    throw err;
  }
}

async function seedGrievances(users) {
  try {
    const grievancesWithUsers = SAMPLE_GRIEVANCES.map((grievance, idx) => ({
      ...grievance,
      user_id: users[idx % users.length]._id,
      assigned_to: idx === 1 || idx === 3 ? users[1]._id : null
    }));
    
    const grievances = await Grievance.insertMany(grievancesWithUsers);
    console.log(`✓ Seeded ${grievances.length} grievances`);
    return grievances;
  } catch (err) {
    console.error('Error seeding grievances:', err.message);
    throw err;
  }
}

async function seedPetitions(users) {
  try {
    const petitionsWithUsers = SAMPLE_PETITIONS.map((petition, idx) => ({
      ...petition,
      user_id: users[idx % users.length]._id
    }));
    
    const petitions = await Petition.insertMany(petitionsWithUsers);
    console.log(`✓ Seeded ${petitions.length} petitions`);
    return petitions;
  } catch (err) {
    console.error('Error seeding petitions:', err.message);
    throw err;
  }
}

async function seedNotifications(users) {
  try {
    const notifications = await Notification.insertMany([
      {
        user_id: users[0]._id,
        title: 'System Update',
        message: 'System maintenance scheduled for tonight',
        type: 'system',
        category: 'status_update',
        priority: 'medium'
      },
      {
        user_id: users[3]._id,
        title: 'Grievance Status Update',
        message: 'Your grievance about street light has been assigned to an officer',
        type: 'grievance',
        category: 'assignment',
        priority: 'high'
      }
    ]);
    console.log(`✓ Seeded ${notifications.length} notifications`);
  } catch (err) {
    console.error('Error seeding notifications:', err.message);
    throw err;
  }
}

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log('✓ Connected to MongoDB\n');

    // Clear existing data
    await clearCollections();

    // Seed data
    const users = await seedUsers();
    await seedGrievances(users);
    await seedPetitions(users);
    await seedNotifications(users);

    console.log('\n✅ Database seeding completed successfully!');
    console.log('\nDefault Credentials:');
    console.log('  Admin Email: admin@gpms.local');
    console.log('  Officer Email: officer1@gpms.local');
    console.log('  Citizen Email: citizen1@example.com');
    console.log('  All passwords: password123\n');

    // Disconnect
    await mongoose.disconnect();
    console.log('✓ Disconnected from MongoDB');
    process.exit(0);

  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
}

// Run seed
seed();
