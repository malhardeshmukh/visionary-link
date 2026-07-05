"use client";

import React from "react";
import Link from "next/link";
import { Section } from "@astryxdesign/core/Section";
import { VStack, HStack } from "@astryxdesign/core/Stack";
import { Button } from "@astryxdesign/core/Button";
import { ArrowRight, CheckCircle2, Warehouse, ShieldCheck, ArrowRightLeft, Cpu } from "lucide-react";

export default function Home() {
  return (
    <VStack gap={0} width="100%">
      
      {/* Hero Section */}
      <Section
        padding={0}
        minHeight="90vh"
        style={{
          display: "flex",
          alignItems: "center",
          background: "linear-gradient(135deg, #121212 0%, #000000 100%)",
          paddingTop: "140px",
          paddingBottom: "80px",
          position: "relative",
          overflow: "hidden"
        }}
      >
        <div style={{
          maxWidth: "1152px",
          margin: "0 auto",
          padding: "0 24px",
          width: "100%",
          zIndex: 10
        }}>
          <VStack gap={6} hAlign="start" maxWidth="800px">
            <h1 className="text-display-xl">
              WE EMPOWER YOU TO<br />
              <span style={{
                color: "var(--m-blue-light)",
                background: "linear-gradient(90deg, #0055FF 0%, #00AAFF 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent"
              }}>
                LIVE YOUR VISION.
              </span>
            </h1>

            <VStack gap={3} width="100%">
              <p className="text-title-md text-muted" style={{ fontWeight: 400 }}>While you:</p>
              
              <VStack gap={3}>
                <HStack gap={3} vAlign="center">
                  <span style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    border: "1px solid rgba(0, 85, 255, 0.3)",
                    backgroundColor: "rgba(0, 85, 255, 0.1)",
                    color: "var(--m-blue-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    fontWeight: "600",
                    flexShrink: 0
                  }}>
                    1
                  </span>
                  <span style={{ fontSize: "1.05rem", fontWeight: "300", color: "rgba(255,255,255,0.9)" }}>
                    Strengthen your supplier base.
                  </span>
                </HStack>

                <HStack gap={3} vAlign="center">
                  <span style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    border: "1px solid rgba(0, 85, 255, 0.3)",
                    backgroundColor: "rgba(0, 85, 255, 0.1)",
                    color: "var(--m-blue-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    fontWeight: "600",
                    flexShrink: 0
                  }}>
                    2
                  </span>
                  <span style={{ fontSize: "1.05rem", fontWeight: "300", color: "rgba(255,255,255,0.9)" }}>
                    Bridge your cash flow requirements.
                  </span>
                </HStack>

                <HStack gap={3} vAlign="center">
                  <span style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    border: "1px solid rgba(0, 85, 255, 0.3)",
                    backgroundColor: "rgba(0, 85, 255, 0.1)",
                    color: "var(--m-blue-light)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "0.75rem",
                    fontWeight: "600",
                    flexShrink: 0
                  }}>
                    3
                  </span>
                  <span style={{ fontSize: "1.05rem", fontWeight: "300", color: "rgba(255,255,255,0.9)" }}>
                    Manage Resources.
                  </span>
                </HStack>
              </VStack>
            </VStack>

            <p className="text-body-lg text-muted" style={{ fontWeight: "300", lineHeight: "1.7" }}>
              ...& do tons of activities, we will take care of a critical component – Logistics.
              <br />
              <strong style={{ color: "#ffffff", fontWeight: "600", display: "block", marginTop: "12px" }}>
                In short – Do what you are best at and leave the nitty-gritty of logistics to us.
              </strong>
            </p>

            <Link href="/contact" passHref style={{ textDecoration: "none" }}>
              <Button
                label="GET STARTED"
                variant="primary"
                style={{
                  height: "48px",
                  padding: "0 32px",
                  borderRadius: "8px",
                  background: "var(--m-blue-light)",
                  color: "#ffffff",
                  fontSize: "0.9rem",
                  fontWeight: "600",
                  border: "none",
                  cursor: "pointer",
                  boxShadow: "0 10px 20px rgba(0, 85, 255, 0.2)"
                }}
              />
            </Link>
          </VStack>
        </div>

        {/* Dynamic Background Effect */}
        <div style={{
          position: "absolute",
          top: "20%",
          right: "-10%",
          width: "500px",
          height: "500px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(0, 85, 255, 0.1) 0%, transparent 70%)",
          filter: "blur(60px)",
          pointerEvents: "none"
        }}></div>
      </Section>

      {/* About Us Summary Section */}
      <Section
        padding={8}
        style={{
          backgroundColor: "#0a0a0a",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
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
            gap: "48px"
          }} className="md:grid-cols-2">
            
            <VStack gap={4} hAlign="start">
              <HStack gap={3} vAlign="center">
                <div style={{ width: "32px", height: "2px", backgroundColor: "var(--m-blue-light)" }}></div>
                <span className="text-label-uppercase" style={{ color: "var(--m-blue-light)" }}>
                  ABOUT US
                </span>
              </HStack>
              
              <h2 className="text-display-lg">
                YOUR SUCCESS,<br />
                DELIVERED.
              </h2>
              
              <div className="m-stripe" style={{ width: "96px", height: "4px", borderRadius: "2px" }}></div>
            </VStack>

            <VStack gap={5} hAlign="start" justify="center">
              <p className="text-title-md text-muted" style={{ lineHeight: "1.7", fontWeight: "300" }}>
                We are a team of passionate people whose goal is to improve everyone's life one shipment at a time. We are strongly focused on service excellence and agility.
              </p>
              
              <p className="text-body-md text-muted" style={{ lineHeight: "1.7", fontWeight: "300" }}>
                We serve companies of every scale and help them fulfil their vision. Contact us for your logistics, warehousing, fulfilment and supply chain requirements.
              </p>
              
              <Link href="/about" style={{
                color: "var(--m-blue-light)",
                textDecoration: "none",
                fontWeight: "600",
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                transition: "gap 0.2s"
              }} className="group">
                LEARN MORE <ArrowRight size={16} />
              </Link>
            </VStack>

          </div>
        </div>
      </Section>

      {/* Engineered For Scale Section */}
      <Section
        padding={8}
        style={{
          backgroundColor: "#000000",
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
              <h2 className="text-display-lg">ENGINEERED FOR SCALE.</h2>
              <p className="text-title-md text-muted" style={{ fontWeight: "300", lineHeight: "1.6" }}>
                Our infrastructure is built on precision and reliability. We provide the operational foundation that allows modern businesses to scale without friction.
              </p>
            </VStack>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "24px"
            }} className="md:grid-cols-2 lg:grid-cols-4">
              
              <VStack gap={4} className="hover-card" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "12px",
                cursor: "default"
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "between",
                  width: "100%"
                }}>
                  <Warehouse size={32} style={{ color: "var(--m-blue-light)" }} />
                  <span style={{ fontSize: "1.75rem", fontWeight: "700", opacity: "0.2" }}>01</span>
                </div>
                <h3 className="text-title-lg" style={{ color: "#ffffff" }}>ADVANCED 3PL</h3>
                <p className="text-body-md text-muted" style={{ fontWeight: "300" }}>
                  End-to-end third-party logistics providing seamless warehousing, inventory management, and order fulfillment.
                </p>
              </VStack>

              <VStack gap={4} className="hover-card" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "12px",
                cursor: "default"
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "between",
                  width: "100%"
                }}>
                  <ShieldCheck size={32} style={{ color: "var(--m-blue-light)" }} />
                  <span style={{ fontSize: "1.75rem", fontWeight: "700", opacity: "0.2" }}>02</span>
                </div>
                <h3 className="text-title-lg" style={{ color: "#ffffff" }}>PRECISION FREIGHT</h3>
                <p className="text-body-md text-muted" style={{ fontWeight: "300" }}>
                  High-speed, optimized freight forwarding across global networks ensuring absolute delivery predictability.
                </p>
              </VStack>

              <VStack gap={4} className="hover-card" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "12px",
                cursor: "default"
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "between",
                  width: "100%"
                }}>
                  <ArrowRightLeft size={32} style={{ color: "var(--m-blue-light)" }} />
                  <span style={{ fontSize: "1.75rem", fontWeight: "700", opacity: "0.2" }}>03</span>
                </div>
                <h3 className="text-title-lg" style={{ color: "#ffffff" }}>E-COMMERCE OPS</h3>
                <p className="text-body-md text-muted" style={{ fontWeight: "300" }}>
                  Scalable operational frameworks designed specifically for high-volume, global e-commerce brands.
                </p>
              </VStack>

              <VStack gap={4} className="hover-card" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255,255,255,0.05)",
                borderRadius: "12px",
                cursor: "default"
              }}>
                <div style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "between",
                  width: "100%"
                }}>
                  <Cpu size={32} style={{ color: "var(--m-blue-light)" }} />
                  <span style={{ fontSize: "1.75rem", fontWeight: "700", opacity: "0.2" }}>04</span>
                </div>
                <h3 className="text-title-lg" style={{ color: "#ffffff" }}>SUPPLY CHAIN</h3>
                <p className="text-body-md text-muted" style={{ fontWeight: "300" }}>
                  Data-driven architectural design for next-generation supply chains, focusing on efficiency and cost reduction.
                </p>
              </VStack>

            </div>
          </VStack>
        </div>
      </Section>

      {/* How It Works Section */}
      <Section
        padding={8}
        style={{
          backgroundColor: "#0a0a0a",
          borderTop: "1px solid rgba(255, 255, 255, 0.08)",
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
            <VStack gap={3} hAlign="center" style={{ textAlign: "center" }}>
              <h2 className="text-display-lg">HOW IT WORKS</h2>
              <div className="m-stripe" style={{ width: "96px", height: "4px", borderRadius: "2px" }}></div>
            </VStack>

            <div style={{
              display: "grid",
              gridTemplateColumns: "1fr",
              gap: "24px"
            }} className="sm:grid-cols-2 lg:grid-cols-4">
              
              <VStack gap={5} hAlign="center" className="hover-card-teal" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "16px",
                textAlign: "center"
              }}>
                <div style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  backgroundColor: "#1a1a1a",
                  color: "var(--m-blue-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.25rem",
                  fontWeight: "700",
                  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.5)"
                }}>
                  1
                </div>
                <h3 className="text-title-sm" style={{ color: "#ffffff", lineHeight: "1.5" }}>
                  You send your inventory to our warehouse.
                </h3>
              </VStack>

              <VStack gap={5} hAlign="center" className="hover-card-teal" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "16px",
                textAlign: "center"
              }}>
                <div style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  backgroundColor: "#1a1a1a",
                  color: "var(--m-blue-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.25rem",
                  fontWeight: "700",
                  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.5)"
                }}>
                  2
                </div>
                <h3 className="text-title-sm" style={{ color: "#ffffff", lineHeight: "1.5" }}>
                  Orders come in from your store.
                </h3>
              </VStack>

              <VStack gap={5} hAlign="center" className="hover-card-teal" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "16px",
                textAlign: "center"
              }}>
                <div style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  backgroundColor: "#1a1a1a",
                  color: "var(--m-blue-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.25rem",
                  fontWeight: "700",
                  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.5)"
                }}>
                  3
                </div>
                <h3 className="text-title-sm" style={{ color: "#ffffff", lineHeight: "1.5" }}>
                  We pack and ship on your behalf.
                </h3>
              </VStack>

              <VStack gap={5} hAlign="center" className="hover-card-teal" style={{
                backgroundColor: "#121212",
                padding: "32px",
                border: "1px solid rgba(255, 255, 255, 0.08)",
                borderRadius: "16px",
                textAlign: "center"
              }}>
                <div style={{
                  width: "64px",
                  height: "64px",
                  borderRadius: "50%",
                  backgroundColor: "#1a1a1a",
                  color: "var(--m-blue-light)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.25rem",
                  fontWeight: "700",
                  boxShadow: "inset 0 2px 4px rgba(0,0,0,0.5)"
                }}>
                  4
                </div>
                <h3 className="text-title-sm" style={{ color: "#ffffff", lineHeight: "1.5" }}>
                  Your customer receives the product – fast and happy.
                </h3>
              </VStack>

            </div>
          </VStack>
        </div>
      </Section>

    </VStack>
  );
}
