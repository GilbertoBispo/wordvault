'use client';

import { ArrowRightLeft } from "lucide-react";
import { useState } from "react";

export default function LanguageSelector() {
    // useState hooks for each Source and Target language
    const [sourceLanguage, setSourceLanguage] = useState<string>("select");
    const [targetLanguage, setTargetLanguage] = useState<string>("select");
    
    // function to manipulate the switch event
    const handleSwitch = () => {
        
        // switches the languages
        setSourceLanguage(targetLanguage)
        setTargetLanguage(sourceLanguage)

    };

    return(
        <div className="flex flex-col justify-center items-center gap-2">
            <div className="flex gap-2">
                {/* source language */}
                <form onSubmit={(e)=> {e.preventDefault()}} className="p-5 bg-(--background) border border-(--border-subtle) rounded-2xl shadow-2xl">
                    <select onChange={(e) => {setSourceLanguage(e.target.value)}} name="" id="" value={sourceLanguage}>
                        <optgroup label="">
                            <option disabled value="select">Source language</option>
                            <option value="english">English</option>
                            <option value="portuguese">Portuguese</option>
                            <option value="german">German</option>
                            <option value="spanish">Spanish</option>
                        </optgroup>
                    </select>
                </form>
                {/* target langugage */}
                <form onSubmit={(e)=> {e.preventDefault()}} className="p-5 bg-(--background) border border-(--border-subtle) rounded-2xl shadow-2xl">
                    <select onChange={(e) => {setTargetLanguage(e.target.value)}} name="" id="" value={targetLanguage}>
                        <optgroup label="">
                            <option disabled value="select">Target language</option>
                            <option value="english">English</option>
                            <option value="portuguese">Portuguese</option>
                            <option value="german">German</option>
                            <option value="spanish">Spanish</option>
                        </optgroup>
                    </select>
                </form>
            </div>

            {/* switch button */}
            <button onClick={handleSwitch} className="bg-(--primary) py-2 px-5 rounded-2xl hover:bg-(--primary-hover)">
                <ArrowRightLeft></ArrowRightLeft>
            </button>
        </div>
    );
};