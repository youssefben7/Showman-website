// Database Configuration for ShowmanChef Website
// This file contains all database-related configurations and connection settings

// ============================================================================
// DATABASE CONNECTION CONFIGURATION
// ============================================================================

export const databaseConfig = {
  // Main database connection settings
  development: {
    // Replace with your actual database credentials
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432, // Default PostgreSQL port
    database: process.env.DB_NAME || 'showmanchef_dev',
    username: process.env.DB_USER || 'your_username',
    password: process.env.DB_PASSWORD || 'your_password',
    
    // Connection pool settings
    pool: {
      min: 2,
      max: 10,
      acquire: 30000,
      idle: 10000
    },
    
    // SSL configuration (required for production)
    ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false,
    
    // Logging configuration
    logging: process.env.NODE_ENV === 'development' ? console.log : false
  },

  production: {
    // Production database settings
    host: process.env.DB_HOST,
    port: process.env.DB_PORT || 5432,
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    
    pool: {
      min: 5,
      max: 20,
      acquire: 30000,
      idle: 10000
    },
    
    ssl: { rejectUnauthorized: false },
    logging: false
  }
};

// ============================================================================
// DATABASE SCHEMA DEFINITIONS
// ============================================================================

// User/Admin table structure
export const userSchema = {
  tableName: 'users',
  columns: {
    id: 'SERIAL PRIMARY KEY',
    email: 'VARCHAR(255) UNIQUE NOT NULL',
    password_hash: 'VARCHAR(255) NOT NULL',
    first_name: 'VARCHAR(100) NOT NULL',
    last_name: 'VARCHAR(100) NOT NULL',
    role: "ENUM('admin', 'chef', 'staff') DEFAULT 'staff'",
    phone: 'VARCHAR(20)',
    created_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    updated_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP'
  }
};

// Menu items table structure
export const menuItemSchema = {
  tableName: 'menu_items',
  columns: {
    id: 'SERIAL PRIMARY KEY',
    name: 'VARCHAR(255) NOT NULL',
    description: 'TEXT',
    price: 'DECIMAL(10,2) NOT NULL',
    category: "ENUM('premium', 'signature', 'specialty') NOT NULL",
    image_url: 'VARCHAR(500)',
    thumbnail_url: 'VARCHAR(500)',
    features: 'JSONB', // Store features as JSON array
    show_time: 'VARCHAR(50)',
    is_active: 'BOOLEAN DEFAULT true',
    sort_order: 'INTEGER DEFAULT 0',
    created_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    updated_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP'
  }
};

// Reservations/Bookings table structure
export const reservationSchema = {
  tableName: 'reservations',
  columns: {
    id: 'SERIAL PRIMARY KEY',
    customer_name: 'VARCHAR(255) NOT NULL',
    customer_email: 'VARCHAR(255) NOT NULL',
    customer_phone: 'VARCHAR(20)',
    party_size: 'INTEGER NOT NULL',
    reservation_date: 'DATE NOT NULL',
    reservation_time: 'TIME NOT NULL',
    special_requests: 'TEXT',
    status: "ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending'",
    table_number: 'INTEGER',
    total_amount: 'DECIMAL(10,2)',
    payment_status: "ENUM('pending', 'paid', 'refunded') DEFAULT 'pending'",
    created_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    updated_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP'
  }
};

// Gallery items table structure
export const galleryItemSchema = {
  tableName: 'gallery_items',
  columns: {
    id: 'SERIAL PRIMARY KEY',
    title: 'VARCHAR(255) NOT NULL',
    description: 'TEXT',
    image_url: 'VARCHAR(500) NOT NULL',
    thumbnail_url: 'VARCHAR(500)',
    type: "ENUM('image', 'video') DEFAULT 'image'",
    category: "ENUM('steaks', 'events', 'chef') NOT NULL",
    video_id: 'VARCHAR(100)', // YouTube video ID
    sort_order: 'INTEGER DEFAULT 0',
    is_active: 'BOOLEAN DEFAULT true',
    created_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    updated_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP'
  }
};

// Contact messages table structure
export const contactMessageSchema = {
  tableName: 'contact_messages',
  columns: {
    id: 'SERIAL PRIMARY KEY',
    name: 'VARCHAR(255) NOT NULL',
    email: 'VARCHAR(255) NOT NULL',
    message: 'TEXT NOT NULL',
    subject: 'VARCHAR(255)',
    status: "ENUM('new', 'read', 'replied', 'archived') DEFAULT 'new'",
    source: "ENUM('website', 'email', 'whatsapp', 'phone') DEFAULT 'website'",
    created_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    updated_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP'
  }
};

// Business hours table structure
export const businessHoursSchema = {
  tableName: 'business_hours',
  columns: {
    id: 'SERIAL PRIMARY KEY',
    day_of_week: 'INTEGER NOT NULL', // 0=Sunday, 1=Monday, etc.
    day_name: 'VARCHAR(20) NOT NULL',
    open_time: 'TIME',
    close_time: 'TIME',
    is_closed: 'BOOLEAN DEFAULT false',
    special_hours: 'VARCHAR(255)', // For holidays or special events
    created_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP',
    updated_at: 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP'
  }
};

// ============================================================================
// DATABASE INITIALIZATION FUNCTIONS
// ============================================================================

// Function to initialize database tables
export const initializeDatabase = async () => {
  try {
    console.log('Initializing database...');
    
    // TODO: Add your database initialization logic here
    // This could include:
    // - Creating tables if they don't exist
    // - Inserting default data
    // - Setting up indexes
    // - Creating stored procedures
    
    console.log('Database initialized successfully');
  } catch (error) {
    console.error('Database initialization failed:', error);
    throw error;
  }
};

// Function to seed default data
export const seedDefaultData = async () => {
  try {
    console.log('Seeding default data...');
    
    // TODO: Add your data seeding logic here
    // This could include:
    // - Default menu items
    // - Default business hours
    // - Default gallery items
    // - Admin user creation
    
    console.log('Default data seeded successfully');
  } catch (error) {
    console.error('Data seeding failed:', error);
    throw error;
  }
};

// ============================================================================
// DATABASE QUERY HELPERS
// ============================================================================

// Helper function to get database connection
export const getDatabaseConnection = () => {
  const env = process.env.NODE_ENV || 'development';
  return databaseConfig[env];
};

// Helper function to execute queries
export const executeQuery = async (query, params = []) => {
  try {
    // TODO: Implement your database query execution logic
    // This could use any database library like:
    // - pg (PostgreSQL)
    // - mysql2 (MySQL)
    // - sqlite3 (SQLite)
    // - Prisma ORM
    // - Sequelize ORM
    
    console.log('Executing query:', query);
    console.log('With parameters:', params);
    
    // Placeholder return
    return { success: true, data: [] };
  } catch (error) {
    console.error('Query execution failed:', error);
    throw error;
  }
};

// ============================================================================
// ENVIRONMENT VARIABLES SETUP
// ============================================================================

/*
Add these environment variables to your .env file:

# Database Configuration
DB_HOST=localhost
DB_PORT=5432
DB_NAME=showmanchef
DB_USER=your_username
DB_PASSWORD=your_password

# Database URL (alternative for some ORMs)
DATABASE_URL=postgresql://username:password@localhost:5432/showmanchef

# Node Environment
NODE_ENV=development

# Optional: Database SSL
DB_SSL=true
*/

// ============================================================================
// DATABASE LIBRARY RECOMMENDATIONS
// ============================================================================

/*
Recommended database libraries for this project:

1. PostgreSQL with pg library:
   npm install pg

2. Prisma ORM (recommended for type safety):
   npm install prisma @prisma/client

3. Sequelize ORM:
   npm install sequelize pg pg-hstore

4. Knex.js query builder:
   npm install knex pg

5. For MongoDB (alternative):
   npm install mongodb mongoose

Choose based on your preferences and requirements.
*/

// ============================================================================
// MIGRATION AND SEEDING SETUP
// ============================================================================

/*
Create these additional files for database management:

1. migrations/ - Database schema changes
2. seeds/ - Default data insertion
3. database.js - Connection and configuration (this file)
4. models/ - Data models and relationships

Example migration file structure:
migrations/
  ├── 001_create_users_table.sql
  ├── 002_create_menu_items_table.sql
  ├── 003_create_reservations_table.sql
  └── 004_create_gallery_items_table.sql

Example seed file structure:
seeds/
  ├── 001_default_menu_items.sql
  ├── 002_default_business_hours.sql
  └── 003_default_gallery_items.sql
*/

export default {
  databaseConfig,
  userSchema,
  menuItemSchema,
  reservationSchema,
  galleryItemSchema,
  contactMessageSchema,
  businessHoursSchema,
  initializeDatabase,
  seedDefaultData,
  getDatabaseConnection,
  executeQuery
}; 