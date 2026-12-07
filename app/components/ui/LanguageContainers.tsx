import Textarea from "./Textarea";

export default function LanguageContainers() {
    return(
        <div className="flex flex-col gap-5 py-5 md:w-150">
            <Textarea placeholder="What do you wish to translate ?"></Textarea>
            <Textarea readOnly={true} placeholder="Here is your translation..."></Textarea>
        </div>
    );
};