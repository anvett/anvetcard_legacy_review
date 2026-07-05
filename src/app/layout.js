import "./globals.css";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { Poppins } from "next/font/google";

export const metadata = {
  "title": "Unidad Educativa Particular Los Alpes | Institución Educativa en Ibarra",
  "description": "Unidad Educativa Particular Los Alpes en Ibarra. Formación integral con valores, Escuela Nueva, inglés intensivo, actividades extracurriculares y acompañamiento educativo.",
  "keywords": "Los Alpes, Unidad Educativa Particular Los Alpes, educación en Ibarra, escuela en Ibarra, educación inicial, educación básica, inglés intensivo, Escuela Nueva, colegios Ibarra",
  "authors": [
    {
      "name": "Unidad Educativa Particular Los Alpes"
    }
  ],
  "robots": "index, follow",
  "openGraph": {
    "title": "Unidad Educativa Particular Los Alpes",
    "description": "Formación integral con valores, metodologías activas, inglés intensivo y acompañamiento psicopedagógico en Ibarra.",
    "url": "https://losalpes.anvetcard.com",
    "images": [
      {
        "url": "https://losalpes.anvetcard.com/assets/images/shared.png",
        "alt": "Unidad Educativa Particular Los Alpes",
        "width": 1200,
        "height": 630
      }
    ],
    "type": "website"
  },
  "twitter": {
    "card": "summary_large_image",
    "title": "Unidad Educativa Particular Los Alpes",
    "description": "Alpinos de corazón, porque siempre estamos en acción.",
    "images": [
      "https://losalpes.anvetcard.com/assets/images/shared.png"
    ]
  },
  "icons": {
    "icon": "/assets/icons/favicon.ico",
    "shortcut": "/assets/icons/favicon.ico",
    "apple": "/assets/icons/favicon.ico"
  },
  "manifest": "/site.webmanifest"
};

export const viewport = {
  width: "device-width",
  initialScale: 1.0,
};

const poppins = Poppins({
  subsets: [
  "latin"
],
  display: "swap",
  weight: [
  "400",
  "500",
  "600",
  "700"
],
});

export default function RootLayout({ children }) {
  const menuConfig = [
  {
    "label": "Inicio",
    "href": "#inicio"
  },
  {
    "label": "Oferta",
    "href": "#services"
  },
  {
    "label": "Institución",
    "href": "#beneficios"
  }
];

  return (
    <html lang="es">
      <body
        suppressHydrationWarning
        className={`${poppins.className} min-h-screen flex flex-col bg-primary text-light`}
      >
        <Navbar
          bgColor="bg-light"
          textColor="text-primary"
          borderColor="border-secondary"
          logoSrc="/assets/images/logo.jpeg"
          menuItems={menuConfig}
          linkTextSize="text-size-2"
          navTextSize="text-size-4"
          mobileMenuBg="bg-primary"
          mobileMenuTextColor="text-light"
          mobileIconColor="text-light"
          mobileIconSize="w-10 h-10"
        />
        <main>{children}</main>
        <Footer
          bgColor="bg-gradient-accent"
          bgSecondColor="bg-dark"
          textColor="text-dark font-semibold"
          borderColor="border-secondary"
          footerLinks={[
  {
    "label": "Inicio",
    "href": "#inicio"
  },
  {
    "label": "Oferta",
    "href": "#services"
  },
  {
    "label": "Institución",
    "href": "#beneficios"
  }
]}
          linkTextSize="text-size-1"
          footerLogo="/assets/images/logo.jpeg"
          copyrightText="© 2026 Anvetcorp SAS. Todos los derechos reservados."
          copyrightColor="text-light"
          copyrightSize="text-size-2"
        />
      </body>
    </html>
  );
}
