import axios from "axios";
const base_url="https://job-portal-backend-e516.onrender.com/auth/"

const loginUser=async (login:any)=>{
    return axios.post(`${base_url}login`, login)
    .then(result=>result.data)
    .catch(error=>{throw error;});
}
export {loginUser};