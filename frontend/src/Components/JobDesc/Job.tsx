import { ActionIcon, Button, Divider } from "@mantine/core";
import { IconBookmark, IconBookmarkFilled } from "@tabler/icons-react"
import { Link } from "react-router";
import { card } from "../../Data/JobDescData";
import DOMPurify from "dompurify";
import { timeAgo } from "../../Services/Utilities";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { changeProfile } from "../../Slices/ProfileSlice";
import { postJob } from "../../Services/JobService";
import { errorNotification, successNotification } from "../../Services/NotificationService";
import { companyData } from "../../Data/Company";

const Job = (props: any) => {
    const [applied, setApplied] = useState(false);
    const dispatch=useDispatch();
    const profile = useSelector((state: any) => state.profile);
    const user = useSelector((state: any) => state.user);
    const data = DOMPurify.sanitize(props.description);
    const company = companyData.find(
    (item) => item.Name === props.company
);
    const handleSaveJob = () => {
            let savedJobs: any = [...profile.savedJobs];
            if (savedJobs?.includes(props.id)) {
                savedJobs = savedJobs?.filter((id: any) => id !== props.id);
            } else {
                savedJobs = [...savedJobs, props.id];
            }
            let updatedProfile = { ...profile, savedJobs: savedJobs };
            dispatch(changeProfile(updatedProfile));
        }
    useEffect(() => {
        if (props.applicants?.filter((applicant: any) => applicant.applicantId == user.id).length > 0) {
            setApplied(true);
        }
        else setApplied(false);
    }, [props])
    const handleClose=()=>{
        postJob({...props,jobStatus:"CLOSED"}).then(()=>{
            successNotification("Success","Job Closed SuccessFully");
        }).catch((err)=>{
            errorNotification("Error",err.response.data.errorMessage);
        })
    }
    return <div className="w-2/3 lg-mx:w-full">
        <div className="flex justify-between md-mx:flex-col md-mx:gap-5">
            <div className="flex gap-2 items-center">
                <div className="p-3 bg-mine-shaft-800 rounded-xl">
                    <img className="h-14" src={`/Icons/${props.company}.png`} alt="" />
                </div>
                <div className="flex flex-col gap-1">
                    <div className="font-semibold text-2xl">{props.jobTitle}</div>
                    <div className="text-lg md-mx:text-sm text-mine-shaft-300">{props.company} &bull;
                        {timeAgo(props.postTime)} &bull; {props.applicants ? props.applicants.length : 0} 
                        Applicants</div>
                </div>
            </div>
            <div className="flex flex-col gap-2 items-center md-mx:items-start ">
                {(props.edit || !applied) && <Link to={props.edit?`/post-job/${props.id}`:
                `/apply-job/${props.id}`}>
                    <Button color='bright-sun.4' size="sm" variant="light"className="!bg-yellow-500/20 
                    !text-yellow-500">{props.closed?"Reopen": props.edit ? "Edit" : "Apply"}</Button>
                </Link>}
                {
                    !props.edit && applied && <Button color='green.8' size="sm" variant="light"
                        className="!bg-green-500/20 !text-green-500">Applied</Button>
                }
                {props.edit && !props.closed? <Button color='red.4' onClick={handleClose} size="sm" variant="outline"
                    className="!bg-red-500/20 !text-red-500">Close</Button> :
                    profile.savedJobs?.includes(props.id) ? <IconBookmarkFilled
                        onClick={handleSaveJob} className=" cursor-pointer text-bright-sun-400"
                        stroke={1.5} /> : <IconBookmark onClick={handleSaveJob} className="text-mine-shaft-300 cursor-pointer hover:text-bright-sun-400"
                            stroke={1.5} />}

            </div>
        </div>
        <Divider my="xl" />
        <div className="flex justify-between md-mx:flex-wrap md-mx:gap-5">
            {
                card.map((item: any, index: number) => <div key={index} className="flex flex-col items-center gap-1">
                    <ActionIcon className="!w-12 !h-12 !rounded-full !bg-yellow-500/20 !text-yellow-500"
                        variant="light" color="bright-sun.4" size={48} radius="xl" aria-label="Location">
                        <item.icon className="h-4/5 w-4/5" stroke={1.5} />
                    </ActionIcon>
                    <div className="text-sm text-mine-shaft-300">{item.name}</div>
                    <div className="font-semibold">{props ? props[item.id] : "NA"}
                        {item.id == "packageOffered" && <>LPA</>}</div>
                </div>)
            }
        </div>
        <Divider my="xl" />
        <div>
            <div className="text-xl font-semibold mb-3">Required Skills</div>
            <div className="flex flex-wrap gap-2">
                {
                    props?.skillsRequired?.map((skill: any, index: number) => <ActionIcon key={index}
                        className="font-medium !h-fit !w-fit !text-sm !bg-yellow-500/20 !text-yellow-500"
                        variant="light" p="xs" color="bright-sun.4" radius="xl">
                        {skill}
                    </ActionIcon>)
                }
            </div>
        </div>
        <Divider my="xl" />
        <div className="[&_h4]:text-xl [&_*]:text-mine-shaft-300 [&_li]:marker:text-bright-sun-400 
         [&_li]:mb-1 [&_h4]:my-5 [&_h4]:font-semibold [&_h4]:text-mine-shaft-200
         [&_p]:text-justify"
            dangerouslySetInnerHTML={{ __html: data }}>

        </div>
        <Divider my="xl" />
        <div>
            <div className="text-xl font-semibold mb-5">About Company</div>
            <div className="flex justify-between mb-3 md-mx:flex-col md-mx:gap-3">
                <div className="flex gap-2 items-center">
                    <div className="p-3 bg-mine-shaft-800 rounded-xl">
                        <img className="h-14" src={`/Icons/${props.company}.png`} alt="" />
                    </div>
                    <div className="flex flex-col">
                        <div className="font-medium text-lg">{props.company}</div>
                        <div className=" text-mine-shaft-300">10k+ Employees</div>
                    </div>
                </div>
                <Link to={`/company/${props.company}`} >
                    <Button color='bright-sun.4' variant="light"
                        className="!bg-yellow-500/20 !text-yellow-500">Company page</Button>
                </Link>
            </div>
            <div className="text-mine-shaft-300 text-justify">
                {company?.Overview}
            </div>
        </div>
    </div>
}
export default Job;