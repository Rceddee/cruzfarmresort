'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Calendar, User, Phone, Mail, Users, ArrowLeft, CheckCircle } from 'lucide-react';
import styles from './booking.module.css';
import Navbar from '@/components/Navbar';
import { db } from '@/lib/firebase';
import { doc, setDoc, collection, query, where, getDocs } from 'firebase/firestore';
import { z } from 'zod';
import { DayPicker, DateRange } from 'react-day-picker';
import 'react-day-picker/dist/style.css';
import { format, eachDayOfInterval, isBefore, startOfDay } from 'date-fns';
import emailjs from '@emailjs/browser';

const schema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(10, 'Please enter a valid phone number'),
  checkIn: z.string().min(1, 'Check-in date is required'),
  checkOut: z.string().min(1, 'Check-out date is required'),
  guests: z.coerce.number().min(1, 'Must have at least 1 guest').max(100, 'Maximum 100 guests'),
  type: z.enum(['day-tour', 'overnight']),
  notes: z.string().optional(),
});

type BookingForm = z.infer<typeof schema>;

export default function BookingPage() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '',
    checkIn: '', checkOut: '', guests: '' as string | number,
    type: 'day-tour' as 'day-tour' | 'overnight', notes: ''
  });
  const [dateRange, setDateRange] = useState<DateRange | undefined>();
  const [disabledDates, setDisabledDates] = useState<Date[]>([]);
  const [errors, setErrors] = useState<Partial<Record<keyof BookingForm, string>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [refNum, setRefNum] = useState('');

  // Fetch approved bookings to block out dates
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const q = query(collection(db, 'bookings'), where('status', '==', 'approved'));
        const snap = await getDocs(q);
        let blocked: Date[] = [];
        snap.forEach(doc => {
          const data = doc.data();
          if (data.checkIn && data.checkOut) {
            const interval = eachDayOfInterval({
              start: new Date(data.checkIn),
              end: new Date(data.checkOut)
            });
            blocked = [...blocked, ...interval];
          }
        });
        setDisabledDates(blocked);
      } catch (err) {
        console.error("Failed to fetch disabled dates", err);
      }
    };
    fetchBookings();
  }, []);

  const today = new Date().toISOString().split('T')[0];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    // Sync dateRange back to form before validation
    const currentForm = {
      ...form,
      checkIn: dateRange?.from ? format(dateRange.from, 'yyyy-MM-dd') : '',
      checkOut: dateRange?.to ? format(dateRange.to, 'yyyy-MM-dd') : '',
    };

    const result = schema.safeParse(currentForm);
    if (!result.success) {
      const newErrors: Record<string, string> = {};
      result.error.issues.forEach(issue => {
        if (issue.path[0]) newErrors[String(issue.path[0])] = issue.message;
      });
      setErrors(newErrors);
      return;
    }

    setLoading(true);

    try {
      const ref = 'CFR-' + Date.now().toString().slice(-6);
      const newBooking = { 
        ...result.data, 
        ref, 
        status: 'pending', 
        createdAt: new Date().toISOString() 
      };

      await setDoc(doc(db, 'bookings', ref), newBooking);

      // Send automated email confirmation via EmailJS
      if (
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID && 
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID && 
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
      ) {
        await emailjs.send(
          process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID,
          process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID,
          {
            name: newBooking.name,
            email: newBooking.email,
            refNum: newBooking.ref,
            checkIn: newBooking.checkIn,
            checkOut: newBooking.checkOut,
            guests: newBooking.guests,
            type: newBooking.type === 'day-tour' ? 'Day Tour' : 'Overnight Stay',
          },
          process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
        ).catch(err => console.error('EmailJS failed:', err));
      }

      setRefNum(ref);
      setSubmitted(true);
    } catch (error) {
      console.error('Error saving booking:', error);
      alert('Failed to submit booking. Please try again or contact us directly.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <>
        <Navbar />
        <div className={styles.successPage}>
          <div className={styles.successCard}>
            <div className={styles.successIcon}><CheckCircle size={60} /></div>
            <h1 className={styles.successTitle}>Booking Submitted!</h1>
            <p className={styles.successDesc}>
              Thank you, <strong>{form.name}</strong>! Your reservation request has been received.
              Our team will review and confirm your booking shortly.
            </p>
            <div className={styles.refBox}>
              <span className={styles.refLabel}>Reference Number</span>
              <span className={styles.refNum}>{refNum}</span>
            </div>
            <p className={styles.successNote}>
              You can reach us on Facebook Messenger for faster confirmation.
            </p>
            <div className={styles.successActions}>
              <Link href="/" className="btn-primary" id="success-home-btn">Back to Home</Link>
              <a href="https://m.me/CruzFarmPrivateResort" target="_blank" rel="noopener noreferrer" className="btn-secondary" id="success-messenger-btn" style={{background:'#0084ff', border:'none'}}>
                Message Us
              </a>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <div className={styles.page}>
        <div className={styles.heroBg}>
          <img src="/img/Pavilion.jpg" alt="Resort Pavilion" className={styles.heroBgImg} />
          <div className={styles.heroBgOverlay} />
        </div>

        <div className={styles.content}>
          <div className={styles.header}>
            <Link href="/" className={styles.back} id="booking-back-btn">
              <ArrowLeft size={18} /> Back to Resort
            </Link>
            <h1 className={styles.title}>Reserve Your Stay</h1>
            <p className={styles.subtitle}>Fill out the form below and we&apos;ll confirm your booking shortly.</p>
          </div>

          <div className={styles.formCard}>
            <form onSubmit={handleSubmit} className={styles.form}>

              {/* Personal Info */}
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Personal Information</h2>
                <div className={styles.grid2}>
                  <div className={styles.field}>
                    <label className={styles.label}><User size={15}/> Full Name *</label>
                    <input id="booking-name" name="name" type="text" placeholder="Juan dela Cruz"
                      className={`${styles.input} ${errors.name ? styles.inputError : ''}`} value={form.name} onChange={handleChange} />
                    {errors.name && <span className={styles.errorText}>{errors.name}</span>}
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}><Phone size={15}/> Phone Number *</label>
                    <input id="booking-phone" name="phone" type="tel" placeholder="09XX XXX XXXX"
                      className={`${styles.input} ${errors.phone ? styles.inputError : ''}`} value={form.phone} onChange={handleChange} />
                    {errors.phone && <span className={styles.errorText}>{errors.phone}</span>}
                  </div>
                  <div className={`${styles.field} ${styles.fullWidth}`}>
                    <label className={styles.label}><Mail size={15}/> Email Address *</label>
                    <input id="booking-email" name="email" type="email" placeholder="juan@email.com"
                      className={`${styles.input} ${errors.email ? styles.inputError : ''}`} value={form.email} onChange={handleChange} />
                    {errors.email && <span className={styles.errorText}>{errors.email}</span>}
                  </div>
                </div>
              </div>

              {/* Booking Details */}
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Booking Details</h2>
                <div className={styles.grid2}>
                  <div className={styles.field}>
                    <label className={styles.label}>Booking Type *</label>
                    <select id="booking-type" name="type" className={styles.input} value={form.type} onChange={handleChange}>
                      <option value="day-tour">Day Tour</option>
                      <option value="overnight">Overnight Stay</option>
                    </select>
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label}><Users size={15}/> Number of Guests *</label>
                    <input id="booking-guests" name="guests" type="number" min="1" max="100" placeholder="e.g. 20"
                      className={`${styles.input} ${errors.guests ? styles.inputError : ''}`} value={form.guests} onChange={handleChange} />
                    {errors.guests && <span className={styles.errorText}>{errors.guests}</span>}
                  </div>
                  <div className={`${styles.field} ${styles.fullWidth}`}>
                    <label className={styles.label}>
                      <Calendar size={15}/> Select Check-in and Check-out Dates *
                    </label>
                    <div className={`${styles.calendarWrapper} ${errors.checkIn || errors.checkOut ? styles.calendarError : ''}`}>
                      <DayPicker
                        mode="range"
                        selected={dateRange}
                        onSelect={setDateRange}
                        disabled={[
                          { before: startOfDay(new Date()) }, // Disable past dates
                          ...disabledDates
                        ]}
                        numberOfMonths={2}
                        className={styles.rdpCustom}
                      />
                    </div>
                    {(errors.checkIn || errors.checkOut) && (
                      <span className={styles.errorText}>Please select a valid check-in and check-out date range.</span>
                    )}
                    <div className={styles.dateSummary}>
                      <div className={styles.dateBox}>
                        <span className={styles.dateBoxLabel}>Check-in</span>
                        <span className={styles.dateBoxValue}>
                          {dateRange?.from ? format(dateRange.from, 'MMM dd, yyyy') : '--'}
                        </span>
                      </div>
                      <div className={styles.dateBox}>
                        <span className={styles.dateBoxLabel}>Check-out</span>
                        <span className={styles.dateBoxValue}>
                          {dateRange?.to ? format(dateRange.to, 'MMM dd, yyyy') : '--'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Special Requests</h2>
                <div className={styles.field}>
                  <label className={styles.label}>Additional Notes (Optional)</label>
                  <textarea id="booking-notes" name="notes" rows={4} placeholder="Any special requests or questions..."
                    className={`${styles.input} ${styles.textarea}`} value={form.notes} onChange={handleChange} />
                </div>
              </div>

              <div className={styles.notice}>
                <p>📌 Pricing is <strong>To Be Announced</strong>. Our team will contact you to confirm rates and availability after submission.</p>
              </div>

              <button type="submit" className={`btn-primary ${styles.submitBtn}`} id="booking-submit-btn" disabled={loading}>
                {loading ? 'Submitting...' : 'Submit Booking Request'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
