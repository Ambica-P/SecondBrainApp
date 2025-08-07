// import { ReactElement } from "react";
import type { ReactElement } from 'react';


export const Button=(props:ButtonProps)=>{
    return <button className={`${variantStyle[props.variant]} ${defaultStyles} ${sizeStyles[props.size]}`} onClick={props.onclick}>
        {props.startIcon ? <div className='pr-2'>{props.startIcon}</div>:null}  {props.text} {props.endIcon}
    </button>
}

const sizeStyles={
    "sm":"px-2 py-1",
    "md":"px-4 py-2",
    "lg":"px-6 py-3"
}
export interface ButtonProps{
    variant:"Primary"| "Secondary";
    size:"sm"|"md"|"lg";
    text:string;
    startIcon?:ReactElement;
    endIcon?:ReactElement;
    onclick?:()=>void;
}

const defaultStyles="rounded-md m-3 p-4 flex items-center cursor-pointer  rounded-lg transition-all duration-150";
<Button variant="Primary" size="lg" text="click" onclick={()=>{console.log("first")}}></Button>

//RECORDS/MAPS
const variantStyle={
    "Primary":"bg-purple-400 text-white hover:bg-purple-500",
    "Secondary":"bg-purple-200 text-purple-500 hover:bg-purple-300",

}
