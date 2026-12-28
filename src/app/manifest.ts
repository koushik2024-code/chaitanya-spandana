import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Chaitanya Spandana — CBIT Social Service OS",
    short_name: "Chaitanya Spandana",
    description:
      "Official digital social-service operating system of Chaitanya Spandana, CBIT Hyderabad.",
    start_url: "/",
    display: "standalone",
    background_color: "#FFFFFF",
    theme_color: "#103A8C",
    icons: [
      {
        src: "/images/chaitanya-spandana-logo.jpg",
        sizes: "500x500",
        type: "image/jpeg",
      },
    ],
  };
}
