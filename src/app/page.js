"use client";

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
import VideoPlayer from "@/components/cardContent/VideoPlayer/VideoPlayer";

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
    <main className="min-h-screen flex flex-col bg-gradient-light">
      <section id="inicio" className="w-full bg-gradient-primary text-light">
        <ProfileCard
          profile={profileData}
          layoutOptions={{
            bgColor: "bg-transparent",
            textColor: "text-light",
            borderColor: "border-secondary",
            nameSize: "text-size-7 sm:text-size-9",
            titleSize: "text-size-3 sm:text-size-4",
            descriptionSize: "text-size-2 sm:text-size-3",
          }}
          imageOptions={{
            width: 300,
            height: 300,
            size: "w-[300px] h-[280px] sm:w-[440px] sm:h-[380px]",
            rounded: "rounded-xl",
            shadow: "shadow-md shadow-secondary",
          }}
          animationOptions={{
            duration: 0.8,
          }}
          buttonOptions={{
            type: "btn-rounded",
            bgColor: "bg-secondary shadow-md shadow-dark",
            textColor: "text-dark",
            textSize: "text-size-2 sm:text-size-3",
            saveLabel: "Guardar Contacto",
            whatsappLabel1: "Admisiones",
            whatsappLabel2: "Información",
            vcfLink: "/assets/vcards/losalpes.vcf",
            whatsappMessage1:
              "Hola, deseo recibir información sobre admisiones en la Unidad Educativa Particular Los Alpes.",
            whatsappMessage2:
              "Hola, deseo recibir información sobre la oferta académica de Los Alpes.",
            shareLabel: "Compartir Tarjeta",
            shareMessage:
              "Te comparto la tarjeta digital de la Unidad Educativa Particular Los Alpes",
            shareUrl: "https://losalpes.anvetcard.com",
          }}
          useSliderAsProfile={false}
          profileSliderItems={[]}
        />

        <ContactMethods
          contacts={contactsData}
          variant="with-text"
          layoutOptions={{
            bgColor: "bg-transparent",
            gap: "gap-4",
            padding: "pt-spacing-4 pb-spacing-2",
          }}
          buttonOptions={{
            buttonType: "btn-rounded",
            bgColor: "bg-secondary shadow-md shadow-dark",
            textColor: "text-dark",
            textSize: "text-size-2",
            iconSize: "w-9 h-9 sm:w-12 sm:h-12",
          }}
          modalOptions={{
            modalBgColor: "bg-light",
            modalTextColor: "text-dark",
            modalTextSize: "text-base",
            modalTitle: "Ubicación",
            modalButtonText: "Cerrar",
            animationDuration: 0.5,
          }}
        />

        <SocialMediaLinks
          socialLinks={socialLinks}
          variant="icon-only"
          layoutOptions={{
            layout: "row",
            gap: "gap-2",
            componentBgColor: "bg-transparent",
            padding: "p-4 pb-spacing-3",
          }}
          buttonOptions={{
            buttonType: "btn-rounded",
            bgColor: "bg-secondary shadow-md shadow-dark",
            hoverColor: "hover:bg-primary hover:text-light",
            iconSize: "w-9 h-9 sm:w-12 sm:h-12",
          }}
          animate={true}
        />
      </section>

      {/* =========================
          🎥 Video Servicios
      ========================== */}

      {/* Primer Video */}
      <section className="bg-gradient-modal">
        <VideoPlayer
          videoUrl="https://res.cloudinary.com/dyrvpdbyv/video/upload/v1777399209/Anvetcard/legacy/losalpes/videos/video1.mp4"
          titleOptions={{
            text: "¡Conoce más acerca de nosotros!",
            color: "text-light",
            size: "text-size-5 sm:text-size-7",
            weight: "font-bold",
            alignment: "text-center",
            marginBottom: "mb-spacing-3",
          }}
          containerOptions={{
            bgColor: "bg-gradient-primary",
            padding: "p-10",
            borderColor: "border border-secondary",
            borderRadius: "rounded-xl",
            shadow: "shadow-md shadow-secondary",
            maxWidth: "max-w-2xl",
            ratio: "16/9",
          }}
        />
      </section>

      <section id="beneficios" className="bg-gradient-reverse">
        <EducationExperience
          entries={educationEntries}
          componentTitle="Institución Los Alpes"
          titleOptions={{
            text: "Formación Integral, Valores y Excelencia",
            color: "text-light",
            size: "text-size-5 sm:text-size-7",
          }}
          blockOptions={{
            gap: "gap-6",
            bgColor: "bg-transparent",
          }}
          accordionOptions={{
            bgColor: "bg-light",
            borderColor: "border border-gray-300",
            contentBgColor: "bg-gradient-secondary",
          }}
          textOptions={{
            titleColor: "text-primary",
            titleSize: "text-size-2 sm:text-3",
            detailColor: "text-light",
            detailSize: "text-size-1 sm:text-2",
          }}
          behaviorOptions={{
            useBulletPoints: true,
            animate: true,
          }}
        />
      </section>

      <section id="services" className="bg-gradient-subtle">
        <GalleryWithModal
          items={servicesItems}
          whatsappNumber="593991655480"
          titleOptions={{
            text: "Oferta Académica",
            color: "text-light",
            size: "text-size-5 sm:text-size-7",
            subtitle:
              "Acompañamos cada etapa educativa con metodologías activas, valores, inglés intensivo y formación integral.",
            subtitleColor: "text-light",
            subtitleSize: "text-size-2 sm:text-size-3",
            description: "Haz clic en cada opción para más información.",
            descriptionColor: "text-secondary",
            descriptionSize: "text-size-1 sm:text-size-2",
          }}
          galleryOptions={{
            bgColor: "bg-transparent",
            itemBg: "bg-light shadow-lg shadow-dark",
            titleColor: "text-light",
            titleSize: "text-size-2 sm:text-3",
          }}
          modalOptions={{
            bgColor: "bg-gradient-vivid",
            titleColor: "text-light",
            titleSize: "text-size-4 sm:text-size-5",
            descriptionColor: "text-light",
            descriptionSize: "text-base sm:text-lg",
            highlightColor: "text-light",
            highlightSize: "text-size-4 sm:text-size-5",
            aspectRatio: "4/3",
          }}
          buttonOptions={{
            text: "Consultar por WhatsApp",
            type: "btn-rounded",
            size: "text-base sm:text-lg",
            bgColor: "bg-secondary",
            textColor: "text-dark",
            hoverColor: "hover:bg-primary hover:text-light",
          }}
        />
      </section>

      <section id="galeria" className="bg-light">
        <Slider
          slides={slidesData}
          titleOptions={{
            text: "Alpinos de corazón, porque siempre estamos en acción",
            color: "text-primary",
            size: "text-size-5 sm:text-size-7",
            weight: "font-semibold",
          }}
          carouselOptions={{
            bgColor: "bg-transparent",
            borderColor: "border border-light",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl",
            imageSize: "w-3/4 sm:w-1/2",
            gap: "gap-6",
          }}
          buttonOptions={{
            bgColor: "bg-primary",
            textColor: "text-light",
            hoverColor: "hover:bg-secondary hover:text-dark",
            activeBgColor: "bg-secondary",
            activeTextColor: "text-dark",
          }}
          behaviorOptions={{
            animationSpeed: 1,
            loop: true,
            autoplay: true,
            autoplaySpeed: 4000,
            showIndicators: false,
          }}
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
            nameSize: "text-size-2",
            titleColor: "text-primary font-semibold",
            titleSize: "text-size-1",
            messageColor: "text-dark",
            messageSize: "text-size-1 sm:text-size-1",
          }}
        />
      </section>

      <QRDisplay
        titleOptions={{
          text: "Escanea y conoce Los Alpes",
          color: "text-light",
          size: "text-size-4 sm:text-size-5",
          weight: "font-semibold",
        }}
        qrOptions={{
          image: "/assets/images/qrcode.svg",
          size: "w-52 h-52",
          alt: "Código QR Unidad Educativa Particular Los Alpes",
          borderColor: "border border-secondary",
          borderRadius: "rounded-sm",
          shadow: "shadow-lg shadow-secondary",
          bgColor: "bg-gradient-secondary",
          gap: "gap-6",
        }}
      />

      <section className="bg-gradient-dark">
        <CallToAction
          titleOptions={{
            text: "Solicita información para admisiones",
            color: "text-light",
            size: "text-3xl sm:text-4xl",
            weight: "font-extrabold",
          }}
          buttonOptions={{
            text: "Contáctanos por WhatsApp",
            phoneNumber: "+593991655480",
            type: "btn-rounded",
            bgColor: "bg-secondary",
            textColor: "text-dark",
            hoverColor: "hover:bg-primary hover:text-light",
            borderColor: "border border-transparent",
            textSize: "text-lg sm:text-xl",
          }}
          layoutOptions={{
            bgColor: "bg-transparent",
            borderColor: "border-none",
            borderRadius: "rounded-xl",
            shadow: "shadow-xl",
            backgroundImage: "/assets/images/cta-back.png",
          }}
        />
      </section>
    </main>
  );
}
