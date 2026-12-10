import { navigation } from "@/data/navigation";
import {
  contactAddress,
  contactInstagramUrl,
  contactLinkedInUrl,
  contactPhone,
  contactPhoneDisplay,
  contactWhatsAppUrl,
} from "@/lib/site-contact";
import { Icon } from "@/components/ui/icon";
import Image from "next/image";
import Link from "next/link";

export function Footer() {
  const newsletterUrl = process.env.NEXT_PUBLIC_NEWSLETTER_URL;

  return (
    <footer className="studio-footer">
      <div className="studio-container">
        <div className="studio-footer-top">
          <div className="studio-footer-brand">
            <Link href="/" className="studio-wordmark">
              <Image src="/images/branding/logo.png" alt="PSDigiLabs" width={1302} height={1208} className="studio-logo" />
            </Link>
            <p>Digital products, engineered with care.</p>
            <div className="studio-footer-socials" aria-label="Social media">
              <a
                href={contactLinkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PSDigiLabs on LinkedIn"
                className="studio-footer-social-link"
              >
                <Icon name="linkedin" width={16} height={16} />
                <span>LinkedIn</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={contactInstagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="PSDigiLabs on Instagram"
                className="studio-footer-social-link"
              >
                <Icon name="instagram" width={16} height={16} />
                <span>Instagram</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="studio-footer-links">
            <h2>Explore</h2>
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="studio-footer-contact">
            <h2>Start a conversation</h2>
            <a href="mailto:contact@psdigilabs.in">contact@psdigilabs.in <span aria-hidden="true">↗</span></a>
            <a href={`tel:${contactPhone}`}>Call {contactPhoneDisplay} <span aria-hidden="true">↗</span></a>
            <a href={contactWhatsAppUrl} target="_blank" rel="noopener noreferrer" className="studio-footer-link-icon">
              <Icon name="whatsapp" width={15} height={15} />
              <span>WhatsApp {contactPhoneDisplay}</span>
              <span aria-hidden="true">↗</span>
            </a>
            <p>{contactAddress}<br />Working with teams worldwide</p>
            <Link href="/contact" className="studio-footer-cta">Tell us what you&apos;re building <span aria-hidden="true">↗</span></Link>
            {newsletterUrl && <a href={newsletterUrl} target="_blank" rel="noopener noreferrer">Subscribe to studio notes <span aria-hidden="true">↗</span></a>}
          </div>
        </div>

        <div className="studio-footer-bottom">
          <p>&copy; {new Date().getFullYear()} PSDigiLabs</p>
          <p>
            <a
              href="https://www.designrush.com/agency/software-development"
              target="_blank"
              rel="noopener noreferrer"
            >
              Find us on DesignRush
            </a>
          </p>
          <p>Built with intent. Tested with care.</p>
        </div>
      </div>
    </footer>
  );
}
