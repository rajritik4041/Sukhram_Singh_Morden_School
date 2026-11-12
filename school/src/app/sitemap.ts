import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sukhramsinghmodernschool.edu.in";
  const currentDate = new Date().toISOString();

  const routes = [
    "",
    "/about",
    "/about/history",
    "/about/vision-mission",
    "/about/management",
    "/about/chairman-message",
    "/about/principal-message",
    "/academics",
    "/academics/primary",
    "/academics/upper-primary",
    "/academics/teaching-methodology",
    "/facilities",
    "/student-life",
    "/admissions",
    "/admissions/procedure",
    "/admissions/fee-structure",
    "/notices",
    "/events",
    "/achievements",
    "/gallery",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: currentDate,
    changeFrequency: route === "" || route === "/notices" ? "daily" : "monthly",
    priority: route === "" ? 1.0 : route.startsWith("/admissions") ? 0.9 : 0.8,
  }));
}

