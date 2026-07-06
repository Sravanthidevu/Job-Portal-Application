import { Button, Divider, Drawer } from "@mantine/core";
import PostedJob from "../Components/PostedJob/PostedJob";
import PostedJobDesc from "../Components/PostedJob/PostedJobDesc";
import { useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getJobPostedBy } from "../Services/JobService";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";


const PostedJobPage=()=>{
    const navigate=useNavigate();
    const {id}=useParams();
    const user=useSelector((state:any)=>state.user);
     const [opened, { open, close }] = useDisclosure(false);
    const[jobList, setJobList]=useState<any[]>([]);
    const [job, setJob]=useState<any>({});
    const matches = useMediaQuery('(max-width: 767px)');
    useEffect(()=>{
        window.scrollTo(0, 0);
        getJobPostedBy(user.id).then((res)=>{
            setJobList(res);
            if(res && res.length>0 && Number(id)==0)navigate(`/posted-jobs/${res[0].id}`)
            setJob(res.find((item:any)=>item.id==id));
        }).catch((err)=>{
            console.log(err);
        })
    },[id])
    return (
    <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] px-4 ">
        <Divider size="xs" />
        {matches&&<Button my="xs" size="sm"  onClick={open} className=
         "!bg-bright-sun-400 !text-black hover:!bg-bright-sun-500">All Jobs</Button>}
        <Drawer opened={opened} onClose={close}>
            <PostedJob job={job} jobList={jobList} /> 
        </Drawer>
        <div className="flex gap-5 ">
            {!matches&&<PostedJob job={job} jobList={jobList} />  }
            <PostedJobDesc {...job}/>
        </div>
    </div>
    )
}
export default PostedJobPage;