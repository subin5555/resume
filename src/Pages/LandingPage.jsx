import React from 'react'
import { Link } from 'react-router-dom'
function LandingPage() {
  return (
    <>
      <section style={{ backgroundImage: "url(https://www.naukri.com/campus/career-guidance/wp-content/uploads/2023/08/resume.jpg)", backgroundAttachment: "fixed", backgroundSize: "cover", width: "100%", height: "650px", overflow: "hidden" }}>

        <div className="row pt-5 ">
          <div className="col-12 col-md-4"></div>
          <div className="col-12 col-md-4 border py-5 rounded my-5 text-center  bg-blur">
            <h1>Designed to get hires.</h1>
            <p>your skills,your story,your next job- all in one</p>
            <Link to={"/resume"}>
              <button className='btn btn-primary'>MAKE YOUR RESUME</button>
            </Link>
          </div>
          <div className="col-12 col-md-4"></div>

        </div>
      </section>
      <section>
        <h1 className='text-center mt-4'>Tool</h1>
        <div className='row align-items-center '>
          <div className="col-12 col-md-6 p-5">
            <h4>Resume</h4>
            <p>create ultimte new resume and easly edit them afterwards</p>
            <h4>Cover letters</h4>
            <p>easly write professional cover letters</p>
            <h4>Jobs</h4>
            <p>automaticly recieve new and relevent job posting</p>
            <h4>Application</h4>
            <p>effortlessly manage and track yourjob application in an organized manner</p>
          </div>
          <div className="col-12 col-md-6">
            <img src="https://owlapply.com/_next/image?url=%2Fimages%2Fblog%2Fcareer%2Fen%2F30-best-websites-for-remote-job-listings%2Fperson-working-remotely-on-laptop.png&w=828&q=75" alt="" />
          </div>
        </div>
      </section>

      <section style={{ backgroundImage: "url(https://www.naukri.com/campus/career-guidance/wp-content/uploads/2023/08/resume.jpg)", backgroundAttachment: "fixed", backgroundSize: "cover", width: "100%", height: "450px", overflow: "hidden" }}>

      </section>
      <section>
        <h1 className='text-center mt-5 '>TESTIMONY</h1>
        <div className="row mt-3">
          <div className="col-12 col-md-6 p-5">
            <h2>Trusted by professionals worldwide.</h2>
            <p className='mt-4'>At LiveCareer, we don’t just help you create résumés — we help you land the job. Whether you’re a seasoned professional or just starting out, our tools are designed to get results.
              <br /><br />
              In fact, users who used LiveCareer reported getting hired an average of 48 days faster.
              <br /><br />
              Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>
          </div>
          <div className="col-12 col-md-6 p-5">
            <div className="row">
              <div className="col-6 col-md-3 mb-4"><img src="https://media.istockphoto.com/id/1320651997/photo/young-woman-close-up-isolated-studio-portrait.jpg?s=612x612&w=0&k=20&c=lV6pxz-DknISGT2jjiSvUmSaw0hpMDf-dBpT8HTSAUI=" alt="" style={{ width: "110px" }} /></div>
              <div className="col-6 col-md-3 "><img src="https://img.freepik.com/free-photo/pretty-smiling-joyfully-female-with-fair-hair-dressed-casually-looking-with-satisfaction_176420-15187.jpg?semt=ais_hybrid&w=740&q=80" alt="" style={{ width: "120px" }} /></div>
              <div className="col-6 col-md-3"><img src="https://media.istockphoto.com/id/1335941248/photo/shot-of-a-handsome-young-man-standing-against-a-grey-background.jpg?s=612x612&w=0&k=20&c=JSBpwVFm8vz23PZ44Rjn728NwmMtBa_DYL7qxrEWr38=" alt="" style={{ width: "120px" }} /></div>
              <div className="col-6 col-md-3"><img src="https://media.istockphoto.com/id/1424275574/photo/portrait-of-happy-man-smiling-in-camera.jpg?s=612x612&w=0&k=20&c=GerKsA5OQi5sNrKtrxUtv4uhSTjLp0U17sbEeYuwghM=" alt="" style={{ width: "120px" }} /></div>
            </div>
            <div className="row">
              <div className="col-6 col-md-3 mb-4"><img src="https://media.istockphoto.com/id/1320651997/photo/young-woman-close-up-isolated-studio-portrait.jpg?s=612x612&w=0&k=20&c=lV6pxz-DknISGT2jjiSvUmSaw0hpMDf-dBpT8HTSAUI=" alt="" style={{ width: "110px" }} /></div>
              <div className="col-6 col-md-3"><img src="https://img.freepik.com/free-photo/pretty-smiling-joyfully-female-with-fair-hair-dressed-casually-looking-with-satisfaction_176420-15187.jpg?semt=ais_hybrid&w=740&q=80" alt="" style={{ width: "120px" }} /></div>
              <div className="col-6 col-md-3"><img src="https://media.istockphoto.com/id/1335941248/photo/shot-of-a-handsome-young-man-standing-against-a-grey-background.jpg?s=612x612&w=0&k=20&c=JSBpwVFm8vz23PZ44Rjn728NwmMtBa_DYL7qxrEWr38=" alt="" style={{ width: "120px" }} /></div>
              <div className="col-6 col-md-3"><img src="https://media.istockphoto.com/id/1424275574/photo/portrait-of-happy-man-smiling-in-camera.jpg?s=612x612&w=0&k=20&c=GerKsA5OQi5sNrKtrxUtv4uhSTjLp0U17sbEeYuwghM=" alt="" style={{ width: "120px" }} /></div>
            </div>
            <div className="row">
              <div className="col-6 col-md-3"><img src="https://media.istockphoto.com/id/1320651997/photo/young-woman-close-up-isolated-studio-portrait.jpg?s=612x612&w=0&k=20&c=lV6pxz-DknISGT2jjiSvUmSaw0hpMDf-dBpT8HTSAUI=" alt="" style={{ width: "110px" }} /></div>
              <div className="col-6 col-md-3"><img src="https://img.freepik.com/free-photo/pretty-smiling-joyfully-female-with-fair-hair-dressed-casually-looking-with-satisfaction_176420-15187.jpg?semt=ais_hybrid&w=740&q=80" alt="" style={{ width: "120px" }} /></div>
              <div className="col-6 col-md-3"><img src="https://media.istockphoto.com/id/1335941248/photo/shot-of-a-handsome-young-man-standing-against-a-grey-background.jpg?s=612x612&w=0&k=20&c=JSBpwVFm8vz23PZ44Rjn728NwmMtBa_DYL7qxrEWr38=" alt="" style={{ width: "120px" }} /></div>
              <div className="col-6 col-md-3"><img src="https://media.istockphoto.com/id/1424275574/photo/portrait-of-happy-man-smiling-in-camera.jpg?s=612x612&w=0&k=20&c=GerKsA5OQi5sNrKtrxUtv4uhSTjLp0U17sbEeYuwghM=" alt="" style={{ width: "120px" }} /></div>
            </div>

          </div>
        </div>
      </section>

    </>
  )
}

export default LandingPage
