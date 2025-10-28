import React, { useState } from 'react'
import Preview from '../componentss/Preview'
import Steps from '../componentss/Steps'


function Form() {
  const [isresumeadded, setisresumeadded] = useState(false)
  const [resumeid, setisresumeid] = useState("")
  const [userinput, setuserinput] = useState(
    {
      professionaldata: {
        name: "",
        jobtitle: "",
        location: "",
        email: "",
        phone: "",
        git: "",
        linkedin: "",
        portfolio: ""
      },
      educationaldata: {
        course: "",
        college: "",
        university: "",
        year: ""

      },
      experience: {
        jobrole: "",
        company: "",
        joblocation: "",
        duration: ""

      },
      skill: [],
      summary: "",

    }
  )
  console.log(resumeid);

  return (
    <>


      {isresumeadded ?
        <div className="container-fluid">
          <div className="row">
            <div className="col-2"></div>
            <div className="col-8">
              <Preview userinput={userinput} isresumeadded={isresumeadded} resumeid={resumeid} setuserinput={setuserinput} />

            </div>
            <div className="col-2"></div>
          </div>
        </div>
        :
        <div className="container-fluid">
          <div className="row">
            <div className="col-6 mt-5 pt-5">
              <Steps setuserinput={setuserinput} userinput={userinput} setisresumeadded={setisresumeadded} setisresumeid={setisresumeid} />
            </div>
            <div className="col-6">
              <Preview userinput={userinput} />
            </div>
          </div>
        </div>}
    </>
  )
}

export default Form