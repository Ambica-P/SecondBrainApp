import {
    Logo,
    TwitterIcon,
    YouTubeIcon,
} from "../icons/Icons";
import { SideBarItem } from "./sidebarItem";

export default function Sidebar(props: any) {
    return (
        <div className="w-full md:w-72 bg-white border-r border-r-gray-200 p-5 md:min-h-screen">
            <div className=" flex items-center text-xl font-bold mb-6">
                <div className="mr-4 text-purple-500 " ><Logo/>  </div>
                {props.title}
            </div>
            <div className=" text-gray-700">
                <SideBarItem icon={<TwitterIcon/>} text="Tweets"/>
                <SideBarItem icon={<YouTubeIcon/>} text="Videos"/>
            </div>
        </div>
    );
}
