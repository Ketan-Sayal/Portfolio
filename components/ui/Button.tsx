"use client";

import { useRouter } from "next/navigation";
import { ReactNode } from "react";

interface IButton{
    onClick?:()=>void;
    children:ReactNode;
    className?:string;
    link?:string;
}

const Button = ({onClick, children, className, link}:IButton) => {
    const router = useRouter();
  return (
    <button onClick={onClick?onClick:()=>{
        if(link){
            router.push(link);
        }
    }} className={`w-full text-center sm:w-fit rounded-md px-3 py-2 ${className}`}>{children}</button>
  )
}

export default Button
