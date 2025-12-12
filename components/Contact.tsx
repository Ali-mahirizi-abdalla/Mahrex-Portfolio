"use client";

import {
  Mail,
  MessageCircle,
  Github,
  Linkedin,
  MessageCirclePlus,
  Twitter,
  ExternalLink,
  Facebook,
  Instagram,
  Phone,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import type { TranslationType } from "@/lib/translations";

interface ContactProps {
  isDark: boolean;
  t: TranslationType;
}

export default function Contact({ isDark, t }: ContactProps) {
  const contactItems = [
    {
      icon: Mail,
      title: t.contact.email,
      value: "alimahrez744@gmail.com",
      url: "mailto:alimahrez744@gmail.com",
    },
    {
      icon: Instagram,
      title: t.contact.instagram,
      value: "@alimahirizi",
      url: "https://www.instagram.com/alimahirizi",
    },
    {
      icon: Facebook,
      title: t.contact.facebook,
      value: "@alimahirizi",
      url: "https://www.facebook.com/alimahirizi",
    },
    {
      icon: MessageCircle,
      title: t.contact.telegram,
      value: "@alimahirizi",
      url: "https://t.me/alimahirizi",
    },
    {
      icon: MessageCirclePlus,
      title: t.contact.whatsapp,
      value: "+25450168458",
      url: "https://wa.me/25450168458",
    },
    {
      icon: Github,
      title: t.contact.github,
      value: "@alimahirizi",
      url: "https://github.com/alimahirizi",
    },
    {
      icon: Linkedin,
      title: t.contact.linkedin,
      value: "@alimahirizi",
      url: "https://linkedin.com/in/alimahirizi",
    },
    {
      icon: Twitter,
      title: t.contact.twitter,
      value: "@alimahirizi",
      url: "https://x.com/alimahirizi",
    },
    {
      icon: ExternalLink,
      title: t.contact.website,
      value: "alimahirizi.site",
      url: "https://alimahirizi.site",
    },
    {
      icon: Phone,
      title: t.contact.phone,
      value: "+25450168458",
      url: "tel:+25450168458",
    },
  ];

  return (
    <section id="contact" className="h-auto flex items-center py-20 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h2
          className={`text-4xl font-bold mb-8 ${isDark ? "text-[#6FFFE9]" : "text-[#0B132B]"
            }`}
        >
          {t.contact.title}
        </h2>
        <p
          className={`text-lg mb-12 ${isDark ? "text-gray-300" : "text-gray-600"
            }`}
        >
          {t.contact.subtitle}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8">
          {contactItems.map((item, index) => (
            <Card
              key={index}
              className={`p-9 transition-all duration-300 hover:scale-105 cursor-pointer ${isDark
                  ? "bg-[#1C2541] border-[#3A506B] hover:border-[#5BC0BE] hover:shadow-lg hover:shadow-[#5BC0BE]/20"
                  : "bg-white border-gray-200 hover:border-[#3A506B] hover:shadow-lg"
                }`}
              onClick={() => window.open(item.url, "_blank")}
            >
              <item.icon
                className={`h-8 w-8 mx-auto mb-4 ${isDark ? "text-[#5BC0BE]" : "text-[#3A506B]"
                  }`}
              />
              <h3
                className={`font-semibold mb-2 ${isDark ? "text-[#6FFFE9]" : "text-[#0B132B]"
                  }`}
              >
                {item.title}
              </h3>
              <p className={`${isDark ? "text-gray-300" : "text-gray-600"}`}>
                {item.value}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
