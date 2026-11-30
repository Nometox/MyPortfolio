import ThemeToggle from "./ThemeToggle";
 
export default function Footer() {
  return (
    <footer className="flex w-full items-center justify-between gap-4 border-t border-ink/10 px-[9%] py-6 text-sm text-ink/70">
      <p>&copy; {new Date().getFullYear()} Ahmad Kaaka</p>
      <ThemeToggle />
    </footer>
  );
}
 