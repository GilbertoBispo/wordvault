'use client';

import { useRef, useState } from 'react';

export default function Header() {

    const [ clicked, setClicked ] = useState(false);
    const button = useRef<HTMLButtonElement>(null);

    const handleClick = () => {
        const isClicked = !clicked

        setClicked(isClicked);

        console.log(clicked);
    };

    const links = [
        {
            linkText: "Link 1"
        },
        {
            linkText: "Link 2"
        },
        {
            linkText: "Link 3"
        },
    ];

    return(
        <header className="bg-(--surface) rounded-2xl border border-(--border-subtle) m-2 p-5 flex justify-between items-center">
            <a href="/">
                <div className="flex items-center w-fit gap-2">
                    <img src="/logo.png" alt="WordVault logo" className="w-15" />
                    <span className="font-bold text-3xl">Word<span className="text-(--primary)">Vault</span></span>
                </div>
            </a>

            {/* Links div mobile */}
            <nav className="hidden">
                <ul>
                    {links.map((link, index) => {
                        return (
                            <li key={index}>{link.linkText}</li>
                        );
                    })}
                </ul>
            </nav>

            <button ref={button} onClick={handleClick} className={`relative flex w-10 h-10 flex-col justify-around items-center ${clicked ? 'transition-all duration-100' : 'transition-all duration-300'}`}>
                <span className={`h-0.5 w-8 bg-white inline-block rounded-2xl ${clicked ? 'transition-all rotate-45 duration-400 translate-y-2.5' : 'transition-all rotate-0 duration-400 static'}`}></span>
                <span className={`h-0.5 w-8 bg-white inline-block rounded-2xl ${clicked ? 'transition-all opacity-0 ' : 'transition-all opacity-100'}`}></span>
                <span className={`h-0.5 w-8 bg-white inline-block rounded-2xl ${clicked ? 'transition-all -rotate-45 duration-400 -translate-y-4' : 'transition-all rotate-0 duration-400 static'}`}></span>
            </button>
        </header>
    );
};