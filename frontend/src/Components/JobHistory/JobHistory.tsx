import { Tabs } from "@mantine/core";
import Card from "./Card";
import { useEffect, useState } from "react";
import { getAllJobs } from "../../Services/JobService";
import { useSelector } from "react-redux";

const JobHistory = () => {
    const [activeTab, setActiveTab] = useState<any>('APPLIED')
    const [jobList, setJobList] = useState<any>([]);
    const [showList, setShowList] = useState<any>([]);
    const profile = useSelector((state: any) => state.profile);
    const user = useSelector((state: any) => state.user);
    useEffect(() => {
        getAllJobs().then((res) => {
            setJobList(res);
            setShowList(res.filter((job: any) => {
                let found = false;
                job.applicants?.forEach((applicants: any) => {
                    if (applicants.applicantId == user.id &&
                        applicants.applicationStatus == "APPLIED") {
                        found = true;
                    }
                })
                return found;
            }));
        }).catch((err) => {
            console.log(err);
        })
    }, [])
    const handleTabChange = (value: string | null) => {
        setActiveTab(value);
        if (value == "SAVED") {
            setShowList(jobList.filter((job: any) => profile.savedJobs?.includes(job.id)));
        }
        else {
            setShowList(jobList.filter((job: any) => {
                let found = false;
                job.applicants?.forEach((applicants: any) => {
                    if (applicants.applicantId == user.id &&
                        applicants.applicationStatus == value) {
                        found = true;
                    }
                })
                return found;
            }));
        }
    }
    return <div>
        <div className="text-2xl font-semibold mb-5 ">Job History</div>
        <div>
            <Tabs value={activeTab} onChange={handleTabChange} variant="outline" radius="lg" >
                <Tabs.List className="[&_button]:!text-lg font-semibold mb-5 [&_button[data-active='true']]:!text-bright-sun-400">
                    <Tabs.Tab value="APPLIED">Applied</Tabs.Tab>
                    <Tabs.Tab value="ACCEPTED">Accepted</Tabs.Tab>
                    <Tabs.Tab value="REJECTED">Rejected</Tabs.Tab>
                    <Tabs.Tab value="SAVED">Saved</Tabs.Tab>
                    </Tabs.List>

                <Tabs.Panel value={activeTab} className="[&>div]:w-full">
                    <div className="mt-10 flex flex-wrap gap-5 ">
                        {
                            showList.map((item: any, index: any) => <Card key={index}
                                {...item} {...{ [activeTab.toLowerCase()]: true }} />)
                        }
                    </div>
                </Tabs.Panel>
            </Tabs>
        </div>
    </div>
}
export default JobHistory;