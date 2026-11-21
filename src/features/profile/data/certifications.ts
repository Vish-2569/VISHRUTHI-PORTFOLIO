import type { Certification } from "../types/certifications";

// Each certificate shows the image at `certificateImageURL` (4:3 works best).
// "View Certificate" opens `credentialURL`; it points at the certificate image
// unless an online verification link is available.
export const CERTIFICATIONS: Certification[] = [
  {
    title: "Software Engineering Intern - AI & ML Training",
    issuer: "Saveetha Engineering College",
    certificateImageURL: "/images/certifications/saveetha-ai-ml-internship.png",
    issueDate: "2026-07-25",
    credentialID: "ESC-2026-JJML7A",
    credentialURL: "/images/certifications/saveetha-ai-ml-internship.png",
  },
  {
    title: "Oracle Certified Professional: Java SE 21 Developer",
    issuer: "Oracle University",
    certificateImageURL: "/images/certifications/oracle-java-se-21-ocp.webp",
    issueDate: "2025-12-04",
    credentialID: "103291127JSE21OCP",
    credentialURL: "/images/certifications/oracle-java-se-21-ocp.webp",
  },
  {
    title: "Third Place - Code O' Clock 2K26 National Level Hackathon",
    issuer: "Coimbatore Institute of Technology",
    certificateImageURL: "/images/certifications/cit-code-o-clock-2k26.webp",
    issueDate: "2026-08-22",
    credentialID: "",
    credentialURL: "/images/certifications/cit-code-o-clock-2k26.webp",
  },
  {
    title: "Second Prize - Spidey Bot, AIRO 5.0 National Level Symposium",
    issuer: "Sri Sairam Engineering College",
    certificateImageURL: "/images/certifications/sairam-airo-5.webp",
    issueDate: "2025-09-12",
    credentialID: "",
    credentialURL: "/images/certifications/sairam-airo-5.webp",
  },
  {
    title:
      "Introduction to Embedded Systems Software and Development Environments",
    issuer: "University of Colorado Boulder · Coursera",
    certificateImageURL:
      "/images/certifications/coursera-embedded-systems.webp",
    issueDate: "2025-09-30",
    credentialID: "Y8IIMKFDVQ81",
    credentialURL: "https://coursera.org/verify/Y8IIMKFDVQ81",
  },
];
