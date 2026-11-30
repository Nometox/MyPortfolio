import { useEffect, useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./components/Home";
import ProjectsPage from "./pages/ProjectsPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
 
const pages = {
  home: Home,
  projects: ProjectsPage,
  about: AboutPage,
  contact: ContactPage,
};
 
// "#/projects" -> "projects", "" or "#/" -> "home"
function getRoute() {
  const route = window.location.hash.replace(/^#\/?/, "") || "home";
  return pages[route] ? route : "home";
}
 
export default function App() {
  const [route, setRoute] = useState(getRoute);
 
  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRoute());
      window.scrollTo(0, 0);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);
 
  const Page = pages[route];
 
  return (
    <div className="flex min-h-screen flex-col">
      <Header route={route} />
      <main className="flex-1">
        <Page />
      </main>
      <Footer />
    </div>
  );
}
 