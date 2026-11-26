export type WorkProject = {
  title: string;
  description: string;
  image: string;
  link: string;
  featured?: boolean;
};

export const PROJECTS: WorkProject[] = [
  {
    title: "Ember & Ash Restaurant Website",
    description:
      "A modern, functionally dense restaurant platform featuring interactive menu browsing, table reservations, order tracking, and seamless customer engagement.",
    image: "/images/Ember & Ash Restaurant Website Showcase.png",
    link: "https://ember-and-ash-three.vercel.app/",
    featured: true,
  },
  {
    title: "Halcyon Brand & Digital Studio",
    description:
      "An independent branding and digital studio website built to help ambitious teams craft distinctive identities, stand out online, and build memorable digital products.",
    image: "/images/Halcyon Multi-Device Studio Showcase.png",
    link: "https://halcyon-umber-eight.vercel.app/",
    featured: true,
  },
  {
    title: "Tier & Tale Bakery",
    description:
      "A custom cake showcase and booking platform where clients can explore bespoke cake galleries and easily place inquiries or orders for weddings, birthdays, and special events.",
    image: "/images/Tier & Tale Bakery Website Showcase.png",
    link: "https://talecake.vercel.app/",
    featured: true,
  },
  {
    title: "Timeless Aura",
    description:
      "A modern fashion and streetwear e-commerce storefront featuring curated apparel categories—from tailored suits and polos to custom hoodies and sweatshirts—with clean editorial styling.",
    image: "/images/Timeless Aura Fashion Workspace.png",
    link: "https://timeless-aura-pi.vercel.app/",
    featured: true,
  },
  {
    title: "Gowrld Website",
    description:
      "A scalable brand and portfolio platform built with clean service funnels, CRM-ready contact flows, and fast, consistent mobile UX.",
    image: "/images/Gowrld.png",
    link: "https://gowrld.vercel.app/",
  },
  {
    title: "Megacious Business Service Hub",
    description:
      "A clean multi-category business website showcasing retail services, product categories, and clear inquiry funnels for local and online shoppers.",
    image: "/images/img4.png",
    link: "https://megacious-business-center.vercel.app/",
  },
  {
    title: "TaskFlow Web Platform",
    description:
      "A high-speed task management application designed to capture thoughts, organize priorities by status, and streamline daily productivity.",
    image: "/images/pho1.png",
    link: "https://dubem-source.github.io/Taskflow/",
  },
  {
    title: "Weather App Website",
    description:
      "A responsive real-time weather forecast platform delivering accurate live conditions worldwide powered by the OpenWeather API.",
    image: "/images/pho2.png",
    link: "https://weather-app-vp0i.onrender.com",
  },
  {
    title: "Kini-Tech Service Hub",
    description:
      "A full-stack web development agency showcase engineered for clear service presentation, rapid performance, and direct client lead generation.",
    image: "/images/port.png",
    link: "https://dubemdev.me",
  },
];
