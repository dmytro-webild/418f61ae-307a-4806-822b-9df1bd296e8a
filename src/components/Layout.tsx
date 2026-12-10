import { Outlet } from "react-router-dom";
import NavbarSplitLinks from "@/components/navbars/NavbarSplitLinks";
import FooterDashedColumns from "@/components/sections/footer/FooterDashedColumns";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-particles="auto" data-button="default" data-card="filled" data-pattern="none">
      <header data-webild-section="Header">
        <NavbarSplitLinks
          brand="OC Tint"
          logoSrc="https://storage.googleapis.com/webild/users/user_3MxFxtMPrqDoBO1OXfLRenFTqsF/uploaded-1796897700266-h021bsbd.png"
          navItems={[
            {
              name: "Services",
              href: "#services"
            },
            {
              name: "Quote Calculator",
              href: "#calculator"
            },
            {
              name: "Gallery",
              href: "#gallery"
            },
            {
              name: "FAQ",
              href: "#faq"
            },
            {
              name: "Location",
              href: "#contact"
            }
          ]}
          secondaryButton={{
            text: "Get My Quote",
            href: "#calculator"
          }}
          primaryButton={{
            text: "Book Appointment",
            href: "#calculator"
          }}
        />
      </header>
      <main className="flex-grow" data-particles="auto" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" data-section="footer">
        <FooterDashedColumns
          brand="OC Tint"
          logoSrc="https://storage.googleapis.com/webild/users/user_3MxFxtMPrqDoBO1OXfLRenFTqsF/uploaded-1796897700266-h021bsbd.png"
          columns={[
            {
              title: "Studio Location",
              links: [
                {
                  text: "16072 Malaga Ln",
                  href: "#contact",
                  note: "Huntington Beach, CA"
                },
                {
                  text: "Schedule Status",
                  href: "#calculator",
                  note: "By Appointment Only"
                },
                {
                  text: "Direct Email",
                  href: "mailto:octint.US@Gmail.com"
                }
              ]
            },
            {
              title: "Services & Booking",
              links: [
                {
                  text: "Instant Quote Calculator",
                  href: "#calculator"
                },
                {
                  text: "Carbon & Ceramic Films",
                  href: "#services"
                },
                {
                  text: "Installation Gallery",
                  href: "#gallery"
                },
                {
                  text: "Tint FAQs",
                  href: "#faq"
                }
              ]
            },
            {
              title: "Information",
              links: [
                {
                  text: "California Tint Laws",
                  href: "#faq"
                },
                {
                  text: "Get My Quote",
                  href: "#calculator"
                },
                {
                  text: "Privacy Policy",
                  href: "#"
                }
              ]
            }
          ]}
          copyright="Copyright © 2026 OC Tint."
          rights="All rights reserved. Professional automotive window tinting in Huntington Beach, CA."
          socials={[
            {
              icon: "Instagram",
              href: "https://www.instagram.com/octint.us?dmpr=MXQ2anFpb2V4OGludw%3D%3D&utm_source=qr",
              label: "Instagram"
            },
            {
              icon: "Mail",
              href: "mailto:octint.US@Gmail.com",
              label: "Email"
            },
            {
              icon: "MapPin",
              href: "#contact",
              label: "Studio Location"
            }
          ]}
        />
      </footer>
    </div>
  );
}
