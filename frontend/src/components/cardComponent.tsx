import type { ReactElement } from "react";
import { DeleteIcon, DocIcon, ShareIcon } from "../icons/Icons";

interface cardProps{
    icon:ReactElement,
    title:string, 
    link:string,
    type:"youtube"|"twitter"


    
}


export default function CardComponent(props:cardProps){


    return (
        <>
        <div>
            <div className="max-w-72 min-h-48 min-w-72  bg-white rounded-lg  border-gray-200 p-4 m-2 w-full sm:w-1/2 md:w-1/3 lg:w-1/4 px-2 mb-4" >
                <div className="flex justify-between">
                    <div className="flex items-center text-md">
                        <div className="text-gray-500 mr-2">
                            <a href={props.link} target="_blank"></a>
                            {props.icon}
                        </div>
                        {props.title}
                    </div>
                    <div className="flex text-gray-500 items-center ">
                        <div className="mr-2"><ShareIcon/></div>
                        <DeleteIcon/>
                    </div>
                </div>
                <div className="pt-4 pr-4 ">
                    {props.type==="youtube"?
                        <iframe className="w-full" src={props.link.replace("youtu.be","youtube.com/embed")} 
                                title="YouTube video player" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; 
                                gyroscope; picture-in-picture; web-share" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen>
                        </iframe> :
                        <blockquote className="twitter-tweet w-full justify-center mr-5">
                            <a href={props.link.replace("x.com","twitter.com")}></a>
                        </blockquote> }
                </div> 
            </div>
        </div>

        </>
    )
} 



