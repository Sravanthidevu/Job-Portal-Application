import { Avatar, Divider, FileInput, Overlay } from "@mantine/core";
import { IconEdit } from "@tabler/icons-react";
import { useDispatch, useSelector } from "react-redux";
import Info from "./Info";
import { changeProfile } from "../../Slices/ProfileSlice";
import About from "./About";
import Skills from "./Skills";
import Experience from "./Experience";
import Certificate from "./Certificate";
import { useHover } from "@mantine/hooks";
import { successNotification } from "../../Services/NotificationService";
import { getBase64 } from "../../Services/Utilities";



const Profile = () => {
  const dispatch = useDispatch();
  const profile = useSelector((state: any) => state.profile);
  console.log(profile);
  const { hovered, ref } = useHover();
  const handleFileChange=async (image:any)=>{
    let picture:any=await getBase64(image);
    let updatedProfile={...profile, picture:picture.split(',')[1]};
    dispatch(changeProfile(updatedProfile));
    successNotification("Success","Profile Picture Updated Successfully");
  }
  
  return (
    <div className="w-full md:w-4/5 mx-auto px-4">
      <div>
        <div className="relative">
          <img className="w-full h-44 h-32 md:h-44 object-cover rounded-t-2xl" src="/Profile/Banner.png" alt="Banner" />
          <div ref={ref} className="absolute flex items-center justify-center -bottom-14 left-1/2 -translate-x-1/2
           md:left-5 md:translate-x-0">

            <Avatar className="!w-34 !h-34 border-mine-shaft-950 border-4 rounded-full" 
            src={profile.picture?`data:image/jpeg;base64,${profile.picture}`:"/avatar.png"} alt="" />
            {hovered && <Overlay className="!rounded-full"
              color="#000" backgroundOpacity={0.75} />}
            {hovered && <IconEdit className="absolute z-[300] !w-16 !h-16" />}

            {hovered && <FileInput onChange={handleFileChange} className="absolute [&_*]:!rounded-full 
             z-[301] [&_*]:!h-full !h-full w-full" variant="transparent"  accept="image/png,image/jpeg" />}


          </div>
        </div>
        <div className="px-3 mt-16 md:mt-16">
          <Info />
          <Divider my="xl" />
          <About />
          <Divider my="xl" />
          <Skills />
          <Divider my="xl" />
          <Experience />
          <Divider my="xl" />
          <Certificate />
        </div>
      </div>
    </div>
  );
};

export default Profile;