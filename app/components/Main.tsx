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
    };
    
    // ----- LanguageSelector.tsx -----
    
    // useState hooks for each Source and Target language
    const [sourceLanguage, setSourceLanguage] = useState<string>("select");
    const [targetLanguage, setTargetLanguage] = useState<string>("select");
    
    // states for the translated text after the fetch on the backend
    const [translatedText, setTranslatedText] = useState<string | undefined>();
    
    // function to manipulate the switch event
    function handleSwitch() {
        // switches the languages
        setSourceLanguage(targetLanguage);
        setTargetLanguage(sourceLanguage);
    };
    
    // ----- Buttons.tsx -----

    const [ loading, setLoading ] = useState<boolean>(false);
    
    async function handleClickTranslate() {
        
        // trim() method to erase any blank spaces in the string
        const text = sourceText.trim();

        // verifies if the string is empty
        if(!text) {
            return console.log("Empty String");
        };

        setLoading(true);

        try {
            // gathers all the data into an object
            const data = {
                text: text,
                targetLg: targetLanguage
            };
    
            const res = await fetch("/api/translate", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify(data)
            });

            const results = await res.json();
            // parses the results into JSON and saves the attribute "translation" value (which has the translated string) in another constant
            const translation = results.translation;
            setTranslatedText(translation);

        } catch(e) {
            console.log(e);
        } finally {
            setLoading(false);
        };
        
    };

    function eraseText() {
        setSourceText("");
        setTranslatedText("");
    };

    async function copyTranslation() {
        if(!translatedText) return;
        
        try {
            await navigator.clipboard.writeText(translatedText);
            console.log("copiado!");
        } catch(e) {
            console.log("Falha ao copiar: ", e);
        };  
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
                disabled={!sourceText.trim()}
                eraseText={eraseText}
                copyTranslation={copyTranslation}
                loading={loading}
            ></Buttons>
        </section>
    );
};