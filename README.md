# Technika 2K26 - Event Information Website

![Technika Logo](./technika_logo.png)

This repository contains the React/Vite website presenting event information for Technika at Birla Institute of Technology, Patna (BIT Patna). The site includes event categories, rules, team information, archives, and public business and policy pages.

## 🚀 Overview

The current routed application is an informational website. It does not contain customer registration, account, checkout, or payment-processing flows. The business name provided for merchant verification is Innovadores; its ownership, authorization, or operating relationship with Technika or BIT Patna has not been established by the project materials.

## ✨ Key Features

### 🎭 Event Management
-   **Categorized Showcases**: Dedicated sections for **Technical**, **Cultural**, **Esports**, **Art & Craft**, and **Frame & Focus** events.
-   **Event Details**: Event category pages show descriptions, available rules, and entry-fee listings.
-   **Archives**: A gallery of previous Technika event images.

### 📄 Business and policies
-   Public About Us, Contact Us, Privacy Policy, Terms & Conditions, and Refund & Cancellation Policy pages.
-   Business email and registered address remain marked for confirmation; refund and merchant-authorization decisions require approval.
-   No shipping page is provided because the current site does not present physical goods for delivery.

### 🎨 UI/UX Excellence
-   **Immersive Animations**: Powered by **GSAP** and **Framer Motion** for a premium feel.
-   **Smooth Navigation**: Leveraging **Lenis** for silky smooth scrolling experiences.
-   **Responsive Design**: Fully optimized for mobile, tablet, and desktop via **Tailwind CSS**.

## 🛠️ Technology Stack

This project harnesses the latest web technologies for speed and scalability:

| Category | Technology | Version | Purpose |
| :--- | :--- | :--- | :--- |
| **Framework** | **React** | v19 | Component-based UI architecture. |
| **Build Tool** | **Vite** | v7 | Lightning-fast development and building. |
| **Styling** | **Tailwind CSS** | v4 | Utility-first CSS for rapid design. |
| **Language** | **JavaScript** | ESModules | Core logic implementation. |
| **Animations** | **GSAP** | v3 | Complex, high-performance animations. |
| **Micro-interactions** | **Framer Motion** | v12 | React-native feeling gestures and layout transitions. |
| **Scrolling** | **Lenis** | v1 | Smooth scrolling normalization. |
| **3D / Canvas** | **OGL** | v1 | Lightweight WebGL for creative visuals. |

## 📂 Project Structure

```bash
src/
├── components/       # Reusable UI components (Nav, Footer, ChromaGrid, etc.)
├── context/          # Popup and page-transition state
├── events/           # Specific event landing pages (Technical.jsx, Cultural.jsx...)
├── fonts/            # Custom typefaces
├── hooks/            # Custom React hooks
├── lib/              # Shared utilities and business information
├── pages/            # Home, event, team, archive, and business-policy pages
├── App.jsx           # Main Application Routing
├── firebase.js       # Firebase initialization and config
├── index.css         # Global styles and Tailwind directives
└── main.jsx          # Application entry point
```

## 🔌 Setup & Local Development

### Prerequisites
-   **Node.js** (v18 or higher recommended for Vite 7)
-   **npm**

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/Ashutosh9470/technika_archive.git
    cd technika_archive
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Start Development Server:**
    ```bash
    npm run dev
    ```
    The app should now be running at `http://localhost:5173`.

### Building for Production

To create an optimized production build:
```bash
npm run build
```
To preview the production build locally:
```bash
npm run preview
```

## 🗺️ Application Routes

| Path | Description |
| :--- | :--- |
| `/` | Landing / Home Page |
| `/events` | Events Hub (Navigates to categories) |
| `/technical` | Technical Events List |
| `/cultural` | Cultural Events List |
| `/esports` | Gaming & Esports Tournaments |
| `/art-craft` | Art & Craft Events |
| `/frame-focus` | Frame & Focus Events |
| `/timeline` | Event timeline |
| `/archives` | Previous event gallery |
| `/core` | Core Team Members |
| `/devs` | Developer Credits |
| `/about-us` | Business and website information |
| `/contact-us` | Business contact information |
| `/privacy-policy` | Privacy practices and pending confirmations |
| `/terms-and-conditions` | Website terms and pending confirmations |
| `/refund-policy` | Refund and cancellation decisions awaiting approval |

---

<p align="center">
  Built with ❤️ by the Technika 2K26 Technical Team
</p>
