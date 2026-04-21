import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';  
import './App.css';  // Your custom CSS
import 'bootstrap/dist/js/bootstrap.bundle.min.js';  

function App() {
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100;
      
      sections.forEach(section => {
        const element = document.getElementById(section);
        if (element && element.offsetTop <= scrollPosition && 
            element.offsetTop + element.offsetHeight > scrollPosition) {
          setActiveSection(section);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
  };

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message!');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="App">
      {/* Header */}
      <nav className="fixed-header navbar navbar-expand-lg navbar-light bg-white shadow-sm">
        <div className="container">
          <a className="navbar-brand fw-bold fs-3" href="#hero" style={{color: '#667eea'}}>Tirth</a>
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className={`nav-link ${activeSection === 'hero' ? 'active' : ''}`} href="#hero" onClick={(e) => {e.preventDefault(); scrollToSection('hero');}}>Home</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${activeSection === 'about' ? 'active' : ''}`} href="#about" onClick={(e) => {e.preventDefault(); scrollToSection('about');}}>About</a>
              </li>
              <li className="nav-item">
                <a className={`nav-link ${activeSection === 'contact' ? 'active' : ''}`} href="#contact" onClick={(e) => {e.preventDefault(); scrollToSection('contact');}}>Contact</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section id="hero" className="hero min-vh-100 d-flex align-items-center bg-light">
          <div className="container">
            <div className="row align-items-center">
              <div className="col-lg-8 mx-auto text-center">
                <h1 className="display-4 fw-bold mb-4">Hi, I'm <span className="text-primary">Tirth</span></h1>
                <h2 className="h2 mb-4">Full Stack Developer</h2>
                <p className="lead mb-5">
                  I create beautiful, responsive websites and web applications 
                  that deliver exceptional user experiences.
                </p>
                <a href="#contact" className="btn btn-primary btn-lg px-5 py-3" onClick={(e) => {e.preventDefault(); scrollToSection('contact');}}>
                  Get In Touch
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-5 bg-light">
          <div className="container">
            <div className="row">
              <div className="col-lg-12 text-center mb-5">
                <h2 className="display-5 fw-bold">About Me</h2>
              </div>
            </div>
            <div className="row align-items-center">
              <div className="col-lg-8">
                <div className="about-text">
                  <p className="fs-5 mb-4">
                    I'm a passionate Full Stack Developer with 3+ years of experience 
                    building modern web applications. I love turning complex problems 
                    into simple, beautiful, and intuitive designs.
                  </p>
                  <p className="fs-5 mb-4">
                    My expertise includes React, Node.js, Python, and cloud technologies. 
                    When I'm not coding, you'll find me exploring new technologies or 
                    contributing to open source projects.
                  </p>
                  <div className="skills">
                    <h4 className="mb-3">Skills</h4>
                    <div className="row">
                      <div className="col-md-3 col-sm-6 mb-3">
                        <span className="badge bg-primary fs-6 px-3 py-2">React</span>
                      </div>
                      <div className="col-md-3 col-sm-6 mb-3">
                        <span className="badge bg-success fs-6 px-3 py-2">Node.js</span>
                      </div>
                      <div className="col-md-3 col-sm-6 mb-3">
                        <span className="badge bg-warning fs-6 px-3 py-2">Python</span>
                      </div>
                      <div className="col-md-3 col-sm-6 mb-3">
                        <span className="badge bg-info fs-6 px-3 py-2">JavaScript</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-4">
                <div className="row g-4">
                  <div className="col-12">
                    <div className="card h-100 text-center p-4 border-0 shadow">
                      <h3 className="text-primary mb-2">50+</h3>
                      <p className="mb-0">Projects Completed</p>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="card h-100 text-center p-3 border-0 shadow">
                      <h4 className="text-primary mb-2">3+</h4>
                      <p className="mb-0 small">Years Experience</p>
                    </div>
                  </div>
                  <div className="col-6">
                    <div className="card h-100 text-center p-3 border-0 shadow">
                      <h4 className="text-success mb-2">100%</h4>
                      <p className="mb-0 small">Satisfaction Rate</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-5">
          <div className="container">
            <div className="row">
              <div className="col-lg-12 text-center mb-5">
                <h2 className="display-5 fw-bold">Get In Touch</h2>
              </div>
            </div>
            <div className="row">
              <div className="col-lg-6 mb-4">
                <div className="contact-info">
                  <h3 className="h3 mb-4">Let's work together</h3>
                  <p className="lead mb-4">Ready to bring your next project to life? I'd love to hear from you!</p>
                  <div className="contact-details">
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-envelope-fill text-primary me-3 fs-4"></i>
                      <div>
                        <strong className="d-block">Email:</strong>
                        <span>tirth@example.com</span>
                      </div>
                    </div>
                    <div className="d-flex align-items-center mb-3">
                      <i className="bi bi-linkedin text-primary me-3 fs-4"></i>
                      <div>
                        <strong className="d-block">LinkedIn:</strong>
                        <span>linkedin.com/in/tirth</span>
                      </div>
                    </div>
                    <div className="d-flex align-items-center">
                      <i className="bi bi-github text-primary me-3 fs-4"></i>
                      <div>
                        <strong className="d-block">GitHub:</strong>
                        <span>github.com/tirth</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-lg-6">
                <div className="card shadow border-0">
                  <div className="card-body p-5">
                    <form onSubmit={handleSubmit}>
                      <div className="mb-4">
                        <input
                          type="text"
                          className="form-control form-control-lg"
                          name="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="mb-4">
                        <input
                          type="email"
                          className="form-control form-control-lg"
                          name="email"
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </div>
                      <div className="mb-4">
                        <textarea
                          className="form-control form-control-lg"
                          name="message"
                          rows="5"
                          placeholder="Your Message"
                          value={formData.message}
                          onChange={handleChange}
                          required
                        ></textarea>
                      </div>
                      <button type="submit" className="btn btn-primary btn-lg w-100">Send Message</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-dark text-white py-5">
        <div className="container">
          <div className="row">
            <div className="col-lg-6 mb-3">
              <h3 className="mb-3" style={{color: '#667eea'}}>Tirth</h3>
              <p className="mb-0">&copy; 2024 All rights reserved.</p>
            </div>
            <div className="col-lg-6 text-lg-end">
              <div className="social-links">
                <a href="#" className="text-white me-4" style={{textDecoration: 'none'}}>GitHub</a>
                <a href="#" className="text-white me-4" style={{textDecoration: 'none'}}>LinkedIn</a>
                <a href="#" className="text-white" style={{textDecoration: 'none'}}>Twitter</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;