import Heading from "./Heading.jsx";
import { profile } from "../data.js";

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
          title={profile.name}
          sub={`${profile.tagline} ${profile.kaomoji}`}
        />
        <a className="hero-button" href="#about">
          get to know me
        </a>
      </div>
    </section>
  );
}
