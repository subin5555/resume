import React from 'react'

import Paper from '@mui/material/Paper';
import Edit from './Edit';
import Stack from '@mui/material/Stack';

import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import { Box, Button, Link } from '@mui/material';

import Divider from '@mui/material/Divider';
import jsPDF from "jspdf";
import html2canvas from "html2canvas"


function Preview({ userinput, resumeid, resumeisadded, setuserinput }) {
  console.log(userinput);

  const downloadPDF = async () => {
    const input = document.getElementById("result") // to get the id
    const canvas = await html2canvas(input, { scale: 2 }) // convert the selected html to canvas (screenshot)
    const imgData = canvas.toDataURL("image/png") // convert canvas into image url

    // pdf
    const pdf = new jsPDF("P", "mm", "a4")
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height * pdfWidth) / canvas.width
    pdf.addImage(imgData, "png", 0, 0, pdfWidth, pdfHeight)
    pdf.save("resume.pdf")
  }


  return (
    <>
      <Stack direction={"row"} sx={{ display: "flex", justifyContent: "end", padding: "50px", gap: "10px" }}>
        {resumeisadded &&
          <>

            <Edit resumeid={resumeid} setuserinput={setuserinput} />

            <p><button type='button' onClick={downloadPDF} className='btn btn-primary'><FaFileDownload /></button></p>
          </>}
        <Link href={"/history"}><p> <button className='btn btn-primary'><FaHistory /></button></p></Link>
        <Link href={"/"}> <p className='btn text-primary'>Back</p></Link>
      </Stack>
      <Box sx={{ textAlign: "center", p: 2 }}>
        <Paper elevation={3} sx={{ p: 2 }}>
          <h1>{userinput.professionaldata.name}</h1>
          <h6>{userinput.professionaldata.jobtitle}</h6>
          <p><span>{userinput.professionaldata.location}</span>| <span>{userinput.professionaldata.email}</span> | <span>{userinput.professionaldata.phone}</span></p>


          <div className='d-flex gap-3 justify-content-center'>
            <Link href={userinput.professionaldata.git}>github</Link>
            <Link href={userinput.professionaldata.linkedin}>linkedin</Link>
            <Link href={userinput.professionaldata.portfolio}>portfolio</Link>
          </div>
          <Divider sx={{ marginTop: "50px" }} >summary</Divider>
          <p style={{ textAlign: "justify" }}>{userinput.summary}</p>
          <Divider sx={{ marginTop: "50px" }} >education</Divider>
          <h4>{userinput.educationaldata.course}</h4>
          <p>{userinput.educationaldata.college}|{userinput.educationaldata.university}|{userinput.educationaldata.year}</p>
          <Divider sx={{ marginTop: "50px" }} >professional experience</Divider>
          <h4>{userinput.experience.jobrole}</h4>
          <p>{userinput.experience.company} | {userinput.experience.joblocation} |{userinput.experience.duration}</p>
          <Divider sx={{ marginTop: "50px" }} >skills</Divider>
          <div className='d-flex flex-wrap gap-3'>
            {userinput.skill.map((item) => (<Button key={item} variant='outlined'>{item}</Button>))}

          </div>
        </Paper>
      </Box>
    </>
  )
}

export default Preview