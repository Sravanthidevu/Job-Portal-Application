import { Divider } from "@mantine/core";


import ApplicationForm from "./ApplicationForm";
import { timeAgo } from "../../Services/Utilities";

const ApplyJobComp = (props:any) => {
    
    return <div className="w-full lg:w-2/3 mx-auto px-4">

        <div className="flex flex-col md:flex-row md:justify-between gap-4">
            <div className="flex gap-2 items-center">
                <div className="p-3 bg-mine-shaft-800 rounded-xl">
                    <img className="h-14" src={`/Icons/${props.company}.png`} alt="" />
                </div>
                <div className="flex flex-col gap-1">
                    <div className="font-semibold text-2xl">{props.jobTitle} </div>
                    <div className="text-lg text-mine-shaft-300">{props.company} &bull;
                        {timeAgo(props.postTime)} &bull; {props.applicants?props.applicants.length:0} Applicants</div>
                </div>
            </div>
        </div>
        <Divider size="xs"  my="xl" />
        <ApplicationForm/>
        
    </div>

}
export default ApplyJobComp;