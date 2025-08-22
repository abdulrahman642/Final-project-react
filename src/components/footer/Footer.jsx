import React, { useState } from 'react';

const Footer = () => {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Subscription email:', email);
    setEmail('');
  };

  const footerData = {
    company: {
      name: "Pixio",
      logo: "P",
      address: "451 Wall Street, UK, London",
      email: "example@info.com",
      phone: "(064) 332-1233"
    },
    recentPosts: [
      {
        id: 1,
        title: "Cozy Knit Cardigan Sweater",
        date: "July 23, 2024",
        image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=60&h=60&fit=crop&crop=face"
      },
      {
        id: 2,
        title: "Sophisticated Swagger Suit",
        date: "July 23, 2024",
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=60&h=60&fit=crop&crop=face"
      },
      {
        id: 3,
        title: "Athletic Mesh Sports Leggings",
        date: "July 23, 2024",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=60&h=60&fit=crop&crop=face"
      }
    ],
    stores: ["New York", "London SF", "Edinburgh", "Los Angeles", "Chicago", "Las Vegas"],
    usefulLinks: ["Privacy Policy", "Returns", "Terms & Conditions", "Contact Us", "Latest News", "Our Sitemap"],
    footerMenu: ["Instagram Profile", "New Collection", "Woman Dress", "Contact Us", "Latest News"],
    paymentMethods: [
      { id: 1, name: "VISA", bg: "#1a1f71" },
      { id: 2, name: "PP", bg: "#003087" },
      { id: 3, name: "MC", bg: "#eb001b" },
      { id: 4, name: "DC", bg: "#ff6000" },
      { id: 5, name: "AE", bg: "#006fcf" },
      { id: 6, name: "MA", bg: "#6c5ce7" }
    ]
  };

  const styles = {
    footerBg: {
      backgroundColor: '#f8f9fa'
    },
    pixioLogo: {
      width: '32px',
      height: '32px',
      background: 'linear-gradient(135deg, #ffd700, #ffb300)',
      borderRadius: '8px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 'bold',
      color: 'white',
      fontSize: '18px'
    },
    newsletterInput: {
      backgroundColor: '#fff3cd',
      border: 'none',
      borderRadius: '8px 0 0 8px'
    },
    newsletterBtn: {
      background: 'linear-gradient(135deg, #ffd700, #ffb300)',
      border: 'none',
      borderRadius: '0 8px 8px 0',
      color: '#333',
      transition: 'all 0.3s ease'
    },
    postImage: {
      width: '48px',
      height: '48px',
      objectFit: 'cover',
      borderRadius: '8px'
    },
    footerLink: {
      color: '#6c757d',
      textDecoration: 'none',
      fontSize: '14px'
    },
    postTitle: {
      color: '#333',
      textDecoration: 'none',
      fontSize: '14px',
      fontWeight: '500',
      lineHeight: '1.3'
    },
    paymentCard: {
      width: '40px',
      height: '24px',
      borderRadius: '4px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontSize: '10px',
      fontWeight: 'bold',
      margin: '0 2px'
    },
    sectionTitle: {
      color: '#333',
      fontWeight: '600',
      marginBottom: '1.5rem',
      fontSize: '1.1rem'
    },
    contactInfo: {
      color: '#6c757d',
      fontSize: '14px',
      marginBottom: '0.5rem',
      display: 'flex',
      alignItems: 'flex-start'
    },
    postDate: {
      color: '#9ca3af',
      fontSize: '12px',
      marginTop: '2px'
    },
    copyrightText: {
      color: '#6c757d',
      fontSize: '14px'
    },
    brandLink: {
      color: '#ffd700',
      fontWeight: '500',
      textDecoration: 'none'
    },
    postItem: {
      marginBottom: '1rem'
    }
  };

  return (
    <>
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/bootstrap/5.3.0/css/bootstrap.min.css" 
        rel="stylesheet" 
      />
      <link 
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" 
        rel="stylesheet" 
      />

      <footer style={styles.footerBg} className="py-5">
        <div className="container">
          <div className="row g-4">
            {/* Company Info Section */}
            <div className="col-lg-3 col-md-6">
              <div className="d-flex align-items-center mb-4">
                <div style={styles.pixioLogo}>{footerData.company.logo}</div>
                <h3 className="mb-0 fw-bold ms-3">{footerData.company.name}</h3>
              </div>
              
              <div className="mb-4">
                <div style={styles.contactInfo}>
                  <i className="fas fa-map-marker-alt" style={{width: '16px', marginRight: '8px', marginTop: '2px'}}></i>
                  <span>Address: {footerData.company.address}</span>
                </div>
                <div style={styles.contactInfo}>
                  <i className="fas fa-envelope" style={{width: '16px', marginRight: '8px', marginTop: '2px'}}></i>
                  <span>E-mail: {footerData.company.email}</span>
                </div>
                <div style={styles.contactInfo}>
                  <i className="fas fa-phone" style={{width: '16px', marginRight: '8px', marginTop: '2px'}}></i>
                  <span>Phone: {footerData.company.phone}</span>
                </div>
              </div>

              <div>
                <h5 style={styles.sectionTitle}>Subscribe To Our Newsletter</h5>
                <div>
                  <div className="input-group">
                    <input 
                      type="email" 
                      className="form-control"
                      style={styles.newsletterInput}
                      placeholder="Your Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    <button 
                      className="btn px-3" 
                      style={styles.newsletterBtn}
                      onClick={handleSubmit}
                    >
                      <i className="fas fa-arrow-right"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Posts */}
            <div className="col-lg-2 col-md-6">
              <h5 style={styles.sectionTitle}>Recent Posts</h5>
              <div className="d-flex flex-column">
                {footerData.recentPosts.map((post) => (
                  <div key={post.id} className="d-flex" style={styles.postItem}>
                    <img 
                      src={post.image} 
                      alt={post.title}
                      style={styles.postImage}
                      className="me-3"
                    />
                    <div className="flex-grow-1">
                      <a 
                        href="#" 
                        style={styles.postTitle}
                        className="d-block"
                        onClick={(e) => e.preventDefault()}
                      >
                        {post.title}
                      </a>
                      <small style={styles.postDate}>{post.date}</small>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Our Stores */}
            <div className="col-lg-2 col-md-6">
              <h5 style={styles.sectionTitle}>Our Stores</h5>
              <ul className="list-unstyled">
                {footerData.stores.map((store, index) => (
                  <li key={index} className="mb-2">
                    <a 
                      href="#" 
                      style={styles.footerLink}
                      onClick={(e) => e.preventDefault()}
                    >
                      {store}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Useful Links */}
            <div className="col-lg-2 col-md-6">
              <h5 style={styles.sectionTitle}>Useful Links</h5>
              <ul className="list-unstyled">
                {footerData.usefulLinks.map((link, index) => (
                  <li key={index} className="mb-2">
                    <a 
                      href="#" 
                      style={styles.footerLink}
                      onClick={(e) => e.preventDefault()}
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Footer Menu */}
            <div className="col-lg-2 col-md-6">
              <h5 style={styles.sectionTitle}>Footer Menu</h5>
              <ul className="list-unstyled">
                {footerData.footerMenu.map((item, index) => (
                  <li key={index} className="mb-2">
                    <a 
                      href="#" 
                      style={styles.footerLink}
                      onClick={(e) => e.preventDefault()}
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <hr className="my-4" />
          <div className="row align-items-center">
            <div className="col-md-8">
              <p style={styles.copyrightText} className="mb-0">
                © 2025 <a href="#" style={styles.brandLink}>DesignZone</a> Theme. All Rights Reserved.
              </p>
            </div>
            <div className="col-md-4">
              <div className="d-flex align-items-center justify-content-md-end justify-content-start mt-3 mt-md-0">
                <span className="me-3 fw-medium">We Accept:</span>
                <div className="d-flex">
                  {footerData.paymentMethods.map((method) => (
                    <div 
                      key={method.id}
                      style={{...styles.paymentCard, backgroundColor: method.bg}}
                      title={method.name}
                    >
                      {method.name}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;