import { Button } from "@mantine/core"
import { IconArrowLeft } from "@tabler/icons-react"
import { Link, useParams } from "react-router-dom"
import JobDesc from "../Components/JobDesc/Job"
import RecommendedJobs from "../Components/JobDesc/RecommendedJobs"
import { useEffect, useState } from "react"
import { getJob } from "../Services/JobService"

const JobDescPage=()=>{
    const {id}=useParams();
    const [job, setJob]=useState<any>(null);
    useEffect(()=>{
        window.scrollTo(0,0);
        getJob(id).then((res)=>{
            setJob(res);
        }).catch((err)=>{
            console.log(err);
        })
    },[id])
    return(
        <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] p-4 ">
            <Link className="my-5 inline-block" to="/find-jobs">
                <Button color="bright-sun.4" leftSection={<IconArrowLeft size={20}/>} variant="light"  
                 className="!bg-yellow-500/20 !text-yellow-500">
                    Back</Button>
            </Link>
            <div className="flex gap-5 justify-around lg-mx:flex-col ">
                {job && <JobDesc {...job}/>}
                <RecommendedJobs/>

            </div>
        </div>
    )
}
export default JobDescPage;