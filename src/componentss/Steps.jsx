import React, { useState } from 'react'
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import TextField from '@mui/material/TextField';
import { addResumeAPI } from '../service/allAPI';

import Swal from 'sweetalert2'

const steps = ['Basic Information', 'Contact Details', 'Education Details', 'Work Experience', 'Skills & Certifications', 'Review & Submit'];




function Steps({ setuserinput, userinput, setisresumeadded, setisresumeid }) {
    const skillsuggessions = ["REACT", "HTML", "CSS", "JS", "PYTHON", "MONGODB"]

    const [activeStep, setActiveStep] = React.useState(0);
    const [skipped, setSkipped] = React.useState(new Set());
    const [inputskill, setinputskill] = useState("");
    console.log(userinput);



    const isStepOptional = (step) => {
        return step === 1;
    };

    const isStepSkipped = (step) => {
        return skipped.has(step);
    };

    const handleNext = () => {
        let newSkipped = skipped;
        if (isStepSkipped(activeStep)) {
            newSkipped = new Set(newSkipped.values());
            newSkipped.delete(activeStep);
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped(newSkipped);
    };

    const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
    };

    const handleSkip = () => {
        if (!isStepOptional(activeStep)) {
            // You probably want to guard against something like this,
            // it should never occur unless someone's actively trying to break something.
            throw new Error("You can't skip a step that isn't optional.");
        }

        setActiveStep((prevActiveStep) => prevActiveStep + 1);
        setSkipped((prevSkipped) => {
            const newSkipped = new Set(prevSkipped.values());
            newSkipped.add(activeStep);
            return newSkipped;
        });
    };

    const handleReset = () => {
        setActiveStep(0);
    };

    const addskill = (inputskill) => {
        console.log(`user input skill is ` + inputskill);
        if (inputskill) {
            if (userinput.skill.includes(inputskill)) {
                alert(`given skill is already exist`)
            } else {
                setuserinput({ ...userinput, skill: [...userinput.skill, inputskill] })
            }
        }
    }
    const removeskill = (skill) => {
        setuserinput({ userinput, skill: userinput.skill.filter(item => item != skill) })
    }
    const renderStepArrayContent = (stepCount) => {
        switch (stepCount) {
            case 0: return (
                <div>
                    <h1>Personal Details</h1>
                    <div className="row p-3">
                        <TextField value={userinput.professionaldata.name} onChange={(e) => setuserinput({ ...userinput, professionaldata: { ...userinput.professionaldata, name: e.target.value } })} id="full-name" label="Full Name" variant="standard" />
                        <TextField value={userinput.professionaldata.jobtitle} onChange={(e) => setuserinput({ ...userinput, professionaldata: { ...userinput.professionaldata, jobtitle: e.target.value } })} id="job-title" label="Job Title" variant="standard" />
                        <TextField value={userinput.professionaldata.location} onChange={(e) => setuserinput({ ...userinput, professionaldata: { ...userinput.professionaldata, location: e.target.value } })} id="location" label="Location" variant="standard" />
                    </div>
                </div>
            )


            case 1: return (
                <div>
                    <h1>Contact Details</h1>
                    <div className="row p-3">
                        <TextField value={userinput.professionaldata.email} onChange={(e) => setuserinput({ ...userinput, professionaldata: { ...userinput.professionaldata, email: e.target.value } })} id="email" label="Email" variant="standard" />
                        <TextField value={userinput.professionaldata.phone} onChange={(e) => setuserinput({ ...userinput, professionaldata: { ...userinput.professionaldata, phone: e.target.value } })} id="phone-number" label="Phone Number" variant="standard" />
                        <TextField value={userinput.professionaldata.git} onChange={(e) => setuserinput({ ...userinput, professionaldata: { ...userinput.professionaldata, git: e.target.value } })} id="github" label="GitHub Profile Link" variant="standard" />
                        <TextField value={userinput.professionaldata.linkedin} onChange={(e) => setuserinput({ ...userinput, professionaldata: { ...userinput.professionaldata, linkedin: e.target.value } })} id="linkedin" label="Linkedin Profile Link" variant="standard" />
                        <TextField value={userinput.professionaldata.portfolio} onChange={(e) => setuserinput({ ...userinput, professionaldata: { ...userinput.professionaldata, portfolio: e.target.value } })} id="portfolio" label="Portfolio Profile Link" variant="standard" />
                    </div>
                </div>
            )
            case 2: return (
                <div>
                    <h1>Educational Details</h1>
                    <div className="row p-3">
                        <TextField value={userinput.educationaldata.course} onChange={(e) => setuserinput({ ...userinput, educationaldata: { ...userinput.educationaldata, course: e.target.value } })} id="course-name" label="Course Name" variant="standard" />
                        <TextField value={userinput.educationaldata.college} onChange={(e) => setuserinput({ ...userinput, educationaldata: { ...userinput.educationaldata, college: e.target.value } })} id="college-name" label="College name" variant="standard" />
                        <TextField value={userinput.educationaldata.university} onChange={(e) => setuserinput({ ...userinput, educationaldata: { ...userinput.educationaldata, university: e.target.value } })} id="iniversity" label="University" variant="standard" />
                        <TextField value={userinput.educationaldata.year} onChange={(e) => setuserinput({ ...userinput, educationaldata: { ...userinput.educationaldata, year: e.target.value } })} id="passout" label="Year of passout" variant="standard" />
                    </div>
                </div>
            )

            case 3: return (
                <div>
                    <h1>Professional Details</h1>
                    <div className="row p-3">
                        <TextField value={userinput.experience.jobrole} onChange={(e) => setuserinput({ ...userinput, experience: { ...userinput.experience, jobrole: e.target.value } })} id="job-internship" label="Job or internship" variant="standard" />
                        <TextField value={userinput.experience.company} onChange={(e) => setuserinput({ ...userinput, experience: { ...userinput.experience, company: e.target.value } })} id="company-name" label="Company name" variant="standard" />
                        <TextField value={userinput.experience.joblocation} onChange={(e) => setuserinput({ ...userinput, experience: { ...userinput.experience, joblocation: e.target.value } })} id="location" label="Location" variant="standard" />
                        <TextField value={userinput.experience.duration} onChange={(e) => setuserinput({ ...userinput, experience: { ...userinput.experience, duration: e.target.value } })} id="duration" label="Duration" variant="standard" />

                    </div>
                </div>
            )
            case 4: return (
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
                            {userinput.skill && userinput.skill.length > 0 ? (
                                userinput.skill.map((item) => (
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


            )

            case 5: return (
                <div>
                    <h1>Professional Summary</h1>
                    <div className="row p-3">

                        <TextField value={userinput.summary} onChange={e => setuserinput({ ...userinput, summary: e.target.value })} multiline rows={5} id="duration" label="Duration" variant="standard" />

                    </div>
                </div>
            )
        }
    }

    const handleaddResume = async () => {
        const { name, jobtitle, location, email, phone, git, linkedin } = userinput.professionaldata
        if (name && jobtitle && location && email && phone && git && linkedin) {
            const result = await addResumeAPI(userinput)

            console.log(result);
            // setisresumeid(result.data.id)

            setisresumeadded(true)

            Swal.fire({
                title: "good job",
                text: "resume added successfully",
                icon: "success"
            });

        } else {

            Swal.fire({
                title: "error",
                text: "oops...",
                icon: "error! resume added failed"
            });
        }
    }

    return (
        <>
            <Box sx={{ width: '100%' }}>
                <Stepper activeStep={activeStep}>
                    {steps.map((label, index) => {
                        const stepProps = {};
                        const labelProps = {};
                        if (isStepOptional(index)) {
                            labelProps.optional = (
                                <Typography variant="caption">Optional</Typography>
                            );
                        }
                        if (isStepSkipped(index)) {
                            stepProps.completed = false;
                        }
                        return (
                            <Step key={label} {...stepProps}>
                                <StepLabel {...labelProps}>{label}</StepLabel>
                            </Step>
                        );
                    })}
                </Stepper>
                {activeStep === steps.length ? (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>
                            All steps completed - you&apos;re finished
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Box sx={{ flex: '1 1 auto' }} />
                            <Button onClick={handleReset}>Reset</Button>
                            <Button variant='contained' className='ms-3' onClick={handleaddResume}>add resume</Button>
                        </Box>
                    </React.Fragment>
                ) : (
                    <React.Fragment>
                        <Typography sx={{ mt: 2, mb: 1 }}>Step {activeStep + 1}</Typography>
                        {renderStepArrayContent(activeStep)}
                        <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
                            <Button
                                color="inherit"
                                disabled={activeStep === 0}
                                onClick={handleBack}
                                sx={{ mr: 1 }}
                            >
                                Back
                            </Button>
                            <Box sx={{ flex: '1 1 auto' }} />
                            {isStepOptional(activeStep) && (
                                <Button color="inherit" onClick={handleSkip} sx={{ mr: 1 }}>
                                    Skip
                                </Button>
                            )}
                            <Button onClick={handleNext}>
                                {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                            </Button>
                        </Box>
                    </React.Fragment>
                )}
            </Box>
        </>
    )
}

export default Steps