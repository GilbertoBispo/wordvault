'use client';

export default function LanguageSelector() {
    return(
        <div className="flex justify-center items-center gap-2">
            {/* source language */}
            <form onSubmit={(e)=> {e.preventDefault()}} className="p-5 bg-(--background) border border-(--border-subtle) rounded-2xl shadow-2xl">
                <select name="" id="">
                    <optgroup label="">
                        <option value="select">Source language</option>
                        <option value="english">English</option>
                        <option value="portuguese">Portuguese</option>
                        <option value="german">German</option>
                        <option value="spanish">Spanish</option>
                    </optgroup>
                </select>
            </form>

            {/* target langugage */}
            <form onSubmit={(e)=> {e.preventDefault()}} className="p-5 bg-(--background) border border-(--border-subtle) rounded-2xl shadow-2xl">
                <select name="" id="">
                    <optgroup label="">
                        <option value="select">Target language</option>
                        <option value="english">English</option>
                        <option value="portuguese">Portuguese</option>
                        <option value="german">German</option>
                        <option value="spanish">Spanish</option>
                    </optgroup>
                </select>
            </form>
        </div>
    );
};