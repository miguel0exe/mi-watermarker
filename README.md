# 💧 Watermarker Studio

A fast, private, and professional image watermarking tool built with modern web technologies. Designed for creators and photographers who need to protect their work without compromising privacy or speed.

🔗 **[Live Demo: Play with Watermarker Studio here]()**
<div align="center">
  <img src="./public/image.png" alt="Watermarker Studio Interface" width="800" />
</div>

![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-blue?style=for-the-badge&logo=react)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4-38B2AC?style=for-the-badge&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-Ready-blue?style=for-the-badge&logo=typescript)

## ✨ Features

- **🛡️ 100% Client-Side Privacy:** Your images never leave your browser. Zero server uploads.
- **🚀 Batch Processing (Pro Feature):** Apply your watermark to dozens of images instantly and download them as a `.zip` file.
- **🖱️ Drag & Drop Interface:** Intuitive canvas editor powered by Fabric.js.
- **🎛️ Smart Presets:** Quickly snap your logo to any corner or center with relative positioning.
- **💾 Persistent Storage:** Your logo is saved locally (`localStorage`) for quick reuse across sessions.
- **💎 High-Resolution Export:** Intelligent scaling ensures no quality loss upon download.

## 🧠 Technical Highlights

This project was built focusing on performance and memory management:

- **Off-screen Canvas Processing:** The batch processing engine uses native HTML5 Canvas in memory to process multiple high-resolution images asynchronously without blocking the UI thread or causing browser lag.
- **Memory Leak Prevention:** Strict lifecycle management using `URL.createObjectURL` and `URL.revokeObjectURL` ensures the browser's RAM is freed immediately after each image is processed in the batch queue.
- **Dynamic Relative Scaling:** Algorithms calculate logo dimensions based on the base image's aspect ratio ($O(n)$ time complexity per batch), ensuring the watermark looks perfectly proportioned whether the image is 4K or mobile-sized.

## 🛠️ Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI & Styling:** React 19, Tailwind CSS 4, Lucide React (Icons)
- **Canvas Manipulation:** Fabric.js 7
- **Compression:** JSZip (for Batch Processing downloads)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

1. **Upload Image** - Click "Imagen Base" or drag & drop your image
2. **Add Watermark** - Click "Añadir Logo" to add your watermark
3. **Adjust** - Use the opacity slider and position buttons
4. **Export** - Click "Descargar HD" to save your image

## Tech Stack

- Next.js 16
- React 19
- Fabric.js 7
- Tailwind CSS 4
- TypeScript


## 👨‍💻 Author

Built in CDMX by Miguel Ángel Martínez.

- [LinkedIn](http://linkedin.com/in/bymiguelmartinez)
- [Sitio web](http://emezero.dev)