// Shared wrapper so every landing page has the same spacing + heading style.
export default function PageShell({ title, intro, children }) {
  return (
    <section className="min-h-screen animate-fade-in px-[9%] pt-32 pb-32">
      <div className="mb-14">
        <h1 className="text-5xl leading-tight font-bold lg:text-6xl">{title}</h1>
        <div className="mt-4 h-1 w-24 rounded-full bg-accent shadow-[0_0_15px_var(--color-accent)]" />
        {intro && <p className="mt-6 max-w-xl text-base lg:text-lg">{intro}</p>}
      </div>
      {children}
    </section>
  );
}
 