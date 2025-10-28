


import React, { useEffect, useState } from 'react'
import { FaRegEdit } from 'react-icons/fa'
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { getAResumeAPI, updateAResumeAPI } from '../service/allAPI';
import Swal from 'sweetalert2';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 800,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
  overflowY: "auto",
  maxHeight: "90vh"
};
function Edit({ resumeid,setuserinput }) {
  const [Edituserinput, setEdituserinput] = useState(
    {
      id: "",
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
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => {
    setOpen(true);
    getAResume()
  }
  const handleClose = () => setOpen(false);
  const skillsuggessions = ["REACT", "HTML", "CSS", "JS", "PYTHON", "MONGODB"]
  console.log(resumeid);

  const getAResume = async () => {
    const result = await getAResumeAPI(resumeid)
    console.log(result);
    setuserinput(result.data)

  }
  console.log(Edituserinput);
  const [inputskill, setinputskill] = useState("");
  const addskill = (inputskill) => {
    console.log(`user input skill is ` + inputskill);
    if (inputskill) {
      if (Edituserinput.skill.includes(inputskill)) {
        alert(`given skill is already exist`)
      } else {
         setEdituserinput({ ...Edituserinput, skill: [...Edituserinput.skill, inputskill] })
      }
    }
  }
  const removeskill = (skill) => {
     setEdituserinput({ Edituserinput, skill: Edituserinput.skill.filter(item => item != skill) })
  }
  // useEffect(()=>{
  //   getAResume()
  // },[handleOpen]
  // )
  const updateAResume = async () => {
    try {
      const result = await updateAResumeAPI(resumeid, Edituserinput)
      console.log(result);
     

      if (result.status === 200) {
         setuserinput(result.data)

        Swal.fire({
          title: "Good job!",
          text: "resume added successfully",
          icon: "success",
          confirmButtonText: back
        });
        handleClose()
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "error! resume added failed",
          confirmButtonText: back
        });
      }
    } catch {
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "error! resume added failed",
        confirmButtonText: back
      });
    }
  }


  return (
    <>
      <p>  <button onClick={handleOpen} className='btn btn-primary'><FaRegEdit /></button></p>
      <Modal
        open={open}
        onClose={handleClose}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={style}>
          <Typography id="modal-modal-title" variant="h6" component="h2">
            Edit Your Resume
          </Typography>
          <div id="modal-modal-description" sx={{ mt: 2 }}>
            <div>
              <h1>Personal Details</h1>
              <div className="row p-3">
                <TextField value={Edituserinput.professionaldata.name} onChange={(e) =>  setEdituserinput({ ...Edituserinput, professionaldata: { ...Edituserinput.professionaldata, name: e.target.value } })} id="full-name" label="Full Name" variant="standard" />
                <TextField value={Edituserinput.professionaldata.jobtitle} onChange={(e) =>  setEdituserinput({ ...Edituserinput, professionaldata: { ...Edituserinput.professionaldata, jobtitle: e.target.value } })} id="job-title" label="Job Title" variant="standard" />
                <TextField value={Edituserinput.professionaldata.location} onChange={(e) =>  setEdituserinput({ ...Edituserinput, professionaldata: { ...Edituserinput.professionaldata, location: e.target.value } })} id="location" label="Location" variant="standard" />
              </div>
            </div>
            <div>
              <h1>Contact Details</h1>
              <div className="row p-3">
                <TextField value={Edituserinput.professionaldata.email} onChange={(e) =>     setEdituserinput({ ...Edituserinput, professionaldata: { ...Edituserinput.professionaldata, email: e.target.value } })} id="email" label="Email" variant="standard" />
                <TextField value={Edituserinput.professionaldata.phone} onChange={(e) =>     setEdituserinput({ ...Edituserinput, professionaldata: { ...Edituserinput.professionaldata, phone: e.target.value } })} id="phone-number" label="Phone Number" variant="standard" />
                <TextField value={Edituserinput.professionaldata.git} onChange={(e) =>       setEdituserinput({ ...Edituserinput, professionaldata: { ...Edituserinput.professionaldata, git: e.target.value } })} id="github" label="GitHub Profile Link" variant="standard" />
                <TextField value={Edituserinput.professionaldata.linkedin} onChange={(e) =>  setEdituserinput({ ...Edituserinput, professionaldata: { ...Edituserinput.professionaldata, linkedin: e.target.value } })} id="linkedin" label="Linkedin Profile Link" variant="standard" />
                <TextField value={Edituserinput.professionaldata.portfolio} onChange={(e) => setEdituserinput({ ...Edituserinput, professionaldata: { ...Edituserinput.professionaldata, portfolio: e.target.value } })} id="portfolio" label="Portfolio Profile Link" variant="standard" />
              </div>
            </div>
            <div>
              <h1>Educational Details</h1>
              <div className="row p-3">
                <TextField value={Edituserinput.educationaldata.course} onChange={(e) =>      setEdituserinput({ ...Edituserinput, educationaldata: { ...Edituserinput.educationaldata, course: e.target.value } })} id="course-name" label="Course Name" variant="standard" />
                <TextField value={Edituserinput.educationaldata.college} onChange={(e) =>     setEdituserinput({ ...Edituserinput, educationaldata: { ...Edituserinput.educationaldata, college: e.target.value } })} id="college-name" label="College name" variant="standard" />
                <TextField value={Edituserinput.educationaldata.university} onChange={(e) =>  setEdituserinput({ ...Edituserinput, educationaldata: { ...Edituserinput.educationaldata, university: e.target.value } })} id="iniversity" label="University" variant="standard" />
                <TextField value={Edituserinput.educationaldata.year} onChange={(e) =>        setEdituserinput({ ...Edituserinput, educationaldata: { ...Edituserinput.educationaldata, year: e.target.value } })} id="passout" label="Year of passout" variant="standard" />
              </div>
            </div>
            <div>
              <h1>Professional Details</h1>
              <div className="row p-3">
                <TextField value={Edituserinput.experience.jobrole} onChange={(e) =>      setEdituserinput({ ...Edituserinput, experience: { ...Edituserinput.experience, jobrole: e.target.value } })} id="job-internship" label="Job or internship" variant="standard" />
                <TextField value={Edituserinput.experience.company} onChange={(e) =>      setEdituserinput({ ...Edituserinput, experience: { ...Edituserinput.experience, company: e.target.value } })} id="company-name" label="Company name" variant="standard" />
                <TextField value={Edituserinput.experience.joblocation} onChange={(e) =>  setEdituserinput({ ...Edituserinput, experience: { ...Edituserinput.experience, joblocation: e.target.value } })} id="location" label="Location" variant="standard" />
                <TextField value={Edituserinput.experience.duration} onChange={(e) =>     setEdituserinput({ ...Edituserinput, experience: { ...Edituserinput.experience, duration: e.target.value } })} id="duration" label="Duration" variant="standard" />

              </div>
            </div>
            <div>
              <h1>Skills</h1>
              <div>
                <h1>Skills</h1>
                <div className="row p-3">
                  <div className="d-flex align-items-center justify-content-between">
                    <TextField
                      value={inputskill}
                      onChange={(e) => setinputskill(e.target.value)}
                      sx={{ width: "550px" }}
                      id="skills"
                      label="Enter skills"
                      variant="standard"
                    />
                    <Button onClick={() => addskill(inputskill)} variant="outlined">
                      ADD
                    </Button>
                  </div>

                  <div className="mt-4">
                    <h4>Suggestions</h4>
                    <div className="d-flex gap-4 flex-wrap mt-3">
                      {skillsuggessions.map((userskill) => (
                        <Button
                          key={userskill}
                          onClick={() => addskill(userskill)}
                          variant="contained"
                        >
                          {userskill}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3">
                    <h4>Added Skills</h4>
                    {Edituserinput.skill && Edituserinput.skill.length > 0 ? (
                     Edituserinput.skill.map((item) => (
                        <span key={item} className="btn btn-primary me-3 mb-2">
                          {item}
                          <button
                            onClick={() => removeskill(item)}
                            className="btn text-light ms-2 p-0"
                            style={{ fontWeight: "bold" }}
                          >
                            ×
                          </button>
                        </span>
                      ))
                    ) : (
                      <p className="text-muted">No skills added yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
            <div>
              <h1>Professional Summary</h1>
              <div className="row p-3">

                <TextField value={Edituserinput.summary} onChange={e =>  setEdituserinput({ ...Edituserinput, summary: e.target.value })} multiline rows={5} id="duration" label="Duration" variant="standard" />


              </div>
            </div>
            <div className='d-flex justify-content-end gap-3'>
              <Button variant='outlined'>Cancel</Button>
              <Button onClick={updateAResume} type='button' variant='contained'>Update</Button>
            </div>
          </div>
        </Box>
      </Modal>
    </>
  )
}

export default Edit