# Database Setup Guide for ShowmanChef Website

This guide will help you set up a database for your ShowmanChef website. The setup includes all necessary tables, sample data, and configuration options.

## 📋 Table of Contents

1. [Prerequisites](#prerequisites)
2. [Database Options](#database-options)
3. [Environment Configuration](#environment-configuration)
4. [Database Setup](#database-setup)
5. [Schema Overview](#schema-overview)
6. [Sample Data](#sample-data)
7. [Advanced Configuration](#advanced-configuration)
8. [Troubleshooting](#troubleshooting)

## 🔧 Prerequisites

Before setting up the database, ensure you have:

- Node.js installed (version 14 or higher)
- A database server (PostgreSQL, MySQL, or SQLite)
- Basic knowledge of SQL and database management

## 🗄️ Database Options

### Recommended: PostgreSQL
- **Pros**: Robust, feature-rich, excellent for production
- **Install**: `npm install pg`
- **Best for**: Production environments, complex queries

### Alternative: MySQL
- **Pros**: Widely used, good performance
- **Install**: `npm install mysql2`
- **Best for**: Shared hosting, familiar environment

### Simple: SQLite
- **Pros**: File-based, no server setup required
- **Install**: `npm install sqlite3`
- **Best for**: Development, simple deployments

## ⚙️ Environment Configuration

1. **Copy the environment template:**
   ```bash
   cp src/config/env.example .env
   ```

2. **Edit the `.env` file with your database credentials:**
   ```env
   # Database Configuration
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=showmanchef_dev
   DB_USER=your_username
   DB_PASSWORD=your_password
   
   # Node Environment
   NODE_ENV=development
   ```

3. **For production, use these settings:**
   ```env
   NODE_ENV=production
   DB_HOST=your_production_host
   DB_NAME=showmanchef_prod
   DB_SSL=true
   ```

## 🚀 Database Setup

### Option 1: Using the Setup Script

1. **Install your preferred database library:**
   ```bash
   # For PostgreSQL
   npm install pg
   
   # For MySQL
   npm install mysql2
   
   # For SQLite
   npm install sqlite3
   ```

2. **Run the setup script:**
   ```bash
   node src/config/setup-database.js
   ```

### Option 2: Manual Setup

1. **Create the database:**
   ```sql
   CREATE DATABASE showmanchef_dev;
   ```

2. **Run the SQL scripts from the setup file manually**

3. **Insert sample data using the provided functions**

## 📊 Schema Overview

The database includes the following tables:

### Users Table
- **Purpose**: Admin and staff user management
- **Key fields**: email, password_hash, role, first_name, last_name
- **Roles**: admin, chef, staff

### Menu Items Table
- **Purpose**: Restaurant menu management
- **Key fields**: name, description, price, category, image_url, features
- **Categories**: premium, signature, specialty

### Reservations Table
- **Purpose**: Customer booking management
- **Key fields**: customer_name, customer_email, party_size, reservation_date, status
- **Status**: pending, confirmed, cancelled, completed

### Gallery Items Table
- **Purpose**: Image and video gallery management
- **Key fields**: title, description, image_url, type, category, video_id
- **Types**: image, video

### Contact Messages Table
- **Purpose**: Customer inquiry management
- **Key fields**: name, email, message, status, source
- **Sources**: website, email, whatsapp, phone

### Business Hours Table
- **Purpose**: Restaurant operating hours
- **Key fields**: day_of_week, day_name, open_time, close_time, is_closed

## 📝 Sample Data

The setup includes sample data for:

### Menu Items
- Tomahawk Steak ($89) - Premium category
- T-Bone Steak ($65) - Signature category
- Ribeye Steak ($75) - Premium category

### Gallery Items
- Flame-Grilled Tomahawk (Image)
- Tableside Flambé Show (Image)
- Flame Show Performance (Video)

### Business Hours
- Monday-Thursday: 5:00 PM - 10:00 PM
- Friday-Saturday: 5:00 PM - 11:00 PM
- Sunday: 5:00 PM - 9:00 PM

## 🔧 Advanced Configuration

### Using Prisma ORM (Recommended)

1. **Install Prisma:**
   ```bash
   npm install prisma @prisma/client
   npx prisma init
   ```

2. **Configure schema in `prisma/schema.prisma`:**
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   
   generator client {
     provider = "prisma-client-js"
   }
   
   model User {
     id           Int      @id @default(autoincrement())
     email        String   @unique
     passwordHash String
     firstName    String
     lastName     String
     role         Role     @default(STAFF)
     phone        String?
     createdAt    DateTime @default(now())
     updatedAt    DateTime @updatedAt
   }
   
   enum Role {
     ADMIN
     CHEF
     STAFF
   }
   ```

3. **Generate and run migrations:**
   ```bash
   npx prisma migrate dev
   npx prisma generate
   ```

### Using Knex.js Query Builder

1. **Install Knex:**
   ```bash
   npm install knex pg
   ```

2. **Create knexfile.js:**
   ```javascript
   module.exports = {
     development: {
       client: 'postgresql',
       connection: {
         host: process.env.DB_HOST,
         port: process.env.DB_PORT,
         database: process.env.DB_NAME,
         user: process.env.DB_USER,
         password: process.env.DB_PASSWORD,
       },
       migrations: {
         directory: './migrations'
       },
       seeds: {
         directory: './seeds'
       }
     }
   };
   ```

3. **Run migrations and seeds:**
   ```bash
   npx knex migrate:latest
   npx knex seed:run
   ```

## 🔍 Troubleshooting

### Common Issues

1. **Connection Refused**
   - Check if database server is running
   - Verify host and port settings
   - Ensure firewall allows connections

2. **Authentication Failed**
   - Verify username and password
   - Check database user permissions
   - Ensure database exists

3. **SSL Connection Issues**
   - Set `DB_SSL=false` for development
   - Configure proper SSL certificates for production

4. **Permission Denied**
   - Grant necessary permissions to database user
   - Check file permissions for SQLite

### Debug Mode

Enable debug logging by setting:
```env
NODE_ENV=development
DB_LOGGING=true
```

### Testing Connection

Create a test script:
```javascript
import { getDatabaseConnection } from './src/config/database.js';

const testConnection = async () => {
  try {
    const config = getDatabaseConnection();
    console.log('Database config:', config);
    // Add your connection test logic here
  } catch (error) {
    console.error('Connection test failed:', error);
  }
};

testConnection();
```

## 📚 Additional Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Knex.js Documentation](https://knexjs.org/)

## 🤝 Support

If you encounter issues:

1. Check the troubleshooting section above
2. Review the database logs
3. Verify your environment configuration
4. Test with a simple connection script

For additional help, refer to the database library documentation or create an issue in the project repository.

---

**Note**: This setup provides a solid foundation for your ShowmanChef website. You can extend the schema and add more features as your business grows. 