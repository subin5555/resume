import commonAPI from "./commonAPI"
import BASEURL from "./serverURL"

//add resume
export const addResumeAPI = async (reqBody) => {
    return await commonAPI("POST", `${BASEURL}/all-resumes`, reqBody)
}
//get resume
export const getAResumeAPI = async (id) => {
    return await commonAPI("GET", `${BASEURL}/all-resumes/${id}`) //path parameter
}
//update resume
export const updateAResumeAPI = async (id, reqBody) => {
    return await commonAPI("PUT", `${BASEURL}/all-resumes/${id}`, reqBody)
}

//get all resumes
export const getAllResumeAPI = async () => {
    return await commonAPI("GET", `${BASEURL}/all-resumes`)
}

//delete
export const deleteAResumeAPI = async (id) => {
    return await commonAPI("DELETE", `${BASEURL}/all-resumes/${id}`)
}