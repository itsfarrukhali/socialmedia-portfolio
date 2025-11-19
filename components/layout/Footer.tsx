import Link from "next/link";
import { Instagram, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-sidebar text-sidebar-foreground border-t border-sidebar-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-primary">
              Editing Desk<span className="text-secondary">.</span>
            </h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              Qatar’s remote creative agency specializing in premium video editing, graphic design, and brand launch services.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Quick Links</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#services" className="hover:text-primary transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="#work" className="hover:text-primary transition-colors">
                  Work Showcase
                </Link>
              </li>
              <li>
                <Link href="#about" className="hover:text-primary transition-colors">
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold">Connect</h4>
            <div className="flex space-x-4">
              <a
                href="#"
                className="p-2 bg-sidebar-accent rounded-full text-sidebar-foreground hover:bg-primary hover:text-white transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="p-2 bg-sidebar-accent rounded-full text-sidebar-foreground hover:bg-primary hover:text-white transition-colors"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:contact@editingdesk.com"
                className="p-2 bg-sidebar-accent rounded-full text-sidebar-foreground hover:bg-primary hover:text-white transition-colors"
              >
                <Mail size={20} />
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              Doha, Qatar (Remote)
            </p>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-sidebar-border text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Editing Desk. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
