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
  SERVICES: 'webhazel_services_v6',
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
