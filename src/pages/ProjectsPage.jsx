import { FaGamepad, FaGlobe, FaCube, FaGithub, FaArrowUpRightFromSquare } from "react-icons/fa6";
import PageShell from "../components/PageShell";
import { projects } from "../data/Data";
 
const icons = { game: FaGamepad, web: FaGlobe, "3d": FaCube };
 
const buttonClass =
  "inline-flex items-center gap-2 rounded-full border-2 border-accent px-5 py-2 text-sm font-semibold text-accent transition duration-300 hover:scale-105 hover:bg-accent hover:text-black hover:shadow-[0_0_25px_var(--color-accent)]";
 
export default function ProjectsPage() {
  return (
    <PageShell
      title={<>My <span className="text-accent">Work</span></>}
      intro="A few things I've built. Games, web and 3D experiments."
    >
      <div className="grid gap-8 lg:grid-cols-3">
        {projects.map((p) => {
          const Icon = icons[p.type] ?? FaCube;
          return (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-3xl border-2 border-accent bg-surface transition duration-300 hover:-translate-y-2 hover:shadow-[0_0_25px_var(--color-accent)]"
            >
              <div className="relative aspect-video overflow-hidden border-b-2 border-accent bg-page">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/40 via-accent/10 to-page text-7xl text-accent transition duration-500 group-hover:scale-110">
                    <Icon />
                  </div>
                )}
              </div>
 
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-2xl font-bold text-accent">{p.title}</h2>
                <p className="my-3 text-sm leading-relaxed text-ink/80">{p.desc}</p>
 
                <ul className="mb-6 flex flex-wrap gap-2">
                  {p.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-accent/60 px-3 py-1 text-xs">
                      {tag}
                    </li>
                  ))}
                </ul>
 
                {(p.live || p.code) && (
                  <div className="mt-auto flex flex-wrap gap-3">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noreferrer" className={buttonClass}>
                        View <FaArrowUpRightFromSquare className="text-xs" />
                      </a>
                    )}
                    {p.code && (
                      <a href={p.code} target="_blank" rel="noreferrer" className={buttonClass}>
                        <FaGithub /> Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </PageShell>
  );
}
 