// generar-instancia-completa.js
// Compatible con Windows CMD y Node.js reciente

const fs = require("fs");
const path = require("path");

const inputFile = process.argv[2];

if (!inputFile) {
  console.error("Uso: node generar-instancia-completa.js archivo.instancia-final.json");
  process.exit(1);
}

const rootDir = __dirname;
const inputPath = path.resolve(rootDir, inputFile);

function readJson(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    console.error("Error al leer JSON:", error.message);
    process.exit(1);
  }
}

function ensureDir(dirPath) {
  fs.mkdirSync(dirPath, { recursive: true });
}

function writeFile(filePath, content) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, content, "utf8");
  console.log("Archivo generado:", path.relative(rootDir, filePath));
}

function jsExport(exportName, data) {
  return `export const ${exportName} = ${JSON.stringify(data, null, 2)};\n`;
}

function jsValue(value) {
  return JSON.stringify(value, null, 2);
}

function cloudinaryImage(slug, folder, fileName) {
  return `https://res.cloudinary.com/dyrvpdbyv/image/upload/Anvetcard/legacy/${slug}/${folder}/${fileName}`;
}

function cloudinaryVideo(slug, folder, fileName) {
  return `https://res.cloudinary.com/dyrvpdbyv/video/upload/Anvetcard/legacy/${slug}/${folder}/${fileName}`;
}

function normalizeCloudinaryAssets(instance) {
  const slug = instance.instance.slug;

  const brand = {
    background: cloudinaryImage(slug, "brand", "background1.jpg"),
    logo: cloudinaryImage(slug, "brand", "logo.png"),
    shared: cloudinaryImage(slug, "brand", "shared.png"),
    qr: cloudinaryImage(slug, "brand", "qrcode.svg"),
    cta: cloudinaryImage(slug, "brand", "cta-back.jpg"),
  };

  instance.brand = instance.brand || {};
  instance.brand.logo = brand.logo;
  instance.brand.profileImage = brand.logo;
  instance.brand.sharedImage = brand.shared;
  instance.brand.qrImage = brand.qr;

  instance.profile.image = brand.logo;

  if (instance.seo?.openGraph?.images?.[0]) {
    instance.seo.openGraph.images[0].url = brand.shared;
  }

  if (instance.seo?.twitter?.images?.[0]) {
    instance.seo.twitter.images[0] = brand.shared;
  }

  if (Array.isArray(instance.products?.items)) {
    instance.products.items = instance.products.items.map((item, index) => {
      const number = index + 1;

      if (item.type === "video") {
        return {
          ...item,
          image: cloudinaryVideo(slug, "videos", `video${number}.mp4`),
          thumbnail: cloudinaryImage(slug, "services", `service${number}.jpg`),
        };
      }

      return {
        ...item,
        image: cloudinaryImage(slug, "services", `service${number}.jpg`),
      };
    });
  }

  if (Array.isArray(instance.education?.items)) {
    instance.education.items = instance.education.items.map((item, index) => ({
      ...item,
      image: cloudinaryImage(slug, "education", `education${index + 1}.jpg`),
    }));
  }

  if (Array.isArray(instance.slides?.items)) {
    instance.slides.items = instance.slides.items.map((item, index) => ({
      ...item,
      image: cloudinaryImage(slug, "slides", `slide${index + 1}.jpg`),
    }));
  }

  if (Array.isArray(instance.gallery?.items)) {
    instance.gallery.items = instance.gallery.items.map((item, index) => ({
      ...item,
      image: cloudinaryImage(slug, "gallery", `img${index + 1}.jpg`),
    }));
  }

  if (Array.isArray(instance.testimonials?.items)) {
    instance.testimonials.items = instance.testimonials.items.map((item, index) => ({
      ...item,
      image: cloudinaryImage(slug, "testimonials", `test${index + 1}.jpg`),
    }));
  }

  if (instance.page?.sections?.qrDisplay?.qrOptions) {
    instance.page.sections.qrDisplay.qrOptions.image = brand.qr;
  }

  if (instance.page?.sections?.callToAction?.layoutOptions) {
    instance.page.sections.callToAction.layoutOptions.backgroundImage = brand.cta;
  }

  if (instance.manifest?.icons?.length) {
    instance.manifest.icons = instance.manifest.icons.map((icon) => ({
      ...icon,
      src: icon.sizes && icon.sizes.includes("192") ? brand.logo : icon.src,
    }));
  }

  instance.assets = instance.assets || {};
  instance.assets.standardRoutes = {
    background: brand.background,
    logo: brand.logo,
    profile: brand.logo,
    shared: brand.shared,
    qr: brand.qr,
    cta: brand.cta,
    vcf: `/assets/vcards/${slug}.vcf`,
  };

  return instance;
}

function validate(instance) {
  const errors = [];

  if (!instance.instance?.slug) errors.push("Falta instance.slug");
  if (!instance.instance?.officialUrl) errors.push("Falta instance.officialUrl");
  if (!instance.profile) errors.push("Falta profile");
  if (!instance.contact?.items) errors.push("Falta contact.items");
  if (!instance.products?.items || instance.products.items.length < 5) errors.push("products debe tener minimo 5 items");
  if (!instance.education?.items || instance.education.items.length < 5) errors.push("education debe tener minimo 5 items");
  if (!instance.slides?.items || instance.slides.items.length < 5) errors.push("slides debe tener minimo 5 items");
  if (!instance.gallery?.items || instance.gallery.items.length < 5) errors.push("gallery debe tener minimo 5 items");
  if (!instance.testimonials?.items || instance.testimonials.items.length < 3) errors.push("testimonials debe tener minimo 3 items");
  if (!instance.theme?.colors) errors.push("Falta theme.colors");
  if (!instance.theme?.font?.name) errors.push("Falta theme.font.name");
  if (!instance.seo) errors.push("Falta seo");
  if (!instance.vcf) errors.push("Falta vcf");
  if (!instance.manifest) errors.push("Falta manifest");

  if (errors.length > 0) {
    console.error("Validacion fallida:");
    errors.forEach((error) => console.error("-", error));
    process.exit(1);
  }
}

function generateVcf(vcf) {
  return [
    "BEGIN:VCARD",
    `VERSION:${vcf.version || "3.0"}`,
    `FN:${vcf.fn || ""}`,
    `ORG:${vcf.org || ""}`,
    `TITLE:${vcf.title || ""}`,
    `TEL;TYPE=WORK,VOICE:${vcf.telWorkVoice || ""}`,
    `TEL;TYPE=CELL,WHATSAPP:${vcf.telCellWhatsapp || ""}`,
    `EMAIL:${vcf.email || ""}`,
    `ADR;TYPE=WORK:;;${vcf.address || ""}`,
    `URL:${vcf.url || ""}`,
    `NOTE:${vcf.note || ""}`,
    "END:VCARD",
    "",
  ].join("\n");
}

function generateTailwind(instance) {
  const colors = instance.theme.colors;
  const fontName = instance.theme.font.name || "Poppins";
  const daisy = instance.theme.daisyui || {};

  return `const { default: flattenColorPalette } = require("tailwindcss/lib/util/flattenColorPalette");

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/utils/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/styles/globals.css",
  ],
  darkMode: "media",
  theme: {
    extend: {
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
      colors: {
        primary: "${colors.primary}",
        "primary-light": "${colors["primary-light"]}",
        secondary: "${colors.secondary}",
        accent: "${colors.accent}",
        light: "${colors.light}",
        dark: "${colors.dark}",
        "dark-light": "${colors["dark-light"]}",
      },
      fontFamily: {
        primary: ["${fontName}", "sans-serif"],
        secondary: ["${fontName}", "sans-serif"],
      },
      fontSize: {
        "size-0": "0.75rem",
        "size-1": "1rem",
        "size-2": "1.25rem",
        "size-3": "1.5rem",
        "size-4": "1.75rem",
        "size-5": "2rem",
        "size-6": "2.25rem",
        "size-7": "2.5rem",
        "size-8": "2.75rem",
        "size-9": "3rem",
        "size-10": "3.25rem",
        "size-11": "3.5rem",
        "size-12": "3.75rem",
        "size-13": "4rem",
        "size-14": "4.25rem",
        "size-15": "4.5rem",
        "size-16": "4.75rem",
        "size-17": "5rem",
        "size-18": "5.25rem",
        "size-19": "5.5rem",
        "size-20": "5.75rem",
      },
      boxShadow: {
        text: "2px 2px 4px rgba(0, 0, 0, 0.5)",
      },
      spacing: {
        "spacing-1": "1rem",
        "spacing-2": "2rem",
        "spacing-3": "3rem",
        "spacing-4": "4rem",
        "spacing-5": "5rem",
        "spacing-6": "6rem",
        "spacing-7": "7rem",
        "spacing-8": "8rem",
        "spacing-9": "9rem",
        "spacing-10": "10rem",
        "spacing-11": "11rem",
        "spacing-12": "12rem",
        "spacing-13": "13rem",
        "spacing-14": "14rem",
        "spacing-15": "15rem",
        "spacing-16": "16rem",
        "spacing-17": "17rem",
        "spacing-18": "18rem",
        "spacing-19": "19rem",
        "spacing-20": "20rem",
        "spacing-21": "22rem",
        "spacing-22": "24rem",
        "spacing-23": "26rem",
        "spacing-24": "28rem",
        "spacing-25": "30rem",
        "spacing-26": "32rem",
        "spacing-27": "34rem",
        "spacing-28": "36rem",
        "spacing-29": "38rem",
        "spacing-30": "40rem",
      },
      borderRadius: {
        "custom-20": "20px",
      },
      screens: {
        sm: "576px",
        md: "768px",
        lg: "992px",
        xl: "1200px",
        "2xl": "1400px",
      },
      borderColor: {
        primary: "${colors.primary}",
        secondary: "${colors.secondary}",
      },
      aspectRatio: {
        "16/9": [16, 9],
        "9/16": [9, 16],
        "4/3": [4, 3],
      },
    },
  },
  variants: {
    extend: {
      backgroundColor: ["active", "group-hover"],
      textColor: ["active"],
      borderColor: ["focus-visible", "first"],
      transform: ["hover", "focus"],
      scale: ["hover", "focus"],
    },
  },
  plugins: [
    require("@tailwindcss/forms"),
    require("@tailwindcss/aspect-ratio"),
    require("@tailwindcss/typography"),
    require("daisyui"),
  ],
  daisyui: {
    themes: [
      {
        mytheme: {
          primary: "${daisy.primary || colors.primary}",
          secondary: "${daisy.secondary || colors.secondary}",
          accent: "${daisy.accent || colors.accent}",
          neutral: "${daisy.neutral || colors["dark-light"]}",
          "base-100": "${daisy["base-100"] || colors.light}",
          "base-content": "${daisy["base-content"] || colors.dark}",
        },
      },
    ],
  },
};
`;
}

function generateGlobals(instance) {
  const gradients = instance.gradients || {};

  return `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --foreground-rgb: 0, 0, 0;
  --background-start-rgb: 214, 219, 220;
  --background-end-rgb: 255, 255, 255;
}

body {
  @apply font-sans min-h-screen flex flex-col;
}

@layer utilities {
  .text-balance {
    text-wrap: balance;
  }
}

@font-face {
  font-family: "Ballpoint";
  src: url("/fonts/ballpoint.otf") format("opentype");
  font-weight: normal;
  font-style: normal;
}

/* --------------------------------------------- */
/* background */
/* --------------------------------------------- */

.bg-image-background {
  background-image: url("${cloudinaryImage(instance.instance.slug, "brand", "background1.jpg")}");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.bg-image-with-overlay {
  background-image: linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)),
    url("${cloudinaryImage(instance.instance.slug, "brand", "background1.jpg")}");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

/* --------------------------------------------- */
/* Section */
/* --------------------------------------------- */

.section-title {
  @apply font-primary font-extrabold text-center text-size-6 pb-spacing-3 sm:text-size-8;
}

.section-subtitle {
  @apply font-primary font-extrabold text-center text-size-4 sm:text-size-6;
}

.section-h3 {
  @apply text-accent text-size-4 font-secondary font-semibold pb-spacing-1 sm:text-size-5;
}

.section-h4 {
  @apply text-primary text-size-4 font-secondary font-semibold pb-spacing-1 sm:text-size-5;
}

.main-button {
  @apply bg-primary text-light font-bold px-6 py-3 rounded-full hover:bg-accent hover:text-primary transition ease-in duration-300 transform hover:scale-110;
}

.contact-button {
  @apply bg-primary text-light px-4 py-3 rounded-full sm:px-6 hover:bg-accent hover:text-primary transition ease-in duration-300 transform hover:scale-110;
  @apply w-36 md:w-44;
}

.contact-button-personalized {
  @apply px-4 py-3 rounded-full sm:px-6 transition ease-in duration-300 transform hover:scale-110;
  @apply w-36 md:w-44;
}

.slide-button {
  @apply bg-primary text-light px-spacing-1 py-1 rounded-full sm:px-spacing-3 hover:bg-accent hover:text-primary transition ease-in duration-300 transform hover:scale-110;
  @apply w-spacing-12 md:w-spacing-16 sm:w-spacing-10;
}

.main-link {
  @apply text-primary text-size-2 font-secondary font-normal pb-spacing-1 sm:text-size-3;
}

.gallery-title {
  @apply text-size-1 font-secondary text-center font-normal py-spacing-1 sm:text-size-2;
}

.modal-highlight {
  @apply text-red-500 text-size-2 font-secondary font-bold pb-spacing-1 pt-spacing-3 sm:text-size-4;
}

/* --------------------------------------------- */
/* Gradient */
/* --------------------------------------------- */

.bg-gradient-primary {
  @apply ${gradients["bg-gradient-primary"] || "bg-gradient-to-t from-primary to-secondary"};
}

.bg-gradient-secondary {
  @apply ${gradients["bg-gradient-secondary"] || "bg-gradient-to-b from-dark to-primary"};
}

.bg-gradient-modal {
  @apply ${gradients["bg-gradient-modal"] || "bg-gradient-to-br from-secondary to-accent"};
}

.bg-gradient-accent {
  @apply ${gradients["bg-gradient-accent"] || "bg-gradient-to-br from-dark to-secondary"};
}

.bg-gradient-dark {
  @apply ${gradients["bg-gradient-dark"] || "bg-gradient-to-tr from-dark to-dark-light"};
}

.bg-gradient-light {
  @apply ${gradients["bg-gradient-light"] || "bg-gradient-to-tl from-light to-primary-light"};
}

.bg-gradient-reverse {
  @apply ${gradients["bg-gradient-reverse"] || "bg-gradient-to-t from-secondary to-primary"};
}

.bg-gradient-contrast {
  @apply ${gradients["bg-gradient-contrast"] || "bg-gradient-to-bl from-dark-light to-accent"};
}

.bg-gradient-vivid {
  @apply ${gradients["bg-gradient-vivid"] || "bg-gradient-to-b from-primary to-primary-light"};
}

.bg-gradient-subtle {
  @apply ${gradients["bg-gradient-subtle"] || "bg-gradient-to-r from-secondary to-accent"};
}

.bg-gradient-deep {
  @apply ${gradients["bg-gradient-deep"] || "bg-gradient-to-l from-dark to-secondary"};
}

/* --------------------------------------------- */
/* Text shadows */
/* --------------------------------------------- */

.text-shadow {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
}

.text-shadow-sm {
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.4);
}

.text-shadow-lg {
  text-shadow: 4px 4px 8px rgba(0, 0, 0, 0.6);
}

/* --------------------------------------------- */
/* NavBar */
/* --------------------------------------------- */

.nav-link {
  @apply hover:text-accent active:text-secondary;
}

/* --------------------------------------------- */
/* Accordion */
/* --------------------------------------------- */

.accordion-title {
  @apply text-size-1 sm:text-size-2;
}

.accordion-detail {
  @apply text-size-1 py-spacing-1 sm:text-size-2;
}

/* --------------------------------------------- */
/* Card */
/* --------------------------------------------- */

.btn-copy {
  @apply bg-primary text-light font-bold px-4 py-2 rounded-lg hover:bg-accent hover:text-primary transition ease-in duration-300 transform hover:scale-110;
}

.modal-content {
  @apply text-secondary text-size-2 font-secondary py-spacing-1;
}

.modal-title {
  @apply text-primary text-size-5 font-bold text-center py-3;
}

.item-title {
  @apply text-primary text-size-5 font-bold text-center py-3;
}

.modal-body {
  @apply text-primary text-size-3 font-secondary py-2;
}

.modal-close-btn {
  @apply bg-secondary hover:bg-dark text-dark font-bold rounded-full p-3 transition duration-300 ease-in-out transform hover:scale-105;
}

/* --------------------------------------------- */
/* Buttons */
/* --------------------------------------------- */

.btn-solid {
  @apply px-4 py-3 sm:px-6 flex gap-2 justify-center align-middle text-center rounded-md transition duration-300 transform hover:scale-105;
}

.btn-outline {
  @apply border px-4 py-3 flex gap-2 justify-center align-middle text-center sm:px-6 rounded-md transition duration-300 transform hover:scale-105;
}

.btn-rounded {
  @apply px-4 py-3 flex gap-2 justify-center align-middle text-center sm:px-6 rounded-full transition duration-300 transform hover:scale-105;
}

.btn-flat {
  @apply bg-transparent flex gap-2 justify-center align-middle text-center px-4 py-3 sm:px-6 transition duration-300 transform hover:scale-105;
}

.btn-shadow {
  @apply px-4 py-3 sm:px-6 flex gap-2 justify-center align-middle text-center rounded-md shadow-lg transition duration-300 transform hover:scale-105;
}

.btn-circle-custom {
  @apply flex items-center justify-center rounded-full w-12 h-12 p-0 m-0;
}
`;
}

function generateLayout(instance) {
  const seo = instance.seo;
  const layout = instance.layout;
  const fontImport = instance.theme.font.import || "Poppins";
  const fontVar = fontImport.toLowerCase();

  return `import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { ${fontImport} } from "next/font/google";

export const metadata = ${jsValue(seo)};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

const ${fontVar} = ${fontImport}({
  subsets: ${jsValue(instance.theme.font.subsets || ["latin"])},
  display: "${instance.theme.font.display || "swap"}",
  weight: ${jsValue(instance.theme.font.weight || ["400", "500", "600", "700"])},
});

export default function RootLayout({ children }) {
  const menuConfig = ${jsValue(layout.navbar.menuItems)};

  return (
    <html lang="${layout.language || "es"}">
      <body
        suppressHydrationWarning
        className={\`\${${fontVar}.className} ${layout.bodyClassName || "min-h-screen flex flex-col"}\`}
      >
        <Navbar
          bgColor="${layout.navbar.bgColor}"
          textColor="${layout.navbar.textColor}"
          borderColor="${layout.navbar.borderColor}"
          logoSrc="${layout.navbar.logoSrc}"
          menuItems={menuConfig}
          linkTextSize="${layout.navbar.linkTextSize}"
          navTextSize="${layout.navbar.navTextSize}"
          mobileMenuBg="${layout.navbar.mobileMenuBg}"
          mobileMenuTextColor="${layout.navbar.mobileMenuTextColor}"
          mobileIconColor="${layout.navbar.mobileIconColor}"
          mobileIconSize="${layout.navbar.mobileIconSize}"
        />
        <main>{children}</main>
        <Footer
          bgColor="${layout.footer.bgColor}"
          bgSecondColor="${layout.footer.bgSecondColor}"
          textColor="${layout.footer.textColor}"
          borderColor="${layout.footer.borderColor}"
          footerLinks={${jsValue(layout.footer.footerLinks)}}
          linkTextSize="${layout.footer.linkTextSize}"
          footerLogo="${layout.footer.footerLogo}"
          copyrightText="${layout.footer.copyrightText}"
          copyrightColor="${layout.footer.copyrightColor}"
          copyrightSize="${layout.footer.copyrightSize}"
        />
      </body>
    </html>
  );
}
`;
}

function generatePage(instance) {
  const s = instance.page.sections;
  const hasBanks = Array.isArray(instance.banks.items) && instance.banks.items.length > 0;

  return `"use client";

import React from "react";
import ProfileCard from "@/components/profile/ProfileCard/ProfileCard";
import ContactMethods from "@/components/profile/ContactMethods/ContactMethods";
import SocialMediaLinks from "@/components/profile/SocialMediaLinks/SocialMediaLinks";
import GalleryWithModal from "@/components/cardContent/GalleryWithModal/GalleryWithModal";
import Slider from "@/components/cardContent/Slider/Slider";
import EducationExperience from "@/components/cardContent/EducationExperience/EducationExperience";
import BankInfo from "@/components/cardContent/PaymentInfo/PaymentInfo";
import CallToAction from "@/components/cardContent/cta/cta";
import Testimonials from "@/components/cardContent/Testimonials/Testimonials";
import QRDisplay from "@/components/cardContent/QRDisplay/QRDisplay";

import { servicesItems } from "@/data/products";
import { educationEntries } from "@/data/education";
import { slidesData } from "@/data/slides";
import { banksData } from "@/data/banks";
import { contactsData } from "@/data/contact";
import { socialLinks } from "@/data/socialLinks";
import { profileData } from "@/data/profile";
import { testimonialsData } from "@/data/testimonial";

export default function TemplateCard() {
  return (
    <main className="${instance.page.mainClassName}">
      <section id="${s.profile.id}" className="${s.profile.className}">
        <ProfileCard
          profile={profileData}
          layoutOptions={${jsValue(s.profile.layoutOptions)}}
          imageOptions={${jsValue(s.profile.imageOptions)}}
          animationOptions={${jsValue(s.profile.animationOptions)}}
          buttonOptions={${jsValue(s.profile.buttonOptions)}}
          useSliderAsProfile={${Boolean(s.profile.useSliderAsProfile)}}
          profileSliderItems={${jsValue(s.profile.profileSliderItems || [])}}
        />

        <ContactMethods
          contacts={contactsData}
          variant="${s.contactMethods.variant}"
          layoutOptions={${jsValue(s.contactMethods.layoutOptions)}}
          buttonOptions={${jsValue(s.contactMethods.buttonOptions)}}
          modalOptions={${jsValue(s.contactMethods.modalOptions)}}
        />

        <SocialMediaLinks
          socialLinks={socialLinks}
          variant="${s.socialMediaLinks.variant}"
          layoutOptions={${jsValue(s.socialMediaLinks.layoutOptions)}}
          buttonOptions={${jsValue(s.socialMediaLinks.buttonOptions)}}
          animate={${Boolean(s.socialMediaLinks.animate)}}
        />
      </section>

      <section id="${s.educationExperience.id}" className="${s.educationExperience.className}">
        <EducationExperience
          entries={educationEntries}
          componentTitle="${s.educationExperience.componentTitle}"
          titleOptions={${jsValue(s.educationExperience.titleOptions)}}
          blockOptions={${jsValue(s.educationExperience.blockOptions)}}
          accordionOptions={${jsValue(s.educationExperience.accordionOptions)}}
          textOptions={${jsValue(s.educationExperience.textOptions)}}
          behaviorOptions={${jsValue(s.educationExperience.behaviorOptions)}}
        />
      </section>

      <section id="${s.galleryWithModal.id}" className="${s.galleryWithModal.className}">
        <GalleryWithModal
          items={servicesItems}
          whatsappNumber="${s.galleryWithModal.whatsappNumber}"
          titleOptions={${jsValue(s.galleryWithModal.titleOptions)}}
          galleryOptions={${jsValue(s.galleryWithModal.galleryOptions)}}
          modalOptions={${jsValue(s.galleryWithModal.modalOptions)}}
          buttonOptions={${jsValue(s.galleryWithModal.buttonOptions)}}
        />
      </section>

      <section id="galeria" className="${s.slider.className}">
        <Slider
          slides={slidesData}
          titleOptions={${jsValue(s.slider.titleOptions)}}
          carouselOptions={${jsValue(s.slider.carouselOptions)}}
          buttonOptions={${jsValue(s.slider.buttonOptions)}}
          behaviorOptions={${jsValue(s.slider.behaviorOptions)}}
        />
      </section>

      <section className="bg-gradient-primary">
        <Testimonials
          testimonials={testimonialsData}
          titleOptions={{
            text: "Lo que dice nuestra comunidad",
            color: "text-light",
            size: "text-size-5 sm:text-size-7",
            alignment: "text-center",
          }}
          carouselOptions={{
            autoplay: true,
            loop: true,
            animationSpeed: 0.8,
          }}
          cardOptions={{
            bgColor: "bg-light",
            textColor: "text-primary",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl shadow-dark",
          }}
          textOptions={{
            nameColor: "text-dark",
            nameSize: "text-size-3",
            titleColor: "text-primary font-semibold",
            titleSize: "text-size-1",
            messageColor: "text-dark",
            messageSize: "text-size-1 sm:text-size-2",
          }}
        />
      </section>

      ${
        hasBanks
          ? `<section id="info_pago" className="bg-gradient-subtle">
        <BankInfo
          banks={banksData}
          titleOptions={{
            text: "Información de Pago",
            color: "text-dark",
            size: "text-size-4 sm:text-size-5",
          }}
          layoutOptions={{
            bgColor: "bg-transparent",
            layout: "row",
            iconSize: 100,
            borderColor: "border border-accent",
          }}
          modalOptions={{
            bgColor: "bg-gradient-primary",
            titleColor: "text-secondary",
            textColor: "text-light",
            buttonType: "btn-rounded",
            buttonBgColor: "bg-secondary",
            buttonTextColor: "text-dark",
            copyButtonText: "Copiar",
            closeButtonText: "Cerrar",
          }}
        />
      </section>`
          : ""
      }

      <QRDisplay
        titleOptions={${jsValue(s.qrDisplay.titleOptions)}}
        qrOptions={${jsValue(s.qrDisplay.qrOptions)}}
      />

      <section className="${s.callToAction.className}">
        <CallToAction
          titleOptions={${jsValue(s.callToAction.titleOptions)}}
          buttonOptions={${jsValue(s.callToAction.buttonOptions)}}
          layoutOptions={${jsValue(s.callToAction.layoutOptions)}}
        />
      </section>
    </main>
  );
}
`;
}

function generateReport(instance) {
  const report = instance.report || {};
  const slug = instance.instance.slug;

  return `# Reporte de instancia AnvetCard

## Instancia

Nombre: ${report.instanceName || instance.instance.name}

Slug: ${report.slug || slug}

URL: ${report.officialUrl || instance.instance.officialUrl}

## Archivos generados

${(report.generatedFiles || []).map((file) => `- ${file}`).join("\n")}

## Paleta

${Object.entries(report.palette || instance.theme.colors || {}).map(([key, value]) => `- ${key}: ${value}`).join("\n")}

## Fuente

${report.font || instance.theme.font.name}

## Estructura Cloudinary

Base imagenes: https://res.cloudinary.com/dyrvpdbyv/image/upload/

Base videos: https://res.cloudinary.com/dyrvpdbyv/video/upload/

Carpeta raiz: Anvetcard/legacy/${slug}/

- brand/background1.jpg
- brand/logo.png
- brand/shared.png
- brand/qrcode.svg
- brand/cta-back.jpg
- education/education1.jpg hasta educationX.jpg
- slides/slide1.jpg hasta slideX.jpg
- services/service1.jpg hasta serviceX.jpg
- gallery/img1.jpg hasta imgX.jpg
- testimonials/test1.jpg hasta testX.jpg
- videos/video1.mp4 hasta videoX.mp4

## Assets necesarios

${(report.assetsNeeded || []).map((asset) => `- ${asset}`).join("\n")}

## Assets recibidos

${(report.assetsReceived || []).map((asset) => `- ${asset}`).join("\n")}

## Assets pendientes

${(report.assetsPending || []).map((asset) => `- ${asset}`).join("\n")}

## Checklist antes del build

${(report.checklistBeforeBuild || []).map((item) => `- ${item}`).join("\n")}

## Observaciones

${(report.observations || []).map((item) => `- ${item}`).join("\n")}

## Prompts de imágenes

### Profile
${instance.imagePrompts?.profile || ""}

### Shared
${instance.imagePrompts?.shared || ""}

### Slides
${(instance.imagePrompts?.slides || []).map((item) => `- ${item.file}: ${item.prompt}`).join("\n")}

### Servicios
${(instance.imagePrompts?.services || []).map((item) => `- ${item.file}: ${item.prompt}`).join("\n")}
`;
}

let instance = readJson(inputPath);
validate(instance);
instance = normalizeCloudinaryAssets(instance);

const slug = instance.instance.slug;
const outDir = path.resolve(rootDir, "generated-instances", slug);

writeFile(
  path.join(outDir, "src/data/profile.js"),
  jsExport(instance.profile.exportName || "profileData", {
    name: instance.profile.name,
    title: instance.profile.title,
    description: instance.profile.description,
    image: instance.profile.image,
    website: instance.profile.website,
  })
);

writeFile(path.join(outDir, "src/data/contact.js"), jsExport(instance.contact.exportName || "contactsData", instance.contact.items));
writeFile(path.join(outDir, "src/data/socialLinks.js"), jsExport(instance.socialLinks.exportName || "socialLinks", instance.socialLinks.items));
writeFile(path.join(outDir, "src/data/products.js"), jsExport(instance.products.exportName || "servicesItems", instance.products.items));
writeFile(path.join(outDir, "src/data/education.js"), jsExport(instance.education.exportName || "educationEntries", instance.education.items));
writeFile(path.join(outDir, "src/data/slides.js"), jsExport(instance.slides.exportName || "slidesData", instance.slides.items));
writeFile(path.join(outDir, "src/data/gallery.js"), jsExport(instance.gallery.exportName || "galleryData", instance.gallery.items));
writeFile(path.join(outDir, "src/data/banks.js"), jsExport(instance.banks.exportName || "banksData", instance.banks.items));
writeFile(path.join(outDir, "src/data/testimonial.js"), jsExport(instance.testimonials.exportName || "testimonialsData", instance.testimonials.items));

writeFile(path.join(outDir, "src/app/layout.js"), generateLayout(instance));
writeFile(path.join(outDir, "src/app/page.js"), generatePage(instance));
writeFile(path.join(outDir, "src/app/globals.css"), generateGlobals(instance));
writeFile(path.join(outDir, "tailwind.config.js"), generateTailwind(instance));

writeFile(path.join(outDir, "public/site.webmanifest"), JSON.stringify(instance.manifest, null, 2));
writeFile(path.join(outDir, "public/assets/vcards", instance.vcf.fileName), generateVcf(instance.vcf));
writeFile(path.join(outDir, "reporte-instancia.md"), generateReport(instance));

console.log("");
console.log("Proceso completado.");
console.log("Instancia generada en:", path.relative(rootDir, outDir));