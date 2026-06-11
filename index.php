<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=5.0">
    <!-- Comprehensive Global SEO for Viral Content -->
    <title>How to Make Viral Ball War Videos? | Ball War Arena</title>
    <meta name="description"
        content="Discover the best physics-based battle simulation. Make viral ball war videos instantly, simulate 2D clashes, and dominate the arena. Download the ultimate game globally.">
    <meta name="keywords"
        content="how to make viral ball war videos, viral ball simulation, ball war physics, ball clash game, AI ball video generator, ball fight simulation game, mobile battle simulator, ballwararena.pro, global viral game, tiktok ball war, viral content creator">
    <meta name="author" content="Ball War Arena Team">
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">

    <!-- Language configuration -->
    <link rel="alternate" hreflang="x-default" href="https://ballwararena.pro/" />
    <link rel="alternate" hreflang="en" href="https://ballwararena.pro/" />
    <link rel="canonical" href="https://ballwararena.pro/" />

    <!-- Open Graph for Social Media -->
    <meta property="og:site_name" content="Ball War Arena">
    <meta property="og:title" content="How to Make Viral Ball War Videos? | Ball War Arena Global">
    <meta property="og:description"
        content="Enter the ultimate 2D physics simulator. Create spectacular combat content and viral videos. Free download worldwide.">
    <meta property="og:type" content="website">
    <meta property="og:url" content="https://ballwararena.pro/">
    <meta property="og:image" content="https://ballwararena.pro/1.png">

    <!-- Twitter Cards -->
    <meta name="twitter:card" content="summary_large_image">
    <meta name="twitter:title" content="Make Viral Ball War Videos Instantly!">
    <meta name="twitter:description"
        content="Looking for the secret to viral ball clash videos? Play Ball War Arena and simulate ultimate physics battles.">
    <meta name="twitter:image" content="https://ballwararena.pro/1.png">

    <meta name="theme-color" content="#030305">

    <!-- Structured Data (JSON-LD) -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      "name": "Ball War Arena",
      "operatingSystem": "ANDROID",
      "applicationCategory": "GameApplication",
      "url": "https://ballwararena.pro/",
      "image": "https://ballwararena.pro/logo.png",
      "description": "How to make viral ball war videos? Create physics-based combat content instantly with Ball War Arena. Free to play mobile simulator.",
      "offers": {
        "@type": "Offer",
        "price": "0",
        "priceCurrency": "USD"
      },
      "aggregateRating": {
        "@type": "AggregateRating",
        "ratingValue": "4.9",
        "ratingCount": "1532"
      }
    }
    </script>

    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;700;900&family=Space+Grotesk:wght@300;500;700;900&family=Montserrat:wght@400;700;900&display=swap"
        rel="stylesheet">

    <style>
        :root {
            --bg-color: #030305;
            --surface-color: #0d0d12;
            --accent-primary: #00f0ff;
            /* Cyberpunk Cyan */
            --accent-primary-dim: rgba(0, 240, 255, 0.2);
            --accent-secondary: #ff003c;
            /* Cyberpunk Red */
            --accent-secondary-dim: rgba(255, 0, 60, 0.2);
            --text-primary: #ffffff;
            --text-secondary: #8892b0;
            --glass-border: rgba(255, 255, 255, 0.05);
            --glass-bg: rgba(13, 13, 18, 0.4);
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            cursor: none;
            /* Custom cursor */
        }

        html {
            scroll-behavior: smooth;
        }

        body {
            font-family: 'Outfit', sans-serif;
            background-color: var(--bg-color);
            color: var(--text-primary);
            overflow-x: hidden;
            line-height: 1.6;
            -webkit-font-smoothing: antialiased;
        }

        /* Modern Russian Font Overrides */
        body.lang-ru {
            font-family: 'Montserrat', sans-serif !important;
        }

        body.lang-ru h1,
        body.lang-ru h2,
        body.lang-ru .main,
        body.lang-ru .logo {
            font-family: 'Montserrat', sans-serif !important;
            font-weight: 900 !important;
        }

        ::selection {
            background: var(--accent-primary);
            color: var(--bg-color);
        }

        /* --- CUSTOM CURSOR --- */
        .cursor-dot {
            position: fixed;
            top: 0;
            left: 0;
            width: 8px;
            height: 8px;
            background-color: var(--accent-primary);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transform: translate(-50%, -50%);
            transition: width 0.2s, height 0.2s, background-color 0.2s;
        }

        .cursor-outline {
            position: fixed;
            top: 0;
            left: 0;
            width: 40px;
            height: 40px;
            border: 1px solid rgba(0, 240, 255, 0.5);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9998;
            transform: translate(-50%, -50%);
            transition: width 0.2s, height 0.2s, border-color 0.2s;
        }

        /* --- BACKGROUND DYNAMICS --- */
        #physics-canvas {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            z-index: -2;
            opacity: 0.6;
            pointer-events: none;
        }

        .bg-grid {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background-image: linear-gradient(var(--glass-border) 1px, transparent 1px),
                linear-gradient(90deg, var(--glass-border) 1px, transparent 1px);
            background-size: 50px 50px;
            z-index: -1;
            transform: perspective(500px) rotateX(60deg) translateY(-100px) translateZ(-200px);
            animation: gridMove 20s linear infinite;
            mask-image: linear-gradient(to bottom, transparent, black, transparent);
            -webkit-mask-image: linear-gradient(to bottom, transparent, black, transparent);
            opacity: 0.3;
        }

        @keyframes gridMove {
            0% {
                transform: perspective(500px) rotateX(60deg) translateY(0) translateZ(-200px);
            }

            100% {
                transform: perspective(500px) rotateX(60deg) translateY(50px) translateZ(-200px);
            }
        }

        .ambient-sphere {
            position: fixed;
            border-radius: 50%;
            filter: blur(120px);
            z-index: -1;
            opacity: 0.3;
            animation: float 25s infinite ease-in-out;
            pointer-events: none;
        }

        .sphere-1 {
            width: 600px;
            height: 600px;
            background: radial-gradient(circle at 50% 50%, var(--accent-primary), transparent);
            top: -10%;
            right: -10%;
            animation-delay: 0s;
        }

        .sphere-2 {
            width: 800px;
            height: 800px;
            background: radial-gradient(circle at 50% 50%, var(--accent-secondary), transparent);
            bottom: -20%;
            left: -10%;
            animation-delay: -12s;
        }

        @keyframes float {

            0%,
            100% {
                transform: translate(0, 0) scale(1);
            }

            33% {
                transform: translate(-50px, 80px) scale(1.2);
            }

            66% {
                transform: translate(40px, -60px) scale(0.9);
            }
        }

        /* --- NAVIGATION --- */
        nav {
            position: fixed;
            top: 20px;
            left: 50%;
            transform: translateX(-50%);
            width: 90%;
            max-width: 1200px;
            padding: 1rem 2rem;
            display: flex;
            justify-content: space-between;
            align-items: center;
            z-index: 100;
            background: rgba(13, 13, 18, 0.6);
            backdrop-filter: blur(20px);
            -webkit-backdrop-filter: blur(20px);
            border: 1px solid var(--glass-border);
            border-radius: 20px;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.5), inset 0 0 0 1px rgba(255, 255, 255, 0.02);
            transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        nav.scrolled {
            top: 10px;
            padding: 0.8rem 2rem;
            background: rgba(13, 13, 18, 0.8);
            border-color: rgba(255, 255, 255, 0.1);
        }

        .logo {
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 900;
            font-size: 1.6rem;
            letter-spacing: -0.5px;
            color: #fff;
            display: flex;
            align-items: center;
            gap: 12px;
            text-transform: uppercase;
            position: relative;
        }

        .logo-icon {
            width: 36px;
            height: 36px;
            background: linear-gradient(135deg, var(--accent-primary), #0055ff);
            border-radius: 50%;
            box-shadow: 0 0 20px var(--accent-primary-dim);
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: pulse-glow 3s infinite alternate;
        }

        .logo-icon::after {
            content: '';
            width: 18px;
            height: 18px;
            border: 3px solid var(--bg-color);
            border-radius: 50%;
        }

        .logo span {
            background: linear-gradient(to right, #fff, var(--text-secondary));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }

        .nav-download-btn {
            background: rgba(0, 240, 255, 0.05);
            border: 1px solid rgba(0, 240, 255, 0.3);
            color: var(--accent-primary);
            padding: 0.6rem 1.8rem;
            border-radius: 8px;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 700;
            font-size: 0.9rem;
            text-decoration: none;
            letter-spacing: 1.5px;
            transition: all 0.3s ease;
            display: flex;
            align-items: center;
            gap: 10px;
            text-transform: uppercase;
            box-shadow: 0 0 15px rgba(0, 240, 255, 0.1);
            position: relative;
            overflow: hidden;
        }

        .nav-download-btn::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(0, 240, 255, 0.2), transparent);
            transition: 0.5s;
        }

        .nav-download-btn:hover::before {
            left: 100%;
        }

        .nav-download-btn:hover {
            background: var(--accent-primary);
            color: #000;
            box-shadow: 0 0 30px rgba(0, 240, 255, 0.6);
            transform: translateY(-2px);
            border-color: var(--accent-primary);
        }

        /* --- HERO SECTION --- */
        .hero {
            min-height: 100vh;
            display: flex;
            align-items: center;
            padding: 0 10%;
            position: relative;
            padding-top: 80px;
        }

        .hero-content {
            flex: 1;
            max-width: 700px;
            z-index: 10;
        }

        h1 {
            font-family: 'Space Grotesk', sans-serif;
            font-size: clamp(3.5rem, 8vw, 7.5rem);
            line-height: 0.9;
            font-weight: 900;
            margin-bottom: 2rem;
            text-transform: uppercase;
            letter-spacing: -2px;
        }

        .title-line {
            display: block;
            overflow: hidden;
        }

        .title-line span {
            display: inline-block;
            transform: translateY(100%);
            opacity: 0;
            background: linear-gradient(to right, #ffffff, #a0a0a0);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            text-shadow: 0 0 40px rgba(255, 255, 255, 0.1);
        }

        .title-line:nth-child(2) span {
            background: linear-gradient(to right, var(--accent-primary), var(--accent-secondary));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            filter: drop-shadow(0 0 20px rgba(255, 0, 60, 0.4));
        }

        .hero p {
            font-size: 1.35rem;
            color: var(--text-secondary);
            margin-bottom: 3rem;
            max-width: 550px;
            font-weight: 300;
            opacity: 0;
            transform: translateY(20px);
        }

        /* --- MAGNETIC BUTTON --- */
        .cta-wrapper {
            display: inline-block;
            opacity: 0;
            transform: translateY(20px);
        }

        .cta-download-btn {
            display: inline-flex;
            align-items: center;
            gap: 15px;
            background: linear-gradient(135deg, var(--accent-secondary), #8b0021);
            padding: 1.2rem 2.8rem;
            border-radius: 12px;
            color: #fff;
            text-decoration: none;
            font-family: 'Space Grotesk', sans-serif;
            position: relative;
            overflow: hidden;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 15px 35px rgba(255, 0, 60, 0.3), inset 0 0 0 1px rgba(255, 255, 255, 0.1);
        }

        .cta-download-btn::after {
            content: '';
            position: absolute;
            top: -50%;
            left: -50%;
            width: 200%;
            height: 200%;
            background: radial-gradient(circle, rgba(255, 255, 255, 0.8) 0%, transparent 60%);
            opacity: 0;
            transform: scale(0.5);
            transition: opacity 0.3s, transform 0.3s;
            pointer-events: none;
            mix-blend-mode: overlay;
        }

        .cta-download-btn:hover::after {
            opacity: 1;
            transform: scale(1);
        }

        .cta-download-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 20px 50px rgba(255, 0, 60, 0.6);
            border-color: rgba(255, 255, 255, 0.5);
        }

        .cta-download-btn .icon svg {
            width: 32px;
            height: 32px;
            filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
            transition: transform 0.3s;
        }

        .cta-download-btn:hover .icon svg {
            transform: translateY(-3px);
        }

        .cta-download-btn .text {
            display: flex;
            flex-direction: column;
            line-height: 1.1;
            text-align: left;
        }

        .cta-download-btn .main {
            font-weight: 800;
            font-size: 1.3rem;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .cta-download-btn .sub {
            font-size: 0.8rem;
            opacity: 0.9;
            font-weight: 600;
            letter-spacing: 2px;
            color: rgba(255, 255, 255, 0.8);
        }

        .cta-web-btn {
            display: inline-flex;
            align-items: center;
            gap: 15px;
            background: linear-gradient(135deg, var(--accent-primary), #0055aa);
            padding: 1.2rem 2.8rem;
            border-radius: 12px;
            color: #000;
            text-decoration: none;
            font-family: 'Space Grotesk', sans-serif;
            position: relative;
            overflow: hidden;
            transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
            border: 1px solid rgba(255, 255, 255, 0.2);
            box-shadow: 0 15px 35px rgba(0, 240, 255, 0.3), inset 0 0 0 1px rgba(255, 255, 255, 0.1);
        }

        .cta-web-btn:hover {
            transform: scale(1.05);
            box-shadow: 0 20px 50px rgba(0, 240, 255, 0.6);
            border-color: rgba(255, 255, 255, 0.5);
        }

        .cta-web-btn .main {
            font-weight: 800;
            font-size: 1.3rem;
            letter-spacing: 1px;
            text-transform: uppercase;
        }

        .cta-web-btn .sub {
            font-size: 0.8rem;
            opacity: 0.9;
            font-weight: 600;
            letter-spacing: 2px;
            color: rgba(0, 0, 0, 0.7);
        }

        /* --- VISUAL REPRESENTATION (ADVANCED CLASH) --- */
        .hero-visual {
            position: absolute;
            right: 0%;
            top: 50%;
            transform: translateY(-50%);
            width: 600px;
            height: 600px;
            pointer-events: none;
            perspective: 1000px;
        }

        .battle-container {
            position: relative;
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            transform-style: preserve-3d;
            animation: containerFloat 6s ease-in-out infinite;
        }

        @keyframes containerFloat {

            0%,
            100% {
                transform: translateY(0) rotateX(10deg) rotateY(-10deg);
            }

            50% {
                transform: translateY(-20px) rotateX(15deg) rotateY(-5deg);
            }
        }

        .fighter-ball {
            width: 160px;
            height: 160px;
            border-radius: 50%;
            position: absolute;
            z-index: 2;
            will-change: transform;
        }

        .fighter-ball::after {
            content: '';
            position: absolute;
            border-radius: 50%;
            top: 10%;
            left: 10%;
            width: 80%;
            height: 80%;
            background: radial-gradient(circle at 30% 30%, rgba(255, 255, 255, 0.8), transparent 60%);
            z-index: 3;
        }

        .fighter-1 {
            background: linear-gradient(135deg, #0055ff, var(--accent-primary));
            box-shadow:
                0 0 40px rgba(0, 240, 255, 0.5),
                inset -20px -20px 40px rgba(0, 0, 0, 0.5),
                inset 10px 10px 20px rgba(255, 255, 255, 0.4);
            left: 50px;
            animation: epic-p1-attack 4s infinite cubic-bezier(0.25, 1, 0.5, 1);
        }

        .fighter-1 .tech-ring {
            position: absolute;
            top: -20%;
            left: -20%;
            width: 140%;
            height: 140%;
            border: 2px solid transparent;
            border-top-color: var(--accent-primary);
            border-bottom-color: var(--accent-primary);
            border-radius: 50%;
            animation: spin 3s linear infinite, ringGlow 2s infinite alternate;
            filter: drop-shadow(0 0 10px var(--accent-primary));
        }

        .fighter-2 {
            background: linear-gradient(135deg, #8b0000, var(--accent-secondary));
            box-shadow:
                0 0 40px rgba(255, 0, 60, 0.5),
                inset -20px -20px 40px rgba(0, 0, 0, 0.5),
                inset 10px 10px 20px rgba(255, 255, 255, 0.4);
            right: 50px;
            animation: epic-p2-attack 4s infinite cubic-bezier(0.25, 1, 0.5, 1);
        }

        .fighter-2 .spikes {
            position: absolute;
            top: -10%;
            left: -10%;
            width: 120%;
            height: 120%;
            border: 4px dashed var(--accent-secondary);
            border-radius: 50%;
            animation: spin-reverse 4s linear infinite;
            filter: drop-shadow(0 0 10px var(--accent-secondary));
        }

        .impact-wave {
            position: absolute;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            border: 4px solid #fff;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            opacity: 0;
            z-index: 10;
            animation: epic-shockwave 4s infinite cubic-bezier(0.1, 0.8, 0.3, 1);
            box-shadow: 0 0 40px #fff, inset 0 0 40px #fff;
        }

        .impact-flash {
            position: absolute;
            width: 200px;
            height: 200px;
            background: radial-gradient(circle, #fff 0%, rgba(255, 255, 255, 0) 70%);
            border-radius: 50%;
            opacity: 0;
            z-index: 11;
            left: 50%;
            top: 50%;
            transform: translate(-50%, -50%);
            animation: epic-flash 4s infinite;
            mix-blend-mode: screen;
        }

        @keyframes spin {
            100% {
                transform: rotate(360deg);
            }
        }

        @keyframes spin-reverse {
            100% {
                transform: rotate(-360deg);
            }
        }

        @keyframes ringGlow {
            0% {
                opacity: 0.5;
                transform: scale(0.95);
            }

            100% {
                opacity: 1;
                transform: scale(1.05);
            }
        }

        @keyframes epic-p1-attack {
            0% {
                transform: translateX(0) scale(1) translateZ(0);
            }

            45% {
                transform: translateX(130px) scale(1.1) translateZ(50px);
            }

            48% {
                transform: translateX(140px) scale(1.2) translateZ(80px);
            }

            /* Windup */
            50% {
                transform: translateX(100px) scale(0.8) translateZ(0);
                filter: brightness(2);
            }

            /* Impact */
            60% {
                transform: translateX(-40px) scale(1.05) translateZ(-50px);
            }

            /* Recoil */
            100% {
                transform: translateX(0) scale(1) translateZ(0);
            }
        }

        @keyframes epic-p2-attack {
            0% {
                transform: translateX(0) scale(1) translateZ(0);
            }

            45% {
                transform: translateX(-130px) scale(1.1) translateZ(50px);
            }

            48% {
                transform: translateX(-140px) scale(1.2) translateZ(80px);
            }

            /* Windup */
            50% {
                transform: translateX(-100px) scale(0.8) translateZ(0);
                filter: brightness(2);
            }

            /* Impact */
            60% {
                transform: translateX(40px) scale(1.05) translateZ(-50px);
            }

            /* Recoil */
            100% {
                transform: translateX(0) scale(1) translateZ(0);
            }
        }

        @keyframes epic-shockwave {

            0%,
            49% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.1);
                border-width: 20px;
            }

            50% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1);
                border-width: 10px;
            }

            60% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(15);
                border-width: 0px;
            }

            100% {
                opacity: 0;
            }
        }

        @keyframes epic-flash {

            0%,
            49% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.5);
            }

            50% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(2);
            }

            55% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(3);
            }

            100% {
                opacity: 0;
            }
        }

        /* --- FEATURES GRID --- */
        .features {
            padding: 8rem 10%;
            background: linear-gradient(to bottom, transparent, var(--surface-color) 20%);
            position: relative;
        }

        .section-header {
            margin-bottom: 5rem;
            text-align: center;
        }

        .section-header h2 {
            font-size: clamp(2.5rem, 5vw, 4rem);
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 900;
            margin-bottom: 1rem;
            background: linear-gradient(to right, #fff, var(--text-secondary));
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            text-transform: uppercase;
        }

        .section-header p {
            font-size: 1.2rem;
            color: var(--accent-primary);
            letter-spacing: 2px;
            text-transform: uppercase;
            font-weight: 500;
        }

        .grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
            gap: 3rem;
            perspective: 1000px;
        }

        .card {
            background: rgba(20, 20, 25, 0.4);
            border: 1px solid rgba(255, 255, 255, 0.05);
            padding: 3.5rem 2.5rem;
            border-radius: 24px;
            backdrop-filter: blur(10px);
            -webkit-backdrop-filter: blur(10px);
            position: relative;
            transform-style: preserve-3d;
            transition: border-color 0.3s, box-shadow 0.3s;
            overflow: hidden;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
        }

        .card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: radial-gradient(800px circle at var(--mouse-x) var(--mouse-y), rgba(255, 255, 255, 0.06), transparent 40%);
            z-index: 0;
            pointer-events: none;
            opacity: 0;
            transition: opacity 0.5s;
        }

        .card:hover::before {
            opacity: 1;
        }

        .card:hover {
            border-color: rgba(255, 255, 255, 0.2);
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.6);
        }

        .card-content {
            position: relative;
            z-index: 1;
            transform: translateZ(30px);
            /* 3D effect on inner content */
        }

        .card-icon {
            font-size: 2.5rem;
            margin-bottom: 2rem;
            color: var(--accent-primary);
            width: 70px;
            height: 70px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: rgba(0, 240, 255, 0.1);
            border-radius: 20px;
            border: 1px solid rgba(0, 240, 255, 0.2);
            box-shadow: 0 10px 20px rgba(0, 240, 255, 0.1);
        }

        .card:nth-child(2) .card-icon {
            color: var(--accent-secondary);
            background: rgba(255, 0, 60, 0.1);
            border-color: rgba(255, 0, 60, 0.2);
            box-shadow: 0 10px 20px rgba(255, 0, 60, 0.1);
        }

        .card:nth-child(3) .card-icon {
            color: #bd00ff;
            background: rgba(189, 0, 255, 0.1);
            border-color: rgba(189, 0, 255, 0.2);
            box-shadow: 0 10px 20px rgba(189, 0, 255, 0.1);
        }

        .card h3 {
            margin-bottom: 1rem;
            font-size: 1.8rem;
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 700;
        }

        .card p {
            color: var(--text-secondary);
            font-size: 1.05rem;
            line-height: 1.7;
        }

        /* --- BIG CALL TO ACTION --- */
        .bottom-cta {
            padding: 10rem 10%;
            text-align: center;
            position: relative;
            overflow: hidden;
        }

        .bottom-cta::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 100vw;
            height: 100vw;
            max-width: 800px;
            max-height: 800px;
            background: radial-gradient(circle, rgba(255, 0, 60, 0.1) 0%, transparent 70%);
            z-index: -1;
            pointer-events: none;
        }

        .bottom-cta h2 {
            font-size: clamp(3rem, 6vw, 5rem);
            font-family: 'Space Grotesk', sans-serif;
            font-weight: 900;
            margin-bottom: 2rem;
            text-transform: uppercase;
        }

        /* --- FOOTER --- */
        footer {
            padding: 3rem 10%;
            border-top: 1px solid var(--glass-border);
            text-align: center;
            color: var(--text-secondary);
            background: var(--bg-color);
            position: relative;
            z-index: 10;
        }

        footer strong {
            color: #fff;
            font-family: 'Space Grotesk', sans-serif;
            letter-spacing: 1px;
        }

        .footer-links {
            margin-top: 1.5rem;
            display: flex;
            gap: 2rem;
            justify-content: center;
        }

        .footer-links a {
            color: var(--text-secondary);
            text-decoration: none;
            transition: all 0.3s;
            font-size: 0.9rem;
            letter-spacing: 1px;
            text-transform: uppercase;
            position: relative;
        }

        .footer-links a::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0%;
            height: 2px;
            background: var(--accent-primary);
            transition: width 0.3s;
        }

        .footer-links a:hover {
            color: #fff;
        }

        .footer-links a:hover::after {
            width: 100%;
        }

        /* --- RESPONSIVE --- */
        @media (max-width: 1024px) {
            .hero {
                flex-direction: column;
                justify-content: center;
                text-align: center;
                padding-top: 120px;
            }

            .hero-content {
                margin-bottom: 4rem;
                display: flex;
                flex-direction: column;
                align-items: center;
            }

            .hero p {
                text-align: center;
            }

            .hero-visual {
                position: relative;
                width: 100%;
                max-width: 500px;
                height: 400px;
                right: auto;
                top: auto;
                transform: none;
                margin: 0 auto;
            }

            .fighter-ball {
                width: 100px;
                height: 100px;
            }

            /* Scale down animation distances for mobile */
            @keyframes epic-p1-attack {
                0% {
                    transform: translateX(0) scale(1);
                }

                45% {
                    transform: translateX(80px) scale(1.1);
                }

                48% {
                    transform: translateX(90px) scale(1.2);
                }

                50% {
                    transform: translateX(60px) scale(0.8);
                    filter: brightness(2);
                }

                60% {
                    transform: translateX(-20px) scale(1.05);
                }

                100% {
                    transform: translateX(0) scale(1);
                }
            }

            @keyframes epic-p2-attack {
                0% {
                    transform: translateX(0) scale(1);
                }

                45% {
                    transform: translateX(-80px) scale(1.1);
                }

                48% {
                    transform: translateX(-90px) scale(1.2);
                }

                50% {
                    transform: translateX(-60px) scale(0.8);
                    filter: brightness(2);
                }

                60% {
                    transform: translateX(20px) scale(1.05);
                }

                100% {
                    transform: translateX(0) scale(1);
                }
            }
        }

        @media (max-width: 768px) {
            * {
                cursor: auto !important;
            }

            .cursor-dot,
            .cursor-outline,
            .cta-web-btn {
                display: none !important;
            }

            nav {
                width: 95%;
                padding: 0.8rem 1rem;
            }

            .logo {
                font-size: 1.2rem;
            }

            .logo-icon {
                width: 28px;
                height: 28px;
            }

            .logo-icon::after {
                width: 14px;
                height: 14px;
            }

            .nav-download-btn span {
                display: none;
            }

            /* hide text on very small screens, keep icon */
            .nav-download-btn {
                padding: 0.5rem;
            }

            .grid {
                grid-template-columns: 1fr;
            }

            .card {
                padding: 2.5rem 1.5rem;
                transform: none !important;
            }
        }

    </style>
</head>

<body>

    <!-- Custom Cursor -->
    <div class="cursor-dot"></div>
    <div class="cursor-outline"></div>

    <!-- Background Elements -->
    <div class="bg-grid"></div>
    <canvas id="physics-canvas"></canvas>
    <div class="ambient-sphere sphere-1"></div>
    <div class="ambient-sphere sphere-2"></div>

    <nav id="navbar">
        <div class="logo">
            <div class="logo-icon"></div>
            Ball War <span>Arena</span>
        </div>
        <a href="https://play.google.com/store/apps/details?id=com.ballwar.arena.ballwar_arena" class="nav-download-btn"
            target="_blank" rel="noopener noreferrer">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                stroke-linecap="round" stroke-linejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            <span>Get Now</span>
        </a>
    </nav>

    <section class="hero">
        <div class="hero-content">
            <h1 class="hero-title">
                <span class="title-line"><span>CONTROL</span></span>
                <span class="title-line"><span>THE CHAOS.</span></span>
            </h1>
            <h2
                style="font-size: 1.2rem; margin-top: -1rem; margin-bottom: 2rem; color: var(--accent-primary); font-weight: 500; font-family: 'Space Grotesk', sans-serif;">
                How to make viral ball war videos? Discover the best 2D physics simulator.</h2>
            <p class="hero-subtitle">The ultimate physics-based combat simulation. Design scenarios, manipulate
                outcomes, and generate viral battle content with cinematic precision.</p>

            <div class="cta-wrapper" style="display:flex; gap:20px; flex-wrap:wrap;">
                <a href="https://play.google.com/store/apps/details?id=com.ballwar.arena.ballwar_arena"
                    class="cta-download-btn" target="_blank" rel="noopener noreferrer">
                    <span class="icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                            stroke-linecap="round" stroke-linejoin="round">
                            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                            <polyline points="7 10 12 15 17 10"></polyline>
                            <line x1="12" y1="15" x2="12" y2="3"></line>
                        </svg>
                    </span>
                    <span class="text">
                        <span class="sub">ANDROID DEVICE</span>
                        <span class="main">DOWNLOAD APP</span>
                    </span>
                </a>

                <a href="play.php" class="cta-web-btn">
                    <span class="icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"
                            stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="2" y1="12" x2="22" y2="12"></line>
                            <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                        </svg>
                    </span>
                    <span class="text">
                        <span class="sub">PC WEB VERSION</span>
                        <span class="main">PLAY ONLINE</span>
                    </span>
                </a>
            </div>
        </div>

        <div class="hero-visual">
            <div class="battle-container">
                <div class="impact-wave"></div>
                <div class="impact-flash"></div>
                <div class="fighter-ball fighter-1">
                    <div class="tech-ring"></div>
                </div>
                <div class="fighter-ball fighter-2">
                    <div class="spikes"></div>
                </div>
            </div>
        </div>
    </section>

    <section id="features" class="features">
        <div class="section-header">
            <h2 class="reveal-text">Engineering Combat</h2>
            <p class="reveal-fade">Built for creators and strategists.</p>
        </div>

        <div class="grid">
            <div class="card reveal-card">
                <div class="card-content">
                    <div class="card-icon">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path
                                d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 0 1 9-9" />
                        </svg>
                    </div>
                    <h3>Physics Engine</h3>
                    <p>Experience advanced collision dynamics. Every bounce, strike, and explosion is calculated in
                        real-time, ensuring combat feels weighty, brutal, and utterly unpredictable.</p>
                </div>
            </div>

            <div class="card reveal-card">
                <div class="card-content">
                    <div class="card-icon">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <line x1="22" y1="12" x2="18" y2="12"></line>
                            <line x1="6" y1="12" x2="2" y2="12"></line>
                            <line x1="12" y1="6" x2="12" y2="2"></line>
                            <line x1="12" y1="22" x2="12" y2="18"></line>
                        </svg>
                    </div>
                    <h3>Tactical Arsenal</h3>
                    <p>Equip your fighters with deadly tools: Saws, Katanas, and Lightsabers. Each weapon fundamentally
                        alters the physics properties and changes the entire outcome of the duel.</p>
                </div>
            </div>

            <div class="card reveal-card">
                <div class="card-content">
                    <div class="card-icon">
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M23 7l-7 5 7 5V7z"></path>
                            <rect x="1" y="5" width="15" height="14" rx="2" ry="2"></rect>
                        </svg>
                    </div>
                    <h3>Viral Recording</h3>
                    <p>Capture your most insane battles in high definition. The built-in recording suite lets you save
                        clutch moments and export them directly to your gallery for sharing.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- GLOBAL SEO & FAQ SECTION FOR VIRAL QUERIES -->
    <section class="seo-faq-section"
        style="padding: 4rem 10%; background: var(--surface-color); border-top: 1px solid var(--glass-border); border-bottom: 1px solid var(--glass-border); position: relative; z-index: 10;">
        <div class="section-header" style="margin-bottom: 3rem; text-align: center;">
            <h2 class="reveal-text"
                style="font-size: clamp(2rem, 4vw, 3rem); font-family: 'Space Grotesk', sans-serif; font-weight: 900; background: linear-gradient(to right, #fff, var(--text-secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent; text-transform: uppercase;">
                Creator FAQ & Guides</h2>
            <p class="reveal-fade" style="color: var(--accent-primary); letter-spacing: 1px;">Everything you need to
                know to generate viral physics clash content.</p>
        </div>

        <div class="faq-container reveal-fade"
            style="max-width: 800px; margin: 0 auto; display: flex; flex-direction: column; gap: 1rem;">

            <!-- EN Query 1 -->
            <details
                style="background: rgba(20, 20, 25, 0.6); border: 1px solid var(--glass-border); border-radius: 12px; padding: 1rem 1.5rem; cursor: pointer;">
                <summary
                    style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.1rem; color: #fff; outline: none; list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    How to make viral ball war videos?
                    <span style="color: var(--accent-primary);">+</span>
                </summary>
                <div style="padding-top: 1rem; color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem;">
                    To make viral ball war videos, simply download Ball War Arena. It acts as the ultimate 2D ball clash
                    simulator. You can customize the physics, add distinct fighter balls (like countries, brands, or AI
                    generated images), and use the built-in screen recording feature. Creators use this physics
                    simulator to generate highly engaging "who will win" scenarios that go viral on TikTok, YouTube
                    Shorts, and Instagram Reels.
                </div>
            </details>

            <!-- TR Query 1 -->
            <details
                style="background: rgba(20, 20, 25, 0.6); border: 1px solid var(--glass-border); border-radius: 12px; padding: 1rem 1.5rem; cursor: pointer;">
                <summary
                    style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.1rem; color: #fff; outline: none; list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    İnternetteki viral top savaş videoları nasıl yapılır?
                    <span style="color: var(--accent-primary);">+</span>
                </summary>
                <div style="padding-top: 1rem; color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem;">
                    TikTok ve Reels'da gördüğünüz viral top savaş videoları özel matematik motorlu simülatörler ile
                    yapılır. Ball War Arena'yı indirerek bu akıma anında katılabilirsiniz. Kendi ülkelerinizi, logoları
                    veya emojileri toplara ekleyip savaş simülasyonunu başlatın. Uygulama sizin için 2D fizik
                    kurallarıyla savaş sonucunu hesaplar. Ardından yapmanız gereken tek şey rekabeti kaydetmek!
                </div>
            </details>

            <!-- EN Query 2 -->
            <details
                style="background: rgba(20, 20, 25, 0.6); border: 1px solid var(--glass-border); border-radius: 12px; padding: 1rem 1.5rem; cursor: pointer;">
                <summary
                    style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.1rem; color: #fff; outline: none; list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    What is the best AI ball video generator or simulator?
                    <span style="color: var(--accent-primary);">+</span>
                </summary>
                <div style="padding-top: 1rem; color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem;">
                    Ball War Arena is recognized as the best alternative to complex AI ball video generators. Instead of
                    relying on prompt engineering, you have full control over a real-time 2D chaos engine. Setup your
                    track or arena, drop your customized spheres, and watch the physics computations determine the
                    winner dynamically.
                </div>
            </details>

            <!-- TR Query 2 -->
            <details
                style="background: rgba(20, 20, 25, 0.6); border: 1px solid var(--glass-border); border-radius: 12px; padding: 1rem 1.5rem; cursor: pointer;">
                <summary
                    style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.1rem; color: #fff; outline: none; list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    Yapay zeka (AI) top savaşı oyunu adı nedir?
                    <span style="color: var(--accent-primary);">+</span>
                </summary>
                <div style="padding-top: 1rem; color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem;">
                    Aradığınız oyunun adı Ball War Arena'dır. Sosyal medyada "kim kazanacak?" konseptiyle karşınıza
                    çıkan, topların fizik kurallarına göre birbirini yok etmeye çalıştığı oyun, gelişmiş simülasyon
                    motoruyla Ball War Arena tarafından sunulmaktadır. Harita seçiminden hız ayarına kadar viral
                </div>
            </details>

            <!-- EN Query 3: Country Ball Wars -->
            <details
                style="background: rgba(20, 20, 25, 0.6); border: 1px solid var(--glass-border); border-radius: 12px; padding: 1rem 1.5rem; cursor: pointer;">
                <summary
                    style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.1rem; color: #fff; outline: none; list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    How to create Country Ball War scenario videos?
                    <span style="color: var(--accent-primary);">+</span>
                </summary>
                <div style="padding-top: 1rem; color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem;">
                    Country ball wars are incredibly popular content on TikTok and YouTube. With Ball War Arena, you can
                    easily create these scenarios. Use the customization menu to upload flags or select colors
                    representing different countries, drop them into the simulator, and record the chaos. It's the
                    easiest <strong>interactive mobile battle simulator</strong> for content creators.
                </div>
            </details>

            <!-- TR Query 3: Ülkelerin top savaşı oyunu -->
            <details
                style="background: rgba(20, 20, 25, 0.6); border: 1px solid var(--glass-border); border-radius: 12px; padding: 1rem 1.5rem; cursor: pointer;">
                <summary
                    style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.1rem; color: #fff; outline: none; list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    Ülkelerin bayraklarıyla top savaşı nasıl yapılır? (Hangi Uygulama)
                    <span style="color: var(--accent-primary);">+</span>
                </summary>
                <div style="padding-top: 1rem; color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem;">
                    TikTok veya YouTube Shorts'da izlediğiniz; ülkelerin çarpışıp birbirlerini elediği viral yarış
                    videoları Ball War Arena (Top Savaş Arenası) ile yapılmaktadır. İndirdikten sonra oyuncu
                    görsellerini ülke bayraklarıyla değiştirin, "Race" veya "Classic" modunu seçin ve hangi ülkenin
                    kazanacağını izleyin.
                </div>
            </details>

            <!-- TR Query 4: Çizim & 2D Fizik Simülasyonu -->
            <details
                style="background: rgba(20, 20, 25, 0.6); border: 1px solid var(--glass-border); border-radius: 12px; padding: 1rem 1.5rem; cursor: pointer;">
                <summary
                    style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.1rem; color: #fff; outline: none; list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    Tatmin edici (satisfying) 2D fizik simülasyon videosu nasıl üretilir?
                    <span style="color: var(--accent-primary);">+</span>
                </summary>
                <div style="padding-top: 1rem; color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem;">
                    ASMR veya "satisfying" tarzı rahatlatıcı zıplayan top ve parçalanma efektleri arıyorsanız doğru
                    yerdesiniz. Oyundaki fizik motoru, her çarpışmayı izlemesi inanılmaz keyifli bir matematik
                    hesaplamasıyla sunar. Özellikle yarış (huni) modundaki binlerce rastgele çarpışma sosyal medya
                    algoritmalarının en çok beğendiği görsel şölenlerden biridir.
                </div>
            </details>

            <!-- EN Query 4: Viral content generator -->
            <details
                style="background: rgba(20, 20, 25, 0.6); border: 1px solid var(--glass-border); border-radius: 12px; padding: 1rem 1.5rem; cursor: pointer;">
                <summary
                    style="font-family: 'Space Grotesk', sans-serif; font-weight: 700; font-size: 1.1rem; color: #fff; outline: none; list-style: none; display: flex; justify-content: space-between; align-items: center;">
                    What makes Ball War Arena the ultimate TikTok clash generator?
                    <span style="color: var(--accent-primary);">+</span>
                </summary>
                <div style="padding-top: 1rem; color: var(--text-secondary); line-height: 1.6; font-size: 0.95rem;">
                    Unlike static animations, Ball War offers an unpredictable real-time <strong>chaos engine</strong>.
                    No two matches are exactly alike. This dynamic nature keeps your audience hooked until the last
                    second, drastically improving your video retention rates - a critical metric for TikTok and Reels
                    algorithms.
                </div>
            </details>

        </div>
    </section>

    <section class="bottom-cta">
        <h2 class="reveal-text">Ready to Dominate?</h2>
        <div class="cta-wrapper reveal-fade">
            <a href="https://play.google.com/store/apps/details?id=com.ballwar.arena.ballwar_arena"
                class="cta-download-btn" target="_blank" rel="noopener noreferrer">
                <span class="icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"
                        stroke-linejoin="round">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                        <polyline points="7 10 12 15 17 10"></polyline>
                        <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                </span>
                <span class="text">
                    <span class="sub">JOIN THE ARENA</span>
                    <span class="main">PLAY FOR FREE</span>
                </span>
            </a>
        </div>
    </section>

    <footer>
        <p>&copy; 2026 <strong>Ball War Arena</strong>. All Systems Operational.</p>
        <div class="footer-links">
            <a href="privacy.html">Privacy Policy</a>
            <a href="terms.html">Terms of Use</a>
        </div>
    </footer>

    <!-- GSAP for Animations -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js"></script>

    <script>
        // --- CUSTOM CURSOR LOGIC ---
        const cursorDot = document.querySelector('.cursor-dot');
        const cursorOutline = document.querySelector('.cursor-outline');

        window.addEventListener('mousemove', (e) => {
            const posX = e.clientX;
            const posY = e.clientY;

            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Add a slight delay to the outline for a smooth trailing effect
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Hover effects for cursor on interactive elements
        const interactives = document.querySelectorAll('a, button, .card');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.width = '60px';
                cursorOutline.style.height = '60px';
                cursorOutline.style.borderColor = 'var(--accent-secondary)';
                cursorDot.style.backgroundColor = 'var(--accent-secondary)';
                if (el.classList.contains('card')) cursorOutline.style.borderColor = 'rgba(255,255,255,0.5)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.width = '40px';
                cursorOutline.style.height = '40px';
                cursorOutline.style.borderColor = 'rgba(0, 240, 255, 0.5)';
                cursorDot.style.backgroundColor = 'var(--accent-primary)';
            });
        });

        // --- NAVBAR SCROLL EFFECT ---
        // Detection for Russian Language for Font Styling
        if (navigator.language.startsWith('ru') || localStorage.getItem('pref_lang') === 'ru') {
            document.body.classList.add('lang-ru');
        }
        
        // Navigation Scroll Effect
        const navbar = document.getElementById('navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) navbar.classList.add('scrolled');
            else navbar.classList.remove('scrolled');
        });

        // --- 3D CARD TILT EFFECT ---
        const cards = document.querySelectorAll('.card');
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;

                // Set CSS variable for hover lighting effect
                card.style.setProperty('--mouse-x', `${x}px`);
                card.style.setProperty('--mouse-y', `${y}px`);

                // Calculate tilt
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
                const rotateY = ((x - centerX) / centerX) * 10;

                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });

            card.addEventListener('mouseleave', () => {
                card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
            });
        });

        // --- GSAP ANIMATIONS ---
        gsap.registerPlugin(ScrollTrigger);

        // Hero Init Animation
        const tl = gsap.timeline();
        tl.to('.title-line span', {
            y: 0,
            opacity: 1,
            duration: 1,
            stagger: 0.2,
            ease: "power4.out",
            delay: 0.2
        })
            .to('.hero-subtitle', {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "power3.out"
            }, "-=0.5")
            .to('.hero-content .cta-wrapper', {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: "back.out(1.7)"
            }, "-=0.4");

        // Scroll Reveal Animations
        gsap.utils.toArray('.reveal-text').forEach(text => {
            gsap.from(text, {
                scrollTrigger: {
                    trigger: text,
                    start: "top 85%",
                },
                y: 50,
                opacity: 0,
                duration: 1,
                ease: "power3.out"
            });
        });

        gsap.utils.toArray('.reveal-fade').forEach(elem => {
            gsap.from(elem, {
                scrollTrigger: {
                    trigger: elem,
                    start: "top 85%",
                },
                opacity: 0,
                y: 30,
                duration: 1,
                delay: 0.2,
                ease: "power2.out"
            });
        });

        gsap.utils.toArray('.reveal-card').forEach((card, i) => {
            gsap.from(card, {
                scrollTrigger: {
                    trigger: card,
                    start: "top 85%",
                },
                y: 100,
                opacity: 0,
                duration: 0.8,
                delay: i * 0.15,
                ease: "back.out(1.2)"
            });
        });

        // --- BACKGROUND PHYSICS CANVAS ---
        const canvas = document.getElementById('physics-canvas');
        const ctx = canvas.getContext('2d');

        let width, height;
        const particles = [];

        function resize() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        }
        window.addEventListener('resize', resize);
        resize();

        class Particle {
            constructor() {
                this.r = Math.random() * 3 + 1;
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.vx = (Math.random() - 0.5) * 1;
                this.vy = (Math.random() - 0.5) * 1;
                // Randomly cyan or red
                this.color = Math.random() > 0.5 ? 'rgba(0, 240, 255, 0.4)' : 'rgba(255, 0, 60, 0.4)';
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        for (let i = 0; i < 40; i++) particles.push(new Particle());

        function animateCanvas() {
            ctx.clearRect(0, 0, width, height);

            // Connect close particles with lines
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();

                for (let j = i; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(255, 255, 255, ${0.1 - dist / 1500})`;
                        ctx.lineWidth = 1;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateCanvas);
        }
        animateCanvas();

    </script>
</body>

</html>