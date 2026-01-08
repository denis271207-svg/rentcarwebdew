import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const connection = await mysql.createConnection(process.env.DATABASE_URL);
const db = drizzle(connection);

console.log("Seeding database...");

// Seed offices
await connection.query(`
  INSERT INTO offices (name, address, city, phone, email, workingHours) VALUES
  ('Zimbrean Rent Car - Central Office', 'Stefan cel Mare 123, Chisinau', 'Chisinau', '+373 60 123 456', 'info@zimbrean.md', 'Monday - Sunday: 8:00 - 22:00')
  ON DUPLICATE KEY UPDATE name=name;
`);

// Seed cars
await connection.query(`
  INSERT INTO cars (name, brand, model, category, pricePerDay, fuelType, seats, transmission, imageUrl, description, available) VALUES
  ('BMW 5 Series', 'BMW', '5 Series', 'business', '85.00', 'Petrol', 5, 'Automatic', 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop', 'Premium business sedan with advanced features', true),
  ('Mercedes-Benz E-Class', 'Mercedes-Benz', 'E-Class', 'premium', '95.00', 'Diesel', 5, 'Automatic', 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop', 'Luxury and comfort combined', true),
  ('Audi A6', 'Audi', 'A6', 'business', '90.00', 'Diesel', 5, 'Automatic', 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop', 'Sophisticated design and technology', true),
  ('BMW 7 Series', 'BMW', '7 Series', 'luxury', '150.00', 'Petrol', 5, 'Automatic', 'https://images.unsplash.com/photo-1555215695-3004980ad54e?w=400&h=300&fit=crop', 'Ultimate luxury experience', true),
  ('Tesla Model 3', 'Tesla', 'Model 3', 'electric', '120.00', 'Electric', 5, 'Automatic', 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=400&h=300&fit=crop', 'Eco-friendly electric sedan', true),
  ('Mercedes-Benz S-Class', 'Mercedes-Benz', 'S-Class', 'luxury', '180.00', 'Petrol', 5, 'Automatic', 'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=400&h=300&fit=crop', 'The pinnacle of luxury', true),
  ('Volkswagen Passat', 'Volkswagen', 'Passat', 'business', '65.00', 'Diesel', 5, 'Automatic', 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=400&h=300&fit=crop', 'Reliable and comfortable', true),
  ('Audi e-tron', 'Audi', 'e-tron', 'electric', '140.00', 'Electric', 5, 'Automatic', 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop', 'Electric luxury SUV', true)
  ON DUPLICATE KEY UPDATE name=name;
`);

console.log("Database seeded successfully!");
await connection.end();
