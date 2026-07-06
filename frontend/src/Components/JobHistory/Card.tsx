import { Button, Divider, Text } from '@mantine/core';
import { IconBookmark, IconBookmarkFilled, IconClockHour3 } from "@tabler/icons-react";
import { Link } from 'react-router-dom';
import { timeAgo } from '../../Services/Utilities';

const Card = ({ sidebar = false, ...props }: any) => {
    return <div className={`bg-mine-shaft-900 p-5 w-full sm:w-[48%] lg:w-[23%] ${sidebar ? "w-80" : "w-[23%]"} flex flex-col gap-3 rounded-xl
     hover:shadow-[0_0_5px_1px_yellow]`}>
        <div className="flex justify-between">
            <div className="flex gap-2 items-center">
                <div className="p-2 bg-mine-shaft-800 rounded-md">
                    <img className="h-7" src={`/Icons/${props.company}.png`} alt="" />
                </div>
                <div>
                    <div className="font-semibold">{props.jobTitle}</div>
                    <div className="text-xs text-mine-shaft-300">{props.company}
                        &bull; {props.applicants ? props.applicants.length : 0} Applicants</div>
                </div>
            </div>
            {props.saved ? <IconBookmarkFilled className="text-bright-sun-400 cursor-pointer" />
                : <IconBookmark className="text-mine-shaft-300 cursor-pointer" />}
        </div>
        <div className="flex gap-2 [&>div]:py-1 [&>div]:px-2 [&>div]:bg-mine-shaft-800 
        [&>div]:text-bright-sun-400 [&>div]:rounded-lg text-xs">
            <div>{props.experience}</div>
            <div>{props.jobType}</div>
            <div>{props.location}</div>
        </div>
        <Text className="!text-xs text-justify !text-mine-shaft-300" lineClamp={3}>
            {props.about}
        </Text>
        <Divider size="xs" color="mine-shaft.7" />
        <div className="flex justify-between">
            <div className="font-semibold text-mine-shaft-200">
                &#8377;{props.packageOffered} LPA</div>
            <div className="flex gap-1 text-xs text-mine-shaft-400 items-center">
                <IconClockHour3 className="h-5 w-5" stroke={1.5} />{props.applied ? "Applied" : "Posted"} {timeAgo(props.postTime)}
            </div>
        </div>
        <Link to={`/jobs/${props.id}`}>
            <Button fullWidth color="bright-sun.4" variant="outline"
                className=" !text-yellow-500">View Job</Button>
        </Link>
    </div>
}
export default Card;