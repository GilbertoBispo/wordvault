import ActionButtons from "./ui/ActionButtons";
import { Copy, X } from "lucide-react";

import { useState } from "react";

interface TypeButtonsProps {
    onHandleClickTranslateChange: () => void,
    disabled: boolean,
    eraseText: () => void,
    copyTranslation: () => void,
    loading: boolean | undefined
};

export default function Buttons({ onHandleClickTranslateChange, eraseText, copyTranslation, disabled, loading }: TypeButtonsProps){

    const [ isClicked, setIsClicked ] = useState<boolean>();

    function onClickCopyBtn() {
        setIsClicked(true);
        
        setTimeout(() => {
            setIsClicked(false);
            console.log(isClicked)
        }, 1500);

        copyTranslation();
    };

    return(
        <div className="bg-(--surface) px-5 flex items-center justify-center lg:w-170">
            <div className="flex justify-between w-full md:w-150">
                <div className="flex gap-5">
                
                    <div className="relative">
                        <ActionButtons
                            onClick={onClickCopyBtn}
                        >
                            <Copy></Copy>
                        </ActionButtons>
                        {isClicked && <span className="p-2 bg-(--accent-success) text-center h-fit w-fit rounded-2xl absolute bottom-full left-1/2 -translate-x-1/2 whitespace-nowrap">
                            Copied!
                            
                            <span className="w-2.5 h-2.5 bg-(--accent-success) absolute rotate-45 top-full left-1/2 -translate-x-1/2 -translate-y-1.5"></span> 
                        </span> }
                    </div>

                
                    <ActionButtons
                        onClick={eraseText}
                        disabled={disabled}
                        loading={loading}
                    >
                        <X></X>
                    </ActionButtons>
                
                </div>

                <button disabled={disabled || loading} onClick={() => {onHandleClickTranslateChange()}} className={`${loading ? 'p-5 bg-(--muted-foreground) rounded-full w-40 text-xl font-bold shadow-2xl hover:bg-(--primary-hover) disabled:bg-(--muted-foreground) disabled:transition-all disabled:delay-200 disabled:ease-in-out active:bg-(--primary-active)' : 'p-5 bg-(--primary) rounded-full w-40 text-xl font-bold shadow-2xl hover:bg-(--primary-hover) disabled:bg-(--muted-foreground) disabled:transition-all disabled:delay-200 disabled:ease-in-out active:bg-(--primary-active)'}`}>
                    {loading ? "Translating..." : "Translate"} 
                </button>
            </div>
        </div>
    );
};