import { IconAnchor, IconArrowLeft } from "@tabler/icons-react";
import SignUp from "../Components/SignUpLogin/SignUp";
import { useLocation, useNavigate } from "react-router-dom";
import Login from "../Components/SignUpLogin/Login";
import { Button } from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";

const SignUpPage = () => {
    const location=useLocation();
    const navigate=useNavigate();
    const mobile = useMediaQuery("(max-width: 767px)");
    return <div className="min-h-[90vh] bg-mine-shaft-950 font-['poppins'] overflow-hidden relative ">
        <Button color="bright-sun.4" my="md" onClick={() => navigate("/")} leftSection={<IconArrowLeft size={20} />} variant="light"
            className="ml-5 mt-5 !bg-yellow-500/20 !text-yellow-500">
            Home</Button>
        <div className={`w-[100vw] h-[100vh] transition-all ease-in-out duration-1000 flex [&>*]:flex-shrink-0 
            ${!mobile && location.pathname=='/signup'?'-translate-x-1/2':'translate-x-0'}`}>
            {(!mobile || location.pathname === "/login") && <Login />}
            <div className={`w-1/2 h-full md-mx:hidden transition-all ease-in-out duration-1000 ${location.pathname=="/signup"?"rounded-r-[200px]":"rounded-l-[200px]"} bg-mine-shaft-900 flex items-center gap-5 justify-center 
            flex-col`}>
                <div className="flex gap-1 items-center text-bright-sun-400">
                    <IconAnchor className="h-16 w-16" stroke={2.5} />
                    <div className="text-6xl bs-mx:text-5xl md-mx:text-4xl sm-mx:text-3xl
                     font-semibold">JobHook</div>
                </div>
                <div className="text-2xl bs-mx:text-xl md-mx:text-lg text-mine-shaft-200 font-semibold">Find the job made for you</div>
            </div>
            {(!mobile || location.pathname === "/signup") && <SignUp />}
        </div>
    </div>
}
export default SignUpPage;