import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <h3>MicroFlip Shop</h3>
          <p>
            A modern shopping experience inspired by the speed, clarity, and simplicity people
            expect from today&apos;s best commerce platforms.
          </p>
        </div>

        <div>
          <h4>About</h4>
          <Link to="/about">Company</Link>
          <Link to="/about-me">About Me</Link>
          <Link to="/about-website">About Website</Link>
        </div>

        <div>
          <h4>Contact</h4>
          <a href="mailto:rk5832842@gmail.com">rk5832842@gmail.com</a>
          <a href="tel:+917766065393">+91 7766065393</a>
          <span>Bihar, India</span>
        </div>

        <div>
          <h4>Social</h4>
          <a href="https://github.com/ravikumar126570-rgb" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/ravi-kumar-7a0542340/" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a href="https://www.instagram.com/mr_ravigupta_07/" target="_blank" rel="noreferrer">
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
