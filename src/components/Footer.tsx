import React from "react";
import Link from "next/link";
import { HStack, VStack } from "@astryxdesign/core/Stack";
import { Phone, Mail, MapPin } from "lucide-react";

interface IconProps extends React.SVGProps<SVGSVGElement> {
  size?: number | string;
}

// Custom LinkedIn SVG Icon component
const Linkedin = ({ size = 24, ...props }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Custom SVG Logo for Visolink
const VisolinkLogo = () => (
  <svg
    width="40"
    height="40"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ marginRight: "12px" }}
  >
    <rect width="32" height="32" rx="16" fill="url(#footer-logo-grad)" />
    <path
      d="M10 22L16 10L22 22"
      stroke="#ffffff"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M13 16H19"
      stroke="#ffffff"
      strokeWidth="2.5"
      strokeLinecap="round"
    />
    <defs>
      <linearGradient id="footer-logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0055FF" />
        <stop offset="1" stopColor="#FF3B30" />
      </linearGradient>
    </defs>
  </svg>
);

export default function Footer() {
  return (
    <footer style={{
      backgroundColor: "#000000",
      borderTop: "1px solid rgba(255, 255, 255, 0.08)",
      paddingTop: "64px",
      paddingBottom: "32px",
      color: "rgba(255, 255, 255, 0.7)"
    }}>
      <div style={{
        maxWidth: "1152px",
        margin: "0 auto",
        padding: "0 24px"
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: "48px",
          marginBottom: "64px"
        }} className="md:grid-cols-12">
          
          {/* Brand Column */}
          <div className="md:col-span-5 lg:col-span-4">
            <div style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "24px"
            }}>
              <VisolinkLogo />
              <span style={{
                fontSize: "1.25rem",
                fontWeight: "700",
                letterSpacing: "0.15em",
                color: "#ffffff"
              }}>
                VISOLINK
              </span>
            </div>
            
            <p className="text-body-md text-muted" style={{
              maxWidth: "320px",
              marginBottom: "32px",
              lineHeight: "1.6"
            }}>
              Architecting high-performance supply chains and e-commerce infrastructures for visionary brands.
            </p>
            
            <a
              href="https://www.linkedin.com/company/visolink"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                backgroundColor: "#121212",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                color: "rgba(255, 255, 255, 0.7)",
                transition: "all 0.2s ease"
              }}
              className="hover:text-[#0A66C2] hover:bg-[#0A66C2]/10 hover:border-[#0A66C2]"
            >
              <Linkedin size={20} />
            </a>
          </div>

          {/* Contact & Office Columns */}
          <div className="md:col-span-7 lg:col-span-8 sm:grid-cols-2" style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "32px"
          }}>
            
            {/* Contact Column */}
            <div>
              <h4 className="text-label-uppercase" style={{
                color: "#ffffff",
                marginBottom: "24px"
              }}>
                Contact
              </h4>
              
              <ul style={{
                listStyle: "none",
                padding: 0,
                margin: 0,
                display: "flex",
                flexDirection: "column",
                gap: "16px"
              }} className="text-body-md">
                <li style={{ display: "flex", alignItems: "start" }}>
                  <span className="text-muted" style={{ fontWeight: "700", marginRight: "12px", width: "80px" }}>
                    Director:
                  </span>
                  <span style={{ color: "#ffffff" }}>Tushar Deshmukh</span>
                </li>
                
                <li style={{ display: "flex", alignItems: "center" }}>
                  <Phone size={18} style={{ marginRight: "12px", color: "rgba(255, 255, 255, 0.4)" }} />
                  <a href="tel:9274789706" className="hover:text-[#0055FF]" style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s" }}>
                    9274789706
                  </a>
                </li>
                
                <li style={{ display: "flex", alignItems: "center" }}>
                  <Mail size={18} style={{ marginRight: "12px", color: "rgba(255, 255, 255, 0.4)" }} />
                  <a href="mailto:tushar@visolink.in" className="hover:text-[#0055FF]" style={{ color: "inherit", textDecoration: "none", transition: "color 0.2s" }}>
                    tushar@visolink.in
                  </a>
                </li>
              </ul>
            </div>

            {/* Office Column */}
            <div>
              <h4 className="text-label-uppercase" style={{
                color: "#ffffff",
                marginBottom: "24px"
              }}>
                Registered Office
              </h4>
              
              <div style={{ display: "flex", alignItems: "start" }} className="text-body-md">
                <MapPin size={18} style={{ marginRight: "12px", marginTop: "4px", color: "rgba(255, 255, 255, 0.4)", flexShrink: 0 }} />
                <span style={{ lineHeight: "1.6" }}>
                  E-1011 - Ganesh Glory 11,<br />
                  Jagatpur, Off SG Highway,<br />
                  Ahmedabad 382470
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div style={{
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
          paddingTop: "32px",
          display: "flex",
          flexDirection: "column",
          gap: "16px",
          alignItems: "center"
        }} className="md:flex-row md:justify-between">
          
          <div style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "16px"
          }} className="md:flex-row">
            <p className="text-body-sm text-muted">
              © 2026 Visionary Link Private Limited. All rights reserved.
            </p>
            
            <div style={{
              display: "flex",
              alignItems: "center",
              gap: "16px"
            }} className="text-body-sm text-muted">
              <span className="hidden md:inline">|</span>
              <Link href="/privacy-policy" className="hover:text-[#0055FF]" style={{ color: "inherit", textDecoration: "none" }}>
                Privacy Policy
              </Link>
              <span>|</span>
              <Link href="/sitemap.xml" className="hover:text-[#0055FF]" style={{ color: "inherit", textDecoration: "none" }}>
                Sitemap
              </Link>
              <span>|</span>
              <Link href="/products-in-pipeline" className="hover:text-[#0055FF]" style={{
                color: "inherit",
                textDecoration: "none",
                display: "inline-flex",
                alignItems: "center",
                gap: "6px"
              }}>
                Products In Pipeline
                <span style={{
                  fontSize: "8px",
                  fontFamily: "monospace",
                  letterSpacing: "0.05em",
                  color: "#0055FF",
                  border: "1px solid rgba(0, 85, 255, 0.3)",
                  backgroundColor: "rgba(0, 85, 255, 0.1)",
                  padding: "1px 4px",
                  borderRadius: "3px"
                }}>
                  BETA
                </span>
              </Link>
            </div>
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            <div style={{ width: "32px", height: "4px", backgroundColor: "var(--m-blue-light)" }}></div>
            <div style={{ width: "32px", height: "4px", backgroundColor: "var(--m-blue-dark)" }}></div>
            <div style={{ width: "32px", height: "4px", backgroundColor: "var(--m-red)" }}></div>
          </div>
        </div>

      </div>
    </footer>
  );
}
