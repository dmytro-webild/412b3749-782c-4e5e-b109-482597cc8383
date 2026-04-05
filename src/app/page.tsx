"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FaqBase from '@/components/sections/faq/FaqBase';
import FeatureCardEight from '@/components/sections/feature/FeatureCardEight';
import FooterLogoEmphasis from '@/components/sections/footer/FooterLogoEmphasis';
import HeroBillboardTestimonial from '@/components/sections/hero/HeroBillboardTestimonial';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="mediumLargeSizeLargeTitles"
        background="grid"
        cardStyle="solid"
        primaryButtonStyle="radial-glow"
        secondaryButtonStyle="glass"
        headingFontWeight="medium"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#hero",
        },
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "Portfolio",
          id: "#portfolio",
        },
        {
          name: "Process",
          id: "#process",
        },
        {
          name: "Pricing",
          id: "#pricing",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="PIXIFY"
      button={{
        text: "Get Started",
        href: "#contact",
      }}
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardTestimonial
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      title="Designs That Define Your Brand"
      description="We turn ideas into powerful visual experiences through cutting-edge design and future-forward innovation."
      testimonials={[
        {
          name: "Sarah Chen",
          handle: "@sarahc",
          testimonial: "Pixify transformed our brand identity into something truly futuristic.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-abstract-cyber-particles-background-with-shallow-depth-field_1048-13249.jpg?_wi=1",
          imageAlt: "neon abstract background",
        },
        {
          name: "Marcus V",
          handle: "@marcusv",
          testimonial: "The best creative agency I have ever worked with. Truly professional.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/logo-design-with-splash-different-colors-generative-ai_169016-34135.jpg?_wi=1",
          imageAlt: "branding icon tech",
        },
        {
          name: "Elena R",
          handle: "@elenar",
          testimonial: "Absolutely stunning work, they hit the mark on every project.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mandala-geometric-symbol-digital-art-style_23-2151797027.jpg?_wi=1",
          imageAlt: "social media icon",
        },
        {
          name: "David K",
          handle: "@davidk",
          testimonial: "Their design process is smooth, efficient, and highly creative.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smartphones-sharing-information-with-their-applications_1134-87.jpg?_wi=1",
          imageAlt: "ui ux icon",
        },
        {
          name: "Alex W",
          handle: "@alexw",
          testimonial: "Highly recommended for any brand looking to stand out.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-open-laptop-fly-air-computer-mouse_107791-16560.jpg?_wi=1",
          imageAlt: "web development icon",
        },
      ]}
      buttons={[
        {
          text: "Get Started",
          href: "#contact",
        },
        {
          text: "View Portfolio",
          href: "#portfolio",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/3d-render-abstract-cyber-particles-background-with-shallow-depth-field_1048-13249.jpg?_wi=2"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/portrait-brutal-bearded-macho-male-dressed-suit-dark-grey-background_613910-1532.jpg",
          alt: "User 1",
        },
        {
          src: "http://img.b2bpic.net/free-photo/studio-portrait-serious-plump-male-eyeglasses-grey-background_613910-13831.jpg",
          alt: "User 2",
        },
        {
          src: "http://img.b2bpic.net/free-photo/close-up-smiley-man-library_23-2149204750.jpg",
          alt: "User 3",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-posing_23-2148880247.jpg",
          alt: "User 4",
        },
        {
          src: "http://img.b2bpic.net/free-photo/abstract-representation-blue-plastic-tableware-waste-young-woman_23-2148763387.jpg",
          alt: "User 5",
        },
      ]}
      marqueeItems={[
        {
          type: "text",
          text: "Brand Strategy",
        },
        {
          type: "text",
          text: "Interactive UI/UX",
        },
        {
          type: "text",
          text: "Full-Stack Web",
        },
        {
          type: "text",
          text: "Motion Graphics",
        },
        {
          type: "text",
          text: "Creative Consulting",
        },
      ]}
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardEight
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "Logo & Branding",
          description: "Crafting timeless brand identities that stand the test of time.",
          imageSrc: "http://img.b2bpic.net/free-photo/logo-design-with-splash-different-colors-generative-ai_169016-34135.jpg?_wi=2",
        },
        {
          title: "Social Media",
          description: "Engaging creatives that capture your audience's attention instantly.",
          imageSrc: "http://img.b2bpic.net/free-photo/mandala-geometric-symbol-digital-art-style_23-2151797027.jpg?_wi=2",
        },
        {
          title: "UI/UX Design",
          description: "Data-driven interface design focused on seamless user experiences.",
          imageSrc: "http://img.b2bpic.net/free-photo/smartphones-sharing-information-with-their-applications_1134-87.jpg?_wi=2",
        },
        {
          title: "Web Design",
          description: "Full-stack web development with a modern, high-performance edge.",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-open-laptop-fly-air-computer-mouse_107791-16560.jpg?_wi=2",
        },
      ]}
      title="Core Services"
      description="From branding to digital products, we provide end-to-end design solutions."
    />
  </div>

  <div id="pricing" data-section="pricing">
      <PricingCardEight
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      plans={[
        {
          id: "basic",
          badge: "Essential",
          price: "$499",
          subtitle: "Perfect for startups",
          features: [
            "Brand Identity",
            "2 Concepts",
            "Social Assets",
          ],
          buttons: [
            {
              text: "Select Basic",
            },
          ],
        },
        {
          id: "standard",
          badge: "Popular",
          price: "$999",
          subtitle: "For established brands",
          features: [
            "Full Brand Kit",
            "UI Design",
            "Marketing Suite",
          ],
          buttons: [
            {
              text: "Select Standard",
            },
          ],
        },
        {
          id: "premium",
          badge: "Enterprise",
          price: "$1,999",
          subtitle: "The ultimate solution",
          features: [
            "Everything Included",
            "Custom Web Development",
            "Priority 24/7",
          ],
          buttons: [
            {
              text: "Select Premium",
            },
          ],
        },
      ]}
      title="Transparent Pricing"
      description="Flexible plans designed to grow with your vision."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      title="Frequently Asked Questions"
      description="Everything you need to know about our design process."
      faqsAnimation="blur-reveal"
      faqs={[
        {
          id: "q1",
          title: "How long does a project take?",
          content: "Most branding projects take between 2-4 weeks depending on scope.",
        },
        {
          id: "q2",
          title: "Do you provide web hosting?",
          content: "We provide expert guidance on hosting, though we specialize in design and build.",
        },
        {
          id: "q3",
          title: "Can I request changes?",
          content: "Yes, all our packages include revision rounds.",
        },
        {
          id: "q4",
          title: "What tools do you use?",
          content: "We use modern tools like Figma, Webflow, and React.",
        },
        {
          id: "q5",
          title: "How do we get started?",
          content: "Simply fill out our contact form and we will reach out for a discovery call.",
        },
      ]}
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactSplit
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Let's Talk"
      title="Ready to launch your vision?"
      description="Get in touch with us for a free discovery call or inquiry regarding our design services."
      mediaAnimation="slide-up"
      imageSrc="http://img.b2bpic.net/free-photo/3d-render-abstract-cyber-particles-background-with-shallow-depth-field_1048-13249.jpg?_wi=3"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterLogoEmphasis
      columns={[
        {
          items: [
            {
              label: "About Us",
              href: "#",
            },
            {
              label: "Services",
              href: "#services",
            },
            {
              label: "Pricing",
              href: "#pricing",
            },
          ],
        },
        {
          items: [
            {
              label: "Portfolio",
              href: "#portfolio",
            },
            {
              label: "Contact",
              href: "#contact",
            },
            {
              label: "Support",
              href: "#",
            },
          ],
        },
        {
          items: [
            {
              label: "WhatsApp",
              href: "https://wa.me/919629487302",
            },
            {
              label: "+91 9629487302",
              href: "tel:+919629487302",
            },
            {
              label: "+91 8110074858",
              href: "tel:+918110074858",
            },
          ],
        },
      ]}
      logoText="PIXIFY"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
