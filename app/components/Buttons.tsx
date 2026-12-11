import ActionButtons from "./ui/ActionButtons";
import { Copy, X } from "lucide-react";

interface TypeButtonsProps {
    onHandleClickTranslateChange: () => void
};

export default function Buttons({ onHandleClickTranslateChange }: TypeButtonsProps){
    return(
        <div className="bg-(--surface) px-5 flex items-center justify-center lg:w-170">
            <div className="flex justify-between w-full md:w-150">
                <div className="flex gap-5">
                
                    <ActionButtons>
                        <Copy></Copy>
                    </ActionButtons>
                
                    <ActionButtons>
                        <X></X>
                    </ActionButtons>
                
                </div>

                <button onClick={() => {onHandleClickTranslateChange()}} className="p-5 bg-(--primary) rounded-full w-40 text-xl font-bold shadow-2xl hover:bg-(--primary-hover)">
                    Translate
                </button>
            </div>
        </div>
    );
};