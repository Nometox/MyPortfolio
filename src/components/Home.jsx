import { FaLinkedin, FaGithub, FaItchIo, FaInstagram } from "react-icons/fa6";
import { socialLinks } from "../data/Data";
import TypingText from "./TypingText";
 
const roles = ["Game Developer", "Software Developer", "Artist", "Live Streamer", "Script Writer", "Video Editor"];
 
const socialClass = "inline-flex h-16 w-16 items-center justify-center rounded-full border-2 border-accent text-3xl text-accent transition duration-300 hover:-translate-y-1 hover:scale-125 hover:bg-accent hover:text-black hover:shadow-[0_0_25px_var(--color-accent)]";
 
export default function Home() {
  return (
    <section
      id="home"
      className="flex min-h-screen flex-col items-center justify-center gap-16 px-[9%] pt-28 pb-28 lg:flex-row lg:gap-32"
    >
      <div>
        <img
          src={`${import.meta.env.BASE_URL}main.png`}
          alt="Ahmad"
          className="w-[70vw] cursor-pointer rounded-full shadow-[0_0_25px_var(--color-accent)] transition-transform duration-300 hover:scale-105 lg:w-[32vw]"
        />
      </div>
 
      <div>
        <h1 className="text-5xl leading-tight font-bold lg:text-6xl">
          Hi, It's <span className="text-accent">Ahmad</span>
        </h1>
 
        <h3 className="mb-4 min-h-[1.5em] text-3xl font-semibold lg:text-4xl">
          I'm a <TypingText words={roles} />
        </h3>
 
        <p className="max-w-xl text-base lg:text-lg">
          Software development student at Noorderpoort Bit Academy, available for an internship.
        </p>
 
        <div className="my-8 flex gap-6">
          <a href={socialLinks.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className={socialClass}>
            <FaLinkedin />
          </a>
          <a href={socialLinks.github} target="_blank" rel="noreferrer" aria-label="GitHub" className={socialClass}>
            <FaGithub />
          </a>
          <a href={socialLinks.itch} target="_blank" rel="noreferrer" aria-label="itch.io" className={socialClass}>
            <FaItchIo />
          </a>
          <a href={socialLinks.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className={socialClass}>
            <FaInstagram />
          </a>
        </div>
 
        <span className="inline-block cursor-default rounded-full border-2 border-accent bg-page px-10 py-4 text-base font-semibold tracking-[0.3rem] text-accent transition duration-300 hover:scale-105 hover:bg-accent hover:text-black hover:shadow-[0_0_25px_var(--color-accent)]">
          3D Website Coming Soon!
        </span>
      </div>
    </section>
  );
}
 