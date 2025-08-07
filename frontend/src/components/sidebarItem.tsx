import type { ReactElement } from "react";

interface sidebarItemProps{
    text:string, 
    icon:ReactElement
}

export function SideBarItem(props:sidebarItemProps){
    return <div className="flex text-gray-700 py-2 
    cursor-pointer hover:bg-gray-200 rounded-lg transition-all duration-500 ">
        <div className="flex items-center gap-3">
            <div className="m-2 text-gray-200">
                {props.icon}
            </div>
            <span>{props.text}</span>
        </div>
    </div>
}


