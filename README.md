


  <img
  src="./public/3d-port.png"
  alt="Waseem Ashraf - 3D Developer Portfolio"
  width="100%"
/>

  <h1>Waseem Ashraf | 3D Developer Portfolio</h1>

  <p>
    A modern, interactive 3D portfolio showcasing my skills, projects, and experience
    through immersive visuals, smooth animations, and responsive design.
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/Three.js-3D-black?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js" />
    <img src="https://img.shields.io/badge/Tailwind_CSS- styling-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  </p>

</div>

---

## 👋 About the Project

This is my personal 3D developer portfolio, built to present my work and development journey in a more interactive way. It combines a clean interface with 3D elements and motion effects to create an engaging experience across desktop, tablet, and mobile devices.

## ✨ Features

- **Interactive 3D Hero:** A customizable 3D workstation scene.
- **About Section:** An introduction to my background and development interests.
- **3D Skills Showcase:** Technology skills presented with 3D visuals.
- **Projects Section:** A showcase of selected development projects.
- **Experience & Certificates:** Sections for professional experience and achievements.
- **Contact Section:** A contact form powered by EmailJS.
- **Motion Effects:** Smooth transitions and animations with Framer Motion.
- **Responsive Layout:** Adapted for different screen sizes.

## 🧰 Tech Stack

| Technology | Purpose |
|---|---|
| React.js | User interface |
| Vite | Development server and build tool |
| Three.js | 3D graphics |
| React Three Fiber | Three.js integration with React |
| React Three Drei | Reusable 3D helpers |
| Tailwind CSS | Styling and responsive layouts |
| Framer Motion | Animations and transitions |
| EmailJS | Contact form email integration |
| React Router | Client-side navigation |

## 🚀 Getting Started

### Prerequisites

Make sure you have these installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd <your-project-folder>
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

If your contact form uses EmailJS, create a `.env` file in the project root and add your credentials.

For a Vite project, environment variables exposed to frontend code normally use the `VITE_` prefix:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Use the exact variable names expected by your EmailJS implementation. Do not commit real credentials to GitHub.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal (usually `http://localhost:5173`).

### 5. Create a production build

```bash
npm run build
```

## 📁 Project Structure

```text
project/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── constants/
│   ├── hoc/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── .env
├── index.html
├── package.json
└── README.md
```

*Your actual folder structure may differ; adjust this overview to match your project.*

## 🖼️ Preview

The screenshot at the top of this README is stored at `assets/portfolio-preview.webp`. Keep that image in the repository so GitHub can display it.

## 📬 Contact

Thanks for checking out my portfolio!

- **Name:** Waseem Ashraf
- **Role:** MERN / Frontend Developer

---

<div align="center">
  <sub>Designed and developed by Waseem Ashraf.</sub>
</div>
'''
(out_dir / "README.md").write_text(readme, encoding="utf-8")

zip_path = base / "Waseem-3D-Portfolio-README.zip"
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
    for p in out_dir.rglob("*"):
        if p.is_file():
            z.write(p, p.relative_to(out_dir.parent))

print(f"Created: {out_dir / 'README.md'}")
print(f"Created: {zip_path}")
print(f"Image included: {assets / 'portfolio-preview.webp'}")
