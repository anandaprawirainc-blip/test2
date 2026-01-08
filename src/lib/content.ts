// SakuScale Content Configuration
// Edit this file to update all website content

export const siteConfig = {
  // Agency Details (EDITABLE)
  agencyName: "SakuScale",
  whatsapp: "+62XXXXXXXXXXX", // Replace with actual WhatsApp number
  email: "hello@sakuscale.co",
  website: "https://sakuscale.co",
  
  // Social Links (EDITABLE)
  social: {
    instagram: "https://instagram.com/sakuscale",
    linkedin: "https://linkedin.com/company/sakuscale",
    facebook: "https://facebook.com/sakuscale",
    tiktok: "https://tiktok.com/@sakuscale"
  },
  
  // Service Areas
  serviceAreas: ["Jakarta", "Bandung", "Surabaya", "Bali", "Yogyakarta", "Medan"],
  
  // WhatsApp Prefilled Message (EDITABLE)
  whatsappMessage: "Hi SakuScale! I'm interested in learning more about your digital marketing services for my business."
};

export const content = {
  en: {
    // Navigation
    nav: {
      services: "Services",
      proof: "Proof",
      caseStudies: "Case Studies", 
      packages: "Packages",
      faq: "FAQ",
      contact: "Contact"
    },
    
    // Header
    header: {
      cta: "Free Consultation",
      language: "ID"
    },
    
    // Hero Section
    hero: {
      headline: "Grow Your UMKM with Data-Driven Digital Marketing",
      subheadline: "We help Indonesian small businesses and growing brands get more customers, increase revenue, and build lasting online presence through proven digital strategies.",
      primaryCta: "Get Free Consultation",
      secondaryCta: "Chat WhatsApp",
      proofChips: [
        "100+ UMKM Served",
        "Weekly Reporting", 
        "Certified Team",
        "Local Expertise",
        "Proven Results"
      ],
      metrics: [
        { value: "+52%", label: "Organic Growth (avg)" },
        { value: "+37%", label: "Leads from Ads" },
        { value: "100+", label: "Projects Delivered" },
        { value: "24/7", label: "Support Available" }
      ]
    },
    
    // Trusted By
    trustedBy: {
      title: "Trusted by UMKM & Growing Brands",
      subtitle: "Join hundreds of Indonesian businesses growing with our proven strategies",
      disclaimer: "Partner badges are placeholders pending verification"
    },
    
    // Problem Section
    problem: {
      title: "The Digital Challenge for Indonesian Businesses",
      cards: [
        {
          title: "Your competitors are buying attention",
          description: "While you focus on operations, competitors invest in ads and SEO to capture your potential customers."
        },
        {
          title: "AI is changing how people find businesses", 
          description: "ChatGPT, Google AI, and voice search are replacing traditional searches. Your business needs to be AI-ready."
        },
        {
          title: "Slow websites lose customers",
          description: "Indonesian internet users expect fast, mobile-friendly experiences. Poor websites cost you sales daily."
        }
      ],
      auditForm: {
        title: "Get Your Free Digital Audit",
        placeholder: "Enter your website or Instagram",
        button: "Get Free Audit"
      }
    },
    
    // Services
    services: {
      title: "Complete Digital Marketing Solutions",
      subtitle: "Everything your business needs to grow online, from one trusted partner",
      items: [
        {
          title: "SEO Optimization",
          description: "Get found on Google when customers search for your products",
          features: ["Technical SEO", "Content Strategy", "Local SEO", "Link Building", "Monthly Reports"]
        },
        {
          title: "GEO for AI",
          description: "Optimize for ChatGPT, Google AI, and voice search results",
          features: ["AI-Ready Content", "Schema Markup", "Entity Optimization", "FAQ Structure", "Citation Building"]
        },
        {
          title: "Google Ads",
          description: "Targeted advertising that brings qualified leads to your business",
          features: ["Search Campaigns", "Shopping Ads", "Local Campaigns", "Conversion Tracking", "ROI Optimization"]
        },
        {
          title: "Meta Ads (Facebook & Instagram)",
          description: "Reach your ideal customers on social media platforms",
          features: ["Audience Targeting", "Creative Testing", "Retargeting", "Lead Generation", "E-commerce Campaigns"]
        },
        {
          title: "TikTok Ads",
          description: "Connect with younger audiences through engaging video content",
          features: ["Video Campaigns", "Spark Ads", "Shopping Ads", "Influencer Partnerships", "Trend Analysis"]
        },
        {
          title: "Marketplace Optimization",
          description: "Dominate Shopee, Tokopedia, and TikTok Shop with optimized listings",
          features: ["Listing SEO", "Product Photography", "Promo Strategy", "Review Management", "Sales Analytics"]
        },
        {
          title: "Social Media Management",
          description: "Build your brand presence with consistent, engaging content",
          features: ["Content Planning", "Creative Design", "Community Management", "Influencer Outreach", "Performance Reports"]
        },
        {
          title: "Website Development",
          description: "Fast, mobile-friendly websites that convert visitors to customers",
          features: ["Landing Pages", "E-commerce Sites", "Company Profiles", "Mobile Optimization", "Speed Optimization"]
        },
        {
          title: "App Development",
          description: "Custom business apps for ordering, inventory, and customer management",
          features: ["Business Apps", "Ordering Systems", "Inventory Management", "Customer Portals", "Admin Dashboards"]
        },
        {
          title: "Analytics & Reporting",
          description: "Clear insights into your marketing performance and ROI",
          features: ["Google Analytics 4", "Search Console", "Looker Studio", "Custom Dashboards", "Weekly Reports"]
        }
      ]
    },
    
    // How We Work
    howWeWork: {
      title: "How We Grow Your Business",
      subtitle: "Our proven 5-step process that delivers measurable results",
      steps: [
        {
          number: "01",
          title: "Audit & Goals",
          description: "We analyze your current digital presence and define clear growth objectives",
          deliverable: "Digital Audit Report"
        },
        {
          number: "02", 
          title: "Strategy & Roadmap",
          description: "Custom marketing strategy tailored to your business and budget",
          deliverable: "90-Day Action Plan"
        },
        {
          number: "03",
          title: "Execution Sprint",
          description: "We implement campaigns, optimize your website, and create content",
          deliverable: "Campaign Launch"
        },
        {
          number: "04",
          title: "Optimize & Scale",
          description: "Continuous testing and optimization to improve performance",
          deliverable: "Performance Reports"
        },
        {
          number: "05",
          title: "Report & Improve",
          description: "Regular reporting and strategy refinement for sustained growth",
          deliverable: "Monthly Reviews"
        }
      ]
    },
    
    // Proof/Results
    proof: {
      title: "Real Results for Real Businesses",
      subtitle: "See how we've helped Indonesian businesses grow their revenue and reach",
      disclaimer: "Examples shown. Individual results may vary based on industry, budget, and market conditions.",
      metrics: [
        { value: "150%", label: "Average Revenue Increase" },
        { value: "300+", label: "Leads Generated Monthly" },
        { value: "85%", label: "Client Retention Rate" },
        { value: "2.5x", label: "ROAS Improvement" },
        { value: "60%", label: "Organic Traffic Growth" },
        { value: "45%", label: "Conversion Rate Boost" }
      ],
      stories: [
        {
          title: "Local Restaurant Chain",
          before: "3 locations, struggling with online orders",
          after: "Expanded to 8 locations, 400% online order increase",
          industry: "F&B"
        },
        {
          title: "Fashion UMKM",
          before: "Instagram only, inconsistent sales",
          after: "Multi-platform presence, 250% revenue growth",
          industry: "Fashion"
        },
        {
          title: "Tech Startup",
          before: "No online visibility, few leads",
          after: "Page 1 Google rankings, 500+ monthly leads",
          industry: "Technology"
        }
      ]
    },
    
    // Packages
    packages: {
      title: "Choose Your Growth Plan",
      subtitle: "Flexible packages designed for different business stages and budgets",
      plans: [
        {
          name: "Starter",
          subtitle: "Perfect for UMKM",
          price: "Starting from Rp 2.5M/month",
          features: [
            "Google My Business optimization",
            "Basic SEO (5 keywords)",
            "Social media management (2 platforms)",
            "Monthly performance report",
            "WhatsApp support"
          ],
          bestFor: "Small businesses, local services, new online presence",
          timeline: "Results in 2-3 months"
        },
        {
          name: "Growth",
          subtitle: "Scale your business",
          price: "Starting from Rp 5M/month", 
          features: [
            "Everything in Starter",
            "Google Ads management",
            "Advanced SEO (15 keywords)",
            "Meta Ads campaigns",
            "Landing page optimization",
            "Bi-weekly strategy calls"
          ],
          bestFor: "Growing businesses, multiple locations, competitive markets",
          timeline: "Results in 1-2 months",
          popular: true
        },
        {
          name: "Scale",
          subtitle: "Dominate your market",
          price: "Starting from Rp 10M/month",
          features: [
            "Everything in Growth",
            "Multi-platform advertising",
            "Advanced analytics & reporting",
            "Custom app development",
            "Dedicated account manager",
            "Weekly optimization calls"
          ],
          bestFor: "Established businesses, franchises, rapid expansion goals",
          timeline: "Results in 2-4 weeks"
        }
      ],
      addOns: {
        title: "Add-On Services",
        items: [
          "Website redesign: From Rp 15M",
          "E-commerce development: From Rp 25M", 
          "Mobile app development: From Rp 50M",
          "Video production: From Rp 5M",
          "Influencer campaigns: From Rp 10M"
        ]
      }
    },
    
    // FAQ
    faq: {
      title: "Frequently Asked Questions",
      subtitle: "Everything you need to know about working with SakuScale",
      items: [
        {
          question: "How long before I see results?",
          answer: "SEO typically shows results in 3-6 months, while paid advertising can generate leads within days. We provide weekly reports so you can track progress from day one."
        },
        {
          question: "What's included in your pricing?",
          answer: "All packages include strategy development, campaign management, content creation, and regular reporting. No hidden fees - everything is transparent from the start."
        },
        {
          question: "Do you require long-term contracts?",
          answer: "We offer flexible month-to-month agreements. While we recommend at least 6 months for best results, you're not locked into lengthy contracts."
        },
        {
          question: "How often do you provide reports?",
          answer: "Weekly performance updates via WhatsApp, monthly detailed reports, and quarterly strategy reviews. You'll always know how your campaigns are performing."
        },
        {
          question: "Should I focus on SEO or paid ads first?",
          answer: "For immediate results, start with paid ads. For long-term growth, invest in SEO. Most successful businesses use both - we'll recommend the best approach for your goals and budget."
        },
        {
          question: "What is GEO for AI and why do I need it?",
          answer: "GEO (Generative Engine Optimization) helps your business appear in AI-powered search results like ChatGPT, Google AI, and voice assistants. As more people use AI for research, this becomes crucial for visibility."
        },
        {
          question: "Do you work with businesses outside Jakarta?",
          answer: "Yes! We work with businesses across Indonesia including Bandung, Surabaya, Bali, Yogyakarta, and Medan. All services are available remotely with regular video calls."
        },
        {
          question: "Can you help with marketplace sales?",
          answer: "Absolutely. We optimize listings on Shopee, Tokopedia, TikTok Shop, and other platforms. This includes product photography, SEO optimization, and promotional strategies."
        },
        {
          question: "What makes you different from other agencies?",
          answer: "We specialize in Indonesian markets, understand UMKM challenges, provide weekly reporting, and focus on measurable ROI. Plus, we're one of the few agencies offering GEO for AI optimization."
        },
        {
          question: "Do you provide website maintenance?",
          answer: "Yes, all our web development packages include ongoing maintenance, security updates, and performance optimization to keep your site running smoothly."
        },
        {
          question: "How do you measure success?",
          answer: "We track relevant KPIs based on your goals: website traffic, lead generation, sales conversions, brand awareness, and ROI. Every metric is tied to business outcomes."
        },
        {
          question: "Can you work with my existing website?",
          answer: "Yes, we can optimize and improve existing websites. We'll audit your current site and recommend improvements for better performance and conversions."
        },
        {
          question: "What industries do you specialize in?",
          answer: "We work across all industries but have particular expertise in F&B, fashion, beauty, technology, professional services, and e-commerce businesses."
        },
        {
          question: "Do you offer training for my team?",
          answer: "Yes, we provide training sessions on digital marketing basics, social media management, and using analytics tools so your team can support ongoing efforts."
        },
        {
          question: "What if I'm not satisfied with results?",
          answer: "We're committed to your success. If you're not seeing agreed-upon results within the first 90 days, we'll revise the strategy at no additional cost."
        },
        {
          question: "How do I get started?",
          answer: "Simply click 'Free Consultation' or WhatsApp us. We'll schedule a call to discuss your goals, audit your current presence, and create a custom proposal within 48 hours."
        }
      ]
    },
    
    // Contact
    contact: {
      title: "Ready to Grow Your Business?",
      subtitle: "Get your free consultation and custom growth strategy",
      promise: "We'll reply within 1 business day with a detailed proposal",
      form: {
        name: "Full Name",
        whatsapp: "WhatsApp Number",
        business: "Business Name",
        website: "Website or Instagram",
        goals: "What are your main goals?",
        goalOptions: [
          "Increase website traffic",
          "Generate more leads", 
          "Boost online sales",
          "Improve brand awareness",
          "Expand to new markets",
          "Optimize current campaigns"
        ],
        budget: "Monthly Marketing Budget",
        budgetOptions: [
          "Under Rp 5M",
          "Rp 5M - 10M",
          "Rp 10M - 25M", 
          "Rp 25M - 50M",
          "Above Rp 50M"
        ],
        message: "Tell us about your business and challenges",
        submit: "Request Free Consultation",
        whatsappCta: "Chat WhatsApp Instead"
      },
      privacy: "No spam. We respect your privacy and will only contact you about your consultation."
    },
    
    // Footer
    footer: {
      description: "SakuScale helps Indonesian businesses grow through data-driven digital marketing strategies.",
      services: {
        title: "Services",
        items: ["SEO", "Google Ads", "Social Media", "Web Development", "GEO for AI", "Analytics"]
      },
      company: {
        title: "Company", 
        items: ["About Us", "Case Studies", "Blog", "Careers", "Contact"]
      },
      contact: {
        title: "Contact",
        address: "Jakarta, Indonesia",
        email: siteConfig.email,
        whatsapp: siteConfig.whatsapp
      },
      copyright: `© ${new Date().getFullYear()} ${siteConfig.agencyName}. All rights reserved.`
    }
  },
  
  id: {
    // Navigation
    nav: {
      services: "Layanan",
      proof: "Bukti",
      caseStudies: "Studi Kasus",
      packages: "Paket",
      faq: "FAQ", 
      contact: "Kontak"
    },
    
    // Header
    header: {
      cta: "Konsultasi Gratis",
      language: "EN"
    },
    
    // Hero Section
    hero: {
      headline: "Kembangkan UMKM dengan Digital Marketing Berbasis Data",
      subheadline: "Kami membantu usaha kecil dan brand lokal Indonesia mendapat lebih banyak pelanggan, meningkatkan omzet, dan membangun kehadiran online yang kuat melalui strategi digital terbukti.",
      primaryCta: "Konsultasi Gratis",
      secondaryCta: "Chat WhatsApp",
      proofChips: [
        "100+ UMKM Dilayani",
        "Laporan Mingguan",
        "Tim Bersertifikat", 
        "Ahli Lokal",
        "Hasil Terbukti"
      ],
      metrics: [
        { value: "+52%", label: "Pertumbuhan Organik (rata-rata)" },
        { value: "+37%", label: "Leads dari Iklan" },
        { value: "100+", label: "Proyek Selesai" },
        { value: "24/7", label: "Dukungan Tersedia" }
      ]
    },
    
    // Trusted By
    trustedBy: {
      title: "Dipercaya UMKM & Brand Berkembang",
      subtitle: "Bergabung dengan ratusan bisnis Indonesia yang berkembang dengan strategi terbukti kami",
      disclaimer: "Badge partner adalah placeholder menunggu verifikasi"
    },
    
    // Problem Section
    problem: {
      title: "Tantangan Digital untuk Bisnis Indonesia",
      cards: [
        {
          title: "Kompetitor membeli perhatian",
          description: "Sementara kamu fokus operasional, kompetitor investasi iklan dan SEO untuk rebut calon pelangganmu."
        },
        {
          title: "AI mengubah cara orang cari bisnis",
          description: "ChatGPT, Google AI, dan voice search mengganti pencarian tradisional. Bisnismu harus siap AI."
        },
        {
          title: "Website lambat kehilangan pelanggan", 
          description: "User internet Indonesia butuh pengalaman cepat dan mobile-friendly. Website buruk bikin rugi penjualan tiap hari."
        }
      ],
      auditForm: {
        title: "Dapatkan Audit Digital Gratis",
        placeholder: "Masukkan website atau Instagram kamu",
        button: "Audit Gratis"
      }
    },
    
    // Services
    services: {
      title: "Solusi Digital Marketing Lengkap",
      subtitle: "Semua yang dibutuhkan bisnismu untuk berkembang online, dari satu partner terpercaya",
      items: [
        {
          title: "Optimasi SEO",
          description: "Ditemukan di Google saat pelanggan cari produkmu",
          features: ["SEO Teknis", "Strategi Konten", "SEO Lokal", "Link Building", "Laporan Bulanan"]
        },
        {
          title: "GEO untuk AI",
          description: "Optimasi untuk ChatGPT, Google AI, dan hasil pencarian suara",
          features: ["Konten Siap AI", "Schema Markup", "Optimasi Entitas", "Struktur FAQ", "Citation Building"]
        },
        {
          title: "Google Ads",
          description: "Iklan tertarget yang bawa leads berkualitas ke bisnismu",
          features: ["Kampanye Pencarian", "Shopping Ads", "Kampanye Lokal", "Tracking Konversi", "Optimasi ROI"]
        },
        {
          title: "Meta Ads (Facebook & Instagram)",
          description: "Jangkau pelanggan ideal di platform media sosial",
          features: ["Targeting Audience", "Testing Kreatif", "Retargeting", "Lead Generation", "Kampanye E-commerce"]
        },
        {
          title: "TikTok Ads",
          description: "Terhubung dengan audience muda melalui konten video menarik",
          features: ["Kampanye Video", "Spark Ads", "Shopping Ads", "Partnership Influencer", "Analisis Trend"]
        },
        {
          title: "Optimasi Marketplace",
          description: "Dominasi Shopee, Tokopedia, dan TikTok Shop dengan listing optimal",
          features: ["SEO Listing", "Fotografi Produk", "Strategi Promo", "Manajemen Review", "Analisis Penjualan"]
        },
        {
          title: "Manajemen Media Sosial",
          description: "Bangun brand presence dengan konten konsisten dan menarik",
          features: ["Perencanaan Konten", "Desain Kreatif", "Community Management", "Influencer Outreach", "Laporan Performa"]
        },
        {
          title: "Pengembangan Website",
          description: "Website cepat dan mobile-friendly yang konversi pengunjung jadi pelanggan",
          features: ["Landing Page", "Situs E-commerce", "Profil Perusahaan", "Optimasi Mobile", "Optimasi Kecepatan"]
        },
        {
          title: "Pengembangan Aplikasi",
          description: "Aplikasi bisnis custom untuk pemesanan, inventori, dan manajemen pelanggan",
          features: ["Aplikasi Bisnis", "Sistem Pemesanan", "Manajemen Inventori", "Portal Pelanggan", "Dashboard Admin"]
        },
        {
          title: "Analytics & Reporting",
          description: "Insight jelas tentang performa marketing dan ROI",
          features: ["Google Analytics 4", "Search Console", "Looker Studio", "Dashboard Custom", "Laporan Mingguan"]
        }
      ]
    },
    
    // How We Work
    howWeWork: {
      title: "Cara Kami Kembangkan Bisnismu",
      subtitle: "Proses 5 langkah terbukti yang berikan hasil terukur",
      steps: [
        {
          number: "01",
          title: "Audit & Target",
          description: "Kami analisis kehadiran digital saat ini dan tentukan objektif pertumbuhan yang jelas",
          deliverable: "Laporan Audit Digital"
        },
        {
          number: "02",
          title: "Strategi & Roadmap", 
          description: "Strategi marketing custom sesuai bisnis dan budgetmu",
          deliverable: "Rencana Aksi 90 Hari"
        },
        {
          number: "03",
          title: "Eksekusi Sprint",
          description: "Kami implementasi kampanye, optimasi website, dan buat konten",
          deliverable: "Peluncuran Kampanye"
        },
        {
          number: "04",
          title: "Optimasi & Scale",
          description: "Testing dan optimasi berkelanjutan untuk tingkatkan performa",
          deliverable: "Laporan Performa"
        },
        {
          number: "05",
          title: "Laporan & Perbaikan",
          description: "Pelaporan rutin dan penyempurnaan strategi untuk pertumbuhan berkelanjutan",
          deliverable: "Review Bulanan"
        }
      ]
    },
    
    // Proof/Results
    proof: {
      title: "Hasil Nyata untuk Bisnis Nyata",
      subtitle: "Lihat bagaimana kami bantu bisnis Indonesia tingkatkan omzet dan jangkauan",
      disclaimer: "Contoh yang ditampilkan. Hasil individual bisa bervariasi berdasarkan industri, budget, dan kondisi pasar.",
      metrics: [
        { value: "150%", label: "Rata-rata Peningkatan Omzet" },
        { value: "300+", label: "Leads Generated Bulanan" },
        { value: "85%", label: "Tingkat Retensi Klien" },
        { value: "2.5x", label: "Peningkatan ROAS" },
        { value: "60%", label: "Pertumbuhan Traffic Organik" },
        { value: "45%", label: "Boost Conversion Rate" }
      ],
      stories: [
        {
          title: "Chain Restoran Lokal",
          before: "3 cabang, kesulitan dengan pesanan online",
          after: "Ekspansi ke 8 cabang, peningkatan pesanan online 400%",
          industry: "F&B"
        },
        {
          title: "UMKM Fashion",
          before: "Cuma Instagram, penjualan tidak konsisten",
          after: "Presence multi-platform, pertumbuhan omzet 250%",
          industry: "Fashion"
        },
        {
          title: "Startup Tech",
          before: "Tidak ada visibilitas online, sedikit leads",
          after: "Ranking halaman 1 Google, 500+ leads bulanan",
          industry: "Teknologi"
        }
      ]
    },
    
    // Packages
    packages: {
      title: "Pilih Paket Pertumbuhanmu",
      subtitle: "Paket fleksibel dirancang untuk tahap bisnis dan budget berbeda",
      plans: [
        {
          name: "Starter",
          subtitle: "Sempurna untuk UMKM",
          price: "Mulai dari Rp 2,5 Juta/bulan",
          features: [
            "Optimasi Google My Business",
            "SEO dasar (5 keyword)",
            "Manajemen media sosial (2 platform)",
            "Laporan performa bulanan",
            "Support WhatsApp"
          ],
          bestFor: "Usaha kecil, layanan lokal, kehadiran online baru",
          timeline: "Hasil dalam 2-3 bulan"
        },
        {
          name: "Growth",
          subtitle: "Scale bisnismu",
          price: "Mulai dari Rp 5 Juta/bulan",
          features: [
            "Semua fitur Starter",
            "Manajemen Google Ads",
            "SEO lanjutan (15 keyword)",
            "Kampanye Meta Ads",
            "Optimasi landing page",
            "Strategy call 2 minggu sekali"
          ],
          bestFor: "Bisnis berkembang, multiple lokasi, pasar kompetitif",
          timeline: "Hasil dalam 1-2 bulan",
          popular: true
        },
        {
          name: "Scale",
          subtitle: "Dominasi pasarmu",
          price: "Mulai dari Rp 10 Juta/bulan",
          features: [
            "Semua fitur Growth",
            "Advertising multi-platform",
            "Analytics & reporting lanjutan",
            "Pengembangan aplikasi custom",
            "Dedicated account manager",
            "Optimization call mingguan"
          ],
          bestFor: "Bisnis mapan, franchise, target ekspansi cepat",
          timeline: "Hasil dalam 2-4 minggu"
        }
      ],
      addOns: {
        title: "Layanan Tambahan",
        items: [
          "Redesign website: Mulai Rp 15 Juta",
          "Pengembangan e-commerce: Mulai Rp 25 Juta",
          "Pengembangan mobile app: Mulai Rp 50 Juta",
          "Produksi video: Mulai Rp 5 Juta",
          "Kampanye influencer: Mulai Rp 10 Juta"
        ]
      }
    },
    
    // FAQ
    faq: {
      title: "Pertanyaan yang Sering Diajukan",
      subtitle: "Semua yang perlu kamu tahu tentang bekerja dengan SakuScale",
      items: [
        {
          question: "Berapa lama sampai saya lihat hasil?",
          answer: "SEO biasanya tunjukkan hasil dalam 3-6 bulan, sementara iklan berbayar bisa generate leads dalam hitungan hari. Kami kasih laporan mingguan jadi kamu bisa track progress dari hari pertama."
        },
        {
          question: "Apa saja yang termasuk dalam harga?",
          answer: "Semua paket termasuk pengembangan strategi, manajemen kampanye, pembuatan konten, dan pelaporan rutin. Tidak ada biaya tersembunyi - semuanya transparan dari awal."
        },
        {
          question: "Apakah harus kontrak jangka panjang?",
          answer: "Kami tawarkan perjanjian fleksibel bulan ke bulan. Meski kami rekomendasikan minimal 6 bulan untuk hasil terbaik, kamu tidak terikat kontrak panjang."
        },
        {
          question: "Seberapa sering dapat laporan?",
          answer: "Update performa mingguan via WhatsApp, laporan detail bulanan, dan review strategi triwulanan. Kamu akan selalu tahu bagaimana performa kampanyemu."
        },
        {
          question: "Harus fokus SEO atau iklan berbayar dulu?",
          answer: "Untuk hasil langsung, mulai dengan iklan berbayar. Untuk pertumbuhan jangka panjang, investasi di SEO. Bisnis sukses biasanya pakai keduanya - kami akan rekomendasikan pendekatan terbaik sesuai tujuan dan budgetmu."
        },
        {
          question: "Apa itu GEO untuk AI dan kenapa saya butuh?",
          answer: "GEO (Generative Engine Optimization) bantu bisnismu muncul di hasil pencarian AI seperti ChatGPT, Google AI, dan voice assistant. Karena makin banyak orang pakai AI untuk riset, ini jadi crucial untuk visibilitas."
        },
        {
          question: "Apakah melayani bisnis di luar Jakarta?",
          answer: "Ya! Kami kerja dengan bisnis di seluruh Indonesia termasuk Bandung, Surabaya, Bali, Yogyakarta, dan Medan. Semua layanan tersedia remote dengan video call rutin."
        },
        {
          question: "Bisa bantu dengan penjualan marketplace?",
          answer: "Tentu saja. Kami optimasi listing di Shopee, Tokopedia, TikTok Shop, dan platform lain. Termasuk fotografi produk, optimasi SEO, dan strategi promosi."
        },
        {
          question: "Apa yang beda dari agensi lain?",
          answer: "Kami spesialis pasar Indonesia, paham tantangan UMKM, kasih laporan mingguan, dan fokus ROI terukur. Plus, kami salah satu dari sedikit agensi yang tawarkan optimasi GEO untuk AI."
        },
        {
          question: "Apakah menyediakan maintenance website?",
          answer: "Ya, semua paket pengembangan web kami termasuk maintenance berkelanjutan, update keamanan, dan optimasi performa untuk jaga website tetap lancar."
        },
        {
          question: "Bagaimana mengukur kesuksesan?",
          answer: "Kami track KPI relevan berdasarkan tujuanmu: traffic website, lead generation, konversi penjualan, brand awareness, dan ROI. Setiap metrik terikat dengan hasil bisnis."
        },
        {
          question: "Bisa kerja dengan website yang sudah ada?",
          answer: "Ya, kami bisa optimasi dan tingkatkan website yang sudah ada. Kami akan audit situs saat ini dan rekomendasikan perbaikan untuk performa dan konversi lebih baik."
        },
        {
          question: "Industri apa yang jadi spesialisasi?",
          answer: "Kami kerja di semua industri tapi punya keahlian khusus di F&B, fashion, beauty, teknologi, layanan profesional, dan bisnis e-commerce."
        },
        {
          question: "Apakah menyediakan training untuk tim?",
          answer: "Ya, kami sediakan sesi training tentang dasar digital marketing, manajemen media sosial, dan penggunaan tools analytics supaya timmu bisa support upaya berkelanjutan."
        },
        {
          question: "Bagaimana kalau tidak puas dengan hasil?",
          answer: "Kami komit untuk kesuksesanmu. Kalau kamu tidak lihat hasil yang disepakati dalam 90 hari pertama, kami akan revisi strategi tanpa biaya tambahan."
        },
        {
          question: "Bagaimana cara memulai?",
          answer: "Tinggal klik 'Konsultasi Gratis' atau WhatsApp kami. Kami akan jadwalkan call untuk diskusi tujuanmu, audit kehadiran saat ini, dan buat proposal custom dalam 48 jam."
        }
      ]
    },
    
    // Contact
    contact: {
      title: "Siap Kembangkan Bisnismu?",
      subtitle: "Dapatkan konsultasi gratis dan strategi pertumbuhan custom",
      promise: "Kami akan balas dalam 1 hari kerja dengan proposal detail",
      form: {
        name: "Nama Lengkap",
        whatsapp: "Nomor WhatsApp",
        business: "Nama Bisnis",
        website: "Website atau Instagram",
        goals: "Apa tujuan utamamu?",
        goalOptions: [
          "Tingkatkan traffic website",
          "Generate lebih banyak leads",
          "Boost penjualan online",
          "Tingkatkan brand awareness",
          "Ekspansi ke pasar baru",
          "Optimasi kampanye saat ini"
        ],
        budget: "Budget Marketing Bulanan",
        budgetOptions: [
          "Di bawah Rp 5 Juta",
          "Rp 5 Juta - 10 Juta",
          "Rp 10 Juta - 25 Juta",
          "Rp 25 Juta - 50 Juta",
          "Di atas Rp 50 Juta"
        ],
        message: "Ceritakan tentang bisnis dan tantanganmu",
        submit: "Minta Konsultasi Gratis",
        whatsappCta: "Chat WhatsApp Aja"
      },
      privacy: "Tidak ada spam. Kami hormati privasi dan hanya akan kontak kamu tentang konsultasi."
    },
    
    // Footer
    footer: {
      description: "SakuScale membantu bisnis Indonesia berkembang melalui strategi digital marketing berbasis data.",
      services: {
        title: "Layanan",
        items: ["SEO", "Google Ads", "Media Sosial", "Pengembangan Web", "GEO untuk AI", "Analytics"]
      },
      company: {
        title: "Perusahaan",
        items: ["Tentang Kami", "Studi Kasus", "Blog", "Karir", "Kontak"]
      },
      contact: {
        title: "Kontak",
        address: "Jakarta, Indonesia",
        email: siteConfig.email,
        whatsapp: siteConfig.whatsapp
      },
      copyright: `© ${new Date().getFullYear()} ${siteConfig.agencyName}. Hak cipta dilindungi.`
    }
  }
};

// Case Studies Data (Realistic Placeholders)
export const caseStudies = {
  en: [
    {
      id: 1,
      title: "Warung Makan Sederhana",
      industry: "F&B",
      location: "Jakarta",
      challenge: "Local warung struggling with online orders during pandemic",
      solution: "Google My Business optimization, food delivery platform setup, social media marketing",
      results: [
        "300% increase in online orders",
        "50+ new customers monthly",
        "4.8 star rating on Google"
      ],
      timeline: "3 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f36f7082-b836-4ac8-a016-c112c47f9c8a.png"
    },
    {
      id: 2,
      title: "Batik Fashion Brand",
      industry: "Fashion",
      location: "Yogyakarta", 
      challenge: "Traditional batik brand needed modern online presence",
      solution: "E-commerce website, Instagram marketing, influencer partnerships",
      results: [
        "250% revenue growth",
        "10,000+ Instagram followers",
        "Expanded to 3 cities"
      ],
      timeline: "6 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/069f0a4d-2de0-4157-bf2a-66b76cca5dee.png"
    },
    {
      id: 3,
      title: "Tech Startup SaaS",
      industry: "Technology",
      location: "Bandung",
      challenge: "B2B SaaS needed lead generation and brand awareness",
      solution: "SEO optimization, LinkedIn ads, content marketing, webinar campaigns",
      results: [
        "500+ qualified leads monthly",
        "Page 1 Google rankings",
        "150% MRR growth"
      ],
      timeline: "4 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/5907c206-8e0c-439f-95de-50f9952f3b5f.png"
    },
    {
      id: 4,
      title: "Beauty Clinic Chain",
      industry: "Beauty & Health",
      location: "Surabaya",
      challenge: "Local beauty clinic wanted to expand to multiple locations",
      solution: "Local SEO, Google Ads, social proof campaigns, appointment booking system",
      results: [
        "400% appointment bookings",
        "Opened 2 new locations",
        "85% customer retention"
      ],
      timeline: "5 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/236ce59a-8683-4cee-93cb-31d62a7c85e6.png"
    },
    {
      id: 5,
      title: "Furniture UMKM",
      industry: "Home & Living",
      location: "Bali",
      challenge: "Handmade furniture business needed online sales channels",
      solution: "Marketplace optimization, product photography, social media showcase",
      results: [
        "200% online sales increase",
        "Featured in top marketplace searches",
        "International customer base"
      ],
      timeline: "4 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1832f078-964f-42cc-bcf2-ce7e1dbc642f.png"
    },
    {
      id: 6,
      title: "Coffee Shop Chain",
      industry: "F&B",
      location: "Jakarta",
      challenge: "Local coffee shop competing with international chains",
      solution: "Brand positioning, loyalty program, social media engagement, local partnerships",
      results: [
        "180% customer retention",
        "25,000+ loyalty members",
        "Expanded to 5 locations"
      ],
      timeline: "6 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f1b25dd6-274b-4c67-b1ca-1045ad067a2a.png"
    },
    {
      id: 7,
      title: "Online Course Platform",
      industry: "Education",
      location: "Jakarta",
      challenge: "Educational startup needed student acquisition and course sales",
      solution: "Content marketing, Facebook ads, affiliate program, SEO optimization",
      results: [
        "1,000+ students enrolled",
        "300% course completion rate",
        "50+ affiliate partners"
      ],
      timeline: "5 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/63cd03f8-2a66-4383-99c9-74a2bff132d4.png"
    },
    {
      id: 8,
      title: "Automotive Service",
      industry: "Automotive",
      location: "Bandung",
      challenge: "Car repair shop needed digital transformation and customer trust",
      solution: "Google My Business, review management, appointment system, video testimonials",
      results: [
        "250% service bookings",
        "4.9 star Google rating",
        "40% repeat customers"
      ],
      timeline: "3 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/32c7cf97-8d8c-4b09-8924-fe95e99b105a.png"
    },
    {
      id: 9,
      title: "Healthy Food Delivery",
      industry: "F&B",
      location: "Surabaya",
      challenge: "Health-focused meal prep service needed market penetration",
      solution: "Influencer marketing, nutrition content, subscription model, app development",
      results: [
        "500+ weekly subscribers",
        "95% customer satisfaction",
        "Expanded delivery radius"
      ],
      timeline: "4 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c679770b-f1c5-4601-9dfe-5daf19f3c645.png"
    },
    {
      id: 10,
      title: "Wedding Photography",
      industry: "Creative Services",
      location: "Bali",
      challenge: "Wedding photographer needed premium client acquisition",
      solution: "Portfolio website, Instagram marketing, wedding vendor partnerships, SEO",
      results: [
        "300% booking inquiries",
        "Premium pricing achieved",
        "Booked 6 months ahead"
      ],
      timeline: "3 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/31844fe3-8b44-4737-874e-01ba97c23108.png"
    },
    {
      id: 11,
      title: "Skincare Brand",
      industry: "Beauty",
      location: "Jakarta",
      challenge: "Local skincare brand competing with international products",
      solution: "Influencer partnerships, TikTok marketing, educational content, e-commerce optimization",
      results: [
        "400% online sales growth",
        "100K+ TikTok followers",
        "Featured in beauty magazines"
      ],
      timeline: "5 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0176dddf-9faa-47c9-b1a3-486b2480c609.png"
    },
    {
      id: 12,
      title: "Logistics Startup",
      industry: "Logistics",
      location: "Jakarta",
      challenge: "Last-mile delivery startup needed B2B client acquisition",
      solution: "LinkedIn marketing, case study content, partnership outreach, CRM integration",
      results: [
        "200+ B2B clients acquired",
        "150% delivery volume increase",
        "Expanded to 3 cities"
      ],
      timeline: "6 months",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/62c8ff1c-2b11-40ed-aabc-b889afb53012.png"
    }
  ],
  id: [
    {
      id: 1,
      title: "Warung Makan Sederhana",
      industry: "F&B",
      location: "Jakarta",
      challenge: "Warung lokal kesulitan dengan pesanan online saat pandemi",
      solution: "Optimasi Google My Business, setup platform delivery makanan, marketing media sosial",
      results: [
        "Peningkatan pesanan online 300%",
        "50+ pelanggan baru bulanan",
        "Rating 4.8 bintang di Google"
      ],
      timeline: "3 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f206d04e-9028-4d6c-9494-83cf702d7b37.png"
    },
    {
      id: 2,
      title: "Brand Fashion Batik",
      industry: "Fashion",
      location: "Yogyakarta",
      challenge: "Brand batik tradisional butuh kehadiran online modern",
      solution: "Website e-commerce, marketing Instagram, partnership influencer",
      results: [
        "Pertumbuhan omzet 250%",
        "10,000+ followers Instagram",
        "Ekspansi ke 3 kota"
      ],
      timeline: "6 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/a077a621-3156-4938-a8c3-ef5eab14eead.png"
    },
    {
      id: 3,
      title: "Startup Tech SaaS",
      industry: "Teknologi",
      location: "Bandung",
      challenge: "B2B SaaS butuh lead generation dan brand awareness",
      solution: "Optimasi SEO, iklan LinkedIn, content marketing, kampanye webinar",
      results: [
        "500+ qualified leads bulanan",
        "Ranking halaman 1 Google",
        "Pertumbuhan MRR 150%"
      ],
      timeline: "4 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/ed9ca30e-d668-498c-b642-242dd3fc32c9.png"
    },
    {
      id: 4,
      title: "Chain Klinik Kecantikan",
      industry: "Kecantikan & Kesehatan",
      location: "Surabaya",
      challenge: "Klinik kecantikan lokal ingin ekspansi ke multiple lokasi",
      solution: "Local SEO, Google Ads, kampanye social proof, sistem booking appointment",
      results: [
        "Booking appointment 400%",
        "Buka 2 lokasi baru",
        "Retensi pelanggan 85%"
      ],
      timeline: "5 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d7d7afce-fa50-44c8-8c0b-7771af29a0ac.png"
    },
    {
      id: 5,
      title: "UMKM Furniture",
      industry: "Rumah & Living",
      location: "Bali",
      challenge: "Bisnis furniture handmade butuh saluran penjualan online",
      solution: "Optimasi marketplace, fotografi produk, showcase media sosial",
      results: [
        "Peningkatan penjualan online 200%",
        "Featured di top pencarian marketplace",
        "Customer base internasional"
      ],
      timeline: "4 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0d587a51-a8c5-4f30-86d4-08ada08a4bfe.png"
    },
    {
      id: 6,
      title: "Chain Coffee Shop",
      industry: "F&B",
      location: "Jakarta",
      challenge: "Coffee shop lokal bersaing dengan chain internasional",
      solution: "Brand positioning, program loyalty, engagement media sosial, partnership lokal",
      results: [
        "Retensi pelanggan 180%",
        "25,000+ member loyalty",
        "Ekspansi ke 5 lokasi"
      ],
      timeline: "6 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/cec214a3-b965-4f2f-8297-8766638a0281.png"
    },
    {
      id: 7,
      title: "Platform Kursus Online",
      industry: "Pendidikan",
      location: "Jakarta",
      challenge: "Startup edukasi butuh akuisisi siswa dan penjualan kursus",
      solution: "Content marketing, Facebook ads, program afiliasi, optimasi SEO",
      results: [
        "1,000+ siswa terdaftar",
        "Tingkat penyelesaian kursus 300%",
        "50+ partner afiliasi"
      ],
      timeline: "5 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f06e21ee-dd05-4e16-a5b2-c1886dc0cc3a.png"
    },
    {
      id: 8,
      title: "Service Otomotif",
      industry: "Otomotif",
      location: "Bandung",
      challenge: "Bengkel mobil butuh transformasi digital dan kepercayaan pelanggan",
      solution: "Google My Business, manajemen review, sistem appointment, video testimonial",
      results: [
        "Booking service 250%",
        "Rating Google 4.9 bintang",
        "40% repeat customers"
      ],
      timeline: "3 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/46685e9f-60a7-484e-afce-4b8d7b39da96.png"
    },
    {
      id: 9,
      title: "Delivery Makanan Sehat",
      industry: "F&B",
      location: "Surabaya",
      challenge: "Layanan meal prep fokus kesehatan butuh penetrasi pasar",
      solution: "Influencer marketing, konten nutrisi, model subscription, pengembangan app",
      results: [
        "500+ subscriber mingguan",
        "Kepuasan pelanggan 95%",
        "Ekspansi radius delivery"
      ],
      timeline: "4 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d3a2defc-81a8-4611-9a2e-3f3849946de6.png"
    },
    {
      id: 10,
      title: "Fotografi Wedding",
      industry: "Layanan Kreatif",
      location: "Bali",
      challenge: "Fotografer wedding butuh akuisisi klien premium",
      solution: "Website portfolio, marketing Instagram, partnership vendor wedding, SEO",
      results: [
        "Inquiry booking 300%",
        "Pricing premium tercapai",
        "Booked 6 bulan ke depan"
      ],
      timeline: "3 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/48ed9cef-05d4-4894-bd6b-06d730bb2977.png"
    },
    {
      id: 11,
      title: "Brand Skincare",
      industry: "Kecantikan",
      location: "Jakarta",
      challenge: "Brand skincare lokal bersaing dengan produk internasional",
      solution: "Partnership influencer, marketing TikTok, konten edukasi, optimasi e-commerce",
      results: [
        "Pertumbuhan penjualan online 400%",
        "100K+ followers TikTok",
        "Featured di majalah kecantikan"
      ],
      timeline: "5 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/36120be4-3cff-423a-a8a4-323c11c79e47.png"
    },
    {
      id: 12,
      title: "Startup Logistik",
      industry: "Logistik",
      location: "Jakarta",
      challenge: "Startup last-mile delivery butuh akuisisi klien B2B",
      solution: "Marketing LinkedIn, konten case study, outreach partnership, integrasi CRM",
      results: [
        "200+ klien B2B acquired",
        "Peningkatan volume delivery 150%",
        "Ekspansi ke 3 kota"
      ],
      timeline: "6 bulan",
      image: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/9a698161-10c3-4a63-9509-f5ca3bae81e6.png"
    }
  ]
};

// Testimonials Data (Realistic Placeholders)
export const testimonials = {
  en: [
    {
      id: 1,
      name: "Budi Santoso",
      role: "Owner",
      business: "Warung Makan Sederhana",
      city: "Jakarta",
      content: "SakuScale helped us survive the pandemic by setting up online orders. Our revenue increased 300% in just 3 months. Now we're planning to open a second location!",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c636910c-03bb-4838-8309-905704c30464.png"
    },
    {
      id: 2,
      name: "Sari Dewi",
      role: "Founder",
      business: "Batik Fashion Brand",
      city: "Yogyakarta",
      content: "Their Instagram strategy was amazing. We went from 500 to 10,000 followers and our online sales grew 250%. The team really understands Indonesian culture and market.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/4d17879e-12cb-4d6c-9a4d-76b03a301847.png"
    },
    {
      id: 3,
      name: "Ahmad Rahman",
      role: "CEO",
      business: "Tech Startup",
      city: "Bandung",
      content: "SakuScale's SEO work got us to page 1 of Google for our main keywords. We now get 500+ qualified leads monthly. Their reporting is detailed and actionable.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1408bb45-7fc4-40c4-b282-a78673f6e7e9.png"
    },
    {
      id: 4,
      name: "Dr. Maya Putri",
      role: "Director",
      business: "Beauty Clinic Chain",
      city: "Surabaya",
      content: "The Google Ads campaigns brought us so many new patients. We had to hire more staff and open 2 new locations. ROI has been incredible - 400% increase in bookings.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/28720896-134d-4ebe-99e2-4e3d09152aec.png"
    },
    {
      id: 5,
      name: "Made Wirawan",
      role: "Craftsman",
      business: "Furniture UMKM",
      city: "Bali",
      content: "They helped us sell our handmade furniture online. The product photos they took were stunning and now we have customers from Australia and Singapore too!",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/80bd4445-b304-429b-98b1-49fd6b3bd920.png"
    },
    {
      id: 6,
      name: "Rina Kusuma",
      role: "Owner",
      business: "Coffee Shop Chain",
      city: "Jakarta",
      content: "The loyalty program and social media strategy they created helped us compete with Starbucks. Our customer retention improved 180% and we're expanding rapidly.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/87b694eb-16cd-40ec-b240-a1bfda83903a.png"
    },
    {
      id: 7,
      name: "Doni Prasetyo",
      role: "Founder",
      business: "Online Course Platform",
      city: "Jakarta",
      content: "Their content marketing strategy brought us 1,000+ students. The Facebook ads were perfectly targeted and our course completion rates are now industry-leading.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/35a5f183-9c6a-44c3-8957-d4facbde3505.png"
    },
    {
      id: 8,
      name: "Agus Setiawan",
      role: "Owner",
      business: "Automotive Service",
      city: "Bandung",
      content: "Google My Business optimization changed everything. We went from 2-3 customers daily to fully booked weeks ahead. The 4.9 star rating speaks for itself.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/bf20ce0c-5e80-4eeb-ae9e-6f0bab5b446e.png"
    },
    {
      id: 9,
      name: "Lisa Handayani",
      role: "Founder",
      business: "Healthy Food Delivery",
      city: "Surabaya",
      content: "The subscription model and app they developed transformed our business. We now have 500+ weekly subscribers and 95% customer satisfaction rate.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/68504534-ead4-42d9-a53a-f79b0921bdaf.png"
    },
    {
      id: 10,
      name: "Kadek Surya",
      role: "Photographer",
      business: "Wedding Photography",
      city: "Bali",
      content: "My portfolio website and Instagram marketing brought premium clients. I'm now booked 6 months ahead and can charge premium rates. Best investment ever!",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/ab146504-a88d-4e6f-81ef-71083dfc5dc2.png"
    },
    {
      id: 11,
      name: "Indira Sari",
      role: "CEO",
      business: "Skincare Brand",
      city: "Jakarta",
      content: "TikTok marketing strategy was brilliant. We gained 100K followers and online sales grew 400%. The influencer partnerships they arranged were perfect for our brand.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/1e10c7ca-77d5-4e12-bfc3-9b4372d398bd.png"
    },
    {
      id: 12,
      name: "Rudi Hartono",
      role: "CEO",
      business: "Logistics Startup",
      city: "Jakarta",
      content: "LinkedIn B2B strategy brought us 200+ corporate clients. The case studies and content marketing positioned us as industry leaders. Revenue grew 150%.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/2e5f93d9-c641-415b-85c1-0c2a6066d9d2.png"
    }
  ],
  id: [
    {
      id: 1,
      name: "Budi Santoso",
      role: "Pemilik",
      business: "Warung Makan Sederhana",
      city: "Jakarta",
      content: "SakuScale bantu kami survive pandemi dengan setup pesanan online. Omzet naik 300% dalam 3 bulan aja. Sekarang kami planning buka cabang kedua!",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/707bdd43-f53e-4129-9cc0-f0791aaec7e9.png"
    },
    {
      id: 2,
      name: "Sari Dewi",
      role: "Founder",
      business: "Brand Fashion Batik",
      city: "Yogyakarta",
      content: "Strategi Instagram mereka luar biasa. Kami dari 500 jadi 10,000 followers dan penjualan online naik 250%. Tim mereka bener-bener paham kultur dan pasar Indonesia.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/7014f1ac-f1e0-4757-ad20-b8e9192da94d.png"
    },
    {
      id: 3,
      name: "Ahmad Rahman",
      role: "CEO",
      business: "Startup Tech",
      city: "Bandung",
      content: "SEO SakuScale bawa kami ke halaman 1 Google untuk keyword utama. Sekarang dapat 500+ qualified leads bulanan. Laporannya detail dan actionable banget.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f9c59e41-22c5-4888-83d1-d591cc236a2e.png"
    },
    {
      id: 4,
      name: "Dr. Maya Putri",
      role: "Direktur",
      business: "Chain Klinik Kecantikan",
      city: "Surabaya",
      content: "Kampanye Google Ads bawa banyak pasien baru. Kami harus hire staff lebih dan buka 2 lokasi baru. ROI incredible - peningkatan booking 400%.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/11f3d758-622a-46ab-978b-5bd3624fb69c.png"
    },
    {
      id: 5,
      name: "Made Wirawan",
      role: "Pengrajin",
      business: "UMKM Furniture",
      city: "Bali",
      content: "Mereka bantu jual furniture handmade kami online. Foto produk yang mereka ambil stunning banget dan sekarang ada customer dari Australia dan Singapura juga!",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/0a68032c-e9cc-440b-a4c9-987d688af402.png"
    },
    {
      id: 6,
      name: "Rina Kusuma",
      role: "Pemilik",
      business: "Chain Coffee Shop",
      city: "Jakarta",
      content: "Program loyalty dan strategi media sosial yang mereka buat bantu kami bersaing sama Starbucks. Customer retention naik 180% dan kami ekspansi cepat.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/ec78f7ed-b19c-4df3-a061-bb355ee11b8b.png"
    },
    {
      id: 7,
      name: "Doni Prasetyo",
      role: "Founder",
      business: "Platform Kursus Online",
      city: "Jakarta",
      content: "Strategi content marketing mereka bawa 1,000+ siswa. Facebook ads perfectly targeted dan course completion rate kami sekarang industry-leading.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/489104ff-d37d-4088-8977-c104047c6c63.png"
    },
    {
      id: 8,
      name: "Agus Setiawan",
      role: "Pemilik",
      business: "Service Otomotif",
      city: "Bandung",
      content: "Optimasi Google My Business mengubah segalanya. Dari 2-3 customer harian jadi fully booked minggu ke depan. Rating 4.9 bintang udah ngomong sendiri.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/700aeafa-a2c1-4a7b-bfed-28d60ff8938c.png"
    },
    {
      id: 9,
      name: "Lisa Handayani",
      role: "Founder",
      business: "Delivery Makanan Sehat",
      city: "Surabaya",
      content: "Model subscription dan app yang mereka develop transform bisnis kami. Sekarang ada 500+ subscriber mingguan dan tingkat kepuasan 95%.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c3f67ce6-d3c9-4f50-aa86-c04facaddc9a.png"
    },
    {
      id: 10,
      name: "Kadek Surya",
      role: "Fotografer",
      business: "Fotografi Wedding",
      city: "Bali",
      content: "Website portfolio dan marketing Instagram bawa klien premium. Sekarang booked 6 bulan ke depan dan bisa charge premium rates. Best investment ever!",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/c29acb15-8c94-46d9-af6d-9a6d9ae795b0.png"
    },
    {
      id: 11,
      name: "Indira Sari",
      role: "CEO",
      business: "Brand Skincare",
      city: "Jakarta",
      content: "Strategi marketing TikTok brilliant banget. Dapat 100K followers dan penjualan online naik 400%. Partnership influencer yang mereka arrange perfect untuk brand kami.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/3a63f290-90d5-41b4-900e-3a30b0d370b8.png"
    },
    {
      id: 12,
      name: "Rudi Hartono",
      role: "CEO",
      business: "Startup Logistik",
      city: "Jakarta",
      content: "Strategi LinkedIn B2B bawa 200+ klien korporat. Case study dan content marketing posisikan kami sebagai industry leader. Revenue naik 150%.",
      rating: 5,
      photo: "https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/978b1655-047c-4e9c-8633-758a57a16baa.png"
    }
  ]
};