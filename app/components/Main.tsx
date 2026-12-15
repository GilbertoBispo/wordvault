'use client';

import Buttons from "./Buttons";
import LanguageSelector from "./ui/LanguageSelector";
import LanguageContainers from "./ui/LanguageContainers";

import { useState } from "react";

export default function Main() {

    // ----- LanguageContainers.tsx -----

    // state for the text written by the user
    const [ sourceText, setSourceText ] = useState<string>("");

    // handles the chane event and assigns the value of the <textarea> to the setter function SetSourceLg
    function handleChange(e: React.ChangeEvent<HTMLTextAreaElement>) {
        setSourceText(e.target.value);
        console.log(e.target.value);
    };

    // ----- LanguageSelector.tsx -----

    // useState hooks for each Source and Target language
    const [sourceLanguage, setSourceLanguage] = useState<string>("select");
    const [targetLanguage, setTargetLanguage] = useState<string>("select");

    const [translatedText, setTranslatedText] = useState<string | undefined>();

    // function to manipulate the switch event
    function handleSwitch() {
        // switches the languages
        setSourceLanguage(targetLanguage);
        setTargetLanguage(sourceLanguage);
    };

    // ----- Buttons.tsx -----

    async function handleClickTranslate() {
        const data = {
            text: sourceText,
            targetLg: targetLanguage
        };

        const res = await fetch("/api/translate", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data)
        });

        const results = await res.json();
        const translation = results.translation;
        
        setTranslatedText(translation);
    };

    return(
        <section className="bg-(--surface) p-5 m-2 rounded-2xl border border-(--border-subtle) md:flex md:flex-col md:items-center lg:w-170">
            <LanguageSelector
                sourceLanguage={sourceLanguage}
                targetLanguage={targetLanguage}
                onSetSourceLanguageChange={setSourceLanguage}
                onSetTargetLanguageChange={setTargetLanguage}
                onSwitch={handleSwitch}
            ></LanguageSelector>
            
            <LanguageContainers
                onHandleChange={handleChange}
                sourceText={sourceText}
                translatedText={translatedText}
            ></LanguageContainers>

            <Buttons
                onHandleClickTranslateChange={handleClickTranslate}
            ></Buttons>
        </section>
    );
};