import Header from "./components/Header";
import Main from "./components/Main";

export default function Home() {
  return (
    <div>
      <Header></Header>
      <main className="lg:flex lg:flex-col lg:justify-center lg:items-center">
        <Main></Main>
      </main>
    </div>
  );
}
