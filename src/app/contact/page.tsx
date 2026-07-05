"use client";

import React, { useState } from "react";
import { Section } from "@astryxdesign/core/Section";
import { VStack, HStack } from "@astryxdesign/core/Stack";
import { Button } from "@astryxdesign/core/Button";
import { TextInput } from "@astryxdesign/core/TextInput";
import { TextArea } from "@astryxdesign/core/TextArea";
import { useToast } from "@astryxdesign/core/Toast";
import { Phone, Mail, MapPin, Send } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const showToast = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      showToast({
        body: "Please fill in all required fields.",
        type: "error"
      });
      return;
    }

    setIsSubmitting(true);
    // Simulate API request
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    showToast({
      body: "Thank you! Your message has been sent successfully. We will get back to you shortly.",
      type: "info"
    });
    
    setName("");
    setEmail("");
    setSubject("");
    setMessage("");
    setIsSubmitting(false);
  };

  return (
    <VStack gap={0} width="100%">
      
      {/* Contact Header */}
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
              CONTACT<br />
              VISOLINK
            </h1>
            <p className="text-body-lg text-muted" style={{
              lineHeight: "1.7",
              fontWeight: "300"
            }}>
              Partner with Visolink to streamline your supply chain and unlock e-commerce growth. Get in touch with our team of logistics experts today.
            </p>
            
            <div className="m-stripe" style={{ width: "96px", height: "4px", borderRadius: "2px" }}></div>
          </VStack>
        </div>
      </Section>

      {/* Contact Details & Form */}
      <Section
        padding={8}
        style={{
          backgroundColor: "#000000",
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
            gap: "64px"
          }} className="lg:grid-cols-12">
            
            {/* Contact Information Column */}
            <div className="lg:col-span-5">
              <VStack gap={6}>
                <div>
                  <h3 className="text-title-lg" style={{ color: "#ffffff", marginBottom: "16px" }}>
                    Get In Touch
                  </h3>
                  <p className="text-body-md text-muted" style={{ fontWeight: "300" }}>
                    Have questions about our 3PL, warehousing, or Amazon strategy services? Fill out the form or reach out directly.
                  </p>
                </div>

                <VStack gap={4} style={{ marginTop: "24px" }}>
                  <HStack gap={4} vAlign="start">
                    <Phone size={24} style={{ color: "var(--m-blue-light)", flexShrink: 0, marginTop: "2px" }} />
                    <VStack gap={1}>
                      <span className="text-label-uppercase" style={{ color: "#ffffff", fontSize: "0.7rem" }}>
                        Call Us
                      </span>
                      <a href="tel:9274789706" style={{ color: "inherit", textDecoration: "none" }} className="hover:text-[#0055FF] text-body-lg">
                        9274789706
                      </a>
                    </VStack>
                  </HStack>

                  <HStack gap={4} vAlign="start">
                    <Mail size={24} style={{ color: "var(--m-blue-light)", flexShrink: 0, marginTop: "2px" }} />
                    <VStack gap={1}>
                      <span className="text-label-uppercase" style={{ color: "#ffffff", fontSize: "0.7rem" }}>
                        Email Us
                      </span>
                      <a href="mailto:tushar@visolink.in" style={{ color: "inherit", textDecoration: "none" }} className="hover:text-[#0055FF] text-body-lg">
                        tushar@visolink.in
                      </a>
                    </VStack>
                  </HStack>

                  <HStack gap={4} vAlign="start">
                    <MapPin size={24} style={{ color: "var(--m-blue-light)", flexShrink: 0, marginTop: "2px" }} />
                    <VStack gap={1}>
                      <span className="text-label-uppercase" style={{ color: "#ffffff", fontSize: "0.7rem" }}>
                        Visit Office
                      </span>
                      <span className="text-body-md" style={{ lineHeight: "1.6" }}>
                        E-1011 - Ganesh Glory 11,<br />
                        Jagatpur, Off SG Highway,<br />
                        Ahmedabad 382470
                      </span>
                    </VStack>
                  </HStack>
                </VStack>
              </VStack>
            </div>

            {/* Form Column */}
            <div className="lg:col-span-7" style={{
              backgroundColor: "#0a0a0a",
              padding: "40px",
              borderRadius: "16px",
              border: "1px solid rgba(255, 255, 255, 0.05)"
            }}>
              <form onSubmit={handleSubmit}>
                <VStack gap={5}>
                  <TextInput
                    label="Name"
                    value={name}
                    onChange={(val) => setName(val)}
                    isRequired
                    placeholder="Enter your name"
                    style={{
                      backgroundColor: "#121212",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "8px",
                      color: "#ffffff"
                    }}
                  />

                  <TextInput
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(val) => setEmail(val)}
                    isRequired
                    placeholder="Enter your email address"
                    style={{
                      backgroundColor: "#121212",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "8px",
                      color: "#ffffff"
                    }}
                  />

                  <TextInput
                    label="Subject"
                    value={subject}
                    onChange={(val) => setSubject(val)}
                    isOptional
                    placeholder="How can we help you?"
                    style={{
                      backgroundColor: "#121212",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "8px",
                      color: "#ffffff"
                    }}
                  />

                  <TextArea
                    label="Message"
                    value={message}
                    onChange={(val) => setMessage(val)}
                    isRequired
                    placeholder="Provide details about your logistics requirements..."
                    style={{
                      backgroundColor: "#121212",
                      border: "1px solid rgba(255,255,255,0.08)",
                      borderRadius: "8px",
                      color: "#ffffff",
                      minHeight: "120px"
                    }}
                  />

                  <Button
                    label={isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                    type="submit"
                    variant="primary"
                    isLoading={isSubmitting}
                    icon={<Send size={16} />}
                    style={{
                      height: "48px",
                      borderRadius: "8px",
                      background: "var(--m-blue-light)",
                      color: "#ffffff",
                      fontWeight: "700",
                      width: "100%",
                      border: "none",
                      cursor: "pointer",
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center"
                    }}
                  />
                </VStack>
              </form>
            </div>

          </div>
        </div>
      </Section>

    </VStack>
  );
}
