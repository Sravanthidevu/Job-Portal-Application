import { Avatar } from "@mantine/core";
import { work } from "../../Data/Data";


const Working = () => {
    return <div className="mt-20 pb-5 ">
        <div className="text-4xl text-center font-semibold mb-3 text-mine-shaft-100">How it<span className="text-bright-sun-400"> Job </span>
            Works</div>
        <div className="text-lg mb-10 mx-auto text-mine-shaft-200 text-center w-1/2">Effortlessly navigate through the process and land your dream job.</div>
        <div className="flex flex-col lg:flex-row px-4 sm:px-10 lg:px-16
         justify-between items-center gap-10">
            <div className="relative w-full lg:w-1/2 flex justify-center">
                <img className="w-[90%] sm:w-[30rem] lg:w-[35rem]" src="/Working/Girl.png" alt="girl" />
                <div className="w-36 flex flex-col top-[25%] right-5 absolute items-center gap-1 border border-bright-sun-400 rounded-xl py-3 px-1 backdrop-blur-md ">
                    <Avatar className="!h-16 !w-16" src="avatar.png" alt="it's me" />
                    <div className="text-sm font-semibold text-mine-shaft-200 text-center">Complete your profile</div>
                    <div className="text-xs text-mine-shaft-300">70% Completed</div>
                </div>
            </div>
            <div className="flex flex-col gap-8 w-full lg:w-[45%]">
                {
                    work.map((item, index) => <div key={index} className="flex items-center gap-4">
                        <div className="p-2.5 bg-bright-sun-300 rounded-full">
                            <img className="h-13 w-13 " src={`/Working/${item.name}.png`} alt="{item.name}" />
                        </div>
                        <div>
                            <div className="text-mine-shaft-200 text-xl font-semibold">{item.name}</div>
                            <div className="text-mine-shaft-300">{item.desc}</div>
                        </div>
                    </div>)
                }

            </div>
        </div>
    </div>
}
export default Working;