import { FaLinkedin, FaGithub, FaItchIo, FaInstagram, FaDiscord, FaEnvelope, FaArrowUpRightFromSquare } from "react-icons/fa6";
import PageShell from "../components/PageShell";
import { socialLinks } from "../data/Data";
 
const meta = {
  linkedin: { label: "LinkedIn", Icon: FaLinkedin, note: "Best for internship offers" },
  github: { label: "GitHub", Icon: FaGithub, note: "Code and experiments" },
  itch: { label: "itch.io", Icon: FaItchIo, note: "Games you can play" },
  instagram: { label: "Instagram", Icon: FaInstagram, note: "Art and behind the scenes" },
  discord: { label: "Discord", Icon: FaDiscord, note: "Message me directly" },
  email: { label: "Gmail", Icon: FaEnvelope, note: "ahmadkaakadev@gmail.com" },
};
 
export default function ContactPage() {
  return (
    <PageShell title={<>Let's <span className="text-accent">Talk</span></>}>
      <div className="grid items-center gap-16 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
        <div className="max-w-md space-y-4 text-base leading-relaxed lg:text-lg">
          <p>Want to work together? I'm looking for a software development internship.</p>
          <p>Pick whichever place suits you. I'll reply as soon as I can.</p>
        </div>
 
        <ul className="grid gap-6 sm:grid-cols-2">
          {Object.entries(socialLinks).map(([name, url]) => {
            const { label, Icon, note } = meta[name] ?? { label: name, Icon: FaArrowUpRightFromSquare, note: "" };
            return (
              <li key={name}>
                <a
                  href={url}
                  {...(url.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border-2 border-accent bg-surface p-6 transition duration-300 hover:-translate-y-2 hover:bg-accent hover:text-black hover:shadow-[0_0_25px_var(--color-accent)]"
                >
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border-2 border-accent text-2xl text-accent transition duration-300 group-hover:border-black group-hover:text-black">
                    <Icon />
                  </span>
                  <span>
                    <span className="block text-xl font-bold">{label}</span>
                    <span className="block text-sm text-ink/70 transition-colors group-hover:text-black/70">{note}</span>
                  </span>
                  <FaArrowUpRightFromSquare className="absolute top-6 right-6 text-sm opacity-0 transition duration-300 group-hover:opacity-100" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </PageShell>
  );
}
 