<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Hamna Asjad | Digital Marketing Specialist</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Sora:wght@300;400;500;600;700;800&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      theme: {
        extend: {
          fontFamily: {
            body: ['Inter', 'system-ui', 'sans-serif'],
            heading: ['Sora', 'Inter', 'system-ui', 'sans-serif'],
          },
          colors: {
            dark: { 900: '#0a0a1a', 800: '#0f0f2e', 700: '#161640', 600: '#1e1e52' },
            accent: { purple: '#8b5cf6', blue: '#6366f1', violet: '#7c3aed', light: '#a78bfa' },
          },
        },
      },
    }
  </script>
  <style>
    html { scroll-behavior: smooth; scroll-padding-top: 80px; }
    body { font-family: 'Inter', system-ui, sans-serif; }

    .gradient-text {
      background: linear-gradient(135deg, #8b5cf6, #6366f1, #7c3aed);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    .hero-bg {
      background: radial-gradient(ellipse at 30% 50%, rgba(139, 92, 246, 0.12) 0%, transparent 50%),
                  radial-gradient(ellipse at 70% 30%, rgba(99, 102, 241, 0.1) 0%, transparent 50%),
                  radial-gradient(ellipse at 50% 80%, rgba(124, 58, 237, 0.06) 0%, transparent 50%);
    }

    .glass {
      background: rgba(15, 15, 46, 0.6);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border: 1px solid rgba(139, 92, 246, 0.1);
    }

    .glass-nav {
      background: rgba(10, 10, 26, 0.8);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(139, 92, 246, 0.08);
    }

    .btn-gradient {
      background: linear-gradient(135deg, #8b5cf6, #6366f1);
      transition: transform 0.2s ease, box-shadow 0.3s ease;
    }
    .btn-gradient:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 30px rgba(139, 92, 246, 0.4);
    }

    .btn-outline {
      border: 1.5px solid rgba(139, 92, 246, 0.3);
      transition: border-color 0.3s ease, color 0.3s ease, box-shadow 0.3s ease;
    }
    .btn-outline:hover {
      border-color: #8b5cf6;
      color: #a78bfa;
      box-shadow: 0 0 20px rgba(139, 92, 246, 0.15);
      transform: translateY(-2px);
    }

    .card-hover {
      transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
    }
    .card-hover:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 40px rgba(139, 92, 246, 0.15);
      border-color: rgba(139, 92, 246, 0.25);
    }

    .nav-link {
      transition: color 0.2s ease, background 0.2s ease;
    }
    .nav-link:hover {
      color: #e2e8f0;
      background: rgba(139, 92, 246, 0.08);
    }

    .input-focus {
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }
    .input-focus:focus {
      border-color: #8b5cf6;
      box-shadow: 0 0 0 3px rgba(139, 92, 246, 0.15);
      outline: none;
    }

    .glow-top {
      position: relative;
    }
    .glow-top::before {
      content: '';
      position: absolute;
      top: -1px;
      left: 0;
      right: 0;
      height: 2px;
      background: linear-gradient(90deg, #8b5cf6, #6366f1, #7c3aed);
      border-radius: 20px 20px 0 0;
    }

    .portfolio-img {
      transition: transform 0.4s ease;
    }
    .portfolio-card:hover .portfolio-img {
      transform: scale(1.05);
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-10px); }
    }
    .float-anim {
      animation: float 6s ease-in-out infinite;
    }
  </style>
</head>
<body class="bg-dark-900 text-gray-100 overflow-x-hidden">

  <!-- NAVBAR -->
  <nav class="glass-nav fixed top-0 left-0 right-0 z-50">
    <div class="max-w-6xl mx-auto px-6 flex items-center justify-between h-[72px]">
      <a href="#hero" class="font-heading text-xl font-bold gradient-text tracking-tight">Hamna Asjad</a>
      <ul class="flex gap-1">
        <li><a href="#hero" class="nav-link block px-4 py-2 text-sm font-medium text-gray-400 rounded-full">Home</a></li>
        <li><a href="#about" class="nav-link block px-4 py-2 text-sm font-medium text-gray-400 rounded-full">About</a></li>
        <li><a href="#services" class="nav-link block px-4 py-2 text-sm font-medium text-gray-400 rounded-full">Services</a></li>
        <li><a href="#portfolio" class="nav-link block px-4 py-2 text-sm font-medium text-gray-400 rounded-full">Portfolio</a></li>
        <li><a href="#contact" class="nav-link block px-4 py-2 text-sm font-medium text-gray-400 rounded-full">Contact</a></li>
      </ul>
    </div>
  </nav>

  <!-- HERO -->
  <section id="hero" class="relative min-h-screen flex items-center justify-center pt-20 pb-16 px-6">
    <div class="hero-bg absolute inset-0"></div>
    <div class="relative z-10 max-w-3xl mx-auto text-center">
      <p class="text-accent-light font-medium text-sm tracking-widest uppercase mb-4 float-anim">Welcome to my portfolio</p>
      <h1 class="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold leading-[1.1] tracking-tight mb-5">
        Hi, I am <span class="gradient-text">Hamna Asjad</span>
      </h1>
      <p class="font-heading text-lg sm:text-xl md:text-2xl font-semibold text-accent-light mb-6">Digital Marketing Specialist</p>
      <p class="text-gray-400 text-base sm:text-lg leading-relaxed max-w-xl mx-auto mb-10">
        I help brands grow online through strategic digital marketing, social media management, content creation, and performance-driven campaigns.
      </p>
      <div class="flex flex-wrap gap-4 justify-center">
        <a href="#contact" class="btn-gradient inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold rounded-full text-white">Contact Me</a>
        <a href="#about" class="btn-outline inline-flex items-center justify-center px-8 py-3.5 text-sm font-semibold rounded-full text-gray-200">Learn More</a>
      </div>
    </div>
  </section>

  <!-- ABOUT -->
  <section id="about" class="py-20 sm:py-28 px-6">
    <div class="max-w-6xl mx-auto">
      <h2 class="font-heading text-3xl sm:text-4xl font-bold text-center tracking-tight mb-4">About Me</h2>
      <div class="w-14 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full mx-auto mb-14"></div>

      <div class="glass glow-top rounded-2xl p-8 sm:p-12 max-w-3xl mx-auto card-hover">
        <p class="text-gray-300 text-base sm:text-lg leading-relaxed mb-10">
          Passionate Digital Marketing Specialist with expertise in social media marketing, content strategy, audience engagement, and brand growth. I help businesses increase their online presence and achieve measurable results through effective digital campaigns.
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="flex items-center gap-3 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 transition-all duration-200 hover:bg-purple-500/10 hover:border-purple-500/20">
            <span class="text-accent-purple text-xs">&#9670;</span>
            <span class="text-sm font-medium text-gray-100">Social Media Marketing</span>
          </div>
          <div class="flex items-center gap-3 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 transition-all duration-200 hover:bg-purple-500/10 hover:border-purple-500/20">
            <span class="text-accent-purple text-xs">&#9670;</span>
            <span class="text-sm font-medium text-gray-100">Content Strategy</span>
          </div>
          <div class="flex items-center gap-3 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 transition-all duration-200 hover:bg-purple-500/10 hover:border-purple-500/20">
            <span class="text-accent-purple text-xs">&#9670;</span>
            <span class="text-sm font-medium text-gray-100">Audience Engagement</span>
          </div>
          <div class="flex items-center gap-3 p-4 rounded-xl bg-purple-500/5 border border-purple-500/10 transition-all duration-200 hover:bg-purple-500/10 hover:border-purple-500/20">
            <span class="text-accent-purple text-xs">&#9670;</span>
            <span class="text-sm font-medium text-gray-100">Brand Growth</span>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- SERVICES -->
  <section id="services" class="py-20 sm:py-28 px-6 relative">
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none"></div>
    <div class="max-w-6xl mx-auto relative z-10">
      <h2 class="font-heading text-3xl sm:text-4xl font-bold text-center tracking-tight mb-4">My Services</h2>
      <div class="w-14 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full mx-auto mb-14"></div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="glass glow-top rounded-2xl p-8 card-hover">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white text-lg mb-5">
            &#9993;
          </div>
          <h3 class="font-heading text-lg font-semibold mb-3 text-gray-100">Social Media Marketing</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Strategic social media campaigns across platforms to boost brand visibility, engagement, and community growth.</p>
        </div>

        <div class="glass glow-top rounded-2xl p-8 card-hover">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white text-lg mb-5">
            &#9998;
          </div>
          <h3 class="font-heading text-lg font-semibold mb-3 text-gray-100">Content Creation</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Compelling content strategy and creation that resonates with target audiences and drives meaningful interactions.</p>
        </div>

        <div class="glass glow-top rounded-2xl p-8 card-hover">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white text-lg mb-5">
            &#9733;
          </div>
          <h3 class="font-heading text-lg font-semibold mb-3 text-gray-100">SEO Optimization</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Data-driven SEO strategies to improve search rankings, organic traffic, and long-term online visibility.</p>
        </div>

        <div class="glass glow-top rounded-2xl p-8 card-hover">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white text-lg mb-5">
            &#9783;
          </div>
          <h3 class="font-heading text-lg font-semibold mb-3 text-gray-100">Email Marketing</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Targeted email campaigns that nurture leads, retain customers, and deliver measurable conversion results.</p>
        </div>

        <div class="glass glow-top rounded-2xl p-8 card-hover">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white text-lg mb-5">
            &#9635;
          </div>
          <h3 class="font-heading text-lg font-semibold mb-3 text-gray-100">PPC Advertising</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Performance-driven paid advertising campaigns that maximize ROI and accelerate business growth.</p>
        </div>

        <div class="glass glow-top rounded-2xl p-8 card-hover">
          <div class="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-purple to-accent-blue flex items-center justify-center text-white text-lg mb-5">
            &#9830;
          </div>
          <h3 class="font-heading text-lg font-semibold mb-3 text-gray-100">Brand Strategy</h3>
          <p class="text-gray-400 text-sm leading-relaxed">Comprehensive brand positioning and identity development to stand out in the competitive digital landscape.</p>
        </div>
      </div>
    </div>
  </section>

  <!-- PORTFOLIO -->
  <section id="portfolio" class="py-20 sm:py-28 px-6">
    <div class="max-w-6xl mx-auto">
      <h2 class="font-heading text-3xl sm:text-4xl font-bold text-center tracking-tight mb-4">Portfolio</h2>
      <div class="w-14 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full mx-auto mb-14"></div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div class="portfolio-card glass glow-top rounded-2xl overflow-hidden card-hover">
          <div class="h-48 bg-gradient-to-br from-purple-800/40 to-indigo-900/40 flex items-center justify-center overflow-hidden">
            <img src="https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Social Media Campaign" class="portfolio-img w-full h-full object-cover">
          </div>
          <div class="p-6">
            <h3 class="font-heading text-base font-semibold mb-2 text-gray-100">Social Media Campaign</h3>
            <p class="text-gray-400 text-sm leading-relaxed">Comprehensive social media strategy that increased engagement by 200% for an e-commerce brand.</p>
          </div>
        </div>

        <div class="portfolio-card glass glow-top rounded-2xl overflow-hidden card-hover">
          <div class="h-48 bg-gradient-to-br from-purple-800/40 to-indigo-900/40 flex items-center justify-center overflow-hidden">
            <img src="https://images.pexels.com/photos/270557/pexels-photo-270557.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Content Strategy" class="portfolio-img w-full h-full object-cover">
          </div>
          <div class="p-6">
            <h3 class="font-heading text-base font-semibold mb-2 text-gray-100">Content Strategy</h3>
            <p class="text-gray-400 text-sm leading-relaxed">Developed and executed a content plan that drove 150% growth in organic traffic within 6 months.</p>
          </div>
        </div>

        <div class="portfolio-card glass glow-top rounded-2xl overflow-hidden card-hover">
          <div class="h-48 bg-gradient-to-br from-purple-800/40 to-indigo-900/40 flex items-center justify-center overflow-hidden">
            <img src="https://images.pexels.com/photos/669612/pexels-photo-669612.jpeg?auto=compress&cs=tinysrgb&w=600" alt="Brand Growth" class="portfolio-img w-full h-full object-cover">
          </div>
          <div class="p-6">
            <h3 class="font-heading text-base font-semibold mb-2 text-gray-100">Brand Growth</h3>
            <p class="text-gray-400 text-sm leading-relaxed">Multi-channel marketing campaign that expanded brand reach and increased conversions by 180%.</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <!-- CONTACT -->
  <section id="contact" class="py-20 sm:py-28 px-6 relative">
    <div class="absolute inset-0 bg-gradient-to-b from-transparent via-purple-900/5 to-transparent pointer-events-none"></div>
    <div class="max-w-6xl mx-auto relative z-10">
      <h2 class="font-heading text-3xl sm:text-4xl font-bold text-center tracking-tight mb-4">Contact Me</h2>
      <div class="w-14 h-1 bg-gradient-to-r from-accent-purple to-accent-blue rounded-full mx-auto mb-14"></div>

      <div class="grid grid-cols-1 md:grid-cols-5 gap-8 max-w-4xl mx-auto">
        <div class="md:col-span-2 flex flex-col gap-6 justify-center">
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Name</p>
            <p class="text-base font-medium text-gray-100">Hamna Asjad</p>
          </div>
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Email</p>
            <a href="mailto:hamnashazadi299@gmail.com" class="text-base font-medium text-accent-light hover:text-accent-purple transition-colors duration-200">hamnashazadi299@gmail.com</a>
          </div>
          <div>
            <p class="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1">Specialization</p>
            <p class="text-base font-medium text-gray-100">Digital Marketing</p>
          </div>
        </div>

        <form class="md:col-span-3 glass glow-top rounded-2xl p-8" action="#" method="post">
          <div class="mb-5">
            <label for="name" class="block text-xs font-semibold text-gray-400 mb-2 tracking-wide">Name</label>
            <input type="text" id="name" name="name" placeholder="Your name" required class="input-focus w-full px-4 py-3 text-sm text-gray-100 bg-dark-900/60 border border-gray-700/30 rounded-lg placeholder-gray-600">
          </div>
          <div class="mb-5">
            <label for="email" class="block text-xs font-semibold text-gray-400 mb-2 tracking-wide">Email</label>
            <input type="email" id="email" name="email" placeholder="Your email" required class="input-focus w-full px-4 py-3 text-sm text-gray-100 bg-dark-900/60 border border-gray-700/30 rounded-lg placeholder-gray-600">
          </div>
          <div class="mb-5">
            <label for="message" class="block text-xs font-semibold text-gray-400 mb-2 tracking-wide">Message</label>
            <textarea id="message" name="message" rows="5" placeholder="Your message" required class="input-focus w-full px-4 py-3 text-sm text-gray-100 bg-dark-900/60 border border-gray-700/30 rounded-lg placeholder-gray-600 resize-vertical min-h-[120px]"></textarea>
          </div>
          <button type="submit" class="btn-gradient w-full py-3.5 text-sm font-semibold rounded-lg text-white">Send Message</button>
        </form>
      </div>
    </div>
  </section>

  <!-- FOOTER -->
  <footer class="py-12 px-6 border-t border-gray-800/50 bg-dark-800">
    <div class="max-w-6xl mx-auto flex flex-col items-center gap-3 text-center">
      <div class="flex items-center gap-3 flex-wrap justify-center">
        <span class="font-heading text-base font-bold text-gray-100">Hamna Asjad</span>
        <span class="text-gray-600 text-sm border-l border-gray-700 pl-3">Digital Marketing Specialist</span>
      </div>
      <a href="mailto:hamnashazadi299@gmail.com" class="text-sm text-accent-light hover:text-accent-purple transition-colors duration-200">hamnashazadi299@gmail.com</a>
      <p class="text-xs text-gray-500 mt-1">&copy; 2025 Hamna Asjad. All Rights Reserved.</p>
    </div>
  </footer>

</body>
</html>
