import { Avatar, TextInput } from "@mantine/core";
import { IconSearch } from "@tabler/icons-react";

const DreamJob = () => {
    return (
        <div className="flex flex-col lg:flex-row items-center px-4 sm:px-10 lg:px-16 gap-10 ">
            <div className="flex flex-col lg:w-[45%] gap-3">
                <div className="text-4xl sm:text-5xl lg:text-7xl font-bold leading-tight text-mine-shaft-100 
                [&>span]:text-bright-sun-400">Find your <span>dream</span> <span>job</span> with us</div>
                <div className="text-lg text-mine-shaft-200">
                    Good life begins with a good company. Start exploring thousands of jobs in one place.
                </div>
                <div className="flex flex-col sm:flex-row gap-3 mt-5">
                    <TextInput className="bg-mine-shaft-900 rounded-lg p-1 px-2 text-mine-shaft-100 [&_input]:!text-mine-shaft-100" variant="unstyled" label="Job Title" placeholder="Software Engineer"
/>                  
                    <TextInput className="bg-mine-shaft-900 rounded-lg p-1 px-2 text-mine-shaft-100 [&_input]:!text-mine-shaft-100" variant="unstyled" label="Job Type" placeholder="Fulltime"
/>
                    <div className="flex items-center justify-center h-full w-20 bg-bright-sun-400 text-mine-shaft-100 rounded-lg p-2 hover:bg-bright-sun-500 cursor-pointer">
                        <IconSearch className="h-[85%] w-[85%]" />
                    </div>
                </div>
            </div>
            <div className="w-full lg:w-[55%] flex items-center justify-center">
                <div className="w-[30rem] relative" >
                    <img src="Boy.png" alt="boy" />
                    <div className=" absolute -right-15 w-fit top-[50%] border-bright-sun-400 border rounded-lg p-2 backdrop-blur-md">
                        <div className="text-center mb-1 text-sm text-mine-shaft-100">10K+ got job </div>
                        <Avatar.Group spacing="sm">
                        <Avatar src="avatar.png" radius="xl" />
                        <Avatar src="avatar-1.png" radius="xl" />
                        <Avatar src="avatar-2.png" radius="xl" />
                        <Avatar radius="xl">+9K</Avatar>
                        </Avatar.Group>
                    </div>
                    <div className=" absolute -left-15 w-fit top-[30%] border-bright-sun-400 border rounded-xl p-2 px-3 backdrop-blur-md ">
                        <div className="flex gap-2 items-center gap-3">
                            <div className="w-12 h-12 p-2 bg-mine-shaft-900 rounded-lg flex items-center justify-center">
                                <img src="/Google.png" alt="Google" />
                            </div>
                            <div className="text-sm text-mine-shaft-100">
                                <div>Software Engineer</div>
                                <div className="text-mine-shaft-200 text-xs">New York</div>
                            </div>
                        </div>
                        <div className="flex gap-2 justify-around text-xs text-mine-shaft-200" >
                            <span>1 day ago</span>
                            <span>120 Applicants</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default DreamJob;