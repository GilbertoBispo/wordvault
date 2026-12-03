export default function Header() {
    return(
        <header className="bg-(--surface) rounded-2xl border border-(--border-subtle) m-2 p-5">
            <a href="/">
                <div className="flex items-center w-fit gap-2">
                    <img src="/logo.png" alt="WordVault logo" className="w-15" />
                    <span className="font-bold text-3xl">Word<span className="text-(--primary)">Vault</span></span>
                </div>
            </a>
        </header>
    );
};