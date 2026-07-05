"use client";

import React from "react";
import { Section } from "@astryxdesign/core/Section";
import { VStack, HStack } from "@astryxdesign/core/Stack";
import {
  PackageCheck,
  Layers,
  BarChart3,
  Warehouse,
  Sparkles,
  RefreshCw,
  Tag,
  Truck,
  TrendingUp,
  Boxes,
  DollarSign
} from "lucide-react";

export default function Services() {
  const servicesList = [
    {
      num: "01",
      title: "Pick, Pack & Ship Solutions",
      desc: "Transform your order processing with our technology-driven fulfillment operations that deliver precision and speed at scale.",
      icon: PackageCheck
    },
    {
      num: "02",
      title: "Omnichannel Fulfillment",
      desc: "Addresses the complexity of managing multiple sales channels simultaneously, which is increasingly vital as Indian businesses expand across marketplaces, direct sales, and B2B channels.",
      icon: Layers
    },
    {
      num: "03",
      title: "Intelligent Inventory Management",
      desc: "Tackles the working capital challenges that many Indian businesses face, offering technology-driven solutions that optimize cash flow while preventing stockouts.",
      icon: BarChart3
    },
    {
      num: "04",
      title: "Scalable Warehousing",
      desc: "Provides the flexibility that growing businesses need without the massive capital investment typically required for warehouse infrastructure.",
      icon: Warehouse
    },
    {
      num: "05",
      title: "Value-Added Services",
      desc: "Transforms basic fulfillment into brand-building opportunities, crucial for businesses competing in India’s price-sensitive markets.",
      icon: Sparkles
    },
    {
      num: "06",
      title: "Returns Processing",
      desc: "Addresses one of the biggest operational challenges in e-commerce, turning it into a customer satisfaction driver.",
      icon: RefreshCw
    },
    {
      num: "07",
      title: "Labeling & Barcoding Service",
      desc: "Ensure seamless supply chain integration with our comprehensive labeling and barcoding solutions.",
      icon: Tag
    }
  ];

  const whyChooseList = [
    {
      num: "01",
      title: "Courier Aggregation",
      desc: "Can offer competitive rates as we deal in bulk with courier partners.",
      icon: Truck
    },
    {
      num: "02",
      title: "Accurate picking and packing",
      desc: "Ensures less RTO's and smiling and satisfied customer.",
      icon: PackageCheck
    },
    {
      num: "03",
      title: "Dedicated e-commerce fulfilment center",
      desc: "No need to prioritize B2C shipments over B2B.",
      icon: Boxes
    },
    {
      num: "04",
      title: "Pay as you use",
      desc: "No more Fixed Cost hassles. Simple and transparent cost structure.",
      icon: DollarSign
    }
  ];

  return (
    <VStack gap={0} width="100%">
      
      {/* Services Header */}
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
              INTEGRATED LOGISTICS<br />
              SOLUTIONS
            </h1>
            <p className="text-title-lg text-m-blue-light" style={{ fontWeight: "600" }}>
              From Storage to Delivery — We've Got It Covered
            </p>
            <p className="text-body-lg text-muted" style={{
              lineHeight: "1.7",
              fontWeight: "300"
            }}>
              At Visolink, we offer integrated logistics solutions that cover the full supply chain — from scalable warehousing and real-time inventory management to fast, accurate fulfillment and last-mile delivery. Each service is designed to help your business grow efficiently while we handle the operational complexity behind the scenes.
            </p>
            
            <div className="m-stripe" style={{ width: "96px", height: "4px", borderRadius: "2px" }}></div>
          </VStack>
        </div>
      </Section>

      {/* Services Grid */}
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
            {servicesList.map((svc) => {
              const IconComponent = svc.icon;
              return (
                <VStack
                  key={svc.num}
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
                      {svc.num}
                    </span>
                  </div>
                  <h3 className="text-title-lg" style={{ color: "#ffffff" }}>
                    {svc.title}
                  </h3>
                  <p className="text-body-md text-muted" style={{ fontWeight: "300", lineHeight: "1.6" }}>
                    {svc.desc}
                  </p>
                </VStack>
              );
            })}
          </div>
        </div>
      </Section>

      {/* Why Choose Us */}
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
              <h2 className="text-display-lg">WHY CHOOSE VISOLINK</h2>
              <div className="m-stripe" style={{ width: "96px", height: "4px", borderRadius: "2px" }}></div>
            </VStack>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "24px"
            }} className="sm:grid-cols-2">
              {whyChooseList.map((item) => {
                const IconComponent = item.icon;
                return (
                  <HStack
                    key={item.num}
                    gap={4}
                    style={{
                      borderLeft: "2px solid rgba(255, 255, 255, 0.08)",
                      padding: "24px",
                      backgroundColor: "#121212",
                      borderRadius: "0 12px 12px 0",
                      transition: "border-color 0.2s ease"
                    }}
                    className="hover-card"
                  >
                    <IconComponent size={28} style={{ color: "var(--m-blue-light)", marginTop: "2px", flexShrink: 0 }} />
                    <VStack gap={2}>
                      <h4 className="text-title-md" style={{ color: "#ffffff" }}>
                        {item.title}
                      </h4>
                      <p className="text-body-sm text-muted" style={{ fontWeight: "300" }}>
                        {item.desc}
                      </p>
                    </VStack>
                  </HStack>
                );
              })}
            </div>
          </VStack>
        </div>
      </Section>

    </VStack>
  );
}
