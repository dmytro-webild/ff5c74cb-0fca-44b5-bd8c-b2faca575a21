import { Outlet } from "react-router-dom";
import NavbarLoginTab from "@/components/navbars/NavbarLoginTab";
import FooterSubscribeWordmark from "@/components/sections/footer/FooterSubscribeWordmark";
import PurpleScrollArrow from "@/components/ui/PurpleScrollArrow";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="default" data-card="filled" data-pattern="none">
      <PurpleScrollArrow />
      <header data-webild-section="Header">
        <NavbarLoginTab
          brand="ViralVault AI"
          navItems={[
            {
              name: "Content Packs",
              href: "#services"
            },
            {
              name: "Pricing",
              href: "#pricing"
            },
            {
              name: "Results",
              href: "#metrics"
            },
            {
              name: "Reviews",
              href: "#testimonial"
            },
            {
              name: "FAQ",
              href: "#faq"
            }
          ]}
          primaryButton={{
            text: "Get Bundle",
            href: "#pricing"
          }}
          secondaryButton={{
            text: "Browse Packs",
            href: "#services"
          }}
        />
      </header>
      <main className="flex-grow" data-button="default" data-card="filled" data-pattern="none">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterSubscribeWordmark
          brand="ViralVault AI"
          description="Create smarter and grow faster with premium AI-powered script packs, video hooks, and content resources for YouTubers and TikTok creators."
          subscribe={{
            placeholder: "Enter your email address",
            button: "Subscribe"
          }}
          columns={[
            {
              title: "Products",
              links: [
                {
                  text: "Content Packs",
                  href: "#services"
                },
                {
                  text: "Creator Bundles",
                  href: "#pricing"
                },
                {
                  text: "Video Hooks & Scripts",
                  href: "#services"
                },
                {
                  text: "Starter Guides",
                  href: "#pricing"
                }
              ]
            },
            {
              title: "Resources",
              links: [
                {
                  text: "Creator FAQs",
                  href: "#faq"
                },
                {
                  text: "Growth Metrics",
                  href: "#metrics"
                },
                {
                  text: "Success Stories",
                  href: "#testimonial"
                }
              ]
            },
            {
              title: "Company",
              links: [
                {
                  text: "About ViralVault",
                  href: "#hero"
                },
                {
                  text: "Contact Support",
                  href: "#contact"
                },
                {
                  text: "Whop Storefront",
                  href: "#"
                }
              ]
            },
            {
              title: "Legal",
              links: [
                {
                  text: "Privacy Policy",
                  href: "#"
                },
                {
                  text: "Terms of Service",
                  href: "#"
                },
                {
                  text: "Seller Guidelines",
                  href: "#"
                }
              ]
            }
          ]}
          socials={[
            {
              text: "TikTok",
              href: "#"
            },
            {
              text: "YouTube",
              href: "#"
            },
            {
              text: "Instagram",
              href: "#"
            }
          ]}
          copyright="© 2026 ViralVault AI. All rights reserved."
          successText="Subscribed successfully!"
          sendingText="Sending..."
          errorText="Not sent, please try again"
        />
      </footer>
    </div>
  );
}
