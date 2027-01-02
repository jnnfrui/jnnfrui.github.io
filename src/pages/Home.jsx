import Heading from "./Heading.jsx";

function greeting() {
  const h = new Date().getHours();
  if (h < 12) return "good morning! ⋆˙⟡";
  if (h < 18) return "good afternoon! ⋆˙⟡";
  return "good evening! ⋆˙⟡";
}

export default function Home() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <Heading
          small={`${greeting()} my name is`}
          title={"jennifer"}
          sub={`a computer science and digital humanities student and developer based in toronto ੧(｡•ᴗ•｡)੭`}
        />
        <a className="hero-button" href="#about">
          get to know me
        </a>
      </div>
    </section>
  );
}
