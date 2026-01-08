# Zimbrean Rent Car - Project TODO

## Database & Backend
- [x] Design and implement database schema (users, cars, bookings, offices)
- [x] Create custom phone authentication system
- [x] Implement password hashing and validation
- [x] Build booking management API procedures
- [x] Create car catalog API procedures
- [x] Implement admin procedures for booking confirmation
- [ ] Add email/SMS notification system

## Authentication System
- [x] Phone number registration with +373 XXX XXX XX format validation
- [x] Password validation (minimum 6 characters)
- [x] Login system with phone number and password
- [x] Password recovery via SMS
- [x] Session management with JWT

## User Interface - Public Pages
- [x] Hero section with premium dark theme (#0D0D0D background, purple accents #8A3FFC)
- [x] Header with logo, navigation menu, and booking button
- [x] About company section with statistics
- [x] Car catalog display with filters (All, Business, Premium, Luxury, Electric)
- [x] Car cards with images, specifications, and pricing
- [x] Contact form and information section
- [x] Mobile responsive design

## User Interface - User Features
- [x] Registration form with phone number validation
- [x] Login form
- [x] Password recovery flow
- [x] Personal cabinet dashboard
- [x] Active bookings list with status display
- [x] Completed bookings history
- [x] Booking detail view
- [x] New booking button and flow

## Booking Flow
- [x] Car selection interface
- [x] Booking form with date/time pickers
- [x] Office location selector (Chisinau center)
- [x] Booking confirmation page
- [ ] Email notification on booking creation
- [ ] SMS notification on booking creation

## Admin Panel
- [x] Admin authentication and role checking
- [x] Bookings management dashboard
- [x] Booking confirmation interface
- [x] Status update functionality (Awaiting confirmation → Confirmed → Vehicle issued)
- [x] User document verification workflow
- [x] Booking search and filtering

## Testing & Deployment
- [x] Write vitest tests for authentication
- [x] Write vitest tests for booking procedures
- [x] Test complete booking flow
- [x] Test admin panel functionality
- [x] Create final checkpoint


## Multilingual Support
- [x] Create translation files for Russian, Romanian, and English
- [x] Implement i18n context and hooks
- [x] Add language switcher component to header
- [x] Translate all UI pages and components (Home, Login, Register, Dashboard, BookCar, ForgotPassword, Admin)
- [x] Store language preference in localStorage
- [x] Test multilingual functionality


## New Features - Phase 2

### UI/UX Improvements
- [x] Green highlight for "Vehicle Issued" status in admin panel
- [x] "Learn More" button → "Requirements" section with rental requirements
- [x] Price filter in car catalog (min-max slider)
- [ ] Mobile responsive design optimization for all pages
- [ ] User profile page with photo upload and verification status

### Authentication & Verification
- [ ] Google OAuth integration for registration/login
- [ ] User account verification system (passport, driver's license, phone, email)
- [ ] Verification status badge in user profile
- [ ] Admin verification approval workflow
- [ ] Verification notification to user when approved

### Booking Management
- [x] Booking cancellation feature in personal cabinet
- [x] Cancellation confirmation dialog
- [ ] Refund policy display before cancellation
- [ ] Booking history with cancellation records

### Admin Panel - Car Management
- [x] Add new car form (brand, model, category, price, fuel type, seats, transmission)
- [x] Edit existing car details
- [x] Delete car from catalog
- [ ] Upload car images
- [x] View all cars in admin panel

### Admin Panel - Office Management
- [x] Add new office location
- [x] Edit office details (address, phone, working hours)
- [x] Delete office
- [x] View all offices

### Admin Panel - Pricing Policies
- [x] Create discount rules by rental duration
- [x] Set percentage discounts (e.g., 7-20 days = 10%, 21+ days = 15%)
- [x] View all active pricing policies
- [x] Edit pricing policies
- [x] Delete pricing policies
- [ ] Apply policies automatically to bookings

### Admin Panel - User Verification
- [ ] View pending verification requests
- [ ] Approve/reject user verification
- [ ] View uploaded documents (passport, license)
- [ ] Send verification status notification to user
- [ ] View verification history

### Admin Panel - Statistics
- [ ] Total revenue
- [ ] Bookings by status
- [ ] Most popular cars
- [ ] User registration trends
- [ ] Verification approval rate

### User Profile
- [ ] Upload profile photo
- [ ] Edit personal information (name, email, address)
- [ ] View verification status
- [ ] View account creation date
- [ ] View total bookings count
- [ ] Download verification documents
- [ ] View verification history

### Verification System
- [ ] Passport upload and validation
- [ ] Driver's license upload and validation
- [ ] Phone number verification
- [ ] Email verification
- [ ] Document expiry date tracking
- [ ] Automatic re-verification reminder

### Pricing & Discounts
- [ ] Calculate discounts based on rental duration
- [ ] Display discount percentage in booking form
- [ ] Show original and discounted price
- [ ] Apply discounts automatically
- [ ] Display discount rules to users

### Mobile Optimization
- [ ] Mobile-friendly header with hamburger menu
- [ ] Touch-optimized buttons and forms
- [ ] Responsive car catalog grid
- [ ] Mobile-friendly booking form
- [ ] Mobile-friendly admin panel
- [ ] Responsive dashboard
- [ ] Mobile-friendly price filter

### Notifications
- [ ] Email notification when account verified
- [ ] SMS notification when account verified
- [ ] Email notification for booking cancellation
- [ ] In-app notification system
