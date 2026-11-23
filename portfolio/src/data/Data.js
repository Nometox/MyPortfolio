export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/ahmadkaaka/",
  github: "https://github.com/Nometox",
  itch: "https://nometox.itch.io/",
  instagram: "https://www.instagram.com/him_nom/",
  discord: "https://discord.com/users/566566960817766400",
  email: "mailto:ahmadkaakadev@gmail.com",
};
 
export const skills = [
  "Game Developer",
  "Software Developer",
  "Artist",
  "Live Streamer",
  "Script Writer",
  "Video Editor",
];
 
// type: "game" | "web" | "3d"  (picks the placeholder icon)
// image: put a path like "/projects/one.png" to replace the placeholder
// live / code: leave "" to hide the button
export const projects = [
  {
    title: "Last man watching",
    type: "game",
    desc: "I made this game in Unity for a global game jam. It's a 3d game where you walk and can only see for a couple seconds before dying.",
    tags: ["Unity", "C#"],
    image: "/gameImage.png",
    live: "https://globalgamejam.org/games/2026/last-man-watching-8",
    code: "https://github.com/Nometox/GameJamMask",
  },
  {
    title: "Project",
    type: "web",
    desc: "Placement.",
    tags: ["React", "Tailwind"],
    image: "",
    live: "",
    code: "",
  },
  {
    title: "Project",
    type: "3d",
    desc: "Placement.",
    tags: ["Three.js"],
    image: "",
    live: "",
    code: "",
  },
];
 