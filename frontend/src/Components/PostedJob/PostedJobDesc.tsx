import { Badge, Tabs } from "@mantine/core";
import Job from "../JobDesc/Job";
import TalentCard from "./TalentCard";
import { useEffect, useState } from "react";


const PostedJobDesc = (props: any) => {
    const [tab, setTab] = useState("overview");
    const [arr, setArr] = useState<any>([]);
    const handleTabChange = (value: any) => {
        setTab(value);
        if (value == "applicants") {
            setArr(props.applicants?.filter((x: any) => x.applicationStatus == "APPLIED"));
        }
        else if (value == "accepted") {
            setArr(props.applicants?.filter((x: any) => x.applicationStatus == "ACCEPTED"));
        }
        else if (value == "rejected") {
            setArr(props.applicants?.filter((x: any) => x.applicationStatus == "REJECTED"));
        }
    }
    useEffect(() => {
        handleTabChange("overview");
    }, [props])

    return <div className="mt-5 w-full lg:w-3/4 mx-auto px-3 sm:px-5">
        {props.jobTitle ? <><div className="text-xl sm:text-2xl font-semibold flex flex-wrap items-center gap-2">{props.jobTitle}
            <Badge className="!bg-yellow-500/20 !text-yellow-500" variant="light" ml="sm" color="bright-sun.4" size="sm">
                {props.jobStatus}</Badge>
        </div>
            <div className="font-medium text-mine-shaft-300 mb-4 sm:mb-5">{props.location}</div>
            <div>
                <Tabs value={tab} onChange={handleTabChange} variant="outline" radius="lg" >
                    <Tabs.List className="[&_button]:!text-sm sm:[&_button]:!text-lg font-semibold mb-4 
                    sm:mb-5 [&_button[data-active='true']]:!text-bright-sun-400 overflow-x-auto">
                        <Tabs.Tab value="overview">Overview</Tabs.Tab>
                        <Tabs.Tab value="applicants">Applicants</Tabs.Tab>
                        <Tabs.Tab value="accepted">Accepted</Tabs.Tab>
                        <Tabs.Tab value="rejected">Rejected</Tabs.Tab>
                    </Tabs.List>

                    <Tabs.Panel value="overview" className="[&>div]:w-full">
                        <Job {...props} edit={true} closed={props.jobStatus == "CLOSED"} />
                    </Tabs.Panel>

                    <Tabs.Panel value="applicants">
                        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            {
                                arr?.length ? arr.map((talent: any, index: any) =>
                                    <TalentCard key={index} {...talent} jobId={props.id} posted={true} />) :
                                    <div className="text-lg sm:text-2xl font-semibold text-center w-full">No Applicants</div>
                            }
                        </div></Tabs.Panel>
                    <Tabs.Panel value="accepted">
                        <div className="flex mt-10 flex-wrap gap-5 justify-around">
                        {
                            arr?.length ? arr.map((talent: any, index: any) =>
                                <TalentCard key={index} {...talent} jobId={props.id} />) :
                                <div className="text-2xl font-semibold">No Accepted Candidates</div>
                        }
                    </div></Tabs.Panel>
                <Tabs.Panel value="rejected">
                    <div className="flex mt-10 flex-wrap gap-5 justify-around">
                    {
                        arr?.length ? arr.map((talent: any, index: any) =>
                            <TalentCard key={index} {...talent} jobId={props.id} />) :
                            <div className="text-2xl font-semibold">No Rejected Candidates</div>
                    }
                    </div></Tabs.Panel>
            </Tabs>
        </div>
    </>: <div className="text-2xl font-semibold flex min-h-[70vh] justify-center items-center">No Job Selected
    </div>
}
    </div >
}
export default PostedJobDesc;