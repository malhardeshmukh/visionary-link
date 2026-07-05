"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { TopNav, TopNavHeading, TopNavItem } from "@astryxdesign/core/TopNav";
import { HStack } from "@astryxdesign/core/Stack";
import { Button } from "@astryxdesign/core/Button";

// Custom SVG Logo for Visolink
const VisolinkLogo = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 32 32"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    style={{ marginRight: "12px" }}
  >
    <rect width="32" height="32" rx="16" fill="url(#logo-grad)" />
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
      <linearGradient id="logo-grad" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
        <stop stopColor="#0055FF" />
        <stop offset="1" stopColor="#FF3B30" />
      </linearGradient>
    </defs>
  </svg>
);

export default function Header() {
  const pathname = usePathname();

  const navItems = [
    { label: "HOME", href: "/" },
    { label: "ABOUT", href: "/about" },
    { label: "SERVICES", href: "/services" },
    { label: "E-COMMERCE GROWTH", href: "/e-commerce-growth" },
  ];

  return (
    <header style={{
      position: "fixed",
      top: "16px",
      left: "0",
      right: "0",
      zIndex: 50,
      display: "flex",
      justifyContent: "center",
      padding: "0 16px"
    }}>
      <TopNav
        label="Main site navigation"
        style={{
          width: "100%",
          maxWidth: "1152px",
          background: "rgba(10, 10, 10, 0.4)",
          backdropFilter: "blur(20px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "9999px",
          padding: "8px 24px",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.5)",
          display: "flex",
          alignItems: "center",
          justifyContent: "between"
        }}
        heading={
          <TopNavHeading
            as={Link}
            logo={<VisolinkLogo />}
            heading="VISOLINK"
            headingHref="/"
            style={{
              fontSize: "1.125rem",
              fontWeight: "700",
              letterSpacing: "0.15em",
              color: "#ffffff"
            }}
          />
        }
        startContent={
          <HStack gap={4} vAlign="center" className="nav-desktop-only">
            {navItems.map((item) => (
              <TopNavItem
                key={item.href}
                as={Link}
                href={item.href}
                label={item.label}
                isSelected={pathname === item.href}
                style={{
                  fontSize: "0.75rem",
                  fontWeight: "600",
                  letterSpacing: "0.1em",
                  color: pathname === item.href ? "#0055FF" : "rgba(255, 255, 255, 0.7)",
                  transition: "color 0.2s ease"
                }}
              />
            ))}
          </HStack>
        }
        endContent={
          <HStack gap={2} vAlign="center">
            <Link href="/contact" passHref style={{ textDecoration: "none" }}>
              <Button
                label="CONTACT US"
                variant="primary"
                style={{
                  borderRadius: "9999px",
                  padding: "8px 20px",
                  fontSize: "0.75rem",
                  fontWeight: "700",
                  background: "#0055FF",
                  color: "#ffffff",
                  border: "none",
                  cursor: "pointer"
                }}
              />
            </Link>
          </HStack>
        }
      />
    </header>
  );
}
