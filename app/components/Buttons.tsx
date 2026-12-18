import ActionButtons from "./ui/ActionButtons";
import { Copy, X } from "lucide-react";

interface TypeButtonsProps {
    onHandleClickTranslateChange: () => void,
    disabled: boolean,
    eraseText: () => void,
    copyTranslation: () => void
};

export default function Buttons({ onHandleClickTranslateChange, eraseText, copyTranslation, disabled }: TypeButtonsProps){
    return(
        <div className="bg-(--surface) px-5 flex items-center justify-center lg:w-170">
            <div className="flex justify-between w-full md:w-150">
                <div className="flex gap-5">
                
                    <ActionButtons
                        onClick={copyTranslation}
                    >
                        <Copy></Copy>
                    </ActionButtons>
                
                    <ActionButtons
                        onClick={eraseText}
                    >
                        <X></X>
                    </ActionButtons>
                
                </div>

                <button disabled={disabled} onClick={() => {onHandleClickTranslateChange()}} className="p-5 bg-(--primary) rounded-full w-40 text-xl font-bold shadow-2xl hover:bg-(--primary-hover) disabled:bg-(--muted-foreground) disabled:transition-all disabled:delay-200 disabled:ease-in-out active:bg-(--primary-active)">
                    Translate
                </button>
            </div>
        </div>
    );
};