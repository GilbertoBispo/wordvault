import Header from "./components/Header";
import Main from "./components/Main";
import Buttons from "./components/Buttons";

export default function Home() {
  return (
    <div>
      <Header></Header>
      <main>
        <Main></Main>
        <Buttons></Buttons>
      </main>
    </div>
  );
}
