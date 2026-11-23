import ThemeToggle from "./ThemeToggle";
 
export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 z-40 flex w-full items-center justify-between gap-4 bg-page/80 px-[9%] py-4 text-sm text-ink/70 backdrop-blur-sm">
      <p>&copy; {new Date().getFullYear()} Ahmad Kaaka</p>
      <ThemeToggle />
    </footer>
  );
}
 