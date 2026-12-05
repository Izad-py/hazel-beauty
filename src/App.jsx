import { useState, useEffect } from 'react';
import './App.css';
import {
  PROMOTION,
  OPENING_HOURS,
  SERVICE_CATEGORIES,
  INITIAL_SERVICES,
  INITIAL_STAFF,
  GALLERY_ITEMS,
    HERO_SLIDES,
    ARTISTS_DIRECTORY,
  calculateDiscountedPrice,
} from './data/hazelData';

const STORAGE_KEYS = {
  SERVICES: 'webhazel_services_v8',
  BOOKINGS: 'webhazel_bookings_v1',
  USERS: 'webhazel_users_v1',
  CURRENT_USER: 'webhazel_session_v1',
  PROMO: 'webhazel_promo_v1',
  HOURS: 'webhazel_hours_v1',
};

export default function App() {
  const [page, setPage] = useState('home');
    const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    if (page !== 'home') return;
    const timer = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [page]);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('nails');
  const [selectedServiceDetail, setSelectedServiceDetail] = useState(null);

  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SERVICES);
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const [promo] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.PROMO);
    return saved ? JSON.parse(saved) : PROMOTION;
  });

  const [hours] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.HOURS);
    return saved ? JSON.parse(saved) : OPENING_HOURS;
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    return saved ? JSON.parse(saved) : [];
  });

  const [users, setUsers] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.USERS);
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 'admin-1',
            firstName: 'Hazel',
            lastName: 'Admin',
            email: 'admin@hazelnails.co.uk',
            password: 'AdminHazel2026!',
            role: 'admin',
            phone: 'To be added',
          },
        ];
  });

  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return saved ? JSON.parse(saved) : null;
  });
useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.SERVICES, JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(currentUser));
    } else {
      localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
  }, [currentUser]);

    const [bookingCategoryId, setBookingCategoryId] = useState('nails');
 

  const [bookingServiceId, setBookingServiceId] = useState(INITIAL_SERVICES[0].id);
  const [staffList, setStaffList] = useState(ARTISTS_DIRECTORY);
  const [bookingStaffId, setBookingStaffId] = useState(ARTISTS_DIRECTORY[0].id);
  const [bookingNotes, setBookingNotes] = useState('');
    const [staffBlocks, setStaffBlocks] = useState(() => {
    const saved = localStorage.getItem('webhazel_staff_blocks_v1');
    return saved ? JSON.parse(saved) : [];
  });
  const [activityLogs, setActivityLogs] = useState(() => {
    const saved = localStorage.getItem('webhazel_logs_v1');
    return saved ? JSON.parse(saved) : [];
  });
  const [blockForm, setBlockForm] = useState({ date: '', startTime: '10:00', endTime: '12:00', reason: '' });
  const [rescheduleTarget, setRescheduleTarget] = useState({ id: '', date: '', time: '' });

  useEffect(() => {
    localStorage.setItem('webhazel_staff_blocks_v1', JSON.stringify(staffBlocks));
  }, [staffBlocks]);

  useEffect(() => {
    localStorage.setItem('webhazel_logs_v1', JSON.stringify(activityLogs));
  }, [activityLogs]);

  const sendTelegramAlert = async (text) => {
    const botToken = import.meta.env.VITE_TELEGRAM_BOT_TOKEN;
    const chatId = import.meta.env.VITE_TELEGRAM_CHAT_ID;
    if (!botToken || !chatId) return;
    const host = ['api', 'telegram', 'org'].join('.');
    const telegramUrl = 'https://' + host + '/bot' + botToken + '/sendMessage';
    try {
      const res = await fetch(telegramUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: 'HAZEL SALON ALERT:\n\n' + text,
        }),
      });
      const data = await res.json();
      if (!data.ok) alert('Telegram Error: ' + data.description);
    } catch (err) {
      alert('Telegram Network Error: ' + err.message);
    }
  };

  const sendHazelEmail = async ({ toEmail, toName, subject, messageBody }) => {
    if (!toEmail) return;

    const htmlContent = `
      <div style="font-family: Georgia, serif; background-color: #FAF6F0; padding: 36px 20px; color: #3B2E25;">
        <div style="max-width: 560px; margin: 0 auto; background: #FFFFFF; border: 1px solid #E5D9C8; padding: 36px;">
          <p style="font-size: 11px; letter-spacing: 3px; text-transform: uppercase; color: #C2A378; margin: 0 0 8px;">HAZEL NAIL &amp; BEAUTY • ST ALBANS</p>
          <h2 style="font-weight: normal; font-size: 26px; margin: 0 0 20px; color: #3B2E25;">${subject}</h2>
          <p style="font-family: Arial, sans-serif; font-size: 14px; line-height: 1.8; color: #5C4D42; white-space: pre-line;">Dear ${toName || 'Guest'},\n\n${messageBody}</p>
          <hr style="border: none; border-top: 1px solid #E5D9C8; margin: 28px 0;" />
          <p style="font-family: Arial, sans-serif; font-size: 12px; color: #8A7A6D; margin: 0;">
            Warmest regards,<br/>
            <strong>Hazel Nail &amp; Beauty</strong><br/>
            St Albans, Hertfordshire • AL4 0UX<br/>
            Instagram: @hazel.beauty.stalbans
          </p>
        </div>
      </div>
    `;

    try {
      const res = await fetch('/api/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          toEmail,
          toName,
          subject,
          htmlContent,
        }),
      });
      if (!res.ok) {
        const errText = await res.text();
        alert('Email Server Error (' + res.status + '): ' + errText);
      }
    } catch (err) {
      alert('Email Network Error: ' + err.message);
    }
  };


  const downloadCalendarInvite = (booking) => {
    const startClean =
      booking.date.replace(/-/g, '') + 'T' + booking.time.replace(':', '') + '00';
    const icsContent = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'BEGIN:VEVENT',
      `SUMMARY:Hazel Nail & Beauty — ${booking.serviceName}`,
      `DTSTART:${startClean}`,
      'LOCATION:Hazel Nail & Beauty, St Albans, Hertfordshire, AL4 0UX, UK',
      `DESCRIPTION:Appointment Ref: ${booking.id} with ${booking.staffName || 'Hazel Artist'}`,
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\n');

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `Hazel-Appointment-${booking.id}.ics`;
    link.click();
  };

  const handleForgotPassword = () => {
    setAuthMessage('');
    if (!authForm.email) {
      setAuthMessage('Please enter your email address above, then click Forgot Password.');
      return;
    }
    const found = users.find(
      (u) => u.email.toLowerCase() === authForm.email.toLowerCase()
    );
    if (!found) {
      setAuthMessage('No account found with this email address.');
      return;
    }
    const tempPass = 'Hazel' + Math.floor(1000 + Math.random() * 9000) + '!';
    setUsers(
      users.map((u) => (u.id === found.id ? { ...u, password: tempPass } : u))
    );
    sendHazelEmail({
      toEmail: found.email,
      toName: found.firstName,
      subject: 'Password Reset — Hazel Nail & Beauty',
      messageBody: `We received a request to reset your account password.\n\nYour new temporary password is: ${tempPass}\n\nPlease sign in at www.hazelbeauty.co.uk using this password.`,
    });
    setAuthMessage('A temporary password has been sent to your email.');
  };

  const addNotificationLog = (message) => {
    const entry = {
      id: Date.now(),
      time: new Date().toLocaleString('en-GB', { timeZone: 'Europe/London' }),
      message,
    };
    setActivityLogs((prev) => [entry, ...prev]);
    sendTelegramAlert(message);
  };

  const [bookingDate, setBookingDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().slice(0, 10);
  });
  const [bookingTime, setBookingTime] = useState('');

  const [bookingFeedback, setBookingFeedback] = useState({ type: '', text: '' });

  const [authMode, setAuthMode] = useState('login');
  const [authForm, setAuthForm] = useState({
    firstName: '',
    lastName: '',
    dob: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [authMessage, setAuthMessage] = useState('');
  const [contactSent, setContactSent] = useState(false);

  const navigate = (targetPage, serviceObj = null) => {
    if (serviceObj) setSelectedServiceDetail(serviceObj);
    setPage(targetPage);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const startBookingForService = (serviceId) => {
      
    
    {
    const targetSvc = services.find((s) => s.id === serviceId);
    if (targetSvc) setBookingCategoryId(targetSvc.categoryId);
    setBookingServiceId(serviceId);
    setBookingTime('');
    setBookingFeedback({ type: '', text: '' });
    navigate('book');
  };

    setBookingServiceId(serviceId);
    setBookingTime('');
    setBookingFeedback({ type: '', text: '' });
    navigate('book');
  };
  const getAvailableSlots = (dateStr, serviceId, staffId) => {
    if (!dateStr) return [];
    const dateObj = new Date(dateStr + 'T12:00:00');
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const daySchedule = hours.find((h) => h.day === dayNames[dateObj.getDay()]);
    if (!daySchedule || daySchedule.isClosed) return [];

    const service = services.find((s) => s.id === serviceId);
    const duration = service ? service.durationMinutes : 45;
    const staff = staffList.find((st) => st.id === staffId) || staffList[0];



        const toMinutes = (hhmm) => {
      if (!hhmm || typeof hhmm !== 'string') return 0;
      const [h, m] = hhmm.split(':').map(Number);
      return h * 60 + m;
    };
    const toHHMM = (mins) =>
      `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`;

    const openMin = toMinutes(daySchedule.open || '09:00');
    const closeMin = toMinutes(daySchedule.close || '18:00');
    const breakStartMin = toMinutes(staff?.breakStart || '13:00');
    const breakEndMin = toMinutes(staff?.breakEnd || '13:45');

    const existingForDay = bookings.filter(
      (b) => b.date === dateStr && b.staffId === staff.id && b.status !== 'cancelled'
    );
     
     const blocksForDay = staffBlocks.filter(
      (blk) => blk.date === dateStr && blk.staffId === staff.id
    );
    const slots = [];
    for (let t = openMin; t + duration <= closeMin; t += 30) {
      const endT = t + duration;
      if (t < breakEndMin && endT > breakStartMin) continue;
      const isBlocked = blocksForDay.some((blk) => {
        const bStart = toMinutes(blk.startTime);
        const bEnd = toMinutes(blk.endTime);
        return t < bEnd && endT > bStart;
      });
      if (isBlocked) continue;
      
      const overlaps = existingForDay.some((b) => {
        const bStart = toMinutes(b.time);
        return t < bStart + b.durationMinutes && endT > bStart;
      });
      if (!overlaps) slots.push(toHHMM(t));
    }
    return slots;
    };                              

      const handleConfirmBooking = () => {
        
    if (!currentUser) {
      setBookingFeedback({
        type: 'error',
        text: 'Please sign in or create a customer account before confirming.',
      });
      return;
    }
    if (!bookingDate || !bookingTime) {
      setBookingFeedback({
        type: 'error',
        text: 'Please select both a date and an available time slot.',
      });
      return;
    }
    const latestSlots = getAvailableSlots(bookingDate, bookingServiceId, bookingStaffId);
    if (!latestSlots.includes(bookingTime)) {
      setBookingFeedback({
        type: 'error',
        text: 'This time slot is no longer available. Please choose another time.',
      });
      return;
    }

    const service = services.find((s) => s.id === bookingServiceId);
    const chosenStaff = staffList.find((st) => st.id === bookingStaffId) || staffList;
    const finalPrice = calculateDiscountedPrice(service.basePrice, promo);
    const newBooking = {
      id: 'HZL-' + Math.floor(100000 + Math.random() * 900000),
      customerId: currentUser.id,
      customerName: `${currentUser.firstName} ${currentUser.lastName}`,
      customerEmail: currentUser.email,
      serviceId: service.id,
      serviceName: service.name,
      staffId: chosenStaff.id,
      staffName: chosenStaff.name,
      date: bookingDate,
      time: bookingTime,
      durationMinutes: service.durationMinutes,
      originalPrice: service.basePrice,
      finalPrice,
      customerNotes: bookingNotes,
      status: 'confirmed',
    };

    setBookings([newBooking, ...bookings]);
    setBookingTime('');
    setBookingNotes('');

    addNotificationLog(
      `✨ NEW BOOKING (${newBooking.id})\n👤 Client: ${newBooking.customerName} (${currentUser.phone || newBooking.customerEmail})\n💅 Treatment: ${newBooking.serviceName}\n🎨 Artist: ${newBooking.staffName}\n📅 Date: ${newBooking.date} at ${newBooking.time}\n💷 Total: £${newBooking.finalPrice}${bookingNotes ? `\n📝 Notes: ${bookingNotes}` : ''}`
    );

    sendHazelEmail({
      toEmail: newBooking.customerEmail,
      toName: newBooking.customerName,
      subject: `Appointment Confirmed (${newBooking.id}) — Hazel Nail & Beauty`,
      messageBody: `Your appointment at Hazel Nail & Beauty is confirmed!\n\n• Reference: ${newBooking.id}\n• Treatment: ${newBooking.serviceName}\n• Artist: ${newBooking.staffName}\n• Date & Time: ${newBooking.date} at ${newBooking.time}\n• Total Payable at Salon: £${newBooking.finalPrice}\n• Location: St Albans, Hertfordshire, AL4 0UX\n\nReminder: Please let us know at least 24 hours in advance if you need to reschedule. We look forward to welcoming you!`,
    });

    setBookingFeedback({
      type: 'success',
      text: `Appointment confirmed (${newBooking.id}) for ${service.name} on ${bookingDate} at ${newBooking.time}.`,
    });
  };


    
     const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthMessage('');
    if (authMode === 'login') {
      const found = users.find(
        (u) => u.email.toLowerCase() === authForm.email.toLowerCase() && u.password === authForm.password
      );
      if (!found) {
        setAuthMessage('Invalid email address or password.');
        return;
      }
      if (found.role === 'staff' && !found.isApproved) {
        setAuthMessage('Your Staff account is awaiting Admin approval.');
        return;
      }
      setCurrentUser(found);
      navigate(found.role === 'admin' ? 'admin' : found.role === 'staff' ? 'staff' : 'account');
      return;
    }
    if (authForm.password.length < 8) {
      setAuthMessage('Password must be at least 8 characters long.');
      return;
    }
    if (authForm.password !== authForm.confirmPassword) {
      setAuthMessage('Passwords do not match.');
      return;
    }
    if (users.some((u) => u.email.toLowerCase() === authForm.email.toLowerCase())) {
      setAuthMessage('An account with this email already exists.');
      return;
    }
    const isStaffReg = authForm.accountType === 'staff';
    const staffProfileId = 'staff-' + Date.now();
    const newUser = {
      id: isStaffReg ? staffProfileId : 'cust-' + Date.now(),
      firstName: authForm.firstName,
      lastName: authForm.lastName,
      dob: authForm.dob,
      email: authForm.email,
      phone: authForm.phone,
      password: authForm.password,
      role: isStaffReg ? 'staff' : 'customer',
      specialtyCategory: authForm.specialtyCategory || 'nails',
      isApproved: !isStaffReg,
    };
    setUsers([...users, newUser]);
    if (isStaffReg) {
      setStaffList([
        ...staffList,
        {
          id: staffProfileId,
          name: `${authForm.firstName} ${authForm.lastName}`,
          role: 'Beauty Specialist',
          specialtyCategory: authForm.specialtyCategory || 'nails',
          avatar: '/images/nail-1.jpg',
          bio: 'Hazel Beauty Specialist',
          active: false,
          breakStart: '13:00',
          breakEnd: '13:45',
        },
      ]);
      addNotificationLog(`New Staff registration: ${newUser.firstName} ${newUser.lastName} (Pending Admin Approval)`);
      setAuthMode('login');
      setAuthMessage('Staff registration submitted. Please wait for Admin approval before signing in.');
      return;
    }

        sendHazelEmail({
      toEmail: newUser.email,
      toName: newUser.firstName,
      subject: 'Welcome to Hazel Nail & Beauty — Your Sanctuary in St Albans',
      messageBody:
        'Welcome to the Hazel family! We are truly delighted to have you with us.\n\nAt Hazel Nail & Beauty in St Albans, every appointment is crafted as a calm, unhurried ritual tailored just for you. You can now book and manage your visits anytime through your account, and enjoy our 25% Opening Celebration offer on nail treatments.\n\nWe look forward to welcoming you soon!',
    });

        sendHazelEmail({
      toEmail: currentUser.email,
      toName: currentUser.firstName,
      subject: `Appointment Confirmed (${newBooking.id}) — Hazel Nail & Beauty`,
      messageBody: `Your appointment at Hazel Nail & Beauty is confirmed!\n\n• Reference: ${newBooking.id}\n• Treatment: ${newBooking.serviceName}\n• Artist: ${newBooking.staffName}\n• Date & Time: ${newBooking.date} at ${newBooking.time}\n• Total Payable at Salon: £${newBooking.finalPrice}\n• Location: St Albans, Hertfordshire, AL4 0UX\n\nReminder: Please let us know at least 24 hours in advance if you need to reschedule. We look forward to welcoming you!`,
    });


    setCurrentUser(newUser);
    navigate('account');
  };

  const selectedBookingService = services.find((s) => s.id === bookingServiceId) || services[0];
  const availableSlots = getAvailableSlots(bookingDate, bookingServiceId, bookingStaffId);
  const currentCat = SERVICE_CATEGORIES.find((c) => c.id === selectedCategory) || SERVICE_CATEGORIES[0];

  return (

    <div className="app-wrapper">
      {promo.active && (
        <div className="announcement-bar">
          <span>{promo.discountPercent}% OFF</span> — Opening Celebration on Nail Treatments until 31 December 2026 &nbsp;|&nbsp; St Albans, Hertfordshire
        </div>
      )}
        
      <header className="site-header">
        <a
          href="#home"
          className="brand-link"
          onClick={(e) => {
            e.preventDefault();
            navigate('home');
          }}
        >
          <img src="/images/logo.png" alt="Hazel Nail & Beauty Monogram" className="brand-logo-img" />
          <div className="brand-text-wrap">
            <span className="brand-title">HAZEL</span>
            <span className="brand-sub"> Nail &amp; Beauty</span>
          </div>
        </a>

        <nav className="desktop-nav" aria-label="Primary Navigation">
          <button className={`nav-item ${page === 'home' ? 'active' : ''}`} onClick={() => navigate('home')}>
            Home
          </button>
          <button className={`nav-item ${page === 'services' ? 'active' : ''}`} onClick={() => navigate('services')}>
            Services
          </button>
          <button className={`nav-item ${page === 'gallery' ? 'active' : ''}`} onClick={() => navigate('gallery')}>
            Gallery
          </button>
          <button className={`nav-item ${page === 'about' ? 'active' : ''}`} onClick={() => navigate('about')}>
            About Hazel
          </button>
          <button className={`nav-item ${page === 'contact' ? 'active' : ''}`} onClick={() => navigate('contact')}>
            Contact &amp; Visit
          </button>
        </nav>

        <div className="header-actions">
          {currentUser ? (
            <button
              className="btn-outline"
              onClick={() => navigate(currentUser.role === 'admin' ? 'admin' : 'account')}
            >
              {currentUser.role === 'admin' ? 'Admin Panel' : 'My Account'}
            </button>
          ) : (
            <button className="btn-outline" onClick={() => navigate('account')}>
              Sign In
            </button>
          )}
          <button className="btn-primary" onClick={() => navigate('book')}>
            Book Now
          </button>
          <button className="mobile-menu-btn" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            Menu
          </button>
        </div>
      </header>  {mobileMenuOpen && (
        <div
          style={{
            background: 'var(--bg-cream)',
            padding: '20px 6%',
            borderBottom: '1px solid var(--border-sand)',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
          }}
        >
          <button className="nav-item" style={{ textAlign: 'left' }} onClick={() => navigate('home')}>
            Home
          </button>
          <button className="nav-item" style={{ textAlign: 'left' }} onClick={() => navigate('services')}>
            Services
          </button>
          <button className="nav-item" style={{ textAlign: 'left' }} onClick={() => navigate('gallery')}>
            Gallery
          </button>
          <button className="nav-item" style={{ textAlign: 'left' }} onClick={() => navigate('about')}>
            About Hazel
          </button>
          <button className="nav-item" style={{ textAlign: 'left' }} onClick={() => navigate('contact')}>
            Contact &amp; Visit
          </button>
          <button className="nav-item" style={{ textAlign: 'left' }} onClick={() => navigate('account')}>
            Customer Account / Admin
          </button>
        </div>
      )}

      {page === 'home' && (
        <div>
<section className="hero-editorial" key={HERO_SLIDES[heroIndex].id}>
            <div className="hero-left hero-slide-fade">
              <p className="eyebrow">{HERO_SLIDES[heroIndex].eyebrow}</p>
              <h1>{HERO_SLIDES[heroIndex].title}</h1>
              <p className="hero-lead">{HERO_SLIDES[heroIndex].description}</p>
            </div>

            <div className="hero-right hero-slide-fade">
              <img src={HERO_SLIDES[heroIndex].image} alt={HERO_SLIDES[heroIndex].caption} />
              <div className="hero-caption-tag">{HERO_SLIDES[heroIndex].caption}</div>
            </div>
          </section>

          <section className="section-block section-cream">
            <div className="editorial-split">
              <div>
                <img src="/images/salon-1.jpg" alt="Hazel Nail & Beauty interior in St Albans" />
              </div>
              <div>
                <p className="eyebrow">The Hazel Philosophy</p>
                <h2 style={{ fontSize: 'clamp(34px, 4vw, 50px)', margin: '0 0 20px' }}>
                  Your Time. Your Beauty. Your Moment.
                </h2>
                <p style={{ color: 'var(--text-taupe)', lineHeight: '1.9', marginBottom: '20px' }}>
                  At Hazel Nail &amp; Beauty in St Albans, every appointment is designed as a quiet pause from the pace of the day. We prioritise meticulous hygiene, gentle natural-nail preservation and refined finishes that feel effortlessly polished.
                </p>
                <p style={{ color: 'var(--text-taupe)', lineHeight: '1.9', marginBottom: '30px' }}>
                  Alongside our dedicated nail menu, we are preparing to introduce facials, eyebrow &amp; eyelash artistry, make-up, massage, and hair removal by thread and wax.
                </p>
                <button className="btn-outline" onClick={() => navigate('about')}>
                  Discover Our Story
                </button>
              </div>
            </div>
          </section>

          <section className="section-block section-ivory">
            <div className="editorial-split">
              <div style={{ background: 'var(--bg-white)', padding: '40px', border: '1px solid var(--border-sand)' }}>
                <p className="eyebrow">Visit Us</p>
                <h3 style={{ fontSize: '34px', margin: '0 0 20px' }}>Salon Opening Hours</h3>
                {hours.map((h) => (
                  <div
                    key={h.day}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '10px 0',
                      borderBottom: '1px solid var(--border-sand)',
                      fontSize: '14px',
                    }}
                  >
                    <span>{h.day}</span>
                    <strong>{h.isClosed ? 'Closed' : `${h.open} – ${h.close}`}</strong>
                  </div>
                ))}
                <div style={{ marginTop: '24px' }}>
                  <button className="btn-primary" onClick={() => navigate('book')}>
                    Reserve Your Visit
                  </button>
                </div>
              </div>

              <div>
                <p className="eyebrow">@hazel.beauty.stalbans</p>
                <h3 style={{ fontSize: '34px', margin: '0 0 16px' }}>From Our Instagram</h3>
                <p style={{ color: 'var(--text-taupe)', lineHeight: '1.8', marginBottom: '24px' }}>
                  Follow our latest nail transformations, seasonal palettes and salon updates from St Albans.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '12px', marginBottom: '24px' }}>
                  <img src="/images/nail-2.jpg" alt="Hazel nail work" style={{ height: '140px', objectFit: 'cover' }} />
                  <img src="/images/nail-3.jpg" alt="Hazel nail design" style={{ height: '140px', objectFit: 'cover' }} />
                  <img src="/images/nail-5.jpg" alt="Hazel chrome nails" style={{ height: '140px', objectFit: 'cover' }} />
                </div>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline"
                >
                  Follow on Instagram
                </a>
              </div>
            </div>
          </section>
        </div>
      )}      {page === 'about' && (
        <section className="section-block section-ivory">
          <div className="section-header">
            <p className="eyebrow">About Hazel Nail &amp; Beauty</p>
            <h1>A Sanctuary of Refined Beauty in St Albans</h1>
            <p>
              Created with a devotion to calm hospitality, precision craftsmanship and genuine care for every guest who steps through our doors.
            </p>
          </div>
          <div className="editorial-split">
            <img src="/images/salon-1.jpg" alt="Hazel St Albans Interior" />
            <div>
              <h2 style={{ fontSize: '34px', marginTop: 0 }}>Thoughtful Craftsmanship</h2>
              <p style={{ color: 'var(--text-taupe)', lineHeight: '1.9' }}>
                We believe luxury is felt in the quiet details—unhurried consultations, meticulous cuticle preparation, curated neutral and seasonal shades, and a tranquil atmosphere where you can truly unwind.
              </p>
              <p style={{ color: 'var(--text-taupe)', lineHeight: '1.9', marginBottom: '28px' }}>
                Located in St Albans, Hertfordshire, Hazel welcomes both regular nail-care devotees and first-time guests seeking an elevated, trustworthy beauty experience.
              </p>
              <button className="btn-primary" onClick={() => navigate('book')}>
                Book Your Appointment
              </button>
            </div>
          </div>
        </section>
      )}

      {page === 'services' && (
        <section className="section-block section-ivory">
          <div className="section-header">
            <p className="eyebrow">Treatment Menu</p>
            <h1>Our Services</h1>
            <p>
              Select a category below to explore our active nail treatments or preview upcoming beauty rituals launching soon at Hazel.
            </p>
          </div>
          <div className="category-pills">
            {SERVICE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                className={`category-pill ${selectedCategory === cat.id ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {currentCat.status === 'coming_soon' ? (
            <div className="coming-soon-panel">
              <span className="coming-soon-badge">Coming Soon</span>
              <h2 style={{ fontSize: '40px', margin: '0 0 14px' }}>{currentCat.name}</h2>
              <p style={{ color: 'var(--text-taupe)', lineHeight: '1.8', marginBottom: '28px' }}>
                {currentCat.description}
              </p>
              <button className="btn-outline" onClick={() => setSelectedCategory('nails')}>
                View Active Nail Treatments
              </button>
            </div>
          ) : (
            <div className="cards-grid">
              {services
                .filter((s) => s.active && s.categoryId === 'nails')
                .map((service) => {
                  const discounted = calculateDiscountedPrice(service.basePrice, promo);
                  return (
                    <article key={service.id} className="luxury-card">
                      <div className="luxury-card-img">
                        <img src={service.image} alt={service.name} />
                      </div>
                      <div className="luxury-card-body">
                        <div className="luxury-card-meta">
                          <span>{service.durationDisplay}</span>
                          <div className="price-tag">
                            {discounted < service.basePrice && (
                              <span className="price-old">£{service.basePrice}</span>
                            )}
                            <span className="price-new">£{discounted}</span>
                          </div>
                        </div>
                        <h3>{service.name}</h3>
                        <p>{service.shortDesc}</p>
                        <div className="card-actions">
                          <button
                            className="btn-primary"
                            style={{ flex: 1 }}
                            onClick={() => startBookingForService(service.id)}
                          >
                            Book Now
                          </button>
                          <button
                            className="btn-outline"
                            onClick={() => navigate('service-detail', service)}
                          >
                            Learn More
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
            </div>
          )}
        </section>
      )}

      {page === 'service-detail' && selectedServiceDetail && (
        <section className="section-block section-ivory">
          <div style={{ maxWidth: '1050px', margin: '0 auto' }}>
            <button className="btn-outline" style={{ marginBottom: '32px' }} onClick={() => navigate('services')}>
              ← Back to Services
            </button>
            <div className="editorial-split">
              <img src={selectedServiceDetail.image} alt={selectedServiceDetail.name} />
              <div>
                <p className="eyebrow">Nail Treatment Details</p>
                <h1 style={{ fontSize: '46px', margin: '0 0 14px' }}>{selectedServiceDetail.name}</h1>
                <p style={{ fontSize: '18px', marginBottom: '20px' }}>
                  <strong>£{calculateDiscountedPrice(selectedServiceDetail.basePrice, promo)}</strong>{' '}
                  {promo.active && (
                    <span style={{ textDecoration: 'line-through', color: 'var(--text-taupe)', fontSize: '14px' }}>
                      £{selectedServiceDetail.basePrice}
                    </span>
                  )}{' '}
                  &nbsp;•&nbsp; {selectedServiceDetail.durationDisplay}
                </p>
                <p style={{ color: 'var(--text-taupe)', lineHeight: '1.85', marginBottom: '20px' }}>
                  {selectedServiceDetail.fullDescription}
                </p>
                <div
                  style={{
                    background: 'var(--bg-cream)',
                    padding: '20px',
                    border: '1px solid var(--border-sand)',
                    marginBottom: '24px',
                    fontSize: '14px',
                    lineHeight: '1.7',
                  }}
                >
                  <p style={{ margin: '0 0 10px' }}>
                    <strong>Suitable For:</strong> {selectedServiceDetail.suitableFor}
                  </p>
                  <p style={{ margin: '0 0 10px' }}>
                    <strong>Preparation:</strong> {selectedServiceDetail.preparation}
                  </p>
                  <p style={{ margin: 0 }}>
                    <strong>Aftercare:</strong> {selectedServiceDetail.aftercare}
                  </p>
                </div>
                <button
                  className="btn-primary"
                  onClick={() => startBookingForService(selectedServiceDetail.id)}
                >
                  Book This Treatment
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
      {page === 'gallery' && (
        <section className="section-block section-ivory">
          <div className="section-header">
            <p className="eyebrow">Visual Portfolio</p>
            <h1>The Hazel Gallery</h1>
            <p>A curated look inside our St Albans salon and bespoke nail artistry created for our guests.</p>
          </div>
          <div className="cards-grid">
            {GALLERY_ITEMS.map((item) => (
              <article key={item.id} className="luxury-card">
                <div className="luxury-card-img" style={{ height: '320px' }}>
                  <img src={item.image} alt={item.title} />
                </div>
                <div className="luxury-card-body">
                  <p className="eyebrow" style={{ marginBottom: '8px' }}>
                    {item.category}
                  </p>
                  <h3 style={{ fontSize: '24px' }}>{item.title}</h3>
                  <p style={{ marginBottom: 0 }}>{item.caption}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

       {page === 'book' && (
        <section className="section-block section-ivory">
          <div className="section-header">
            <p className="eyebrow">Online Reservations</p>
            <h1>Book Your Appointment</h1>
            <p>Select your preferred treatment, artist, date and time. Opening 25% discount is automatically calculated.</p>
          </div>
  
            <div className="booking-container">
            <div>
              {/* مرحله ۱: انتخاب شاخه اصلی خدمات (Nails, Facials, etc.) */}
              <div className="booking-step-card">
                <h2 className="booking-step-title">1. Select Service Category</h2>
                <div className="category-pills" style={{ justifyContent: 'flex-start', marginBottom: 0 }}>
                  {SERVICE_CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      className={`category-pill ${bookingCategoryId === cat.id ? 'active' : ''}`}
                      onClick={() => {
                        setBookingCategoryId(cat.id);
                        const firstArtist = staffList.find(
                          (st) => st.active && st.specialtyCategory === cat.id
                        );
                        if (firstArtist) setBookingStaffId(firstArtist.id);
                        const firstSvc = services.find(
                          (s) => s.active && s.bookable && s.categoryId === cat.id
                        );
                        if (firstSvc) setBookingServiceId(firstSvc.id);
                        setBookingTime('');
                      }}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {SERVICE_CATEGORIES.find((c) => c.id === bookingCategoryId)?.status === 'coming_soon' ? (
                <div className="coming-soon-panel" style={{ margin: 0 }}>
                  <span className="coming-soon-badge">Coming Soon</span>
                  <h2 style={{ fontSize: '32px', margin: '0 0 12px' }}>
                    {SERVICE_CATEGORIES.find((c) => c.id === bookingCategoryId)?.name}
                  </h2>
                  <p style={{ color: 'var(--text-taupe)', lineHeight: '1.8', marginBottom: '20px' }}>
                    {SERVICE_CATEGORIES.find((c) => c.id === bookingCategoryId)?.description}
                  </p>
                  <button
                    type="button"
                    className="btn-outline"
                    onClick={() => setBookingCategoryId('nails')}
                  >
                    Switch to Nail Treatments
                  </button>
                </div>
              ) : (
                <>
                  {/* مرحله ۲: انتخاب پرسنل (Choose Your Artist) */}
                  <div className="booking-step-card">
                    <h2 className="booking-step-title">2. Choose Your Artist</h2>
                    <p style={{ fontSize: '13px', color: 'var(--text-taupe)', marginTop: 0 }}>
                      Select your preferred specialist:
                    </p>
                    <div className="artist-grid">
                      {staffList
                        .filter((st) => st.active && st.specialtyCategory === bookingCategoryId)
                        .map((artist) => (
                          <div
                            key={artist.id}
                            className={`artist-circle-card ${bookingStaffId === artist.id ? 'selected' : ''}`}
                            onClick={() => {
                              setBookingStaffId(artist.id);
                              setBookingTime('');
                            }}
                          >
                            <div className="artist-avatar-ring">
                              <img src={artist.avatar} alt={artist.name} />
                            </div>
                            <span className="artist-name-label">{artist.name}</span>
                            <span className="artist-role-label">{artist.role}</span>
                          </div>
                        ))}
                    </div>
                  </div>

                  {/* مرحله ۳: انتخاب نوع دقیق خدمت (Select Treatment) */}
                  <div className="booking-step-card">
                    <h2 className="booking-step-title">3. Select Treatment</h2>
                    {services
                      .filter((s) => s.active && s.bookable && s.categoryId === bookingCategoryId)
                      .map((s) => {
                        const disc = calculateDiscountedPrice(s.basePrice, promo);
                        return (
                          <div
                            key={s.id}
                            className={`service-select-row ${bookingServiceId === s.id ? 'selected' : ''}`}
                            onClick={() => {
                              setBookingServiceId(s.id);
                              setBookingTime('');
                            }}
                          >
                            <div>
                              <strong style={{ display: 'block', fontSize: '15px' }}>{s.name}</strong>
                              <span style={{ fontSize: '12px', color: 'var(--text-taupe)' }}>
                                {s.durationDisplay} • {s.shortDesc}
                              </span>
                            </div>
                            <div style={{ textAlign: 'right', minWidth: '80px' }}>
                              {disc < s.basePrice && (
                                <span className="price-old" style={{ display: 'block' }}>
                                  £{s.basePrice}
                                </span>
                              )}
                              <strong style={{ fontSize: '16px' }}>£{disc}</strong>
                            </div>
                          </div>
                        );
                      })}
                  </div>

                  {/* مرحله ۴: انتخاب تاریخ و ساعت آزاد آرتیست */}
                  <div className="booking-step-card">
                    <h2 className="booking-step-title">4. Choose Date &amp; Available Time</h2>
                    <div className="form-group">
                      <label>Preferred Date (Europe/London)</label>
                      <input
                        type="date"
                        className="form-input"
                        min={new Date().toISOString().slice(0, 10)}
                        value={bookingDate}
                        onChange={(e) => {
                          setBookingDate(e.target.value);
                          setBookingTime('');
                        }}
                      />
                    </div>

                    <label
                      style={{
                        display: 'block',
                        fontSize: '12px',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        color: 'var(--text-taupe)',
                        marginBottom: '8px',
                      }}
                    >
                      Available Time Slots
                    </label>
                    {availableSlots.length === 0 ? (
                      <p style={{ color: 'var(--text-taupe)', fontSize: '14px' }}>
                        No slots available on this date. Please choose another day within salon opening hours.
                      </p>
                    ) : (
                      <div className="slots-grid">
                        {availableSlots.map((slot) => (
                          <button
                            key={slot}
                            type="button"
                            className={`slot-btn ${bookingTime === slot ? 'selected' : ''}`}
                            onClick={() => setBookingTime(slot)}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    )}

                    <div className="form-group" style={{ marginTop: '22px' }}>
                      <label>Notes for Your Artist (Optional)</label>
                      <textarea
                        rows="2"
                        className="form-input"
                        placeholder="e.g., Need existing gel removal, preferred colour or delicate nail notes..."
                        value={bookingNotes}
                        onChange={(e) => setBookingNotes(e.target.value)}
                      />
                    </div>
                  </div>
                </>
              )}
            </div>


            <aside className="booking-summary-box">
              <p className="eyebrow">Appointment Summary</p>
              <h3 style={{ fontSize: '28px', margin: '0 0 18px' }}>Hazel Nail &amp; Beauty</h3>
              <p style={{ fontSize: '13px', color: 'var(--text-taupe)', marginBottom: '20px' }}>
                St Albans, Hertfordshire • AL4 0UX
              </p>

              <div
                style={{
                  borderTop: '1px solid var(--border-sand)',
                  borderBottom: '1px solid var(--border-sand)',
                  padding: '16px 0',
                  marginBottom: '20px',
                  fontSize: '14px',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span>Treatment</span>
                  <strong>{selectedBookingService.name}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span>Artist</span>
                  <strong>{(staffList.find((st) => st.id === bookingStaffId) || staffList[0])?.name}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span>Duration</span>
                  <span>{selectedBookingService.durationDisplay}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <span>Date</span>
                  <span>{bookingDate || 'Not selected'}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Time</span>
                  <span>{bookingTime || 'Select a slot'}</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '22px' }}>
                <span style={{ fontSize: '15px' }}>Total Payable at Salon</span>
                <strong style={{ fontSize: '24px', fontFamily: 'var(--font-serif)' }}>
                  £{calculateDiscountedPrice(selectedBookingService.basePrice, promo)}
                </strong>
              </div>

              {!currentUser ? (
                <div>
                  <p style={{ fontSize: '13px', color: 'var(--text-taupe)', marginBottom: '12px' }}>
                    Please sign in or register to complete your booking. No card details required.
                  </p>
                  <button className="btn-primary" style={{ width: '100%' }} onClick={() => navigate('account')}>
                    Sign In / Register to Book
                  </button>
                </div>
              ) : (
                <button className="btn-primary" style={{ width: '100%' }} onClick={handleConfirmBooking}>
                  Confirm Booking
                </button>
              )}

              {bookingFeedback.text && (
                <div
                  style={{
                    marginTop: '16px',
                    padding: '12px',
                    fontSize: '13px',
                    background: bookingFeedback.type === 'success' ? '#e6f0e6' : '#f7e4e4',
                    color: bookingFeedback.type === 'success' ? '#265428' : '#7a2727',
                  }}
                >
                  {bookingFeedback.text}
                </div>
              )}
            </aside>
          </div>
        </section>
      )}
     



 {page === 'account' && (
        <section className="section-block section-ivory">
          {!currentUser ? (
            <div style={{ maxWidth: '520px', margin: '0 auto', background: 'var(--bg-white)', padding: '40px', border: '1px solid var(--border-sand)' }}>
              <p className="eyebrow">Hazel Portal</p>
              <h1 style={{ fontSize: '38px', margin: '0 0 20px' }}>
                {authMode === 'login' ? 'Sign In' : 'Create an Account'}
              </h1>

              <form onSubmit={handleAuthSubmit}>
                {authMode === 'register' && (
                  <div>
                    <div className="form-group">
                      <label>Account Type *</label>
                      <select
                        className="form-input"
                        value={authForm.accountType || 'customer'}
                        onChange={(e) => setAuthForm({ ...authForm, accountType: e.target.value })}
                      >
                        <option value="customer">Customer (Book Appointments)</option>
                        <option value="staff">Staff / Artist (Admin Approval)</option>
                      </select>
                    </div>
                    {authForm.accountType === 'staff' && (
                      <div className="form-group">
                        <label>Specialty Department *</label>
                        <select
                          className="form-input"
                          value={authForm.specialtyCategory || 'nails'}
                          onChange={(e) => setAuthForm({ ...authForm, specialtyCategory: e.target.value })}
                        >
                          {SERVICE_CATEGORIES.map((c) => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))}
                        </select>
                      </div>
                    )}
                    <div className="form-group">
                      <label>First Name *</label>
                      <input required className="form-input" value={authForm.firstName} onChange={(e) => setAuthForm({ ...authForm, firstName: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>Last Name *</label>
                      <input required className="form-input" value={authForm.lastName} onChange={(e) => setAuthForm({ ...authForm, lastName: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>Date of Birth *</label>
                      <input type="date" required className="form-input" value={authForm.dob} onChange={(e) => setAuthForm({ ...authForm, dob: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label>UK Phone Number *</label>
                      <input type="tel" required className="form-input" value={authForm.phone} onChange={(e) => setAuthForm({ ...authForm, phone: e.target.value })} />
                    </div>
                  </div>
                )}

                <div className="form-group">
                  <label>Email Address *</label>
                  <input type="email" required className="form-input" value={authForm.email} onChange={(e) => setAuthForm({ ...authForm, email: e.target.value })} />
                </div>

                <div className="form-group">
                  <label>Password *</label>
                  <input type="password" required className="form-input" value={authForm.password} onChange={(e) => setAuthForm({ ...authForm, password: e.target.value })} />
                </div>

                {authMode === 'register' && (
                  <div className="form-group">
                    <label>Confirm Password *</label>
                    <input type="password" required className="form-input" value={authForm.confirmPassword} onChange={(e) => setAuthForm({ ...authForm, confirmPassword: e.target.value })} />
                  </div>
                )}

                {authMessage && <p style={{ color: '#7a2727', fontSize: '13px', marginBottom: '14px' }}>{authMessage}</p>}

                <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                  {authMode === 'login' ? 'Sign In' : 'Complete Registration'}
                </button>
              </form>

              <div style={{ marginTop: '20px', textAlign: 'center', fontSize: '13px' }}>
                {authMode === 'login' ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', alignItems: 'center' }}>
                    <button
                      type="button"
                      style={{ background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer', color: 'var(--text-taupe)', fontSize: '12px' }}
                      onClick={handleForgotPassword}
                    >
                      Forgot your password? Reset via Email
                    </button>
                    <button
                      type="button"
                      style={{ background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer' }}
                      onClick={() => setAuthMode('register')}
                    >
                      New to Hazel? Register as Customer or Staff
                    </button>
                  </div>
                ) : (
                  <button type="button" style={{ background: 'none', border: 'none', textDecoration: 'underline', cursor: 'pointer' }} onClick={() => setAuthMode('login')}>
                    Already have an account? Sign in
                  </button>
                )}
              </div>
            </div>
          ) : (
                        <div style={{ maxWidth: '1050px', margin: '0 auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <p className="eyebrow">Member Dashboard</p>
                  <h1 style={{ fontSize: '38px', margin: 0 }}>Hello, {currentUser.firstName} {currentUser.lastName}</h1>
                </div>
                <div style={{ display: 'flex', gap: '10px' }}>
                  {currentUser.role === 'admin' && (
                    <button className="btn-gold" onClick={() => navigate('admin')}>Open Admin Dashboard</button>
                  )}
                  {currentUser.role === 'staff' && (
                    <button className="btn-gold" onClick={() => navigate('staff')}>Open Staff Diary</button>
                  )}
                  <button className="btn-primary" onClick={() => navigate('book')}>New Booking</button>
                  <button className="btn-outline" onClick={() => { setCurrentUser(null); navigate('home'); }}>Sign Out</button>
                </div>
              </div>

              <h2 style={{ fontSize: '28px', marginBottom: '16px' }}>Your Appointments &amp; History</h2>
              {bookings.filter((b) => b.customerId === currentUser.id).length === 0 ? (
                <p style={{ color: 'var(--text-taupe)' }}>You do not have any appointments yet.</p>
              ) : (
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>Ref</th>
                      <th>Treatment</th>
                      <th>Artist</th>
                      <th>Date &amp; Time</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.filter((b) => b.customerId === currentUser.id).map((b) => (
                      <tr key={b.id}>
                        <td>{b.id}</td>
                        <td>{b.serviceName}</td>
                        <td>{b.staffName || 'Hazel Artist'}</td>
                        <td>{b.date} at {b.time}</td>
                        <td>£{b.finalPrice}</td>
                        <td><span className={`status-pill status-${b.status}`}>{b.status}</span></td>
                        <td style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {b.status === 'confirmed' && (
                            <>
                              <button
                                className="btn-outline"
                                style={{ padding: '6px 10px', fontSize: '10px' }}
                                onClick={() => downloadCalendarInvite(b)}
                              >
                                + Calendar
                              </button>
                              <button
                                className="btn-outline"
                                style={{ padding: '6px 10px', fontSize: '10px' }}
                                onClick={() => {
                                  setBookings(
                                    bookings.map((item) =>
                                      item.id === b.id
                                        ? { ...item, status: 'cancelled' }
                                        : item
                                    )
                                  );
                                  addNotificationLog(
                                    `Customer ${currentUser.firstName} cancelled booking ${b.id}`
                                  );
                                  sendHazelEmail({
                                    toEmail: b.customerEmail,
                                    toName: currentUser.firstName,
                                    subject: `Appointment Cancelled (${b.id}) — Hazel Nail & Beauty`,
                                    messageBody: `We are sorry to hear that you had to cancel your ${b.serviceName} appointment on ${b.date} at ${b.time}.\n\nWhenever you are ready for a relaxing moment of self-care, we are delightedly waiting for you at Hazel Nail & Beauty in St Albans. You can book a new time anytime on www.hazelbeauty.co.uk.`,
                                  });
                                }}
                              >
                                Cancel
                              </button>
                            </>
                          )}
                        </td> 
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </section>
      )}
      {page === 'staff' && currentUser?.role === 'staff' && (
        <section className="section-block section-ivory">
          <div style={{ maxWidth: '1150px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px', flexWrap: 'wrap', gap: '14px' }}>
              <div>
                <p className="eyebrow">Artist Diary &amp; Schedule</p>
                <h1 style={{ fontSize: '38px', margin: 0 }}>Welcome, {currentUser.firstName} {currentUser.lastName}</h1>
              </div>
              <button className="btn-outline" onClick={() => { setCurrentUser(null); navigate('home'); }}>Sign Out</button>
            </div>

            <div className="booking-step-card">
              <h2 className="booking-step-title">Block Personal Time / Unavailable Hours</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!blockForm.date) return;
                  const newBlock = { id: 'blk-' + Date.now(), staffId: currentUser.id, staffName: `${currentUser.firstName} ${currentUser.lastName}`, ...blockForm };
                  setStaffBlocks([newBlock, ...staffBlocks]);
                  addNotificationLog(`Staff ${currentUser.firstName} blocked ${blockForm.date} (${blockForm.startTime}-${blockForm.endTime})`);
                  setBlockForm({ date: '', startTime: '10:00', endTime: '12:00', reason: '' });
                }}
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '12px', alignItems: 'end' }}
              >
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Date</label>
                  <input type="date" required className="form-input" value={blockForm.date} onChange={(e) => setBlockForm({ ...blockForm, date: e.target.value })} />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>From</label>
                  <input type="time" required className="form-input" value={blockForm.startTime} onChange={(e) => setBlockForm({ ...blockForm, startTime: e.target.value })} />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>To</label>
                  <input type="time" required className="form-input" value={blockForm.endTime} onChange={(e) => setBlockForm({ ...blockForm, endTime: e.target.value })} />
                </div>
                <div className="form-group" style={{ margin: 0 }}>
                  <label>Reason</label>
                  <input className="form-input" placeholder="Break / Leave" value={blockForm.reason} onChange={(e) => setBlockForm({ ...blockForm, reason: e.target.value })} />
                </div>
                <button type="submit" className="btn-primary">Block Time</button>
              </form>

              {staffBlocks.filter((b) => b.staffId === currentUser.id).map((blk) => (
                <div key={blk.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid var(--border-sand)', fontSize: '13px', marginTop: '10px' }}>
                  <span><strong>{blk.date}</strong>: {blk.startTime} – {blk.endTime} ({blk.reason || 'Blocked'})</span>
                  <button className="btn-outline" style={{ padding: '4px 10px', fontSize: '10px' }} onClick={() => setStaffBlocks(staffBlocks.filter((x) => x.id !== blk.id))}>Remove</button>
                </div>
              ))}
            </div>

            <div className="booking-step-card">
              <h2 className="booking-step-title">Your Assigned Clients &amp; Appointments</h2>
              {bookings.filter((b) => b.staffId === currentUser.id).length === 0 ? (
                <p style={{ color: 'var(--text-taupe)' }}>No appointments assigned to your diary yet.</p>
              ) : (
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>Ref</th>
                      <th>Client</th>
                      <th>Treatment</th>
                      <th>Date &amp; Time</th>
                      <th>Notes</th>
                      <th>Status</th>
                      <th>Manage</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.filter((b) => b.staffId === currentUser.id).map((b) => (
                      <tr key={b.id}>
                        <td>{b.id}</td>
                        <td>{b.customerName}<br /><small>{b.customerEmail}</small></td>
                        <td>{b.serviceName}</td>
                        <td>
                          {rescheduleTarget.id === b.id ? (
                            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                              <input type="date" className="form-input" style={{ padding: '4px', width: '130px' }} value={rescheduleTarget.date} onChange={(e) => setRescheduleTarget({ ...rescheduleTarget, date: e.target.value })} />
                              <input type="time" className="form-input" style={{ padding: '4px', width: '95px' }} value={rescheduleTarget.time} onChange={(e) => setRescheduleTarget({ ...rescheduleTarget, time: e.target.value })} />
                              <button className="btn-primary" style={{ padding: '4px 8px', fontSize: '10px' }} onClick={() => {
                                setBookings(bookings.map((x) => (x.id === b.id ? { ...x, date: rescheduleTarget.date, time: rescheduleTarget.time } : x)));
                                addNotificationLog(`Staff ${currentUser.firstName} moved ${b.id} to ${rescheduleTarget.date} ${rescheduleTarget.time}`);
                                setRescheduleTarget({ id: '', date: '', time: '' });
                              }}>Save</button>
                            </div>
                          ) : (
                            <span>{b.date} • {b.time}</span>
                          )}
                        </td>
                        <td>{b.customerNotes || '—'}</td>
                        <td><span className={`status-pill status-${b.status}`}>{b.status}</span></td>
                        <td style={{ display: 'flex', gap: '6px' }}>
                          <button className="btn-outline" style={{ padding: '5px 8px', fontSize: '10px' }} onClick={() => setRescheduleTarget({ id: b.id, date: b.date, time: b.time })}>Move</button>
<button
                            className="btn-outline"
                            style={{ padding: '5px 8px', fontSize: '10px' }}
                            onClick={() => {
                              setBookings(
                                bookings.map((x) =>
                                  x.id === b.id ? { ...x, status: 'completed' } : x
                                )
                              );
                              addNotificationLog(`Staff ${currentUser.firstName} completed ${b.id}`);
                              const reviewUrl =
                                import.meta.env.VITE_GOOGLE_REVIEW_URL ||
                                'https://hazelbeauty.co.uk';
                              sendHazelEmail({
                                toEmail: b.customerEmail,
                                toName: b.customerName,
                                subject: 'Thank You for Visiting Hazel Nail & Beauty',
                                messageBody: `Thank you so much for visiting Hazel Nail & Beauty today! We hope you loved your ${b.serviceName} with ${b.staffName || 'our team'}.\n\nAs a growing salon in St Albans, your kind words mean the world to us. We would be truly grateful if you could spare 30 seconds to leave us a Google review here:\n${reviewUrl}\n\nWe look forward to seeing you again soon!`,
                              });
                            }}
                          >
                            Complete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </section>
      )}
      {page === 'admin' && currentUser?.role === 'admin' && (
        <section className="section-block section-ivory">
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
              <div>
                <p className="eyebrow">Operations &amp; Management</p>
                <h1 style={{ fontSize: '40px', margin: 0 }}>Hazel Administrator Dashboard</h1>
              </div>
              <button className="btn-outline" onClick={() => { setCurrentUser(null); navigate('home'); }}>Sign Out</button>
            </div>

            <div className="cards-grid" style={{ marginBottom: '40px' }}>
              <div className="booking-step-card">
                <p className="eyebrow">Total Bookings</p>
                <h2 style={{ fontSize: '36px', margin: 0 }}>{bookings.length}</h2>
              </div>
              <div className="booking-step-card">
                <p className="eyebrow">Registered Clients</p>
                <h2 style={{ fontSize: '36px', margin: 0 }}>{users.filter((u) => u.role === 'customer').length}</h2>
              </div>
              <div className="booking-step-card">
                <p className="eyebrow">Active Promotion</p>
                <h2 style={{ fontSize: '36px', margin: 0 }}>{promo.discountPercent}% OFF</h2>
              </div>
            </div>

            <div className="booking-step-card">
              <h2 className="booking-step-title">All Customer Appointments</h2>
              {bookings.length === 0 ? (
                <p style={{ color: 'var(--text-taupe)' }}>No appointments booked yet.</p>
              ) : (
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>Ref</th>
                      <th>Customer</th>
                      <th>Treatment &amp; Artist</th>
                      <th>Date / Time</th>
                      <th>Total</th>
                      <th>Status</th>
                      <th>Controls</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b) => (
                      <tr key={b.id}>
                        <td>{b.id}</td>
                        <td>{b.customerName}<br /><small>{b.customerEmail}</small></td>
                        <td>{b.serviceName}<br /><small style={{ color: 'var(--accent-gold)' }}>Artist: {b.staffName || 'Lead Artist'}</small></td>
                        <td>{b.date} • {b.time}</td>
                        <td>£{b.finalPrice}</td>
                        <td><span className={`status-pill status-${b.status}`}>{b.status}</span></td>
                        <td style={{ display: 'flex', gap: '6px' }}>
                                                   <button
                            className="btn-outline"
                            style={{ padding: '5px 10px', fontSize: '10px' }}
                            onClick={() => {
                              setBookings(
                                bookings.map((x) =>
                                  x.id === b.id ? { ...x, status: 'completed' } : x
                                )
                              );
                              addNotificationLog(`Admin completed booking ${b.id}.`);
                              const reviewUrl =
                                import.meta.env.VITE_GOOGLE_REVIEW_URL ||
                                'https://hazelbeauty.co.uk';
                              sendHazelEmail({
                                toEmail: b.customerEmail,
                                toName: b.customerName,
                                subject: 'Thank You for Visiting Hazel Nail & Beauty',
                                messageBody: `Thank you so much for visiting Hazel Nail & Beauty today! We hope you loved your ${b.serviceName} with ${b.staffName || 'our team'}.\n\nAs a growing salon in St Albans, your kind words mean the world to us. We would be truly grateful if you could spare 30 seconds to leave us a Google review here:\n${reviewUrl}\n\nWe look forward to seeing you again soon!`,
                              });
                            }}
                          >
                            Complete
                          </button>
                          <button className="btn-outline" style={{ padding: '5px 10px', fontSize: '10px' }} onClick={() => {
                            setBookings(bookings.map((x) => (x.id === b.id ? { ...x, status: 'cancelled' } : x)));
                            addNotificationLog(`Admin cancelled booking ${b.id}.`);
                          }}>Cancel</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="booking-step-card">
              <h2 className="booking-step-title">Staff Accounts &amp; Approvals</h2>
              {users.filter((u) => u.role === 'staff').length === 0 ? (
                <p style={{ color: 'var(--text-taupe)', fontSize: '14px' }}>No staff registrations yet.</p>
              ) : (
                <table className="dashboard-table">
                  <thead>
                    <tr>
                      <th>Staff Name</th>
                      <th>Email / Phone</th>
                      <th>Specialty</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.filter((u) => u.role === 'staff').map((st) => (
                      <tr key={st.id}>
                        <td>{st.firstName} {st.lastName}</td>
                        <td>{st.email}<br /><small>{st.phone}</small></td>
                        <td>{st.specialtyCategory}</td>
                        <td>{st.isApproved ? 'Approved' : 'Pending Approval'}</td>
                        <td>
                          <button
                            className="btn-primary"
                            style={{ padding: '5px 10px', fontSize: '10px' }}
                            onClick={() => {
                              const nextState = !st.isApproved;
                              setUsers(users.map((u) => (u.id === st.id ? { ...u, isApproved: nextState } : u)));
                              setStaffList(staffList.map((s) => (s.id === st.id ? { ...s, active: nextState } : s)));
                              addNotificationLog(`Admin ${nextState ? 'approved' : 'paused'} staff: ${st.firstName}`);
                            }}
                          >
                            {st.isApproved ? 'Pause Access' : 'Approve Staff'}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>

            <div className="booking-step-card">
              <h2 className="booking-step-title">Admin Notification &amp; Activity Feed</h2>
              {activityLogs.length === 0 ? (
                <p style={{ color: 'var(--text-taupe)', fontSize: '14px' }}>No activity recorded yet.</p>
              ) : (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                  {activityLogs.slice(0, 15).map((log) => (
                    <li key={log.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--border-sand)', fontSize: '13px' }}>
                      <strong style={{ color: 'var(--accent-gold)' }}>[{log.time}]</strong> {log.message}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="booking-step-card">
              <h2 className="booking-step-title">Edit Treatments, Prices (£) &amp; Durations</h2>
              {services.map((s) => (
                <div key={s.id} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr', gap: '12px', padding: '12px 0', borderBottom: '1px solid var(--border-sand)' }}>
                  <input className="form-input" value={s.name} onChange={(e) => setServices(services.map((x) => (x.id === s.id ? { ...x, name: e.target.value } : x)))} />
                  <input type="number" className="form-input" value={s.basePrice} onChange={(e) => setServices(services.map((x) => (x.id === s.id ? { ...x, basePrice: Number(e.target.value) } : x)))} />
                  <input className="form-input" value={s.durationDisplay} onChange={(e) => setServices(services.map((x) => (x.id === s.id ? { ...x, durationDisplay: e.target.value } : x)))} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

            {page === 'contact' && (
        <section className="section-block section-ivory">
          <div className="section-header">
            <p className="eyebrow">Get In Touch</p>
            <h1>Contact &amp; Visit Hazel</h1>
            <p>We look forward to welcoming you to our salon in St Albans, Hertfordshire.</p>
          </div>
          <div className="editorial-split">
            <div style={{ background: 'var(--bg-white)', padding: '36px', border: '1px solid var(--border-sand)' }}>
              <h2 style={{ fontSize: '30px', marginTop: 0 }}>Salon Details</h2>
              <p>
                <strong>Location:</strong> St Albans, Hertfordshire, AL4 0UX, United Kingdom
              </p>
              <p>
                <strong>Telephone:</strong> <em>[Telephone number placeholder — to be added]</em>
              </p>
              <p>
                <strong>Instagram:</strong>{' '}
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  style={{ textDecoration: 'underline' }}
                >
                  @hazel.beauty.stalbans
                </a>
              </p>

              <div
                style={{
                  marginTop: '24px',
                  border: '1px solid var(--border-sand)',
                  overflow: 'hidden',
                  borderRadius: '4px',
                  background: 'var(--bg-cream)',
                }}
              >
                <iframe
                  title="Hazel Nail & Beauty St Albans Map (AL4 0UX)"
                  width="100%"
                  height="250"
                  style={{ border: 0, display: 'block', filter: 'sepia(14%) contrast(96%)' }}
                  src="https://openstreetmap.org"
                ></iframe>
                <div style={{ padding: '10px 14px', textAlign: 'right', fontSize: '12px', borderTop: '1px solid var(--border-sand)' }}>
                  <a
                    href="https://google.com"
                    target="_blank"
                    rel="noreferrer"
                    style={{ color: 'var(--text-espresso)', textDecoration: 'underline', fontWeight: 500 }}
                  >
                    Open in Google Maps (AL4 0UX) →
                  </a>
                </div>
              </div>
            </div>


            <div style={{ background: 'var(--bg-white)', padding: '36px', border: '1px solid var(--border-sand)' }}>
              <h2 style={{ fontSize: '30px', marginTop: 0 }}>Send an Enquiry</h2>
              {contactSent ? (
                <p style={{ color: '#265428' }}>Thank you for your message. Our team will respond shortly.</p>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setContactSent(true); }}>
                  <div className="form-group">
                    <label>Your Name</label>
                    <input required className="form-input" />
                  </div>
                  <div className="form-group">
                    <label>Email Address</label>
                    <input type="email" required className="form-input" />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea required rows="4" className="form-input" />
                  </div>
                  <button type="submit" className="btn-primary">Send Message</button>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      {page === 'privacy' && (
        <section className="section-block section-ivory">
          <div style={{ maxWidth: '820px', margin: '0 auto', background: 'var(--bg-white)', padding: '48px', border: '1px solid var(--border-sand)', lineHeight: '1.85' }}>
            <p className="eyebrow">UK GDPR &amp; Data Protection</p>
            <h1 style={{ fontSize: '42px', marginTop: 0 }}>Privacy Policy</h1>
            <p><strong>[Legal Review Notice: Please review and insert registered business address and data controller contact email prior to public launch.]</strong></p>
            <h3>1. Information We Collect</h3>
            <p>When you register an account or book an appointment with Hazel Nail &amp; Beauty, we collect your name, date of birth, email address, telephone number and appointment history. We never collect or store payment card numbers on this platform.</p>
            <h3>2. How We Use Your Data</h3>
            <p>Your personal data is processed under UK GDPR lawful bases strictly to manage your salon bookings, send appointment confirmations and reminders, and ensure safe treatment suitability.</p>
            <h3>3. Your Rights</h3>
            <p>Under UK data protection law, you have the right to access, rectify or request deletion of your personal records at any time by contacting Hazel Nail &amp; Beauty.</p>
          </div>
        </section>
      )}

      {page === 'terms' && (
        <section className="section-block section-ivory">
          <div style={{ maxWidth: '820px', margin: '0 auto', background: 'var(--bg-white)', padding: '48px', border: '1px solid var(--border-sand)', lineHeight: '1.85' }}>
            <p className="eyebrow">Salon Policies</p>
            <h1 style={{ fontSize: '42px', marginTop: 0 }}>Terms &amp; Conditions</h1>
            <p><strong>[Editable Policy Placeholder: Please confirm your final notice period and fee terms before publication.]</strong></p>
            <h3>1. Appointments &amp; Cancellations</h3>
            <p>Appointments may be managed or cancelled through your Hazel customer account. <em>[Insert required cancellation notice window, e.g., 24 or 48 hours]</em>.</p>
            <h3>2. Late Arrivals</h3>
            <p>Please arrive on time for your scheduled ritual. Late arrivals may require a shortened treatment to avoid delaying subsequent guests.</p>
            <h3>3. Promotional Offers</h3>
            <p>Our 25% Opening Offer applies to eligible nail treatments booked up to 31 December 2026 and cannot be combined with other discounts unless stated.</p>
          </div>
        </section>
      )}

       <footer className="site-footer">
        <div className="footer-grid">
          <div>
            <div style={{ fontFamily: 'var(--font-serif)', fontSize: '30px', letterSpacing: '0.2em', marginBottom: '12px' }}>
              HAZEL
            </div>
            <p style={{ fontSize: '13px', lineHeight: '1.8', color: 'rgba(250,247,242,0.75)' }}>
              Refined nail care and beauty sanctuary in St Albans, Hertfordshire.
            </p>
          </div>
          <div>
            <div className="footer-heading">Explore</div>
            <ul className="footer-links">
              <li>
                <button onClick={() => navigate('home')}>Home</button>
              </li>
              <li>
                <button onClick={() => navigate('services')}>Treatments</button>
              </li>
              <li>
                <button onClick={() => navigate('gallery')}>Gallery</button>
              </li>
              <li>
                <button onClick={() => navigate('about')}>About Hazel</button>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer-heading">Client Care</div>
            <ul className="footer-links">
              <li>
                <button onClick={() => navigate('book')}>Book Appointment</button>
              </li>
              <li>
                <button onClick={() => navigate('account')}>Customer Account</button>
              </li>
              <li>
                <button onClick={() => navigate('contact')}>Contact &amp; Visit</button>
              </li>
              <li>
                <button onClick={() => navigate('privacy')}>Privacy Policy</button>
              </li>
              <li>
                <button onClick={() => navigate('terms')}>Terms &amp; Conditions</button>
              </li>
            </ul>
          </div>
          <div>
            <div className="footer-heading">St Albans Salon</div>
            <ul className="footer-links">
              <li>Mon – Sat: 09:00 – 18:00</li>
              <li>Sunday: 09:00 – 14:00</li>
              <li>
                <a href="https://instagram.com" target="_blank" rel="noreferrer">
                  Instagram: @hazel.beauty.stalbans
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Hazel Nail &amp; Beauty. All rights reserved.</span>
          <span>St Albans, Hertfordshire, United Kingdom</span>
        </div>
      </footer>
    </div>
  );
}