              <h2 style={{ fontSize: '30px', marginTop: 0 }}>Send an Enquiry</h2>
              {contactSent ? (
                <p style={{ color: '#265428' }}>This enquiry form is not connected yet. Please contact the salon through Instagram.</p>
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
                <a href="https://www.instagram.com/hazel.beauty.stalbans/" target="_blank" rel="noreferrer">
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
