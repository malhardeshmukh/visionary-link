"use client";

import React from "react";
import { Section } from "@astryxdesign/core/Section";
import { VStack, HStack } from "@astryxdesign/core/Stack";
import { Compass, Eye, ShieldCheck, Users } from "lucide-react";

export default function About() {
  return (
    <VStack gap={0} width="100%">
      
      {/* About Header/Hero */}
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
              ABOUT<br />
              VISOLINK
            </h1>
            
            <p className="text-body-lg text-muted" style={{
              fontSize: "1.25rem",
              lineHeight: "1.7",
              fontWeight: "300"
            }}>
              Visolink transforms traditional logistics paradigms by delivering strategic supply chain solutions that accelerate business growth and operational efficiency. Through our comprehensive global infrastructure, cutting-edge technology platform, and client-centric service model, Visolink enables organizations to achieve measurable improvements in delivery performance, cost optimization, and supply chain agility.
            </p>
            
            <div className="m-stripe" style={{ width: "96px", height: "4px", borderRadius: "2px" }}></div>
          </VStack>
        </div>
      </Section>

      {/* Pillars Section */}
      <Section
        padding={8}
        style={{
          backgroundColor: "#000000",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          paddingTop: "80px",
          paddingBottom: "80px"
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
            gap: "32px"
          }} className="lg:grid-cols-3">
            
            {/* Who We Are */}
            <VStack gap={4} style={{
              backgroundColor: "#0a0a0a",
              padding: "40px",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              borderRadius: "12px"
            }} className="lg:col-span-1">
              <HStack gap={3} vAlign="center">
                <Users size={24} style={{ color: "var(--m-blue-light)" }} />
                <span className="text-label-uppercase" style={{ color: "var(--m-blue-light)" }}>01</span>
              </HStack>
              <h3 className="text-title-lg" style={{ color: "#ffffff" }}>WHO WE ARE</h3>
              <p className="text-body-md text-muted" style={{ fontWeight: "300", lineHeight: "1.7" }}>
                Visionary Link is led by Tushar Deshmukh, a veteran in the Logistics industry. He has 35+ years of experience across various departments like Supply Chain, Logistics, Sales, and Marketing across diverse industries like Retail, FMCG, Consumer Durables, Industrial Products. He has helped several companies to streamline their processes and implemented IT projects to drive efficiencies.
              </p>
            </VStack>

            {/* Our Mission */}
            <VStack gap={4} style={{
              backgroundColor: "#0a0a0a",
              padding: "40px",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              borderRadius: "12px"
            }}>
              <HStack gap={3} vAlign="center">
                <Compass size={24} style={{ color: "var(--m-blue-light)" }} />
                <span className="text-label-uppercase" style={{ color: "var(--m-blue-light)" }}>02</span>
              </HStack>
              <h3 className="text-title-lg" style={{ color: "#ffffff" }}>OUR MISSION</h3>
              <p className="text-body-md text-muted" style={{ fontWeight: "300", lineHeight: "1.7" }}>
                To simplify global logistics and deliver value-driven solutions that help our clients operate more efficiently, scale smarter, and serve their customers better.
              </p>
            </VStack>

            {/* Our Vision */}
            <VStack gap={4} style={{
              backgroundColor: "#0a0a0a",
              padding: "40px",
              border: "1px solid rgba(255, 255, 255, 0.05)",
              borderRadius: "12px"
            }}>
              <HStack gap={3} vAlign="center">
                <Eye size={24} style={{ color: "var(--m-blue-light)" }} />
                <span className="text-label-uppercase" style={{ color: "var(--m-blue-light)" }}>03</span>
              </HStack>
              <h3 className="text-title-lg" style={{ color: "#ffffff" }}>OUR VISION</h3>
              <p className="text-body-md text-muted" style={{ fontWeight: "300", lineHeight: "1.7" }}>
                To become the most trusted logistics and supply chain partner in the markets we serve, driven by innovation, integrity, and excellence.
              </p>
            </VStack>

          </div>
        </div>
      </Section>

      {/* What Sets Us Apart */}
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
              <h2 className="text-display-lg">WHAT SETS US APART</h2>
              <div className="m-stripe" style={{ width: "96px", height: "4px", borderRadius: "2px" }}></div>
            </VStack>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "24px"
            }} className="sm:grid-cols-2 lg:grid-cols-4">
              
              <VStack gap={3} className="hover-card" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "12px",
                cursor: "default"
              }}>
                <span style={{ fontSize: "1.25rem", fontWeight: "700", color: "var(--m-blue-light)" }}>01</span>
                <h4 className="text-title-md" style={{ color: "#ffffff" }}>National Reach</h4>
                <p className="text-body-sm text-muted" style={{ fontWeight: "300" }}>
                  National Reach with localized support
                </p>
              </VStack>

              <VStack gap={3} className="hover-card" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "12px",
                cursor: "default"
              }}>
                <span style={{ fontSize: "1.25rem", fontWeight: "700", color: "var(--m-blue-light)" }}>02</span>
                <h4 className="text-title-md" style={{ color: "#ffffff" }}>Tech-Driven</h4>
                <p className="text-body-sm text-muted" style={{ fontWeight: "300" }}>
                  Technology-Driven Operations for real-time visibility
                </p>
              </VStack>

              <VStack gap={3} className="hover-card" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "12px",
                cursor: "default"
              }}>
                <span style={{ fontSize: "1.25rem", fontWeight: "700", color: "var(--m-blue-light)" }}>03</span>
                <h4 className="text-title-md" style={{ color: "#ffffff" }}>Integrated Services</h4>
                <p className="text-body-sm text-muted" style={{ fontWeight: "300" }}>
                  Integrated Services across the entire supply chain
                </p>
              </VStack>

              <VStack gap={3} className="hover-card" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "12px",
                cursor: "default"
              }}>
                <span style={{ fontSize: "1.25rem", fontWeight: "700", color: "var(--m-blue-light)" }}>04</span>
                <h4 className="text-title-md" style={{ color: "#ffffff" }}>Custom Solutions</h4>
                <p className="text-body-sm text-muted" style={{ fontWeight: "300" }}>
                  Custom Solutions tailored to your business needs
                </p>
              </VStack>

            </div>
          </VStack>
        </div>
      </Section>

    </VStack>
  );
}
