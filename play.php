<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport"
        content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <title>BALL WAR | ARENA</title>
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link
        href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;900&family=Rajdhani:wght@500;700&family=Inter:wght@400;600;800;900&family=Montserrat:wght@400;700;900&display=swap"
        rel="stylesheet">
    <link rel="icon" href="logo.png">

    <style>
        :root {
            --primary: #ff6600;
            --accent: #00eaff;
            --dark: #1a1d21;
            --light-bg: #f2f4f8;
            --white: #ffffff;
            --surface: #ffffff;
            --border: #e1e4e8;
            --shadow: 0 10px 30px rgba(0, 0, 0, 0.05);
            --shadow-active: 0 15px 40px rgba(255, 102, 0, 0.2);
        }

        * {
            box-sizing: border-box;
            -webkit-tap-highlight-color: transparent;
        }

        body {
            margin: 0;
            background-color: var(--light-bg);
            color: var(--dark);
            font-family: 'Rajdhani', sans-serif;
            min-height: 100vh;
            display: flex;
            flex-direction: column;
            overflow-x: hidden;
            padding-bottom: 120px;
            /* Space for fixed bottom button */
        }

        /* Animated Tech Grid Background */
        body::before {
            content: "";
            position: absolute;
            top: -50px;
            left: -50px;
            width: calc(100% + 100px);
            height: calc(100% + 100px);
            background-image:
                linear-gradient(rgba(0, 0, 0, 0.04) 1px, transparent 1px),
                linear-gradient(90deg, rgba(0, 0, 0, 0.04) 1px, transparent 1px);
            background-size: 50px 50px;
            pointer-events: none;
            z-index: -1;
            /* Faster animation (10s) to be noticeable */
            animation: gridScroll 10s linear infinite;
        }

        @keyframes gridScroll {
            0% {
                transform: translate(0, 0);
            }

            100% {
                transform: translate(-25px, -25px);
            }
        }

        /* Strong Pulse Animation for Get Coins */
        @keyframes pulseGold {
            0% {
                box-shadow: 0 0 0 0 rgba(255, 200, 0, 0.7);
            }

            70% {
                box-shadow: 0 0 0 10px rgba(255, 200, 0, 0);
            }

            100% {
                box-shadow: 0 0 0 0 rgba(255, 200, 0, 0);
            }
        }

        /* Coin Badge UI */
        .coin-badge {
            position: absolute;
            top: 25px;
            right: 25px;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            transform: translateZ(0);
            will-change: transform, backdrop-filter;
            padding: 8px 16px;
            border-radius: 50px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 900;
            border: 1px solid rgba(0, 0, 0, 0.1);
            transition: transform 0.2s;
            cursor: pointer;
        }

        .coin-badge:active {
            transform: scale(0.95);
        }

        .coin-icon {
            width: 24px;
            height: 24px;
            background: linear-gradient(135deg, #ffd700, #ffaa00);
            border-radius: 50%;
            border: 2px solid #fff;
            box-shadow: 0 2px 5px rgba(255, 170, 0, 0.5);
            position: relative;
        }

        .coin-icon::after {
            content: "";
            position: absolute;
            top: 3px;
            left: 5px;
            width: 5px;
            height: 5px;
            background: rgba(255, 255, 255, 0.9);
            border-radius: 50%;
        }

        .coin-text {
            font-family: 'Orbitron', sans-serif;
            font-weight: 700;
            color: #1a1d21;
            font-size: 15px;
            letter-spacing: 1px;
        }

        /* Get Coins Button */
        .get-coins-btn {
            position: absolute;
            top: 75px;
            right: 25px;
            background: #1a1d21;
            color: #fff;
            padding: 8px 14px;
            border-radius: 30px;
            font-size: 10px;
            font-family: 'Orbitron', sans-serif;
            font-weight: 700;
            letter-spacing: 1px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            cursor: pointer;
            z-index: 900;
            display: flex;
            align-items: center;
            gap: 6px;
            transition: 0.2s;
            border: 1px solid rgba(255, 255, 255, 0.1);
            animation: pulseGold 2s infinite;
        }

        .get-coins-btn:active {
            transform: scale(0.95);
        }

        .get-coins-btn:hover {
            border-color: #ffd700;
        }

        /* Neon Input Focus */
        input[type="text"]:focus,
        select:focus {
            outline: none;
            border-color: var(--accent);
            box-shadow: 0 0 15px rgba(0, 234, 255, 0.3);
            transform: scale(1.02);
            transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
        }

        /* Mobile Optimization */
        @media (max-width: 480px) {
            .coin-badge {
                top: 10px;
                right: 15px;
                padding: 6px 12px;
            }

            .coin-text {
                font-size: 12px;
            }

            .get-coins-btn {
                top: 52px;
                right: 15px;
                padding: 6px 12px;
            }

            /* Push header down drastically */
            header {
                padding-top: 140px;
                text-align: left;
                padding-left: 20px;
            }

            h1 {
                font-size: 2.2rem;
            }

            .subtitle {
                letter-spacing: 2px;
                font-size: 0.8rem;
                margin-left: 2px;
            }
        }

        .container {
            width: 100%;
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
            display: flex;
            flex-direction: column;
            gap: 25px;
        }

        header {
            text-align: center;
            padding: 40px 0 20px;
        }

        h1 {
            font-family: 'Orbitron', sans-serif;
            margin: 0;
            font-size: 2.5rem;
            font-weight: 900;
            letter-spacing: 2px;
            color: var(--dark);
        }

        h1 span {
            color: var(--primary);
        }

        .subtitle {
            font-size: 0.9rem;
            letter-spacing: 4px;
            color: #889096;
            font-weight: 700;
            margin-top: 5px;
        }

        /* CARD SECTIONS */
        .section-title {
            font-family: 'Orbitron';
            font-size: 0.9rem;
            font-weight: 700;
            color: #1a1d21;
            margin-bottom: 15px;
            display: flex;
            align-items: center;
            gap: 10px;
            opacity: 0.8;
        }

        .section-title::after {
            content: "";
            flex: 1;
            height: 1px;
            background: var(--border);
        }

        /* PLAYER SETUP CARDS */
        .players-row {
            display: flex;
            gap: 15px;
        }

        .player-card {
            flex: 1;
            background: var(--surface);
            border-radius: 16px;
            padding: 15px;
            box-shadow: var(--shadow);
            border: 1px solid var(--border);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
            transition: 0.3s;
        }

        .player-card:active {
            transform: scale(0.98);
        }

        .avatar-circle {
            width: 70px;
            height: 70px;
            border-radius: 50%;
            background: #f0f2f5;
            border: 3px solid transparent;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            font-size: 2em;
            color: #ccc;
            position: relative;
            cursor: pointer;
            transition: 0.3s;
        }

        .avatar-circle img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: none;
        }

        .avatar-circle.has-img img {
            display: block;
        }

        .avatar-circle.has-img i {
            display: none;
        }

        .p1-border {
            border-color: #ff3c3c;
        }

        .p2-border {
            border-color: #00eaff;
        }

        .player-name-input {
            width: 100%;
            border: none;
            background: transparent;
            text-align: center;
            font-family: 'Rajdhani';
            font-weight: 700;
            font-size: 1.1rem;
            color: var(--dark);
            border-bottom: 2px solid transparent;
            padding-bottom: 5px;
            outline: none;
            transition: 0.3s;
        }

        .player-name-input:focus {
            border-bottom-color: var(--primary);
        }

        /* GAME MODE CARDS */
        .mode-scroll {
            display: flex;
            gap: 15px;
            overflow-x: auto;
            padding: 10px 5px 20px 5px;
            /* Space for shadow */
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
        }

        .mode-scroll::-webkit-scrollbar {
            display: none;
        }

        .mode-scroll {
            cursor: grab;
            user-select: none;
            position: relative;
        }

        /* Container for fade effect */
        .mode-scroll-wrapper {
            position: relative;
            width: 100%;
        }

        .mode-scroll-wrapper::after {
            content: "";
            position: absolute;
            top: 0;
            right: 0;
            height: 100%;
            width: 50px;
            background: linear-gradient(to right, transparent, var(--light-bg));
            pointer-events: none;
            z-index: 10;
        }

        .scroll-hint {
            position: absolute;
            right: 20px;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(255, 102, 0, 0.9);
            color: white;
            padding: 8px 15px;
            border-radius: 20px;
            font-size: 0.75rem;
            font-weight: 800;
            font-family: 'Orbitron';
            z-index: 20;
            pointer-events: none;
            display: flex;
            align-items: center;
            gap: 8px;
            opacity: 0;
            animation: fadeInOut 2s infinite;
            box-shadow: 0 4px 15px rgba(255, 102, 0, 0.3);
        }

        @keyframes fadeInOut {
            0%, 100% { opacity: 0.4; transform: translateY(-50%) translateX(5px); }
            50% { opacity: 1; transform: translateY(-50%) translateX(-5px); }
        }

        /* Hide hint on mobile and Zen mode */
        @media (max-width: 480px) {
            .scroll-hint, .mode-scroll-wrapper::after {
                display: none !important;
            }
            #mode-zen, .scroll-spacer {
                display: none !important;
            }
        }

        .mode-scroll:active {
            cursor: grabbing;
        }

        .scroll-spacer {
            min-width: 40px;
            height: 10px;
        }

        .mode-card {
            min-width: 160px;
            flex: 1;
            background: var(--surface);
            border-radius: 16px;
            overflow: hidden;
            box-shadow: var(--shadow);
            border: 1px solid var(--border);
            cursor: pointer;
            transition: all 0.2s ease;
            position: relative;
            touch-action: manipulation;
            z-index: 5;
        }

        .mode-card.active {
            border-width: 3px;
            border-color: var(--primary);
            box-shadow: var(--shadow-active);
            transform: translateY(-5px);
        }

        .mode-visual {
            height: 100px;
            background: #eee;
            position: relative;
            overflow: hidden;
        }

        /* VISUALS FOR MODES (CSS ART) */
        .visual-classic {
            background: linear-gradient(135deg, #1a1d21, #2c3e50);
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .visual-classic::before {
            content: "";
            width: 50px;
            height: 50px;
            border: 2px solid rgba(255, 255, 255, 0.2);
            border-radius: 50%;
        }

        .visual-classic::after {
            content: "";
            position: absolute;
            width: 6px;
            height: 6px;
            background: #fff;
            box-shadow: 15px -10px 0 #ff6600;
            border-radius: 50%;
        }

        .visual-football {
            background: linear-gradient(135deg, #11998e, #38ef7d);
        }

        .visual-football::before {
            content: "";
            position: absolute;
            top: 10px;
            bottom: 10px;
            left: 50%;
            border-left: 2px solid rgba(255, 255, 255, 0.4);
        }

        .visual-football::after {
            content: "";
            position: absolute;
            width: 30px;
            height: 30px;
            border: 2px solid rgba(255, 255, 255, 0.4);
            border-radius: 50%;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
        }

        .visual-race {
            background: linear-gradient(135deg, #f12711, #f5af19);
            display: flex;
            align-items: center;
            justify-content: center;
        }

        /* Funnel/Hourglass Shape for Race Mode Art */
        .visual-race::before {
            content: "";
            width: 0;
            height: 0;
            border-left: 20px solid transparent;
            border-right: 20px solid transparent;
            border-top: 30px solid rgba(255, 255, 255, 0.3);
            margin-bottom: 5px;
        }

        .visual-race::after {
            content: "";
            position: absolute;
            top: 60%;
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background: #fff;
            box-shadow: 0 0 10px rgba(255, 255, 255, 0.8);
            animation: fall 1.5s infinite ease-in;
        }

        @keyframes fall {
            0% {
                transform: translateY(-30px) scale(0.5);
                opacity: 0;
            }

            50% {
                opacity: 1;
            }

            100% {
                transform: translateY(30px) scale(1);
                opacity: 0;
            }
        }

        .visual-pixel {
            background: linear-gradient(180deg, #083035 50%, #350a0a 50%);
            position: relative;
            border-bottom: 4px solid var(--primary);
            /* Just to add some bottom weight like the screenshot UI bar */
        }

        /* Blue Player Dot (Top) */
        .visual-pixel::before {
            content: "";
            position: absolute;
            top: 25%;
            left: 50%;
            transform: translateX(-50%);
            width: 14px;
            height: 14px;
            background: #00eaff;
            border-radius: 50%;
            box-shadow: 0 0 8px #00eaff;
        }

        /* Red Player Dot (Bottom) */
        .visual-pixel::after {
            content: "";
            position: absolute;
            bottom: 25%;
            left: 50%;
            transform: translateX(-50%);
            width: 14px;
            height: 14px;
            background: #ff3c3c;
            border-radius: 50%;
            box-shadow: 0 0 8px #ff3c3c;
        }

        .visual-zen {
            background: radial-gradient(circle, #1a1a1a, #000);
            display: flex;
            align-items: center;
            justify-content: center;
        }

        .visual-zen::before {
            content: "";
            width: 40px;
            height: 40px;
            border: 2px solid #00eaff;
            border-radius: 50%;
            box-shadow: 0 0 15px #00eaff;
            animation: zen-breathe 3s infinite ease-in-out;
        }

        @keyframes zen-breathe {
            0%, 100% { transform: scale(0.8); opacity: 0.4; }
            50% { transform: scale(1.1); opacity: 1; }
        }

        .mode-title {
            font-family: 'Orbitron';
            font-weight: 700;
            font-size: 0.9rem;
            color: var(--dark);
        }

        .mode-desc {
            font-size: 0.7rem;
            color: #889096;
            margin-top: 4px;
        }

        /* ARENA SHAPE CONFIG */
        .shape-selector {
            display: flex;
            background: #fff;
            padding: 5px;
            border-radius: 12px;
            border: 1px solid var(--border);
            box-shadow: var(--shadow);
        }

        .shape-opt {
            flex: 1;
            text-align: center;
            padding: 12px;
            font-size: 0.85rem;
            font-weight: 700;
            border-radius: 8px;
            cursor: pointer;
            transition: 0.2s;
            color: #889096;
        }

        .shape-opt.active {
            background: var(--dark);
            color: #fff;
            box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
        }

        /* SPEED SELECTOR (For Race Mode) */
        .speed-selector {
            display: none;
            background: #fff;
            padding: 5px;
            border-radius: 12px;
            border: 1px solid var(--border);
            box-shadow: var(--shadow);
            margin-top: 10px;
        }

        .speed-opt {
            flex: 1;
            text-align: center;
            padding: 12px;
            font-size: 0.85rem;
            font-weight: 700;
            border-radius: 8px;
            cursor: pointer;
            transition: 0.2s;
            color: #889096;
        }

        .speed-opt.active {
            background: #ff6600;
            color: #fff;
            box-shadow: 0 4px 10px rgba(255, 102, 0, 0.3);
        }

        /* LOCKED BUTTON STATE */
        #btn-start.disabled-btn {
            background: #444;
            color: #888;
            cursor: not-allowed;
            box-shadow: none;
            opacity: 0.8;
            pointer-events: none;
        }

        /* START BUTTON */
        .bottom-bar {
            position: fixed;
            bottom: 0;
            left: 0;
            width: 100%;
            padding: 20px;
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            transform: translateZ(0);
            will-change: transform, backdrop-filter;
            border-top: 1px solid var(--border);
            display: flex;
            justify-content: center;
            z-index: 100;
        }

        #btn-start {
            width: 100%;
            max-width: 500px;
            background: var(--primary);
            color: white;
            border: none;
            padding: 18px;
            font-family: 'Orbitron';
            font-size: 1.2rem;
            font-weight: 900;
            border-radius: 12px;
            letter-spacing: 2px;
            box-shadow: 0 10px 20px rgba(255, 102, 0, 0.3);
            cursor: pointer;
            transition: 0.2s;
        }

        #btn-start:active {
            transform: scale(0.96);
        }

        /* HIDDEN INPUTS */
        .hidden-input {
            display: none;
        }

        .footer-links {
            text-align: center;
            opacity: 0.5;
            font-size: 0.75rem;
            margin-top: 20px;
        }

        .footer-links a {
            color: var(--dark);
            margin: 0 10px;
            text-decoration: none;
            font-weight: 700;
        }

        /* Modern Russian Font Overrides */
        body.lang-ru {
            font-family: 'Montserrat', sans-serif !important;
        }

        body.lang-ru h1,
        body.lang-ru .section-title,
        body.lang-ru .mode-title,
        body.lang-ru .shape-opt,
        body.lang-ru .speed-opt,
        body.lang-ru #btn-start,
        body.lang-ru .coin-text {
            font-family: 'Montserrat', sans-serif !important;
            font-weight: 900 !important;
            letter-spacing: 0.5px !important;
        }

        body.lang-ru .subtitle,
        body.lang-ru .mode-desc {
            font-family: 'Montserrat', sans-serif !important;
            font-weight: 400 !important;
            letter-spacing: 1px !important;
        }

        /* Language Selector (PC only) */
        .lang-selector {
            position: absolute;
            top: 25px;
            left: 25px;
            display: flex;
            gap: 10px;
            z-index: 1000;
        }

        .lang-btn {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            border: 1px solid var(--border);
            padding: 8px 12px;
            border-radius: 12px;
            font-family: 'Orbitron', sans-serif;
            font-size: 0.75rem;
            font-weight: 700;
            cursor: pointer;
            transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
            color: var(--dark);
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
            display: flex;
            align-items: center;
            gap: 5px;
        }

        .lang-btn:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 12px rgba(0, 0, 0, 0.1);
        }

        .lang-btn.active {
            background: var(--dark);
            color: #fff;
            border-color: var(--dark);
            box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
        }

        .lang-btn img {
            width: 16px;
            height: 12px;
            object-fit: contain;
            border-radius: 2px;
        }

        @media (max-width: 480px) {
            .lang-selector {
                display: none !important;
            }
        }
    </style>
</head>

<body>

    <!-- Language Selector (PC only) -->
    <div class="lang-selector" id="pc-lang-selector">
        <div class="lang-btn" id="lang-en" onclick="setLanguage('en')">
            <img src="https://flagcdn.com/w20/gb.png" alt="EN"> EN
        </div>
        <div class="lang-btn" id="lang-ru" onclick="setLanguage('ru')">
            <img src="https://flagcdn.com/w20/ru.png" alt="RU"> RU
        </div>
    </div>

    <!-- Coin System UI -->
    <div class="coin-badge">
        <div class="coin-icon"></div>
        <div class="coin-text">0</div>
    </div>

    <!-- Get Coins Button -->
    <div class="get-coins-btn" id="btn-get-coins">
        GET COINS <span style="color: #ffd700;">+15</span>
    </div>


    <style>
        /* NEW COLOR PALETTE UI */
        .color-picker-row {
            display: flex;
            gap: 12px;
            justify-content: center;
            margin-top: 15px;
            margin-bottom: 5px;
            background: #f7f9fc;
            padding: 10px;
            border-radius: 12px;
            flex-wrap: wrap;
            /* Safety for small screens */
        }

        .color-swatch {
            width: 32px;
            height: 32px;
            border-radius: 50%;
            cursor: pointer;
            border: 3px solid transparent;
            transition: all 0.2s cubic-bezier(0.4, 0.0, 0.2, 1);
            position: relative;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }

        .color-swatch:active {
            transform: scale(0.9);
        }

        .color-swatch.active {
            border-color: #fff;
            transform: scale(1.15);
            box-shadow: 0 0 0 2px var(--dark), 0 8px 15px rgba(0, 0, 0, 0.2);
            z-index: 2;
        }

        /* Checkmark for active state */
        .color-swatch.active::after {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 8px;
            height: 14px;
            border: solid white;
            border-width: 0 3px 3px 0;
            transform: translate(-50%, -60%) rotate(45deg);
            filter: drop-shadow(0 1px 1px rgba(0, 0, 0, 0.3));
        }

        .remove-btn {
            font-size: 0.65rem;
            color: #ff2a2a;
            text-transform: uppercase;
            font-weight: 700;
            margin-top: 8px;
            cursor: pointer;
            background: rgba(255, 42, 42, 0.1);
            padding: 4px 8px;
            border-radius: 6px;
            display: none;
            /* Hidden by default */
        }
    </style>

    <!-- NEW COLOR MODAL -->
    <div id="color-modal-overlay"
        style="display:none; position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.5); z-index:9999; backdrop-filter:blur(5px); transform:translateZ(0); will-change:transform,backdrop-filter; align-items:center; justify-content:center;">
        <div
            style="background:#fff; padding:25px; border-radius:20px; width:90%; max-width:350px; box-shadow:0 10px 40px rgba(0,0,0,0.2); animation: popIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px;">
                <span style="font-family:'Orbitron'; font-weight:900; font-size:1.2rem; color:var(--dark);">SELECT
                    COLOR</span>
                <div onclick="closeColorModal()"
                    style="width:30px; height:30px; background:#f0f2f5; border-radius:50%; display:flex; align-items:center; justify-content:center; cursor:pointer; font-weight:bold; color:#888;">
                    ✕</div>
            </div>

            <div id="modal-palette-container" style="display:flex; flex-wrap:wrap; gap:15px; justify-content:center;">
                <!-- Swatches injected via JS -->
            </div>
        </div>
    </div>
    <style>
        @keyframes popIn {
            from {
                transform: scale(0.8);
                opacity: 0;
            }

            to {
                transform: scale(1);
                opacity: 1;
            }
        }
    </style>


    <div class="container">
        <header>
            <div
                style="font-size: 0.75rem; letter-spacing: 6px; color: #889096; font-weight: 700; margin-bottom: -5px; opacity: 0.8;">
                MADE WITH</div>
            <h1>BALL<span>WAR</span></h1>
            <div class="subtitle">ARENA</div>
        </header>

        <!-- PLAYERS SECTION -->
        <div id="section-combatants">
            <div class="section-title">COMBATANTS</div>
            <div class="players-row">
                <!-- P1 -->
                <div class="player-card" id="card-p1">
                    <div class="avatar-circle p1-border" id="avatar-1">
                        <span>P1</span>
                        <img id="preview-1" alt="">
                    </div>
                    <input type="text" id="name-1" class="player-name-input" value="PLAYER 1" maxlength="15">

                    <!-- P1 Uses new Color Button -->
                    <div onclick="openColorModal(1)"
                        style="margin-top:10px; background:#f7f9fc; padding:8px 12px; border-radius:50px; display:flex; align-items:center; gap:8px; cursor:pointer;">
                        <div id="p1-color-indicator"
                            style="width:20px; height:20px; border-radius:50%; background:#ff2a2a; border:2px solid rgba(0,0,0,0.1);">
                        </div>
                        <span
                            style="font-size:0.7rem; font-weight:700; color:#555; font-family:'Orbitron';">COLOR</span>
                    </div>

                    <input type="hidden" id="color-1" value="#ff2a2a">
                    <div id="btn-remove-1" class="remove-btn" onclick="removeImage(1)">Remove Image</div>
                    <div
                        style="font-size: 0.65rem; color: #889096; text-transform:uppercase; font-weight: 700; margin-top: 5px;">
                        Tap Icon to Edit</div>
                    <input type="file" id="input-1" class="hidden-input" accept="image/*">
                </div>

                <!-- P2 -->
                <div class="player-card" id="card-p2">
                    <div class="avatar-circle p2-border" id="avatar-2">
                        <span>P2</span>
                        <img id="preview-2" alt="">
                    </div>
                    <input type="text" id="name-2" class="player-name-input" value="PLAYER 2" maxlength="15">

                    <!-- P2 Uses new Color Button -->
                    <div onclick="openColorModal(2)"
                        style="margin-top:10px; background:#f7f9fc; padding:8px 12px; border-radius:50px; display:flex; align-items:center; gap:8px; cursor:pointer;">
                        <div id="p2-color-indicator"
                            style="width:20px; height:20px; border-radius:50%; background:#00f0ff; border:2px solid rgba(0,0,0,0.1);">
                        </div>
                        <span
                            style="font-size:0.7rem; font-weight:700; color:#555; font-family:'Orbitron';">COLOR</span>
                    </div>

                    <input type="hidden" id="color-2" value="#00f0ff">
                    <div id="btn-remove-2" class="remove-btn" onclick="removeImage(2)">Remove Image</div>
                    <div
                        style="font-size: 0.65rem; color: #889096; text-transform:uppercase; font-weight: 700; margin-top: 5px;">
                        Tap Icon to Edit</div>
                    <input type="file" id="input-2" class="hidden-input" accept="image/*">
                </div>
            </div>
            <!-- Trail Settings -->
            <div
                style="margin-top: 15px; display: flex; align-items: center; justify-content: center; gap: 15px; background: #fff; padding: 15px; border-radius: 16px; border: 1px solid var(--border); box-shadow: var(--shadow);">
                <div style="display: flex; flex-direction: column;">
                    <span
                        style="font-size: 0.85rem; font-weight: 800; color: #1a1d21; font-family:'Orbitron'; letter-spacing: 1px;">BATTLE
                        TRAILS</span>
                    <span id="trail-status-text"
                        style="font-size: 0.65rem; font-weight: 700; color: #889096; text-transform: uppercase;">ACTIVE</span>
                    <label class="switch" style="position: relative; display: inline-block; width: 62px; height: 32px;">
                        <input type="checkbox" id="trail-toggle" checked style="opacity: 0; width: 0; height: 0;">
                        <span class="slider"
                            style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #e1e4e8; transition: .4s; border-radius: 34px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);"></span>
                    </label>
                </div>

                <!-- Glow Settings -->
                <div
                    style="margin-top: 15px; display: flex; align-items: center; justify-content: center; gap: 15px; background: #fff; padding: 15px; border-radius: 16px; border: 1px solid var(--border); box-shadow: var(--shadow);">
                    <div style="display: flex; flex-direction: column;">
                        <span
                            style="font-size: 0.85rem; font-weight: 800; color: #1a1d21; font-family:'Orbitron'; letter-spacing: 1px;">BALL
                            GLOW</span>
                        <span id="glow-status-text"
                            style="font-size: 0.65rem; font-weight: 700; color: #889096; text-transform: uppercase;">ACTIVE</span>
                    </div>
                    <label class="switch" style="position: relative; display: inline-block; width: 62px; height: 32px;">
                        <input type="checkbox" id="glow-toggle" checked style="opacity: 0; width: 0; height: 0;">
                        <span class="slider"
                            style="position: absolute; cursor: pointer; top: 0; left: 0; right: 0; bottom: 0; background-color: #e1e4e8; transition: .4s; border-radius: 34px; box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);"></span>
                    </label>
                </div>
                <style>
                    .switch {
                        vertical-align: middle;
                    }

                    .slider:before {
                        position: absolute;
                        content: "";
                        height: 24px;
                        width: 24px;
                        left: 4px;
                        bottom: 4px;
                        background-color: white;
                        transition: .4s;
                        border-radius: 50%;
                        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
                    }

                    #trail-toggle:checked+.slider,
                    #glow-toggle:checked+.slider {
                        background-color: #00eaff;
                        box-shadow: 0 0 15px rgba(0, 234, 255, 0.4);
                    }

                    #trail-toggle:checked+.slider:before,
                    #glow-toggle:checked+.slider:before {
                        transform: translateX(30px);
                    }

                    #trail-toggle:focus+.slider,
                    #glow-toggle:focus+.slider {
                        box-shadow: 0 0 1px #00eaff;
                    }
                </style>
            </div>
        </div>

        <!-- GAME MODE SECTION -->
        <div>
            <div class="section-title">SELECT OPERATION</div>
            <div class="mode-scroll-wrapper">
                <div id="scroll-hint-box" class="scroll-hint">SLIDE <i class="fas fa-arrow-right"></i></div>
                <div class="mode-scroll">

                <!-- Classic -->
                <div class="mode-card active" id="mode-classic">
                    <div class="mode-visual visual-classic"></div>
                    <div class="mode-info">
                        <div class="mode-title">CLASSIC</div>
                        <div class="mode-desc">Standard Combat</div>
                    </div>
                </div>

                <!-- Football -->
                <div class="mode-card" id="mode-football">
                    <div class="mode-visual visual-football"></div>
                    <div class="mode-info">
                        <div class="mode-title">FOOTBALL</div>
                        <div class="mode-desc">Score 3 goals to win!</div>
                    </div>
                </div>

                <!-- RACE MODE -->
                <div class="mode-card" id="mode-race">
                    <div class="mode-visual visual-race"></div>
                    <div class="mode-info">
                        <div class="mode-title">RACE</div>
                        <div class="mode-desc">Fall through the funnel!</div>
                    </div>
                </div>

                <!-- Pixel -->
                <div class="mode-card" id="mode-conquest">
                    <div class="mode-visual visual-pixel"></div>
                    <div class="mode-info">
                        <div class="mode-title">PIXEL</div>
                        <div class="mode-desc">Paint the Arena</div>
                    </div>
                </div>

                <!-- Zen -->
                <div class="mode-card" id="mode-zen" onclick="if(!window.isDragging) window.location.href='/zen.html'">
                    <div class="mode-visual visual-zen"></div>
                    <div class="mode-info">
                        <div class="mode-title">ZEN</div>
                        <div class="mode-desc">Satisfying Patterns</div>
                    </div>
                </div>

                <div class="scroll-spacer"></div>

            </div>
            </div>
        </div>

        <!-- ARENA SHAPE SECTION -->
        <div>
            <div class="section-title">GEOMETRY</div>
            <div class="shape-selector">
                <div class="shape-opt active" id="arena-circle">CIRCLE</div>
                <div class="shape-opt" id="arena-square">SQUARE</div>
                <div class="shape-opt" id="arena-funnel" style="display:none">FUNNEL</div>
            </div>
        </div>

        <!-- RACE SPEED SECTION -->
        <div id="race-speed-section" style="display:none">
            <div class="section-title">RACE SPEED</div>
            <div class="speed-selector" style="display:flex">
                <div class="speed-opt active" id="speed-1">NORMAL</div>
                <div class="speed-opt" id="speed-1.5">FAST</div>
                <div class="speed-opt" id="speed-2">TURBO</div>
            </div>
        </div>

    </div>

    <div class="footer-links">
        <a href="privacy.html">Privacy</a>
        <a href="terms.html">Terms</a>
    </div>

    <!-- BOTTOM FLOATING ACTION -->
    <div class="bottom-bar">
        <button id="btn-start">
            DEPLOY TO ARENA <span
                style="display:block; font-size: 0.7em; margin-top: 2px; color: #ffeb3b; font-weight: 700;">COST: 10
                COINS</span>
        </button>
    </div>

    <input type="hidden" id="seed-input" value="">

    <input type="hidden" id="seed-input" value="">
    
    <script>
        // --- LOCALIZATION SYSTEM ---
        let isRU = localStorage.getItem('pref_lang') === 'ru' || 
                  (localStorage.getItem('pref_lang') === null && navigator.language.startsWith('ru'));
        
        const setLanguage = (lang) => {
            localStorage.setItem('pref_lang', lang);
            window.location.reload();
        };

        // Hide if in Flutter App (Phone)
        const channel = window.FlutterApp || (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.FlutterApp);
        if (channel) {
            document.getElementById('pc-lang-selector').style.display = 'none';
        }

        const updateLangButtons = () => {
            const btnEn = document.getElementById('lang-en');
            const btnRu = document.getElementById('lang-ru');
            if (!btnEn || !btnRu) return;
            
            if (isRU) {
                btnRu.classList.add('active');
                btnEn.classList.remove('active');
            } else {
                btnEn.classList.add('active');
                btnRu.classList.remove('active');
            }
        };

        const TRANSLATIONS = {
            ru: {
                made_with: "СОЗДАНО С",
                get_coins_btn: "ПОЛУЧИТЬ МОНЕТЫ <span style='color: #ffd700;'>+15</span>",
                combatants: "БОЙЦЫ",
                color: "ЦВЕТ",
                remove_img: "УДАЛИТЬ ФОТО",
                tap_to_edit: "НАЖМИТЕ ДЛЯ ВЫБОРА",
                battle_trails: "СЛЕДЫ БОЯ",
                ball_glow: "СВEЧЕНИЕ",
                active: "ВКЛЮЧЕНО",
                disabled: "ОТКЛЮЧЕНО",
                select_operation: "ВЫБОР ОПЕРАЦИИ",
                classic: "КЛАССИКА",
                classic_desc: "Обычный бой",
                football: "ФУТБОЛ",
                football_desc: "Забей 3 гола для победы!",
                race: "ГОНКА",
                race_desc: "Пройди сквозь воронку!",
                pixel: "ПИКСЕЛЬ",
                pixel_desc: "Закрась арену",
                zen: "ДЗЕН",
                zen_desc: "Успокаивающие узоры",
                geometry: "ГЕОМЕТРИЯ",
                circle: "КРУГ",
                square: "КВАДРАТ",
                race_speed_title: "СКОРОСТЬ ГОНКИ",
                speed_normal: "НОРМА",
                speed_fast: "БЫСТРО",
                speed_turbo: "ТУРБО",
                btn_start_deploy: "В БОЙ!",
                btn_start_cost: "ЦЕНА: 10 МОНЕТ",
                btn_start_locked: "🔒 ЗАКРЫТО",
                btn_start_insufficient: "НЕДОСТАТОЧНО МОНЕТ",
                insufficient_alert: "Недостаточно монет! Вам нужно 10 монет для боя. Посмотрите рекламу, чтобы заработать еще!",
                reward_received: "Награда получена! +15 монет",
                no_ads_fallback: "Google не нашел рекламу, но вот ваши монеты! +15 монет",
                select_color_modal: "ВЫБЕРИТЕ ЦВЕТ",
                deploying: "ЗАГРУЗКА...",
                privacy: "Приватность",
                terms: "Условия"
            }
        };

        const T = (key) => {
            if (!isRU) return null;
            return TRANSLATIONS.ru[key] || null;
        };

        const applyLocalization = () => {
            if (!isRU) return;
            
            document.body.classList.add('lang-ru');
            
            // Header
            document.querySelector('header div').innerText = T('made_with');
            // document.querySelector('h1').innerHTML = 'БОЙ<span>ШАРОВ</span>'; // Optional brand translation
            
            // Coins
            document.getElementById('btn-get-coins').innerHTML = T('get_coins_btn');
            
            // Titles
            const titles = document.querySelectorAll('.section-title');
            if(titles[0]) titles[0].innerText = T('combatants');
            if(titles[1]) titles[1].innerText = T('select_operation');
            if(titles[2]) titles[2].innerText = T('geometry');
            if(titles[3]) titles[3].innerText = T('race_speed_title');

            // Player Cards
            document.querySelectorAll('.player-card').forEach(card => {
                const colorSpan = card.querySelector('span[style*="font-family:\'Orbitron\'"]');
                if(colorSpan) colorSpan.innerText = T('color');
                
                const removeBtn = card.querySelector('.remove-btn');
                if(removeBtn) removeBtn.innerText = T('remove_img');
                
                const tapDiv = card.querySelector('div[style*="font-size: 0.65rem"]');
                if(tapDiv) tapDiv.innerText = T('tap_to_edit');
            });

            // Switches
            const trailLabels = document.querySelectorAll('span[style*="letter-spacing: 1px"]');
            if(trailLabels[0]) trailLabels[0].innerText = T('battle_trails');
            if(trailLabels[1]) trailLabels[1].innerText = T('ball_glow');

            // Modes
            const modes = document.querySelectorAll('.mode-card');
            if(modes[0]) {
                modes[0].querySelector('.mode-title').innerText = T('classic');
                modes[0].querySelector('.mode-desc').innerText = T('classic_desc');
            }
            if(modes[1]) {
                modes[1].querySelector('.mode-title').innerText = T('football');
                modes[1].querySelector('.mode-desc').innerText = T('football_desc');
            }
            if(modes[2]) {
                modes[2].querySelector('.mode-title').innerText = T('race');
                modes[2].querySelector('.mode-desc').innerText = T('race_desc');
            }
            if(modes[3]) {
                modes[3].querySelector('.mode-title').innerText = T('pixel');
                modes[3].querySelector('.mode-desc').innerText = T('pixel_desc');
            }
            if(modes[4]) {
                modes[4].querySelector('.mode-title').innerText = T('zen');
                modes[4].querySelector('.mode-desc').innerText = T('zen_desc');
            }

            // Geometry
            document.getElementById('arena-circle').innerText = T('circle');
            document.getElementById('arena-square').innerText = T('square');

            // Speed
            document.getElementById('speed-1').innerText = T('speed_normal');
            document.getElementById('speed-1.5').innerText = T('speed_fast');
            document.getElementById('speed-2').innerText = T('speed_turbo');

            // Modal
            const modalTitle = document.querySelector('#color-modal-overlay span');
            if(modalTitle) modalTitle.innerText = T('select_color_modal');

            // Footer
            const footerLinks = document.querySelectorAll('.footer-links a');
            if(footerLinks[0]) footerLinks[0].innerText = T('privacy');
            if(footerLinks[1]) footerLinks[1].innerText = T('terms');
        };

        // --- COIN SYSTEM LOGIC ---
        // Initialize coins: 0 for new players to encourage first ad watch
        let coins = localStorage.getItem('ballwar_coins') ? parseInt(localStorage.getItem('ballwar_coins')) : 0;
        const COST_PER_GAME = 10;
        const AD_REWARD = 15;

        const updateCoinDisplay = () => {
            document.querySelector('.coin-text').innerText = coins.toLocaleString();
            localStorage.setItem('ballwar_coins', coins);
            checkStartButton();
        };

        const checkStartButton = () => {
            const btn = document.getElementById('btn-start');
            const costText = isRU ? T('btn_start_cost') : 'COST: 10 COINS';
            const costSpan = `<span style="display:block; font-size: 0.7em; margin-top: 2px; color: #ffeb3b; font-weight: 700;">${costText}</span>`;
            
            const lockedText = isRU ? T('btn_start_insufficient') : 'INSUFFICIENT COINS';
            const lockedSpan = `<span style="display:block; font-size: 0.7em; margin-top: 2px; color: #ff6666; font-weight: 700;">${lockedText}</span>`;

            if (coins < COST_PER_GAME) {
                btn.classList.add('disabled-btn');
                btn.innerHTML = (isRU ? T('btn_start_locked') : '🔒 LOCKED') + lockedSpan;
            } else {
                btn.classList.remove('disabled-btn');
                btn.innerHTML = (isRU ? T('btn_start_deploy') : 'DEPLOY TO ARENA') + costSpan;
            }
        };

        updateCoinDisplay();

        // Exposed function for Flutter to call when Ad is watched
        window.addCoins = (amount, isFallback = false) => {
            coins += parseInt(amount);
            updateCoinDisplay();
            const badge = document.querySelector('.coin-badge');
            badge.style.transform = "scale(1.2)";
            setTimeout(() => badge.style.transform = "scale(1)", 200);

            if (isFallback) {
                alert(isRU ? T('no_ads_fallback') : "Google couldn't find an ad, but here are your coins anyway! +" + amount + " Coins");
            } else {
                alert(isRU ? T('reward_received') : "Reward Received! +" + amount + " Coins");
            }
        };

        const requestAd = () => {
            console.log("showAd");
            const channel = window.FlutterApp || (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.FlutterApp);
            if (channel) {
                if (window.FlutterApp) { window.FlutterApp.postMessage('showAd'); }
                else { window.webkit.messageHandlers.FlutterApp.postMessage('showAd'); }
            } else {
                if (!window.navigator.userAgent.includes('wv') && !window.FlutterApp) {
                    console.log("Browser Mode: Simulating Reward");
                    setTimeout(() => window.addCoins(AD_REWARD), 1000);
                }
            }
        };

        document.getElementById('btn-get-coins').onclick = requestAd;

        // --- GAME LOGIC --- 

        // localStorage.removeItem('fighter1_img'); // Removed to persist images
        // localStorage.removeItem('fighter2_img');

        // Image Handling
        window.handleFlutterImage = function (playerId, dataUrl) {
            const preview = document.getElementById('preview-' + playerId);
            const avatarDiv = document.getElementById('avatar-' + playerId);

            if (preview && avatarDiv) {
                const img = new Image();
                img.onload = () => {
                    const canvas = document.createElement('canvas');
                    const MAX_SIZE = 400;
                    let width = img.width;
                    let height = img.height;
                    const scale = MAX_SIZE / Math.max(width, height);
                    if (scale < 1) { width *= scale; height *= scale; }
                    canvas.width = width; canvas.height = height;
                    const ctx = canvas.getContext('2d');
                    ctx.drawImage(img, 0, 0, width, height);
                    const resizedUrl = canvas.toDataURL('image/png');

                    preview.src = resizedUrl;
                    avatarDiv.classList.add('has-img');
                    localStorage.setItem('fighter' + playerId + '_img', resizedUrl);
                };
                img.src = dataUrl;
            }
        };

        function setupFighterInput(id) {
            const avatarDiv = document.getElementById('avatar-' + id);
            const input = document.getElementById('input-' + id);
            if (!avatarDiv || !input) return;

            avatarDiv.onclick = () => {
                const channel = window.FlutterApp || (window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.FlutterApp);
                if (channel) {
                    if (window.FlutterApp) { window.FlutterApp.postMessage('pickImage:' + id); }
                    else { window.webkit.messageHandlers.FlutterApp.postMessage('pickImage:' + id); }
                } else {
                    input.click();
                }
            };

            input.onchange = (e) => {
                const file = e.target.files[0];
                if (!file) return;
                const reader = new FileReader();
                reader.onload = (ev) => { window.handleFlutterImage(id, ev.target.result); };
                reader.readAsDataURL(file);
            };
        }

        setupFighterInput(1);
        setupFighterInput(2);

        // Mode & Shape Logic
        let selectedArena = 'circle';
        let selectedMode = 'classic';

        const btnArenaCircle = document.getElementById('arena-circle');
        const btnArenaSquare = document.getElementById('arena-square');

        btnArenaCircle.onclick = () => {
            if (selectedMode !== 'football') { // Safety check
                selectedArena = 'circle';
                btnArenaCircle.classList.add('active');
                btnArenaSquare.classList.remove('active');
            }
        };
        btnArenaSquare.onclick = () => {
            if (selectedMode === 'football') return;
            selectedArena = 'square';
            btnArenaSquare.classList.add('active');
            btnArenaCircle.classList.remove('active');
        };

        const modeClassic = document.getElementById('mode-classic');
        const modeFootball = document.getElementById('mode-football');
        const modeConquest = document.getElementById('mode-conquest');
        const modeRace = document.getElementById('mode-race');

        function setArenaShapeAccess(enabled) {
            btnArenaSquare.style.opacity = enabled ? "1" : "0.3";
            btnArenaSquare.style.pointerEvents = enabled ? "auto" : "none";
            btnArenaCircle.style.opacity = enabled ? "1" : "0.3";
            btnArenaCircle.style.pointerEvents = enabled ? "auto" : "none";
        }

        modeClassic.onclick = () => {
            selectedMode = 'classic';
            modeClassic.classList.add('active');
            modeFootball.classList.remove('active');
            modeConquest.classList.remove('active');
            modeRace.classList.remove('active');
            setArenaShapeAccess(true);
        };

        modeFootball.onclick = () => {
            selectedMode = 'football';
            modeFootball.classList.add('active');
            modeClassic.classList.remove('active');
            modeConquest.classList.remove('active');
            modeRace.classList.remove('active');

            // Restore logic
            selectedArena = 'circle';
            btnArenaCircle.classList.add('active');
            btnArenaSquare.classList.remove('active');
            setArenaShapeAccess(true);
        };

        modeConquest.onclick = () => {
            selectedMode = 'conquest';
            modeConquest.classList.add('active');
            modeClassic.classList.remove('active');
            modeFootball.classList.remove('active');
            modeRace.classList.remove('active');

            selectedArena = 'square';
            btnArenaSquare.classList.add('active');
            btnArenaCircle.classList.remove('active');
            setArenaShapeAccess(false);
        };

        modeRace.onclick = () => {
            selectedMode = 'race';
            modeRace.classList.add('active');
            modeClassic.classList.remove('active');
            modeFootball.classList.remove('active');
            modeConquest.classList.remove('active');

            selectedArena = 'funnel';
            // Visual Updates for Arena Selector (Force Hidden Funnel or just disable others)
            btnArenaCircle.classList.remove('active');
            btnArenaSquare.classList.remove('active');
            setArenaShapeAccess(false);

            // Show Speed Selection
            document.getElementById('race-speed-section').style.display = 'block';
        };

        // Reset speed on other modes
        const resetSpeedSection = () => {
            document.getElementById('race-speed-section').style.display = 'none';
        };

        modeClassic.addEventListener('click', resetSpeedSection);
        modeFootball.addEventListener('click', resetSpeedSection);
        modeConquest.addEventListener('click', resetSpeedSection);

        // Mode Selector Logic
        let selectedSpeed = 1.0;
        document.querySelectorAll('.speed-opt').forEach(opt => {
            opt.onclick = () => {
                document.querySelectorAll('.speed-opt').forEach(o => o.classList.remove('active'));
                opt.classList.add('active');
                selectedSpeed = parseFloat(opt.id.replace('speed-', ''));
            };
        });

        // --- MOUSE DRAG TO SCROLL ---
        const slider = document.querySelector('.mode-scroll');
        let isDown = false;
        let startX;
        let scrollLeft;
        window.isDragging = false;

        slider.addEventListener('mousedown', (e) => {
            isDown = true;
            window.isDragging = false;
            slider.style.cursor = 'grabbing';
            startX = e.pageX - slider.offsetLeft;
            scrollLeft = slider.scrollLeft;
        });
        slider.addEventListener('mouseleave', () => {
            isDown = false;
            slider.style.cursor = 'grab';
        });
        slider.addEventListener('mouseup', () => {
            isDown = false;
            slider.style.cursor = 'grab';
            // Small delay to ensure click event knows we were dragging
            setTimeout(() => { window.isDragging = false; }, 50);
        });
        slider.addEventListener('mousemove', (e) => {
            if (!isDown) return;
            e.preventDefault();
            const x = e.pageX - slider.offsetLeft;
            const walk = (x - startX) * 2; 
            if (Math.abs(walk) > 5) {
                window.isDragging = true;
                const hint = document.getElementById('scroll-hint-box');
                if (hint) hint.style.display = 'none';
            }
            slider.scrollLeft = scrollLeft - walk;
        });

        // Hide hint on actual scroll too
        slider.addEventListener('scroll', () => {
             const hint = document.getElementById('scroll-hint-box');
             if (hint && slider.scrollLeft > 20) hint.style.display = 'none';
        });

        // Initial check for PC/Desktop
        if (window.innerWidth > 480) {
            document.getElementById('scroll-hint-box').style.opacity = "1";
        }

        document.getElementById('btn-start').onclick = () => {
            // CHECK COINS
            if (coins < COST_PER_GAME) {
                alert(isRU ? T('insufficient_alert') : "Insufficient Coins! You need " + COST_PER_GAME + " coins to battle. Watch an ad to earn more!");
                return;
            }

            const f1_name = document.getElementById('name-1').value || "Player 1";
            const f2_name = document.getElementById('name-2').value || "Player 2";
            const f1_img = localStorage.getItem('fighter1_img') || null;
            const f2_img = localStorage.getItem('fighter2_img') || null;
            const f1_color = document.getElementById('color-1').value;
            const f2_color = document.getElementById('color-2').value;

            const data = {
                fighters: [
                    { id: 1, name: f1_name, img: f1_img, color: f1_color },
                    { id: 2, name: f2_name, img: f2_img, color: f2_color }
                ],
                img1: f1_img,
                img2: f2_img,
                name1: f1_name,
                name2: f2_name,
                p1_color: f1_color,
                p2_color: f2_color,
                arena_shape: selectedArena,
                game_mode: selectedMode,
                game_speed: selectedSpeed,
                trail_enabled: document.getElementById('trail-toggle').checked,
                glow_enabled: document.getElementById('glow-toggle').checked,
                seed: document.getElementById('seed-input').value || Math.random().toString(36)
            };

            try {
                // SAVE DATA FIRST
                localStorage.setItem('ballWarData', JSON.stringify(data));

                // SAVE PREFERENCES
                localStorage.setItem('pref_name1', f1_name);
                localStorage.setItem('pref_name2', f2_name);
                localStorage.setItem('pref_color1', f1_color);
                localStorage.setItem('pref_color2', f2_color);
                localStorage.setItem('pref_mode', selectedMode);
                localStorage.setItem('pref_arena', selectedArena);
                localStorage.setItem('pref_trail', document.getElementById('trail-toggle').checked);
                localStorage.setItem('pref_glow', document.getElementById('glow-toggle').checked);

                // DEDUCT COINS
                coins -= COST_PER_GAME;
                updateCoinDisplay();

                // UI Feedback for slight transition freeze
                const btn = document.getElementById('btn-start');
                btn.innerText = isRU ? T('deploying') : "DEPLOYING...";
                btn.classList.add('disabled-btn');

                setTimeout(() => {
                    window.location.href = 'arena.html';
                }, 50);
            } catch (e) {
                console.error("Storage Error:", e);
                alert("Storage Limit Exceeded! Your selected images may be too large for the browser memory. Try using smaller images or clearing storage.");
            }
        };

        // LOAD PREFERENCES ON START
        (() => {
            const pName1 = localStorage.getItem('pref_name1');
            const pName2 = localStorage.getItem('pref_name2');
            const pMode = localStorage.getItem('pref_mode');
            const pArena = localStorage.getItem('pref_arena');
            const pTrail = localStorage.getItem('pref_trail');

            if (pTrail !== null) {
                document.getElementById('trail-toggle').checked = (pTrail === 'true');
            }

            const trailToggle = document.getElementById('trail-toggle');
            const trailStatusText = document.getElementById('trail-status-text');
            const glowToggle = document.getElementById('glow-toggle');
            const glowStatusText = document.getElementById('glow-status-text');

            const updateTrailUI = () => {
                const isActive = trailToggle.checked;
                const statusText = isRU ? (isActive ? T('active') : T('disabled')) : (isActive ? "ACTIVE" : "DISABLED");
                trailStatusText.innerText = statusText;
                trailStatusText.style.color = isActive ? "#00c853" : "#889096";
            };

            const updateGlowUI = () => {
                const isActive = glowToggle.checked;
                const statusText = isRU ? (isActive ? T('active') : T('disabled')) : (isActive ? "ACTIVE" : "DISABLED");
                glowStatusText.innerText = statusText;
                glowStatusText.style.color = isActive ? "#00c853" : "#889096";
            };

            trailToggle.onchange = updateTrailUI;
            glowToggle.onchange = updateGlowUI;
            updateTrailUI();
            updateGlowUI();

            const pGlow = localStorage.getItem('pref_glow');
            if (pGlow !== null) glowToggle.checked = (pGlow === 'true');
            updateGlowUI();

            if (pName1) document.getElementById('name-1').value = pName1;
            if (pName2) document.getElementById('name-2').value = pName2;

            // NEW MODAL LOGIC
            const resizeImage = (base64Str, maxWidth = 256, maxHeight = 256) => {
                return new Promise((resolve) => {
                    const img = new Image();
                    img.src = base64Str;
                    img.onload = () => {
                        const canvas = document.createElement('canvas');
                        let width = img.width;
                        let height = img.height;

                        if (width > height) {
                            if (width > maxWidth) {
                                height *= maxWidth / width;
                                width = maxWidth;
                            }
                        } else {
                            if (height > maxHeight) {
                                width *= maxHeight / height;
                                height = maxHeight;
                            }
                        }
                        canvas.width = width;
                        canvas.height = height;
                        const ctx = canvas.getContext('2d');
                        ctx.drawImage(img, 0, 0, width, height);
                        resolve(canvas.toDataURL('image/jpeg', 0.8)); // Use JPEG for better compression
                    };
                    img.onerror = () => resolve(base64Str); // Fallback
                });
            };

            let activePlayerForColor = 1;
            const colors = [
                '#ff2a2a', '#ff8800', '#ffff00', '#00ff2a', '#00f0ff', '#bc13fe', '#ff0099', '#ffffff', '#888888'
            ];

            window.openColorModal = function (pid) {
                activePlayerForColor = pid;
                const container = document.getElementById('modal-palette-container');
                container.innerHTML = '';

                colors.forEach(c => {
                    const swatch = document.createElement('div');
                    swatch.className = 'color-swatch';
                    swatch.style.background = c;
                    swatch.style.width = '50px'; // Bigger in modal
                    swatch.style.height = '50px';

                    const currentVal = document.getElementById('color-' + pid).value;
                    if (currentVal === c) swatch.classList.add('active');

                    swatch.onclick = () => {
                        window.applyColor(pid, c);
                        window.closeColorModal();
                    };
                    container.appendChild(swatch);
                });

                document.getElementById('color-modal-overlay').style.display = 'flex';
            };

            window.closeColorModal = function () {
                document.getElementById('color-modal-overlay').style.display = 'none';
            };

            window.applyColor = function (pid, color) {
                // Update Hidden Input
                document.getElementById('color-' + pid).value = color;
                // Update Avatar Border
                document.getElementById('avatar-' + pid).style.borderColor = color;
                // Update Button Indicator
                document.getElementById('p' + pid + '-color-indicator').style.background = color;
            };

            const pColor1 = localStorage.getItem('pref_color1');
            const pColor2 = localStorage.getItem('pref_color2');

            if (pColor1) applyColor(1, pColor1);
            if (pColor2) applyColor(2, pColor2);



            // Restore Images
            const img1 = localStorage.getItem('fighter1_img');
            const img2 = localStorage.getItem('fighter2_img');
            if (img1) {
                document.getElementById('preview-1').src = img1;
                document.getElementById('avatar-1').classList.add('has-img');
                document.getElementById('btn-remove-1').style.display = 'inline-block';
            }
            if (img2) {
                document.getElementById('preview-2').src = img2;
                document.getElementById('avatar-2').classList.add('has-img');
                document.getElementById('btn-remove-2').style.display = 'inline-block';
            }

            // Image Upload Logic w/ Remove Button Update
            const setupImageUpload = (inputId, previewId, storageKey, removeBtnId, avatarId) => {
                document.getElementById(inputId).onchange = (e) => {
                    const file = e.target.files[0];
                    if (file) {
                        const reader = new FileReader();
                        reader.onload = async (evt) => {
                            const raw = evt.target.result;
                            const res = await resizeImage(raw);
                            document.getElementById(previewId).src = res;
                            try {
                                localStorage.setItem(storageKey, res);
                            } catch (e) {
                                console.warn("Local storage limit reached. Using raw briefly.");
                            }
                            document.getElementById(avatarId).classList.add('has-img');
                            document.getElementById(removeBtnId).style.display = 'inline-block';
                        };
                        reader.readAsDataURL(file);
                    }
                };
            };

            setupImageUpload('input-1', 'preview-1', 'fighter1_img', 'btn-remove-1', 'avatar-1');
            setupImageUpload('input-2', 'preview-2', 'fighter2_img', 'btn-remove-2', 'avatar-2');

            // Image Removal Logic
            window.removeImage = function (pid) {
                // Clear Preview
                document.getElementById('preview-' + pid).removeAttribute('src');
                document.getElementById('avatar-' + pid).classList.remove('has-img');
                // Clear Storage
                localStorage.removeItem('fighter' + pid + '_img');
                // Hide Button
                document.getElementById('btn-remove-' + pid).style.display = 'none';
                // Clear Input (allow re-uploading same file)
                document.getElementById('input-' + pid).value = "";
            };

            // Trigger file input
            document.getElementById('avatar-1').onclick = () => document.getElementById('input-1').click();
            document.getElementById('avatar-2').onclick = () => document.getElementById('input-2').click();

            // Restore Mode
            if (pMode) {
                if (pMode === 'football') modeFootball.click();
                else if (pMode === 'conquest') modeConquest.click();
                else if (pMode === 'race') modeRace.click();
                else modeClassic.click();
            }

            // Restore Arena (After Mode, because mode click sets default arena)
            // But mode click might force an arena change, so we set it again if valid
            if (pArena) {
                setTimeout(() => {
                    if (pMode === 'football') {
                        // Football forces circle
                    } else if (pMode === 'conquest') {
                        // Conquest forces square
                    } else if (pMode === 'race') {
                        // Race forces funnel
                    } else {
                        // Classic allows both
                        if (pArena === 'square') btnArenaSquare.click();
                        else btnArenaCircle.click();
                    }
                }, 100);
            }
            // Apply initial localization
            updateLangButtons();
            applyLocalization();
            updateTrailUI();
            updateGlowUI();
        })();

    </script>
</body>

</html>