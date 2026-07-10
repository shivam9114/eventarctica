export default function Footer() {
  return (
    <footer className="site-footer">
      {/* TOP */}
      <div className="footer-top">
        {/* Brand + Info */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-white">Event</span>
            <span className="logo-blue">arctica</span>
          </div>

          <p>
            Massa sapien faucibus et molestie ac feugiat sed lectus odio
            morbi vehicula in. Pellentesque condimentum ntum vehicula.
            Nulla convallis enim eu velit.
          </p>

          <div className="footer-contact">
            <div>
              <strong>Call Us Anytime</strong>
              <span>+(000) 1234 56789</span>
            </div>
            <div>
              <strong>Email Us Anytime</strong>
              <span>info@example.com</span>
            </div>

          </div>
                      {/* Social Icons */}
<div className="footer-social">
  <a href="#" target="_blank" rel="noreferrer">
    <i className="fa-brands fa-linkedin-in"></i>
  </a>
  <a href="#" target="_blank" rel="noreferrer">
    <i className="fa-brands fa-instagram"></i>
  </a>
  <a href="#" target="_blank" rel="noreferrer">
    <i className="fa-brands fa-x-twitter"></i>
  </a>
</div>
        </div>

        {/* Links */}
        <div className="footer-links">
          <div>
            <h4>Information</h4>
            <a>About Us</a>
            <a>Brand Partners</a>
            <a>Careers</a>
            <a>My Account</a>
            <a>Press Release</a>
          </div>

          <div>
            <h4>Support</h4>
            <a>Privacy Policy</a>
            <a>Terms</a>
            <a>Help</a>
            <a>FAQ</a>
            <a>Contact</a>
          </div>

          <div>
            <h4>Company</h4>
            <a>24/7 Support</a>
            <a>Locate Us</a>
            <a>For Investors</a>
            <a>Gallery</a>
            <a>Event Details</a>
          </div>
        </div>
      </div>

      {/* NEWSLETTER */}
      <div className="footer-newsletter">
        <div className="newsletter-left">
          <span className="newsletter-label">NEWSLETTER SUBSCRIPTION</span>
          <h3>Get Instant Technology Updates</h3>
        </div>

        <div className="newsletter-right">
          <div className="newsletter-form">
            <input type="email" placeholder="Enter Your Email Id" />
            <button>Submit</button>
          </div>
          <p>
            By clicking “Subscribe”, you agree to our{" "}
            <u>Privacy Policy</u>.
          </p>
        </div>
      </div>

       {/* BOTTOM */}
      <div className="footer-bottom">
<span>© {new Date().getFullYear()} Eventarctica. All rights reserved</span>       

      </div>
    </footer>
  );
}
