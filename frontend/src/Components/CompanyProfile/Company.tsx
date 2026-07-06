import { Avatar, Divider, Tabs } from "@mantine/core";
import { IconMapPin } from "@tabler/icons-react";
import AboutComp from "./AboutComp";
import CompanyJobs from "./CompanyJobs";
import { useParams } from "react-router-dom";
import { companyData } from "../../Data/Company";

const Company = () => {
    const { name } = useParams();

    const company = companyData.find(
        (item) => item.Name === name
    );
    if (!company) {
        return <div>Company not found</div>;
    }
    return <div className="w-3/4">
        <div className="relative">
            <img className="w-full h-44 object-cover rounded-t-2xl" src="/Profile/Banner.png" alt="" />
            <img className="w-24 h-24 border-mine-shaft-950 border-8 p-2 absolute -bottom-4 left-5 rounded-3xl bg-mine-shaft-950" src={`/Icons/${company.Name}.png`} alt="" />
        </div>
        <div className="px-3 mt-8">
            <div className="text-3xl font-semibold flex justify-between">{company.Name}<Avatar.Group>
                <Avatar src="avatar.png" />
                <Avatar src="avatar1.png" />
                <Avatar src="avatar2.png" />
                <Avatar>+10</Avatar>
            </Avatar.Group></div>
            <div className="text-lg flex gap-1 items-center text-mine-shaft-300">
                <IconMapPin className="h-5 w-5" stroke={1.5} /> {company.Headquarters}
            </div>
            <Divider my="xl" />
            <div>
                <Tabs variant="outline" radius="lg" defaultValue="About">
                    <Tabs.List className="[&_button]:!text-lg font-semibold mb-5 [&_button[data-active='true']]:!text-bright-sun-400">
                        <Tabs.Tab value="About">About</Tabs.Tab>
                        <Tabs.Tab value="Jobs">Jobs</Tabs.Tab>
                    </Tabs.List>
                    <Tabs.Panel value="About"><AboutComp company={company} /></Tabs.Panel>
                    <Tabs.Panel value="Jobs"><CompanyJobs /></Tabs.Panel>
                </Tabs>
            </div>
        </div>
    </div>
}
export default Company;