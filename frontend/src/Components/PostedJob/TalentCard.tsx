import { Avatar, Button, Divider, Modal, Text } from '@mantine/core';
import { IconHeart, IconMapPin } from "@tabler/icons-react";
import { useEffect, useState } from 'react';
import { getProfile } from '../../Services/ProfileService';
import { changeAppStatus } from '../../Services/JobService';
import { errorNotification, successNotification } from '../../Services/NotificationService';
import { useDisclosure } from '@mantine/hooks';
import { openBase64PDF } from '../../Services/Utilities';


const TalentCard = (props: any) => {
  const [app, {open: openApp,close: closeApp}]=useDisclosure();
  const [profile, setProfile] = useState<any>({});
  useEffect(() => {
    if (props.applicantId) getProfile(props.applicantId).then((res) => {
      setProfile(res);
    }).catch((err) => {
      console.log(err);
    })
  }, [props])
  const handleStatusChange = (status: string) => {
    const application = {
      id: props.jobId,
      applicantId: props.applicantId,
      applicationStatus: status
    };

    changeAppStatus(application)
      .then(() => {
        successNotification(
          "Success",
          `Application ${status.toLowerCase()} successfully`);
          window.location.reload();
      })
      .catch((err) => {
        console.log(err);
        errorNotification("Error","Unable to update status");
      });
  };
  return (
    <div className="bg-mine-shaft-900 p-4 w-96 flex flex-col gap-3 rounded-xl
        hover:shadow-[0_0_5px_1px_yellow] !shadow-bright-sun-400 transition duration-300 ease-in-out ">

      <div className="flex justify-between">
        <div className="flex gap-2 items-center">
          <div className="p-2 bg-mine-shaft-800 rounded-full">
            <Avatar className="rounded-full" size="lg" src={profile?.picture ? `data:image/jpeg;base64,${profile.picture}` : "/avatar.png"}
              alt="it's me" />
          </div>
          <div className="flex flex-col gap-1">
            <div className="font-semibold text-lg">{props.name}</div>
            <div className="text-xs text-mine-shaft-300">{profile?.jobTitle} &bull;
              {profile?.company}</div>
          </div>
        </div>
        <IconHeart className="text-mine-shaft-300 cursor-pointer hover:text-red-500" stroke={1.5} />
      </div>

      <div className="flex gap-2 ">
        {
          profile.skills?.map((skill: string, index: number) => index < 4 && (<div key=
            {index} className="p-2 -y-1 bg-mine-shaft-800 text-bright-sun-400 rounded-lg text-xs">
            {skill}
          </div>
          ))
        }
      </div>

      <Text className="!text-xs text-justify !text-mine-shaft-300" lineClamp={3}>
        {profile.about}
      </Text>

      <Divider size="xs" color="mine-shaft.7" />

      <div>

      </div><div className="flex justify-between">
        <div className="font-semibold text-mine-shaft-200">23 LPA</div>
        <div className="flex gap-1 text-xs text-mine-shaft-400 items-center">
          <IconMapPin className="h-5 w-5" stroke={1.5} />{profile.location}
        </div>
      </div>

      <div className="flex flex-col gap-3 w-full">
        {props.applicationStatus === "APPLIED" && (
          <>
            <Button className="w-full" autoContrast color="bright-sun.4" 
            onClick={openApp} variant="filled">
              View Application
            </Button>

            <div className="flex gap-3">
              <Button className="flex-1 !bg-green-500/20 !text-green-500"
                variant="light"
                onClick={() => handleStatusChange("ACCEPTED")}>Accept
              </Button>

              <Button className="flex-1 !bg-red-500/20 !text-red-500"
                variant="light"
                onClick={() => handleStatusChange("REJECTED")}>Reject
              </Button>
            </div>
          </>
        )}

        {props.applicationStatus === "ACCEPTED" && (
          <>
            <Button color="green" variant="light" disabled>
              Accepted
            </Button>
            <Button className="w-full" color="bright-sun.4" variant="filled" 
            onClick={openApp} autoContrast >
              View Application
            </Button>
          </>
        )}

        {props.applicationStatus === "REJECTED" && (
          <Button color="red" variant="light" disabled>
            Rejected
          </Button>
        )}
      </div>
      <Modal opened={app} onClose={closeApp} title="Application Details" centered>
      <div className="flex flex-col gap-4">
        <div>
          Email : &emsp;<a className="text-bright-sun-400 hover:underline
           cursor-pointer text-center" href={`mailto:${props.email}`}>{props.email}</a>
        </div>
        <div>
          Website : &emsp;<a target="_blank"  className="text-bright-sun-400 hover:underline
           cursor-pointer text-center" href={props.website}>{props.website}</a>
        </div>
        <div>
          Resume : &emsp;<span className="text-bright-sun-400 hover:underline
           cursor-pointer text-center" onClick={()=>openBase64PDF(props.resume)}>{props.name}</span>
        </div>
        <div>
          CoverLetter : &emsp;<div >{props.coverLetter}</div>
        </div>
      </div>
      </Modal>
    </div>
  );
};

export default TalentCard;