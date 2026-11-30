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
// image: put a filename like "projects/one.png" (with BASE_URL prefix) to replace the placeholder
// live / code: leave "" to hide the button
export const projects = [
  {
    title: "Last man watching",
    type: "game",
    desc: "At Global Game Jam Groningen, I worked on a horror game built to keep players on edge. I built a random horror event system plus heartbeat and footstep audio to build tension. I also made the vignette effects and a blindfold mechanic that limits what the player can see. On top of that, I put together the cutscenes and the win flow that tie the whole experience together.",
    tags: ["Unity", "C#"],
    image: `${import.meta.env.BASE_URL}gameImage.png`,
    live: "https://globalgamejam.org/games/2026/last-man-watching-8",
    code: "https://github.com/Nometox/GameJamMask",
  },
];
 