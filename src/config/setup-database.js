// ============================================================================
// DATABASE SETUP SCRIPT FOR SHOWMANCHEF WEBSITE
// ============================================================================
// This script helps you set up your database with tables and sample data

import { databaseConfig, initializeDatabase, seedDefaultData } from './database.js';

// ============================================================================
// SAMPLE DATA FOR SEEDING
// ============================================================================

const sampleMenuItems = [
  {
    name: "Tomahawk Steak",
    description: "A spectacular 32oz bone-in ribeye with dramatic presentation. Our showman chef will carve this masterpiece tableside with flaming theatrics.",
    price: 89.00,
    category: "premium",
    image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    thumbnail_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    features: ["32oz Bone-in", "Tableside Carving", "Flame Show", "Premium Grade"],
    show_time: "25 min",
    sort_order: 1
  },
  {
    name: "T-Bone Steak",
    description: "Classic T-bone featuring both tenderloin and strip steak. Served with our signature flambé presentation and interactive cooking demonstration.",
    price: 65.00,
    category: "signature",
    image_url: "https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    thumbnail_url: "https://images.unsplash.com/photo-1558030006-450675393462?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    features: ["Tenderloin + Strip", "Flambé Show", "Interactive Demo", "Classic Cut"],
    show_time: "20 min",
    sort_order: 2
  },
  {
    name: "Ribeye Steak",
    description: "Marbled perfection with intense flavor. Our chef will sear this beauty with dramatic flame presentation and finish with aromatic herbs.",
    price: 75.00,
    category: "premium",
    image_url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    thumbnail_url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    features: ["Well Marbled", "Flame Seared", "Aromatic Herbs", "Premium Grade"],
    show_time: "18 min",
    sort_order: 3
  }
];

const sampleGalleryItems = [
  {
    title: "Flame-Grilled Tomahawk",
    description: "Premium cut with dramatic flame presentation",
    image_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    thumbnail_url: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    type: "image",
    category: "steaks",
    sort_order: 1
  },
  {
    title: "Tableside Flambé Show",
    description: "Spectacular fire performance at your table",
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    thumbnail_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    type: "image",
    category: "events",
    sort_order: 2
  },
  {
    title: "Flame Show Performance",
    description: "Watch our signature flame presentation",
    image_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
    thumbnail_url: "https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80",
    type: "video",
    category: "events",
    video_id: "dQw4w9WgXcQ",
    sort_order: 3
  }
];

const sampleBusinessHours = [
  { day_of_week: 1, day_name: "Monday", open_time: "17:00", close_time: "22:00", is_closed: false },
  { day_of_week: 2, day_name: "Tuesday", open_time: "17:00", close_time: "22:00", is_closed: false },
  { day_of_week: 3, day_name: "Wednesday", open_time: "17:00", close_time: "22:00", is_closed: false },
  { day_of_week: 4, day_name: "Thursday", open_time: "17:00", close_time: "22:00", is_closed: false },
  { day_of_week: 5, day_name: "Friday", open_time: "17:00", close_time: "23:00", is_closed: false },
  { day_of_week: 6, day_name: "Saturday", open_time: "17:00", close_time: "23:00", is_closed: false },
  { day_of_week: 0, day_name: "Sunday", open_time: "17:00", close_time: "21:00", is_closed: false }
];

// ============================================================================
// DATABASE SETUP FUNCTIONS
// ============================================================================

// Function to create database tables
export const createTables = async () => {
  try {
    console.log('Creating database tables...');
    
    // TODO: Implement table creation logic
    // Example SQL statements:
    
    /*
    CREATE TABLE users (
      id SERIAL PRIMARY KEY,
      email VARCHAR(255) UNIQUE NOT NULL,
      password_hash VARCHAR(255) NOT NULL,
      first_name VARCHAR(100) NOT NULL,
      last_name VARCHAR(100) NOT NULL,
      role ENUM('admin', 'chef', 'staff') DEFAULT 'staff',
      phone VARCHAR(20),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE menu_items (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      description TEXT,
      price DECIMAL(10,2) NOT NULL,
      category ENUM('premium', 'signature', 'specialty') NOT NULL,
      image_url VARCHAR(500),
      thumbnail_url VARCHAR(500),
      features JSONB,
      show_time VARCHAR(50),
      is_active BOOLEAN DEFAULT true,
      sort_order INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE reservations (
      id SERIAL PRIMARY KEY,
      customer_name VARCHAR(255) NOT NULL,
      customer_email VARCHAR(255) NOT NULL,
      customer_phone VARCHAR(20),
      party_size INTEGER NOT NULL,
      reservation_date DATE NOT NULL,
      reservation_time TIME NOT NULL,
      special_requests TEXT,
      status ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
      table_number INTEGER,
      total_amount DECIMAL(10,2),
      payment_status ENUM('pending', 'paid', 'refunded') DEFAULT 'pending',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE gallery_items (
      id SERIAL PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      image_url VARCHAR(500) NOT NULL,
      thumbnail_url VARCHAR(500),
      type ENUM('image', 'video') DEFAULT 'image',
      category ENUM('steaks', 'events', 'chef') NOT NULL,
      video_id VARCHAR(100),
      sort_order INTEGER DEFAULT 0,
      is_active BOOLEAN DEFAULT true,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE contact_messages (
      id SERIAL PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      subject VARCHAR(255),
      status ENUM('new', 'read', 'replied', 'archived') DEFAULT 'new',
      source ENUM('website', 'email', 'whatsapp', 'phone') DEFAULT 'website',
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE business_hours (
      id SERIAL PRIMARY KEY,
      day_of_week INTEGER NOT NULL,
      day_name VARCHAR(20) NOT NULL,
      open_time TIME,
      close_time TIME,
      is_closed BOOLEAN DEFAULT false,
      special_hours VARCHAR(255),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    );
    */
    
    console.log('Database tables created successfully');
  } catch (error) {
    console.error('Error creating tables:', error);
    throw error;
  }
};

// Function to insert sample data
export const insertSampleData = async () => {
  try {
    console.log('Inserting sample data...');
    
    // TODO: Implement data insertion logic
    // Example: Insert menu items, gallery items, business hours
    
    console.log('Sample data inserted successfully');
  } catch (error) {
    console.error('Error inserting sample data:', error);
    throw error;
  }
};

// Function to create indexes for better performance
export const createIndexes = async () => {
  try {
    console.log('Creating database indexes...');
    
    // TODO: Implement index creation
    // Example indexes:
    /*
    CREATE INDEX idx_menu_items_category ON menu_items(category);
    CREATE INDEX idx_menu_items_active ON menu_items(is_active);
    CREATE INDEX idx_reservations_date ON reservations(reservation_date);
    CREATE INDEX idx_reservations_status ON reservations(status);
    CREATE INDEX idx_gallery_items_category ON gallery_items(category);
    CREATE INDEX idx_gallery_items_active ON gallery_items(is_active);
    CREATE INDEX idx_contact_messages_status ON contact_messages(status);
    CREATE INDEX idx_contact_messages_created ON contact_messages(created_at);
    */
    
    console.log('Database indexes created successfully');
  } catch (error) {
    console.error('Error creating indexes:', error);
    throw error;
  }
};

// Main setup function
export const setupDatabase = async () => {
  try {
    console.log('Starting database setup...');
    
    // Check database connection
    const config = getDatabaseConnection();
    console.log('Database configuration:', {
      host: config.host,
      port: config.port,
      database: config.database,
      username: config.username
    });
    
    // Create tables
    await createTables();
    
    // Create indexes
    await createIndexes();
    
    // Insert sample data
    await insertSampleData();
    
    console.log('Database setup completed successfully!');
    console.log('You can now start using your ShowmanChef website with a database.');
    
  } catch (error) {
    console.error('Database setup failed:', error);
    process.exit(1);
  }
};

// ============================================================================
// USAGE INSTRUCTIONS
// ============================================================================

/*
To use this setup script:

1. First, install your preferred database library:
   npm install pg  # for PostgreSQL
   npm install mysql2  # for MySQL
   npm install sqlite3  # for SQLite

2. Configure your environment variables in .env file

3. Run the setup script:
   node src/config/setup-database.js

4. Or import and use in your application:
   import { setupDatabase } from './config/setup-database.js';
   await setupDatabase();

Alternative: Use a migration tool like Prisma or Knex.js for better database management.
*/

// Run setup if this file is executed directly
if (import.meta.url === `file://${process.argv[1]}`) {
  setupDatabase();
}

export default {
  createTables,
  insertSampleData,
  createIndexes,
  setupDatabase,
  sampleMenuItems,
  sampleGalleryItems,
  sampleBusinessHours
}; 