import { Button, Divider } from "@mantine/core";
import { IconArrowLeft } from "@tabler/icons-react";
import { useNavigate, useParams } from "react-router-dom";
import ApplyJobComp from "../Components/ApplyJob/ApplyJobComp";
import { useEffect, useState } from "react";
import { getJob } from "../Services/JobService";

const ApplyJobPage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const [job, setJob] = useState<any>(null);
    useEffect(() => {
        window.scrollTo(0, 0);
        getJob(id).then((res) => {
            setJob(res);
        }).catch((err) => {
            console.log(err);
        })
    }, [id])
    return (
        <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] p-4 ">
            <Divider size="xs" />
            <Button my="md" color="bright-sun.4" onClick={() => navigate(-1)}
                leftSection={<IconArrowLeft size={20} />}
                variant="light" className="!bg-yellow-500/20 !text-yellow-500">
                Back</Button>
            <ApplyJobComp {...job} />
        </div>
    )
}
export default ApplyJobPage;