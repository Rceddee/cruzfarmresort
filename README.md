cruzfarmresort-4v3x6qj3i-rceddees-projects.vercel.app

Cruz's Farm Private Resort - Booking System 🌴
A modern, full-stack resort booking and management system built for **Cruz's Farm Private Resort** located in Angat, Bulacan. This application provides a seamless experience for guests to explore the resort and submit reservation requests, while offering administrators a powerful dashboard to manage bookings in real-time.

✨ Key Features

 For Guests
Beautiful UI/UX: A stunning, responsive landing page featuring smooth scroll animations, a masonry photo gallery with full-screen lightbox, and detailed amenity lists.
Smart Booking Calendar: An interactive booking form powered by `react-day-picker`. It connects directly to the database to automatically disable dates that are already booked, preventing double-booking.
Data Validation: Strict form validation using `zod` ensures all guest information (names, emails, phone numbers) is formatted correctly before submission.
Automated Notifications: Guests receive beautiful, HTML-formatted confirmation and status update emails directly in their inbox.

 For Administrators
Secure Login: Protected admin route utilizing Firebase Authentication.
Real-Time Dashboard: A live-updating control panel powered by Firestore `onSnapshot` listeners. New bookings appear instantly without refreshing the page.
Status Management: One-click Approve/Decline actions that automatically trigger customized EmailJS notifications to the guest.
Data Export: Built-in functionality to export all booking data to a cleanly formatted `.csv` file for external record-keeping.

 🛠️ Tech Stack
Framework: Next.js 16 (App Router & Turbopack)
Language: TypeScript
Styling: CSS Modules & responsive modern layouts
Database: Firebase Cloud Firestore (NoSQL)
Authentication: Firebase Auth
Email Service: EmailJS
Components & Utilities: Lucide React (Icons), date-fns (Date formatting), file-saver (CSV Generation)
