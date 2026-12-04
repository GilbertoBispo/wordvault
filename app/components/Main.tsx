import LanguageSelector from "./ui/LanguageSelector";

export default function Main() {
    return(
        <section className="bg-(--surface) p-5 m-2 rounded-2xl border border-(--border-subtle)">
            <LanguageSelector></LanguageSelector>
        </section>
    );
};