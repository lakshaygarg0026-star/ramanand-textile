import {
  ArrowRight,
  Globe,
  Layers3,
  MoveUpRight,
} from "lucide-react";

import "./App.css";

function App() {
  return (
    <main>
      <nav className="navbar">
        <a href="#" className="logo">
          RAMANAND
          <span>TEXTILE</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#products">Our Fabrics</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Get In Touch <ArrowRight size={15} />
        </a>
      </nav>

      <section className="hero" id="home">
        <div className="hero-image"></div>

        <div className="hero-content">
          <p className="eyebrow">
            <span></span> TEXTILE SOURCING & EXPORTS · INDIA
          </p>

          <h1>
            The Foundation
            <br />
            of Exceptional
            <br />
            <em>Textiles.</em>
          </h1>

          <p className="hero-description">
            Connecting quality cotton grey fabrics with
            textile manufacturers and businesses worldwide.
            Crafted through experience, delivered with care.
          </p>

          <div className="hero-buttons">
            <a href="#products" className="primary-button">
              Explore Our Fabrics <ArrowRight size={17} />
            </a>

            <a href="#about" className="secondary-button">
              Discover Our Story
            </a>
          </div>
        </div>

        <div className="hero-footer">
          <span>KISHANGARH, RAJASTHAN · INDIA</span>
          <span>QUALITY IN EVERY THREAD</span>
        </div>
      </section>

      <section className="intro" id="about">
        <p className="eyebrow">OUR APPROACH</p>

        <h2>
          Built on fabric.
          <br />
          <em>Driven by relationships.</em>
        </h2>

        <p>
          Ramanand Textile specialises in cotton grey fabric
          sourcing and customised textile solutions.
          We bring together manufacturing capabilities,
          product knowledge and dependable business
          relationships.
        </p>
      </section>

     <section className="products" id="products">
  <div className="section-heading">
    <div>
      <p className="eyebrow">WHAT WE OFFER</p>
      <h2>Our Fabric Capabilities</h2>
    </div>
    <span>01 — 03</span>
  </div>

  <div className="product-grid">

  <article className="product-card">
    <div
      className="product-image"
      style={{
        backgroundImage: "url('https://images.pexels.com/photos/6276063/pexels-photo-6276063.jpeg?auto=compress&cs=tinysrgb&w=900')"
      }}
    ></div>

    <div className="product-info">
      <span>01 / COTTON GREY FABRIC</span>
      <h3>20×20 Cotton Grey Fabric</h3>
      <p>
        Quality cotton grey fabric sourced for diverse
        textile manufacturing applications.
      </p>
      <a href="#contact">Enquire Now <MoveUpRight size={16} /></a>
    </div>
  </article>

  <article className="product-card">
    <div
      className="product-image"
      style={{
        backgroundImage: "url('https://images.pexels.com/photos/6276065/pexels-photo-6276065.jpeg?auto=compress&cs=tinysrgb&w=900')"
      }}
    ></div>

    <div className="product-info">
      <span>02 / COTTON GREY FABRIC</span>
      <h3>60×60 Cotton Grey Fabric</h3>
      <p>
        Carefully sourced fabrics arranged according
        to specific buyer requirements.
      </p>
      <a href="#contact">Enquire Now <MoveUpRight size={16} /></a>
    </div>
  </article>

  <article className="product-card">
    <div
      className="product-image"
      style={{
        backgroundImage: "url('https://images.pexels.com/photos/34850973/pexels-photo-34850973.jpeg?auto=compress&cs=tinysrgb&w=900')"
      }}
    ></div>

    <div className="product-info">
      <span>03 / CUSTOM SOLUTIONS</span>
      <h3>Custom Fabric Solutions</h3>
      <p>
        Custom constructions, GSM and yarn counts
        arranged to match buyer specifications.
      </p>
      <a href="#contact">Enquire Now <MoveUpRight size={16} /></a>
    </div>
  </article>

</div>
</section>
<section className="why-us" id="why-us">

  <div className="why-heading">
    <p className="eyebrow">WHY RAMANAND TEXTILE</p>
    <h2>
      More than fabric.
      <br />
      <em>A relationship built on trust.</em>
    </h2>
    <p>
      We bring together product knowledge, sourcing
      capabilities and a manufacturing network to
      understand and fulfil buyer requirements.
    </p>
  </div>

  <div className="why-grid">

    <article className="why-card">
      <Layers3 size={27} />
      <h3>Custom Specifications</h3>
      <p>
        Fabric arranged according to your required
        construction, GSM and yarn count.
      </p>
    </article>

    <article className="why-card">
      <Globe size={27} />
      <h3>Manufacturing Network</h3>
      <p>
        Sourcing connections across the textile
        manufacturing network of Kishangarh.
      </p>
    </article>

    <article className="why-card">
      <Layers3 size={27} />
      <h3>Product Knowledge</h3>
      <p>
        Understanding of cotton grey fabrics,
        constructions and yarn specifications.
      </p>
    </article>

    <article className="why-card">
      <MoveUpRight size={27} />
      <h3>Buyer-Focused Sourcing</h3>
      <p>
        Sourcing solutions developed around
        individual buyer requirements.
      </p>
    </article>

  </div>
</section>

      <section className="contact" id="contact">
  <p className="eyebrow">LET'S CONNECT</p>

  <h2>
    Have a fabric requirement?
    <br />
    <em>Let's discuss it.</em>
  </h2>

  <p className="contact-description">
    Share your required construction, GSM and yarn count.
    Our team will work with you to understand your sourcing requirements.
  </p>

  <a href="mailto:lakshaygarg0026@gmail.com?subject=Fabric%20Enquiry%20-%20Ramanand%20Textile" className="primary-button">
    Send An Enquiry <ArrowRight size={17} />
  </a>

  <div className="contact-location">
    <span>KISHANGARH, RAJASTHAN, INDIA</span>
  </div>
</section>

     <footer className="site-footer">
  <div className="footer-main">

    <div className="footer-brand">
      <a href="#" className="logo">
        RAMANAND <span>TEXTILE</span>
      </a>
      <p>
        Cotton grey fabric sourcing and customised
        textile solutions from Kishangarh, India.
      </p>
    </div>

    <div className="footer-links">
      <h4>EXPLORE</h4>
      <a href="#home">Home</a>
      <a href="#about">About Us</a>
      <a href="#products">Our Fabrics</a>
      <a href="#contact">Contact</a>
    </div>

    <div className="footer-contact">
      <h4>GET IN TOUCH</h4>
      <p>Kishangarh, Rajasthan, India</p>
      <a href="mailto:lakshaygarg0026@gmail.com">
        lakshaygarg0026@gmail.com
      </a>
    </div>

  </div>

  <div className="footer-bottom">
    <p>© 2026 Ramanand Textile. All rights reserved.</p>
    <span>MADE IN INDIA</span>
  </div>
</footer>
    </main>
  );
}

export default App;