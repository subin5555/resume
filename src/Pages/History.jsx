// import { Box } from '@mui/material'
// import React from 'react'

// import Paper from '@mui/material/Paper';
// import Stack from '@mui/material/Stack';
// import Divider from '@mui/material/Divider';
// import { Button, Link } from '@mui/material';
// function History() {
//   return (
//     <>

//       <div>
//         <h1 className='text-center mt-5'>Download resume history</h1>
//         <Link href={"/"} style={{ marginTop: "-50px" }} className='float-end me-5'>Back</Link>
//         <Box component="section" className='container-fluid'>
//           <div className='row'>
//             <div className='col-md-4 text-center'>

//               <Paper elevation={3} sx={{ p: 2 }}>
//                 <div className='d-flex align-items-center justify-content-center'>
//                   <h6>Review at : <br /> 02/06/2025, 7:22:27</h6>
//                 </div>
//                 <div className='shadow-lg p-3 mt-3'>
//                   <h1>Subin Wilson</h1>
//                   <h6>web developer</h6>
//                   <p><span>kakanadu</span>| <span>subinwilson1118@gmail.com</span> | <span>7902794670</span></p>


//                   <div className='d-flex gap-3 justify-content-center'>
//                     <Link href={""}>github</Link>
//                     <Link href={""}>linkedin</Link>
//                     <Link href={""}>portfolio</Link>
//                   </div>
//                   <Divider sx={{ marginTop: "50px" }} >summary</Divider>
//                   <p style={{ textAlign: "justify", padding: "20px" }}>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Velit est beatae repellendus voluptatibus aliquid voluptas. Ipsam eos illo sapiente. Animi cum modi veritatis delectus, quos unde expedita magnam eligendi sapiente.</p>
//                   <Divider sx={{ marginTop: "50px" }} >education</Divider>
//                   <h4>B.TECH</h4>
//                   <p>srm college|srm university|6months</p>
//                   <Divider sx={{ marginTop: "50px" }} >professional experience</Divider>
//                   <h4>MEARN FUULLSTACK</h4>
//                   <p>LUMINAR TECHNOLAB | KAKKANADU |6MONTHS</p>
//                   <Divider sx={{ marginTop: "50px" }} >skills</Divider>
//                   <div className='d-flex flex-wrap gap-3 p-4'>
//                     <Button variant='outlined'>REACT</Button>
//                   </div>
//                 </div>
//               </Paper>
//             </div>
//           </div>
//         </Box>
//       </div>
//     </>
//   )
// }

// export default History




import { Box } from '@mui/material'
import React, { useEffect, useState } from 'react'

import Paper from '@mui/material/Paper';

import { Button, Link } from '@mui/material';
import { deleteAResumeAPI, getAllResumeAPI } from '../service/allAPI';

function History() {
    const [userinput, setuserinput] = useState(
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
    const getallresume = async () => {
        const result = await getAllResumeAPI()
        console.log(result);
        setuserinput(result?.data)
    }

    console.log(userinput);


    const deleteAResume = async (id) => {
        const result = await deleteAResumeAPI(id)
        console.log(result);
        getallresume()
    }

    useEffect(() => {
        getallresume()
    }, [])


    return (
        <>

            <div>
                <h1 className='text-center mt-5'>Download resume history</h1>
                <Link href={"/"} style={{ marginTop: "-50px" }} className='float-end me-5'>Back</Link>
                <Box component="section" className='container-fluid'>
                    <div className='row mt-5'>
                        {userinput?.length > 0 ?
                            userinput?.map((item, index) => (


                                <div className='col-md-4' key={index}>

                                    <Paper elevation={3} sx={{ my: 5, p: 2, textAlign: "center" }}>
                                        <div className='d-flex align-items-center justify-content-between'>
                                            {/* <h6>Review at : <br /> 02/06/2025, 7:22:27</h6> */}
                                            <h6>resume number : {index + 1}</h6>
                                            <button onclick={() => deleteAResume(item?.id)} type='button' className='btn btn-danger'>X</button>
                                        </div>
                                        <div className='shadow-lg p-3 mt-3'>
                                            <h2>{item?.professionaldata.name}</h2>
                                            <h4 className='text-primary'>{item?.professionaldata.jobtitle}</h4>
                                            <p><span>{item?.professionaldata.location}</span> | <span>{item?.professionaldata.email}</span> | <span>{item?.professionaldata.phone}</span></p>



                                        </div>
                                    </Paper>
                                </div>
                            ))
                            :
                            <h1>no resumes added</h1>
                        }
                    </div>
                </Box>
            </div>
        </>
    )
}

export default History