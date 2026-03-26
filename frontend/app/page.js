
"use client";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function Home() {
  return (
    <div className="min-h-screen">
      <style jsx>{`
        /* Custom Animations */
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes gradientShift {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .hero-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          min-height: 90vh;
          position: relative;
          overflow: hidden;
          animation: gradientShift 10s ease infinite;
          background-size: 200% 200%;
        }

        .hero-section::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="2"/><circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="2"/><circle cx="50" cy="50" r="20" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="2"/></svg>');
          background-repeat: repeat;
          background-size: 50px;
          opacity: 0.1;
          animation: float 20s linear infinite;
        }

        .hero-section .container {
          position: relative;
          z-index: 1;
          animation: fadeInUp 1s ease-out;
        }

        .hero-section h1 {
          font-size: 3.5rem;
          text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
        }

        @media (min-width: 768px) {
          .hero-section h1 {
            font-size: 4.5rem;
          }
        }

        .feature-card {
          transition: all 0.3s ease;
          border: none;
          border-radius: 1rem;
          background: white;
        }

        .feature-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 20px 40px rgba(0,0,0,0.1);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          display: inline-block;
          transition: transform 0.3s ease;
        }

        .feature-card:hover .feature-icon {
          transform: scale(1.1);
        }

        .cta-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          position: relative;
          overflow: hidden;
        }

        .cta-section::before {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: slide 20s linear infinite;
        }

        @keyframes slide {
          from {
            transform: translateX(0) translateY(0);
          }
          to {
            transform: translateX(40px) translateY(40px);
          }
        }

        .btn-custom {
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }

        .btn-custom::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          width: 0;
          height: 0;
          border-radius: 50%;
          background: rgba(255,255,255,0.3);
          transform: translate(-50%, -50%);
          transition: width 0.6s, height 0.6s;
        }

        .btn-custom:hover::before {
          width: 300px;
          height: 300px;
        }

        .stat-item {
          text-align: center;
          padding: 2rem;
          transition: all 0.3s ease;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: bold;
          color: #667eea;
          margin-bottom: 0.5rem;
        }

        .footer {
          background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="hero-section text-white d-flex align-items-center">
        <div className="container text-center">
          <div className="mb-4">
            <span className="badge bg-light text-dark px-4 py-2 rounded-pill mb-3">
              🚀 Next-Gen Recruitment
            </span>
           
          </div>
          
          <Link
          href="/signup"
          className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
        >
          Sign Up
        </Link>
          <h1 className="fw-bold mb-4">
            AI Powered Recruitment
            <br />
            <span className="fw-light">Platform</span>
          </h1>

          <p className="lead mb-5 mx-auto" style={{ maxWidth: "600px", fontSize: "1.25rem" }}>
            Generate professional developer profiles and help recruiters
            find the best candidates faster using cutting-edge AI technology.
          </p>

          <div className="d-flex justify-content-center gap-3 flex-wrap">
            <Link 
              href="/profile-builder" 
              className="btn btn-light btn-lg px-5 py-3 btn-custom fw-bold"
              style={{ borderRadius: "50px" }}
            >
              🚀 Build Your Profile
            </Link>

            <Link 
              href="/recruiter" 
              className="btn btn-outline-light btn-lg px-5 py-3 btn-custom fw-bold"
              style={{ borderRadius: "50px" }}
            >
              👥 View Candidates
            </Link>
          </div>

          {/* Stats */}
          <div className="row mt-5 pt-4">
            <div className="col-md-4">
              <div className="stat-item">
                <div className="stat-number">1000+</div>
                <div className="text-white-50">Active Developers</div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stat-item">
                <div className="stat-number">500+</div>
                <div className="text-white-50">Companies</div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="stat-item">
                <div className="stat-number">95%</div>
                <div className="text-white-50">Success Rate</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="py-5 bg-light">
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className="badge bg-primary bg-opacity-10 text-primary px-4 py-2 rounded-pill mb-3">
              Why Choose Us
            </span>
            <h2 className="fw-bold mb-3" style={{ fontSize: "2.5rem" }}>
              Powerful Features for Modern Recruitment
            </h2>
            <p className="text-muted mx-auto" style={{ maxWidth: "600px" }}>
              Discover how our AI-powered platform transforms the hiring process
            </p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card feature-card h-100 p-4 shadow-sm">
                <div className="text-center">
                  <div className="feature-icon">🤖</div>
                  <h4 className="fw-bold mb-3">AI Profile Generator</h4>
                  <p className="text-muted mb-0">
                    Turn your experience description into a professional developer profile instantly with our advanced AI technology.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card feature-card h-100 p-4 shadow-sm">
                <div className="text-center">
                  <div className="feature-icon">📊</div>
                  <h4 className="fw-bold mb-3">Smart Skill Detection</h4>
                  <p className="text-muted mb-0">
                    AI analyzes your text and extracts relevant technical skills automatically with 95% accuracy.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card feature-card h-100 p-4 shadow-sm">
                <div className="text-center">
                  <div className="feature-icon">🔎</div>
                  <h4 className="fw-bold mb-3">Recruiter Dashboard</h4>
                  <p className="text-muted mb-0">
                    Recruiters can browse candidate profiles and identify top developers quickly with smart filters.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card feature-card h-100 p-4 shadow-sm">
                <div className="text-center">
                  <div className="feature-icon">⚡</div>
                  <h4 className="fw-bold mb-3">Real-time Matching</h4>
                  <p className="text-muted mb-0">
                    Instant candidate-job matching using AI algorithms to find the perfect fit for your team.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card feature-card h-100 p-4 shadow-sm">
                <div className="text-center">
                  <div className="feature-icon">🔒</div>
                  <h4 className="fw-bold mb-3">Secure & Private</h4>
                  <p className="text-muted mb-0">
                    Your data is encrypted and protected with enterprise-grade security measures.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-5">
        <div className="container py-4">
          <div className="text-center mb-5">
            <span className="badge bg-success bg-opacity-10 text-success px-4 py-2 rounded-pill mb-3">
              Success Stories
            </span>
            <h2 className="fw-bold mb-3">What Our Users Say</h2>
            <p className="text-muted">Trusted by developers and recruiters worldwide</p>
          </div>

          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4">
                <div className="mb-3">
                  <span className="text-warning">★★★★★</span>
                </div>
                <p className="text-muted mb-3">
                  "This platform helped me land my dream job! The AI profile builder made my resume stand out."
                </p>
                <div className="d-flex align-items-center">
                  <div className="rounded-circle bg-primary text-white d-flex align-items-center justify-content-center me-3" style={{ width: "40px", height: "40px" }}>
                    JD
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">John Doe</h6>
                    <small className="text-muted">Senior Developer</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4">
                <div className="mb-3">
                  <span className="text-warning">★★★★★</span>
                </div>
                <p className="text-muted mb-3">
                  "As a recruiter, I've found amazing talent through this platform. The AI matching is incredibly accurate."
                </p>
                <div className="d-flex align-items-center">
                  <div className="rounded-circle bg-success text-white d-flex align-items-center justify-content-center me-3" style={{ width: "40px", height: "40px" }}>
                    SS
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">Sarah Smith</h6>
                    <small className="text-muted">Tech Recruiter</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-md-4">
              <div className="card border-0 shadow-sm p-4">
                <div className="mb-3">
                  <span className="text-warning">★★★★★</span>
                </div>
                <p className="text-muted mb-3">
                  "The skill detection feature is amazing! It perfectly captured my experience and matched me with relevant opportunities."
                </p>
                <div className="d-flex align-items-center">
                  <div className="rounded-circle bg-info text-white d-flex align-items-center justify-content-center me-3" style={{ width: "40px", height: "40px" }}>
                    MC
                  </div>
                  <div>
                    <h6 className="fw-bold mb-0">Mike Chen</h6>
                    <small className="text-muted">Full Stack Dev</small>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="cta-section text-white py-5">
        <div className="container text-center py-5">
          <h2 className="fw-bold mb-4" style={{ fontSize: "2.5rem" }}>
            Ready to Transform Your Career?
          </h2>
          <p className="lead mb-4 mx-auto" style={{ maxWidth: "600px" }}>
            Join thousands of developers who have already created their AI-powered profiles
          </p>
          <Link 
            href="/profile-builder" 
            className="btn btn-light btn-lg px-5 py-3 btn-custom fw-bold"
            style={{ borderRadius: "50px" }}
          >
            Get Started Now →
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer text-center py-5 text-light">
        <div className="container">
          <div className="row mb-4">
            <div className="col-md-4 mb-3">
              <h5 className="fw-bold mb-3">AI Recruiter Platform</h5>
              <p className="text-white-50 small">Empowering the future of recruitment with AI technology.</p>
            </div>
            <div className="col-md-2 mb-3">
              <h6 className="fw-bold mb-3">Product</h6>
              <ul className="list-unstyled text-white-50 small">
                <li className="mb-2">Features</li>
                <li className="mb-2">Pricing</li>
                <li className="mb-2">FAQ</li>
              </ul>
            </div>
            <div className="col-md-2 mb-3">
              <h6 className="fw-bold mb-3">Company</h6>
              <ul className="list-unstyled text-white-50 small">
                <li className="mb-2">About</li>
                <li className="mb-2">Blog</li>
                <li className="mb-2">Careers</li>
              </ul>
            </div>
            <div className="col-md-4 mb-3">
              <h6 className="fw-bold mb-3">Newsletter</h6>
              <div className="input-group">
                <input type="email" className="form-control" placeholder="Enter your email" />
                <button className="btn btn-light" type="button">Subscribe</button>
              </div>
            </div>
          </div>
          <hr className="bg-white-50" />
          <p className="mb-0 text-white-50 small">
            © 2026 AI Recruiter Platform. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}