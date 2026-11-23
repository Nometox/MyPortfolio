import PageShell from "../components/PageShell";
import { skills } from "../data/Data";
 
const upNext = [
  "Looking for an internship in software development.",
  "Building my 3D portfolio website.",
];
 
export default function AboutPage() {
  return (
    <PageShell title={<>About <span className="text-accent">Me</span></>}>
      <div className="grid items-center gap-20 lg:grid-cols-[1.2fr_1fr] lg:gap-28">
        {/* Text side */}
        <div className="space-y-10">
          <div className="max-w-xl space-y-4 text-base leading-relaxed lg:text-lg">
            <p>
              I'm a software development student at Noorderpoort Bit Academy. I like building things
              people can play with, watch or click through.
            </p>
            <p>
              Outside of code I draw, write scripts, edit videos and stream. It all feeds back into the
              games and apps I make.
            </p>
          </div>
 
          <div>
            <h2 className="mb-4 text-lg font-bold text-accent">What I do</h2>
            <ul className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border-2 border-accent bg-page px-5 py-2 text-sm font-medium transition duration-300 hover:bg-accent hover:text-black hover:shadow-[0_0_25px_var(--color-accent)]"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </div>
 
          <div>
            <h2 className="mb-4 text-lg font-bold text-accent">What I'm up to</h2>
            <ul className="space-y-3">
              {upNext.map((item) => (
                <li key={item} className="rounded-2xl border-2 border-accent bg-surface px-5 py-3 text-sm lg:text-base">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
 
        {/* Photo side: tilted frame with an offset outline behind it */}
        <div className="group relative mx-auto w-[70vw] max-w-sm lg:w-full lg:max-w-md">
          <div className="absolute inset-0 translate-x-4 translate-y-4 rotate-6 rounded-[2.5rem] border-2 border-accent transition duration-500 group-hover:translate-x-6 group-hover:translate-y-6 group-hover:rotate-[10deg]" />
          <img
            src="/main.png"
            alt="Ahmad"
            className="relative aspect-[4/5] w-full -rotate-3 rounded-[2.5rem] object-cover shadow-[0_0_25px_var(--color-accent)] transition duration-500 group-hover:rotate-0"
          />
          <div className="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-full border-2 border-accent bg-page px-5 py-2 text-sm font-semibold text-accent lg:-left-8">
            <span className="relative flex h-3 w-3">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex h-3 w-3 rounded-full bg-accent" />
            </span>
            Open for internships
          </div>
        </div>
      </div>
    </PageShell>
  );
}
 