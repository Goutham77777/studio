# **App Name**: SafeGuard AI

## Core Features:

- Phishing URL Analysis: Allows users to submit a raw URL for real-time analysis, employing feature extraction (lexical, technical, security, entropy metrics) and a machine learning model to classify it as Safe, Suspicious, or Malicious. User typos are intentionally preserved as risk indicators.
- Official Site Finder: Utilizes Google Gemini as an AI-powered tool to help users find and verify official URLs for specific site names, minimizing the risk of navigating to fake sites.
- Dynamic Risk Card Display: Presents analysis results in an interactive 'Risk Card' UI, which dynamically changes color (Green, Amber, Red) based on the safety assessment. It displays a confidence percentage and lists specific risk factors identified by the AI.
- Responsive Input Interface: Provides a clean, centered search bar for URL submissions in the Hero section and a distinct component for the Official Site Finder, both fully responsive for seamless mobile and desktop use.
- Safelist Domain Exclusions: Implements a pre-configured safelist for major, trusted domains (e.g., Google, Amazon) to prevent false positives during the phishing analysis process.

## Style Guidelines:

- The application employs a high-end, dark color scheme, inspired by concepts of digital security and advanced AI. The primary color, a deep and trustworthy blue, offers a strong presence: Hex #2673DE (HSL(220, 70%, 50%)).
- The background features a subtle, almost black blue-grey, enhancing the high-end dark aesthetic and allowing UI elements to pop, while being visibly derived from the primary hue: Hex #1A1E24 (HSL(220, 15%, 12%)).
- A vibrant cyan serves as an accent color, strategically used for highlights, calls to action, and alerts, providing a stark contrast and technological feel: Hex #58DBF0 (HSL(190, 80%, 65%)).
- Headline font: 'Space Grotesk' (sans-serif), chosen for its modern, techy, and professional appearance. Body font: 'Inter' (sans-serif), providing a clean, legible, and objective feel for general text.
- Utilize icons from 'lucide-react' throughout the application, specifically employing shield icons for security, alert icons for warnings, and checkmark icons for verified or safe elements to maintain a consistent and intuitive visual language.
- Features a responsive design with a prominent, centered search bar in the hero section. Analysis results are displayed in a dynamic 'Risk Card' which visually cues safety levels. A separate, clearly labeled 'AI-Powered' component for the Official Site Finder maintains content distinction.
- Integrate 'framer-motion' for smooth, engaging animations, including a premium glow effect around the search bar and subtle transitions for the dynamic 'Risk Card' state changes.