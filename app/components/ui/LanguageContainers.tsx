'use client';

import Textarea from "./Textarea";

import { useState } from "react";

export default function LanguageContainers() {

    const [ sourceLg, setSourceLg ] = useState<string>("");

    // handles the chane event and assigns the value of the <textarea> to the setter function SetSourceLg
    function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
        setSourceLg(e.target.value); 
        console.log(sourceLg);
    };

    return(
        <div className="flex flex-col gap-5 py-5 md:w-150">
            <Textarea onChange={(e) => {handleChange(e)}} value={sourceLg} placeholder="What do you wish to translate ?"></Textarea>
            <Textarea readOnly={true} placeholder="Here is your translation..."></Textarea>
        </div>
    );
};