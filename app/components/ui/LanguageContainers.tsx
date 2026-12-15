'use client';

import Textarea from "./Textarea";

interface TypePropLanguageContainers {
    sourceText: string,
    translatedText: string | undefined,
    onHandleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void
};

export default function LanguageContainers({ translatedText, sourceText, onHandleChange }: TypePropLanguageContainers) {

    return(
        <div className="flex flex-col gap-5 py-5 md:w-150">
            <Textarea onChange={(e) => {onHandleChange(e)}} value={sourceText} placeholder="What do you wish to translate ?"></Textarea>
            <Textarea value={translatedText} readOnly={true} placeholder="Here is your translation..."></Textarea>
        </div>
    );
};