'use client';

interface TypePropLanguageSelector {
    onSetSourceLanguageChange: (value: string) => void,
    onSetTargetLanguageChange: (value: string) => void,
    onSwitch: () => void,
    sourceLanguage: string,
    targetLanguage: string
};

import { ArrowRightLeft } from "lucide-react";

export default function LanguageSelector({ onSetSourceLanguageChange, onSetTargetLanguageChange, sourceLanguage, targetLanguage, onSwitch }: TypePropLanguageSelector) {


    return(
        <div className="flex flex-col justify-center items-center gap-5">
            <div className="flex gap-2">
                {/* source language */}
                <form onSubmit={(e)=> {e.preventDefault()}} className="p-5 bg-(--background) border border-(--border-subtle) rounded-2xl shadow-2xl">
                    <select onChange={(e) => {onSetSourceLanguageChange(e.target.value)}} name="" id="" value={sourceLanguage}>
                        <optgroup label="">
                            <option disabled value="select">Source language</option>
                            <option value="en">English</option>
                            <option value="pt">Portuguese</option>
                            <option value="deu">German</option>
                            <option value="spa">Spanish</option>
                            <option value="id">Indonesian</option>
                        </optgroup>
                    </select>
                </form>
                {/* target langugage */}
                <form onSubmit={(e)=> {e.preventDefault()}} className="p-5 bg-(--background) border border-(--border-subtle) rounded-2xl shadow-2xl">
                    <select onChange={(e) => {onSetTargetLanguageChange(e.target.value)}} name="" id="" value={targetLanguage}>
                        <optgroup label="">
                            <option disabled value="select">Target language</option>
                            <option value="en">English</option>
                            <option value="pt">Portuguese</option>
                            <option value="deu">German</option>
                            <option value="spa">Spanish</option>
                            <option value="id">Indonesian</option>
                        </optgroup>
                    </select>
                </form>
            </div>

            {/* switch button */}
            <button onClick={onSwitch} className="bg-(--primary) py-2 px-5 rounded-2xl hover:bg-(--primary-hover)">
                <ArrowRightLeft></ArrowRightLeft>
            </button>
        </div>
    );
};