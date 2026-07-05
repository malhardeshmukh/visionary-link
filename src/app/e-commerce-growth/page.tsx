"use client";

import React from "react";
import { Section } from "@astryxdesign/core/Section";
import { VStack, HStack } from "@astryxdesign/core/Stack";
import {
  Settings,
  CircleDollarSign,
  Megaphone,
  PlusCircle,
  TrendingUp,
  BarChart3,
  Lightbulb,
  ArrowUpRight,
  TrendingDown,
  ShieldCheck
} from "lucide-react";

export default function EcommerceGrowth() {
  const strategiesList = [
    {
      num: "01",
      title: "Amazon Marketplace Account Management & Optimization",
      desc: "We do complete setup, configuration, and ongoing optimization of seller accounts across Amazon and Flipkart. Our Service includes catalog management, product listing optimization, brand registry assistance, and compliance with marketplace policies to maximize visibility and conversion rates.",
      icon: Settings
    },
    {
      num: "02",
      title: "Strategic Pricing & Competitive Intelligence on Amazon",
      desc: "We craft data-driven pricing strategies with real-time competitor analysis, dynamic repricing algorithms, and market positioning frameworks. We continuous monitor competitor activities, promotional strategies, and price elasticity analysis to maintain competitive advantage while protecting margins.",
      icon: CircleDollarSign
    },
    {
      num: "03",
      title: "Advertising & Performance Marketing",
      desc: "We do end-to-end campaign management on Amazon and other Marketplaces. Our Expertise is in Sponsored Products and Sponsored Brands Campaign on Amazon. We also do Campaigns on Flipkart and other marketplaces. Our advertising solutions include keyword strategy, bid optimization, ACOS/ROAS management, campaign analytics, and cross-platform advertising launch ensuring maximum ROI.",
      icon: Megaphone
    },
    {
      num: "04",
      title: "Product Catalog Creation",
      desc: "We do Professional product listing creation with A+ content development, enhanced brand content (EBC), and high-quality image optimization. We ensure maximum discoverability through keyword research and marketplace algorithm alignment.",
      icon: PlusCircle
    },
    {
      num: "05",
      title: "Inventory & Distribution Management",
      desc: "We have expertise in comprehensive supply chain coordination including inventory forecasting, stock level optimization, multi-warehouse distribution strategies, FBA/FBF management, and demand planning. This Minimizes stockouts and excess inventory while ensuring optimal fulfillment performance.",
      icon: TrendingUp
    },
    {
      num: "06",
      title: "Analytics, Reporting & Growth Strategy",
      desc: "We help you with business intelligence that dive in sales trend analysis, customer behavior insights, and marketplace performance metrics. We offer Strategic consultation for category expansion, seasonal planning, and long-term growth roadmap development based on data-driven market opportunities.",
      icon: BarChart3
    }
  ];

  const whyPartnerList = [
    {
      num: "01",
      title: "Sharp Insights",
      desc: "We use data and analytics to create a winning product online.",
      icon: Lightbulb
    },
    {
      num: "02",
      title: "Sales Growth",
      desc: "We ensure higher sales volume and ARPU on online marketplaces using established strategies.",
      icon: ArrowUpRight
    },
    {
      num: "03",
      title: "Justified ROI",
      desc: "We make your Online and D2C Channel profitable.",
      icon: TrendingDown
    },
    {
      num: "04",
      title: "Trusted Service",
      desc: "We have expertise covering marketing, sales, distribution and pricing that will unlock growth for you.",
      icon: ShieldCheck
    }
  ];

  return (
    <VStack gap={0} width="100%">
      
      {/* Header/Hero Section */}
      <Section
        padding={0}
        style={{
          background: "linear-gradient(135deg, #121212 0%, #000000 100%)",
          paddingTop: "140px",
          paddingBottom: "80px",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)"
        }}
      >
        <div style={{
          maxWidth: "1152px",
          margin: "0 auto",
          padding: "0 24px"
        }}>
          <VStack gap={6} hAlign="start" maxWidth="900px">
            <h1 className="text-display-xl">
              E-COMMERCE<br />
              STRATEGIES
            </h1>
            <p className="text-title-lg text-m-blue-light" style={{ fontWeight: "600" }}>
              From Data to Decisions that delivers robust Sales on Amazon
            </p>
            <p className="text-body-lg text-muted" style={{
              lineHeight: "1.7",
              fontWeight: "300"
            }}>
              At Visolink, we offer solutions that cover the entire gamut of Online Marketplaces. We unlock Sales Opportunities on Amazon for your Business using credible data led insights and robust decisions. Connect with us to get superior advantage and win on Amazon.
            </p>
            
            <div className="m-stripe" style={{ width: "96px", height: "4px", borderRadius: "2px" }}></div>
          </VStack>
        </div>
      </Section>

      {/* Strategies Grid */}
      <Section
        padding={8}
        style={{
          backgroundColor: "#000000",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          paddingTop: "96px",
          paddingBottom: "96px"
        }}
      >
        <div style={{
          maxWidth: "1152px",
          margin: "0 auto",
          padding: "0 24px"
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "24px"
          }} className="md:grid-cols-2 lg:grid-cols-3">
            {strategiesList.map((strategy) => {
              const IconComponent = strategy.icon;
              return (
                <VStack
                  key={strategy.num}
                  gap={4}
                  className="hover-card"
                  style={{
                    backgroundColor: "#121212",
                    padding: "32px",
                    border: "1px solid rgba(255, 255, 255, 0.05)",
                    borderRadius: "12px",
                    cursor: "default"
                  }}
                >
                  <div style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "between",
                    width: "100%"
                  }}>
                    <IconComponent size={28} style={{ color: "var(--m-blue-light)" }} />
                    <span style={{ fontSize: "1.5rem", fontWeight: "700", opacity: "0.2" }}>
                      {strategy.num}
                    </span>
                  </div>
                  <h3 className="text-title-lg" style={{ color: "#ffffff", height: "auto" }}>
                    {strategy.title}
                  </h3>
                  <p className="text-body-md text-muted" style={{ fontWeight: "300", lineHeight: "1.6" }}>
                    {strategy.desc}
                  </p>
                </VStack>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Why Partner with Us */}
      <Section
        padding={8}
        style={{
          backgroundColor: "#0a0a0a",
          paddingTop: "96px",
          paddingBottom: "96px"
        }}
      >
        <div style={{
          maxWidth: "1152px",
          margin: "0 auto",
          padding: "0 24px"
        }}>
          <VStack gap={8}>
            <VStack gap={3} maxWidth="720px">
              <h2 className="text-display-lg">WHY PARTNER WITH US</h2>
              <div className="m-stripe" style={{ width: "96px", height: "4px", borderRadius: "2px" }}></div>
            </VStack>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "24px"
            }} className="sm:grid-cols-2 lg:grid-cols-4">
              {whyPartnerList.map((item) => {
                const IconComponent = item.icon;
                return (
                  <VStack
                    key={item.num}
                    gap={3}
                    className="hover-card"
                    style={{
                      backgroundColor: "#121212",
                      padding: "32px",
                      border: "1px solid rgba(255, 255, 255, 0.05)",
                      borderRadius: "12px",
                      cursor: "default"
                    }}
                  >
                    <HStack justify="between" vAlign="center" width="100%" style={{ marginBottom: "8px" }}>
                      <IconComponent size={24} style={{ color: "var(--m-blue-light)" }} />
                      <span style={{ fontSize: "1.25rem", fontWeight: "700", opacity: "0.2" }}>{item.num}</span>
                    </HStack>
                    <h4 className="text-title-md" style={{ color: "#ffffff" }}>{item.title}</h4>
                    <p className="text-body-sm text-muted" style={{ fontWeight: "300" }}>{item.desc}</p>
                  </VStack>
                );
              })}
            </div>
          </VStack>
        </div>
      </Section>

    </VStack>
  );
}
