import { Burger, Button, Drawer } from "@mantine/core";
import { IconAnchor, IconBell, IconX } from "@tabler/icons-react";
import NavLinks from "./NavLinks";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ProfileMenu from "./ProfileMenu";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { getProfile } from "../../Services/ProfileService";
import { setProfile } from "../../Slices/ProfileSlice";
import { jwtDecode } from "jwt-decode";
import { setUser } from "../../Slices/UserSlice";
import { setupResponseInterceptor } from "../../Interceptor/AxiosInterceptor";
import { useDisclosure } from "@mantine/hooks";

const links = [
    { name: "Find Jobs", url: "find-jobs" },
    { name: "Post Job", url: "post-job/0" },
    { name: "Posted Job", url: "posted-jobs/0" },
    { name: "Job History", url: "job-history" },
    // {name:"SignUp", url: "signup"}
];

const Header = () => {
    const [opened, { open, close }] = useDisclosure(false);
    const dispatch = useDispatch();
    const user = useSelector((state: any) => state.user);
    const token = useSelector((state: any) => state.jwt);
    const location = useLocation();
    const navigate = useNavigate();
    useEffect(() => {
        setupResponseInterceptor(navigate);
    }, []);
    useEffect(() => {
        if (token != "") {
            if(localStorage.getItem("token")!=""){
            const decoded = jwtDecode(localStorage.getItem("token") || "");
            dispatch(setUser({ ...decoded, email: decoded.sub }));
            }
        }
        if(user?.profileId)getProfile(user?.profileId).then((res) => {
            dispatch(setProfile(res));
        }).catch((err) => console.log(err));
    }, [token]);

    return location.pathname != "/signup" && location.pathname != "/login" ? <div className="w-full bg-mine-shaft-950 px-6 
    text-white h-20 flex justify-between items-center font-['poppins']" >
        <div className="flex gap-1 items-center text-bright-sun-400">
            <Link to="/" className="flex items-center gap-1">
            <IconAnchor className="h-8 w-8" stroke={2.5} />
            <div className="xs-mx:hidden text-3xl font-semibold">JobHook</div>
            </Link>
        </div>
        {NavLinks()}

        <div className="flex gap-3 items-center">
            {user ? <ProfileMenu /> : <Link to="/login" className="text-mine-shaft-200
             hover:text-bright-sun-400">
                <Button variant="subtle" color="bright-sun.4">Login</Button>
            </Link>}
            {/* <div className="bg-mine-shaft-900 p-1.5 rounded-full" >
                <IconSettings stroke={1.5} />

            </div> */}
            <div className="bg-mine-shaft-900 p-1.5 rounded-full" >
                {/* <Indicator color="bright-sun.4" offset={6} size={8} processing> */}
                <IconBell stroke={1.5} />
                {/* </Indicator> */}
            </div>
            {

            }
            <Burger className="bs:hidden" opened={opened} onClick={open} aria-label="Toggle navigation" />
            <Drawer size="xs" overlayProps={{ backgroundOpacity: 0.5, blur: 4 }} position="right"
                opened={opened} onClose={close} closeButtonProps={{
                    icon: <IconX size={30} />,
                }}
            >
                <div className="flex flex-col gap-6 items-center">
                {
                    links.map((link, index) => <div key={index} className="h-full flex items-center">
                        <Link className="hover:text-bright-sun-400 text-xl" 
                        key={index} to={`/${link.url}`}>{link.name}</Link>
                    </div>)
                }
                </div>
            </Drawer>
        </div>
    </div> : <></>

}
export default Header;