// Single place for contact details. Channels with an empty value are not rendered.
export const SITE = {
  name: "F-Root",
  github: { handle: "Frtsnts10", url: "https://github.com/Frtsnts10" },
  email: "filbert10.work@gmail.com",
  linkedin: { handle: "frtsnts10", url: "https://www.linkedin.com/in/frtsnts10/" },
  // Optional: leave empty to hide.
  instagram: { handle: "", url: "" },
  threads: { handle: "", url: "" },
  // Digits only, with country code, e.g. "6281234567890". Leave empty to hide the button.
  whatsapp: "",
  resume: "/assets/Resume.pdf",
  // Commercial storefront (products and services). This site is the personal tech portfolio.
  akarcode: "https://akarcodestudio.vercel.app",
} as const;

export const whatsappUrl = (message = "Hi Filbert, I'd like to talk about a project.") =>
  SITE.whatsapp ? `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}` : null;
