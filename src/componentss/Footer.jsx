import React from 'react'

function Footer() {
  return (
    <>
      <section>
        <footer className="bg-dark text-light pt-5 pb-3">
          <div className="container">
            <div className="row">

              <div className="col-md-4 mb-4">
                <h4 className="fw-bold">ResumeBuilder</h4>
                <p>Build a resume that gets you hired faster. Professional templates and easy editing.</p>
              </div>

              <div className="col-md-2 mb-4">
                <h6 className="fw-bold">Quick Links</h6>
                <ul className="list-unstyled">
                  <li><a href="#" className="text-light text-decoration-none">Home</a></li>
                  <li><a href="#" className="text-light text-decoration-none">About Us</a></li>
                  <li><a href="#" className="text-light text-decoration-none">Resume Builder</a></li>
                  <li><a href="#" className="text-light text-decoration-none">Pricing</a></li>
                  <li><a href="#" className="text-light text-decoration-none">Contact</a></li>
                </ul>
              </div>


              <div className="col-md-2 mb-4">
                <h6 className="fw-bold">Support</h6>
                <ul className="list-unstyled">
                  <li><a href="#" className="text-light text-decoration-none">FAQs</a></li>
                  <li><a href="#" className="text-light text-decoration-none">Privacy Policy</a></li>
                  <li><a href="#" className="text-light text-decoration-none">Terms & Conditions</a></li>
                </ul>
              </div>


              <div class="col-md-4 mb-4">
                <h6 class="fw-bold">Follow Us</h6>
                <a href="#" className="text-light me-3"><i className="bi bi-facebook"></i></a>
                <a href="#" className="text-light me-3"><i className="bi bi-twitter"></i></a>
                <a href="#" className="text-light me-3"><i className="bi bi-linkedin"></i></a>
                <a href="#" className="text-light"><i className="bi bi-instagram"></i></a>
              </div>
            </div>

            <hr className="border-light" />

            <div className="text-center">
              <p className="mb-0">&copy; 2025 ResumeBuilder. All rights reserved.</p>
            </div>
          </div>
        </footer>



      </section>
    </>
  )
}

export default Footer
