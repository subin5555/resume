import React from 'react'
import { FaFileDownload } from "react-icons/fa";
import { AiFillFileAdd } from "react-icons/ai";
import { Link } from 'react-router-dom';
function Resumegenerator() {
  return (
    <>
      <div className="container mt-5">
        <h1 className='text-center'>create a job-winning Resume in minutes</h1>
        <div className="row mt-5">
          <div className="col-1"></div>
          <div className="col-4 mt-5">
            <div className='shadow rounded p-5 text-center'>
              <AiFillFileAdd className='fs-1 mb-2 text-primary' />
              <h2 >Add your information       </h2>
              <p>Add pre written example to each section</p>
              <h4>step-1</h4>
            </div>
          </div>
          <div className="col-2"></div>
          <div className="col-4 mt-5">
            <div className='shadow rounded p-5 text-center'>
              <FaFileDownload className='fs-1 mb-2 text-success' />
              <h2>Download Resume</h2>
              <p>download and start applying</p>
              <h4>step-2</h4>
            </div>
          </div>
          <div className="col-1">

          </div>

        </div>
        <div className='text-center mt-5'>
          <Link to={"/form"} className='btn btn-primary ps-4 pe-4 pt-3 pb-3'>let's start</Link>
        </div>
      </div>
    </>
  )
}

export default Resumegenerator
