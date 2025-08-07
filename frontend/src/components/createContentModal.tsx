import { useEffect, useRef } from "react";
import { CrossIcon } from "../icons/Icons";
import { Button } from "./ui/Button";

interface CreateContentModalProps{
    open:boolean,
    onClose:()=>void
}
export function CreateContentModal({ open, onClose }: CreateContentModalProps) {
    const modalRef = useRef(null); 

    useEffect(() => {
        if (!open) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [open, onClose]);

    useEffect(() => {
        if (!open) return;

        const handleClickOutside = (e: MouseEvent) => {
            if (modalRef.current && !(modalRef.current as HTMLElement).contains(e.target as Node)) {
                onClose();
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
            <div className="absolute inset-0 bg-slate-500 opacity-70 z-0" />
            <div
                ref={modalRef}
                className="relative z-10 bg-white p-5 rounded shadow-xl w-max max-w-md"
            >
                <div className="flex justify-end mb-4">
                    <div onClick={onClose} className="cursor-pointer">
                        <CrossIcon />
                    </div>
                </div>
                <div>
                    <Input placeholder="Title" onChange={() => { }} />
                    <Input placeholder="Link" onChange={() => { }} />
                    <div className="flex justify-center mt-4">
                        <Button variant="Primary" text="Submit" size="md" />
                    </div>
                </div>
            </div>
        </div>
    );
}

function Input({ onChange, placeholder }: { onChange: () => void, placeholder: string }) {
    return (
        <div>
            <input
                placeholder={placeholder}
                type="text"
                className="px-4 py-2 border rounded m-2 w-full"
                onChange={onChange}
            />
        </div>
    );
}
