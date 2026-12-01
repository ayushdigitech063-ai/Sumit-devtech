import { Schema, model } from "mongoose";

const caseStudyStatSchema = new Schema(
  {
    label: { type: String, required: true, trim: true },
    value: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const caseStudySchema = new Schema(
  {
    id: { type: String, required: true, trim: true },
    stepNumber: { type: String, default: "01", trim: true },
    tag: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    previewType: { type: String, enum: ["mobile", "card", "health"], default: "mobile" },
    stats: { type: [caseStudyStatSchema], default: [] },
    url: { type: String, default: "/project", trim: true },
  },
  { _id: false }
);

const sectionHeadingSchema = new Schema(
  {
    label: { type: String, default: "", trim: true },
    title: { type: String, default: "", trim: true },
    highlight: { type: String, default: "", trim: true },
    description: { type: String, default: "", trim: true },
    buttonText: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const homeSectionsConfigSchema = new Schema(
  {
    servicesSection: {
      type: sectionHeadingSchema,
      default: {
        label: "Our Services",
        title: "Smart IT Solutions That Power Your",
        highlight: "Digital Success.",
        description:
          "We started Sumit DevTech with one goal - to help businesses in Jaipur and across India get online properly, not just cheaply.",
      },
    },
    realBusinesses: {
      label: { type: String, default: "PROVEN IMPACT", trim: true },
      title: { type: String, default: "Real businesses.", trim: true },
      highlight: { type: String, default: "Measurable results.", trim: true },
      description: {
        type: String,
        default:
          "From ambitious startups to global enterprises, we build scalable software solutions that solve real-world problems.",
        trim: true,
      },
      caseStudies: {
        type: [caseStudySchema],
        default: [
          {
            id: "fintech",
            stepNumber: "01",
            tag: "FINTECH",
            title: "Building the future of digital banking",
            description: "A secure, scalable and intuitive platform used by 1M+ customers across India.",
            previewType: "mobile",
            stats: [
              { label: "User Growth", value: "3x" },
              { label: "Faster Transactions", value: "40%" },
              { label: "Platform Uptime", value: "99.9%" },
            ],
            url: "/project",
          },
          {
            id: "healthcare",
            stepNumber: "02",
            tag: "HEALTHCARE",
            title: "Smarter care for healthier tomorrows",
            description:
              "A HIPAA-compliant patient portal with automated workflows and real-time care coordination.",
            previewType: "health",
            stats: [
              { label: "Faster Onboarding", value: "60%" },
              { label: "Operational Efficiency", value: "2x" },
              { label: "User Satisfaction", value: "4.8/5" },
            ],
            url: "/project",
          },
          {
            id: "saas",
            stepNumber: "03",
            tag: "SAAS",
            title: "Scaling a product for global markets",
            description:
              "We helped GlobalPay scale their payment infrastructure to support multi-currency transactions worldwide.",
            previewType: "card",
            stats: [
              { label: "Revenue Growth", value: "5x" },
              { label: "Fraud Reduction", value: "70%" },
              { label: "Countries Supported", value: "50+" },
            ],
            url: "/project",
          },
        ],
      },
    },
    projectsSection: {
      type: sectionHeadingSchema,
      default: {
        label: "Our Projects",
        title: "Explore Our",
        highlight: "Latest Work",
        description:
          "High-converting websites, complex enterprise portals, and SaaS platforms built with cutting-edge performance.",
      },
    },
    clientsSection: {
      type: sectionHeadingSchema,
      default: {
        label: "",
        title: "Trusted by 500+ businesses across the world",
        highlight: "",
        description: "",
      },
    },
    industriesSection: {
      type: sectionHeadingSchema,
      default: {
        label: "Industries",
        title: "Industries We Have",
        highlight: "Experience In.",
        description: "",
      },
    },
    testimonialsSection: {
      type: sectionHeadingSchema,
      default: {
        label: "Verified Client Stories",
        title: "What Founders Say About",
        highlight: "Sumit DevTech",
        description:
          "Real results, genuine feedback, and long-term partnerships built with businesses across India and globally.",
        buttonText: "View All 120+ Reviews",
      },
    },
    technologySection: {
      type: sectionHeadingSchema,
      default: {
        label: "Technologies",
        title: "Tools and technologies",
        highlight: "we work with.",
        description: "Click a category to see the technologies behind the websites we build.",
      },
    },
    teamSection: {
      type: sectionHeadingSchema,
      default: {
        label: "Our Team",
        title: "Meet The Experts Behind",
        highlight: "Our Success",
        description:
          "Our team of passionate developers, managers, and digital strategists work together to deliver innovative solutions that drive real results.",
      },
    },
    globalSection: {
      type: sectionHeadingSchema,
      default: {
        label: "Worldwide",
        title: "We Serve Clients from",
        highlight: "All Over the World.",
        description: "500+ clients from all over the world - some of them are",
      },
    },
    faqSection: {
      label: { type: String, default: "FAQ's", trim: true },
      title: { type: String, default: "Frequently Asked", trim: true },
      highlight: { type: String, default: "Questions", trim: true },
      description: {
        type: String,
        default:
          "Everything you need to know about our development process, milestone deliveries, and post-launch support.",
        trim: true,
      },
      imageUrl: {
        type: String,
        default: "https://sumitdevtech.com/assets/images/sdt-faq-tech-team.jpg",
        trim: true,
      },
      badgeText: { type: String, default: "Clear Answers", trim: true },
      cardTitle: { type: String, default: "Have More Questions?", trim: true },
      cardSubtitle: {
        type: String,
        default: "Directly discuss your tech & timeline with our developers.",
        trim: true,
      },
      buttonText: { type: String, default: "Book Free 1-on-1 Consultation", trim: true },
    },
  },
  { timestamps: true }
);

export const HomeSectionsConfig = model("HomeSectionsConfig", homeSectionsConfigSchema);
