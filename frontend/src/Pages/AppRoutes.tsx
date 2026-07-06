import { BrowserRouter, Route, Routes } from "react-router-dom"

import { Divider } from "@mantine/core"
import Footer from "../Components/Footer/Footer"
import FindJobs from "./FindJobs"
import JobDescPage from "./JobDescPage"
import ApplyJobPage from "./ApplyJobPage"
import CompanyPage from "./CompanyPage"
import PostedJobPage from "./PostedJobPage"
import JobHistoryPage from "./JobHistoryPage"
import PostJobPage from "./PostJobPage"
import SignUpPage from "./SignUpPage"
import ProfilePage from "./ProfilePage"
import HomePage from "./HomePage"
// import { useSelector } from "react-redux"
import Header from "../Components/Header/Header"
import ProtectedRoute from "../Services/ProtectedRoute"
import PublicRoute from "../Services/PublicRoute"

const AppRoutes=()=>{
    // const user=useSelector((state:any)=>state.user);
    return <BrowserRouter>
        <div className='relative'>
        <Header/>
        <Divider size="xs" mx="md" />
        <Routes>
          <Route path='/' element={<HomePage/>} />
          <Route path='/find-jobs' element={<FindJobs/>} />
          <Route path='/jobs/:id' element={<JobDescPage/>} />
          <Route path='/apply-job/:id' element={<ApplyJobPage/>} />
          <Route path='/company/:name' element={<CompanyPage/>} />
          <Route path='/job-history' element={<ProtectedRoute allowedRoles={['APPLICANT']}><JobHistoryPage/>
          </ProtectedRoute>} />
          <Route path='/posted-jobs/:id' element={<ProtectedRoute allowedRoles={['EMPLOYER']}><PostedJobPage/> 
          </ProtectedRoute>}/>
          <Route path="/post-job/:id" element={<ProtectedRoute allowedRoles={['EMPLOYER']}><PostJobPage/> 
          </ProtectedRoute>} />
          <Route path="/signup" element={<PublicRoute><SignUpPage/></PublicRoute>} />
          <Route path="/login" element={<PublicRoute><SignUpPage/></PublicRoute>} />
          <Route path="/profile" element={<ProfilePage/>} />
          <Route path='*' element={<HomePage/>} />
        </Routes>
        <Footer/>
        </div>       
        </BrowserRouter>
}
export default AppRoutes;