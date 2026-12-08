import LanguageSelector from "./ui/LanguageSelector";
import LanguageContainers from "./ui/LanguageContainers";

export default function Main() {
    return(
        <section className="bg-(--surface) p-5 m-2 rounded-2xl border border-(--border-subtle) md:flex md:flex-col md:items-center lg:w-170">
            <LanguageSelector></LanguageSelector>
            <LanguageContainers></LanguageContainers>
        </section>
    );
};