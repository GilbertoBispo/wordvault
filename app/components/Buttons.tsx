import ActionButtons from "./ui/ActionButtons";
import { Copy, X } from "lucide-react";

export default function Buttons(){
    return(
        <div className="bg-(--surface) m-2 rounded-2xl border border-(--border-subtle) p-5 flex justify-between">
            <div className="flex gap-5">
                
                <ActionButtons>
                    <Copy></Copy>
                </ActionButtons>
                
                <ActionButtons>
                    <X></X>
                </ActionButtons>
            
            </div>

            <button className="p-5 bg-(--primary) rounded-full w-40 text-xl font-bold shadow-2xl">
                Translate
            </button>
        </div>
    );
};