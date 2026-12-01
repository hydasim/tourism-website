const translations = {
  en: {
    nav: {
      home: "Home",
      destinations: "Destinations",
      gallery: "Gallery",
      about: "About Us",
      contact: "Contact",
    },
    hero: {
      title: "Discover the Soul of India",
      subtitle: "Unforgettable journeys, authentic experiences.",
      button: "Explore Now",
      popular_searches: "Popular:",
      links: {
        adventure: "Adventure",
        culture: "Culture",
        nature: "Nature",
        spiritual: "Spiritual"
      }
    },
    destinations: {
      title: "Incredible Destinations",
      search_placeholder: "Search destinations...",
      learn_more: "Learn More",
      show_less: "Show Less",
    },
    filters: {
      all: "All",
      adventure: "Adventure",
      culture: "Culture",
      nature: "Nature",
      spiritual: "Spiritual"
    },
    quiz: {
      title: "Find Your Perfect Destination",
      q1: {
        title: "What's your ideal vacation pace?",
        opt1: "Fast-paced & Exciting",
        opt2: "Slow & Relaxing"
      },
      q2: {
        title: "What are you seeking most?",
        opt1: "Thrills & Adventure",
        opt2: "Culture & History",
        opt3: "Nature & Tranquility"
      },
      q3: {
        title: "Which landscape calls to you?",
        opt1: "Majestic Mountains",
        opt2: "Sunny Beaches",
        opt3: "Spiritual Sanctuaries"
      },
      results: {
        your_type_is: "Your travel personality is:",
        explore_button: "Explore Destinations",
        restart_button: "Retake Quiz",
        ladakh: { type: "The Fearless Adventurer", desc: "You crave adrenaline and breathtaking landscapes. The rugged, high-altitude desert of Ladakh is your perfect playground." },
        rishikesh: { type: "The Thrill Seeker", desc: "You're all about action and excitement. The thrilling white-water rafting and spiritual energy of Rishikesh await." },
        goa: { type: "The Sun Chaser", desc: "You live for sunny days and laid-back vibes. The vibrant beaches and relaxed atmosphere of Goa are calling your name." },
        kerala: { type: "The Nature Lover", desc: "You find peace in serene, natural surroundings. The tranquil backwaters and lush greenery of Kerala will rejuvenate your soul." },
        varanasi: { type: "The Spiritual Soul", desc: "You are drawn to ancient traditions and profound experiences. The mystical ghats of Varanasi offer a journey of discovery." },
        jaipur: { type: "The Culture Vulture", desc: "You love to immerse yourself in history and royal grandeur. The majestic forts and opulent palaces of Jaipur are your ideal match." },
        jharkhand: { type: "The Offbeat Explorer", desc: "You enjoy discovering hidden gems and natural beauty. The cascading waterfalls and tribal culture of Jharkhand will captivate you." },
        taj: { type: "The Classic Romantic", desc: "You appreciate timeless beauty and iconic landmarks. The unparalleled elegance of the Taj Mahal is a must-see for you." }
      }
    },
    cards: {
      taj: {
        title: "Taj Mahal, Agra",
        desc: "A testament to love, this ivory-white marble mausoleum is a UNESCO World Heritage site and one of the New Seven Wonders of the World.",
        details: "Experience the grandeur of the Taj Mahal. Explore its intricate architecture, historical significance, and the poignant story behind its creation.",
        location_title: "📍 Location",
        location_desc: "Agra, Uttar Pradesh, India",
        time_title: "🕒 Best Time to Visit",
        time_desc: "October to March (winter months)",
        fee_title: "🎫 Entry Fee",
        fee_desc: "₹50 for Indians, ₹1100 for foreigners",
      },
      jaipur: {
        title: "Jaipur, Rajasthan",
        desc: "The Pink City, renowned for its majestic forts, opulent palaces, and vibrant bazaars offering a glimpse into India's royal past.",
        details: "Wander through the historic Amber Fort, marvel at the Hawa Mahal, and immerse yourself in the bustling energy of Jaipur's markets.",
        location_desc: "Jaipur, Rajasthan, India",
        fee_desc: "₹50-200 for various attractions",
      },
      kerala: {
        title: "Kerala Backwaters",
        desc: "Drift through tranquil canals on a traditional houseboat, surrounded by lush greenery and the serene beauty of South India.",
        details: "Experience the unique culture and natural splendor of Kerala. Enjoy fresh local cuisine and witness the peaceful pace of life.",
        location_desc: "Alleppey, Kerala, India",
        time_desc: "October to March (post-monsoon)",
        fee_desc: "₹500-2000 for houseboat rides",
      },
      varanasi: {
        title: "Varanasi, Uttar Pradesh",
        desc: "One of the oldest living cities, Varanasi is a spiritual hub with sacred ghats along the Ganges River, vibrant rituals, and ancient temples.",
        details: "Immerse yourself in the spiritual heart of India. Witness the Ganga Aarti, explore ancient temples, and experience the city's timeless energy.",
        location_desc: "Varanasi, Uttar Pradesh, India",
        fee_desc: "Free for ghats; temple fees vary",
      },
      goa: {
        title: "Goa Beaches",
        desc: "Relax on pristine beaches, enjoy vibrant nightlife, and explore Portuguese-influenced architecture in India's coastal paradise.",
        details: "From serene beaches to lively shacks, Goa offers a perfect blend of relaxation and adventure. Explore historic churches and local markets.",
        location_desc: "Goa, India",
        time_desc: "November to March (winter months)",
        fee_desc: "Free for beaches; activities vary",
      },
      ladakh: {
        title: "Ladakh, Himalayas",
        desc: "Discover rugged landscapes, ancient monasteries, and serene lakes in the high-altitude desert of Ladakh, a haven for adventure seekers.",
        details: "Experience the raw beauty of Ladakh. Trek through dramatic mountains, visit ancient monasteries, and enjoy the tranquility of Pangong Lake.",
        location_desc: "Ladakh, Jammu & Kashmir, India",
        time_desc: "May to September (summer months)",
        fee_desc: "₹300-500 for permits; attractions vary",
      },
      hyderabad: {
        title: "Hyderabad, Telangana",
        desc: "A vibrant blend of history and modernity, Hyderabad is known for its iconic Charminar, historic forts, and delectable biryani.",
        details: "Explore the grandeur of Golconda Fort, stroll around Hussain Sagar Lake, and savor the culinary delights of Hyderabad's rich cuisine.",
        location_desc: "Hyderabad, Telangana, India",
        fee_desc: "₹25-200 for various attractions",
      },
      jharkhand: {
        title: "Jharkhand Waterfalls",
        desc: "Discover Jharkhand's lush forests, cascading waterfalls, and vibrant tribal culture, offering a unique blend of nature and heritage.",
        details: "Visit stunning waterfalls like Dassam and Hundru, explore tribal villages, and experience the serene beauty of Jharkhand's landscapes.",
        location_desc: "Ranchi, Jharkhand, India",
        fee_desc: "Free for most natural sites; some attractions may vary",
      },
      mumbai: {
        title: "Mumbai, Maharashtra",
        desc: "The bustling metropolis, home to Bollywood, iconic landmarks like the Gateway of India, and a vibrant street food scene.",
        details: "Experience the energy of India's financial capital. Visit the Gateway of India, explore Marine Drive, and dive into the city's dynamic culture.",
        location_desc: "Mumbai, Maharashtra, India",
        time_desc: "October to February (winter months)",
        fee_desc: "Free for most public sites; attractions vary",
      },
      rishikesh: {
        title: "Rishikesh, Uttarakhand",
        desc: "The 'Yoga Capital of the World', nestled in the Himalayas, offering spiritual retreats, thrilling river rafting, and iconic suspension bridges.",
        details: "Find your zen in Rishikesh. Practice yoga by the Ganges, experience thrilling white-water rafting, and walk across the famous Laxman Jhula.",
        location_desc: "Rishikesh, Uttarakhand, India",
        time_desc: "September to June",
        fee_desc: "Free for public areas; activities vary",
      }
    },
    gallery: {
      title: "Travel Gallery",
      modal_taj: {
        title: "Taj Mahal, Agra",
        desc: "A testament to love, this ivory-white marble mausoleum is a UNESCO World Heritage site and one of the New Seven Wonders of the World. Built by Mughal Emperor Shah Jahan in memory of his wife Mumtaz Mahal, it represents the pinnacle of Mughal architecture."
      },
      modal_goa: {
        title: "Goa Beaches",
        desc: "Experience the golden sands and vibrant culture of Goa. Known for its beautiful beaches, Portuguese architecture, and lively nightlife, Goa offers a perfect blend of relaxation and adventure."
      },
      modal_kerala: {
        title: "Kerala Backwaters",
        desc: "Drift through tranquil canals on a traditional houseboat, surrounded by lush greenery and the serene beauty of South India. Experience unique culture and natural splendor while enjoying fresh local cuisine."
      },
      modal_hawa: {
        title: "Hawa Mahal, Jaipur",
        desc: "The Palace of Winds, a stunning five-story palace with 953 small windows. This architectural marvel was designed to allow royal ladies to observe street festivals without being seen."
      },
      modal_kathakali: {
        title: "Kathakali Dance",
        desc: "Traditional classical dance-drama from Kerala, known for its elaborate costumes, detailed makeup, and expressive movements that tell stories from Hindu epics."
      },
      modal_varanasi: {
        title: "Varanasi Ghats",
        desc: "The spiritual heart of India, where ancient traditions meet the sacred Ganges River. Experience the mystical atmosphere of the ghats during sunrise and sunset ceremonies."
      },
      modal_himalayas: {
        title: "Himalayan Peaks",
        desc: "Majestic snow-capped mountains that form the roof of the world. Home to some of the highest peaks and most breathtaking landscapes on Earth."
      },
      modal_default: {
        title: "Beautiful Destination",
        desc: "Discover the beauty and culture of this amazing place in India."
      },
      modal_mumbai: {
        title: "Gateway of India, Mumbai",
        desc: "An arch-monument built in the early 20th century, located on the waterfront in Mumbai. It is a symbol of the city and a major tourist attraction."
      },
      modal_rishikesh: {
        title: "Laxman Jhula, Rishikesh",
        desc: "A famous suspension bridge across the river Ganges in Rishikesh. It offers stunning panoramic views of the river and the surrounding temples and ashrams."
      }
    },
    about: {
      title: "About NomadNivaas",
      p1: "NomadNivaas was born from a passion for exploring the incredible diversity and rich cultural tapestry of India. We believe that travel is more than just visiting places; it's about forging connections, understanding traditions, and creating memories that last a lifetime.",
      p2: "Our mission is to craft authentic and personalized travel experiences that go beyond the ordinary. Whether you seek adventure in the Himalayas, serenity in the backwaters, or the historical grandeur of ancient cities, we are dedicated to helping you discover the true essence of India.",
      stats: {
        travelers: "Happy Travelers",
        destinations: "Destinations Covered"
      }
    },
    blog: {
      title: "Travel Stories & Insights",
      post1: {
        category: "Adventure",
        title: "Trekking the Himalayas: A Beginner's Guide",
        excerpt: "Discover the essentials for your first Himalayan trek, from choosing the right trail to packing the perfect gear...",
        p1: "The Himalayas are not just mountains; they are an experience, a journey of self-discovery. For a beginner, the thought of trekking this majestic range can be both exhilarating and daunting. This guide will walk you through the essentials to ensure your first Himalayan adventure is safe, memorable, and absolutely breathtaking.",
        subtitle1: "Choosing Your First Trek",
        p2: "Start with a trek that is rated easy to moderate. Popular beginner treks in India include the Triund Trek in Himachal Pradesh, the Valley of Flowers in Uttarakhand, and the Sandakphu Trek in West Bengal. These trails offer stunning views without requiring technical climbing skills or extreme acclimatization.",
        subtitle2: "Packing the Essentials",
        p3: "Packing light yet smart is key. Your essentials should include sturdy trekking shoes with good grip, layered clothing (thermals, fleece, and a waterproof jacket), a comfortable backpack (40-50 liters), a reusable water bottle, a first-aid kit, sunscreen, and a high-energy snack supply. Don't forget your camera to capture the stunning landscapes!"
      },
      post2: {
        category: "Food & Culture",
        title: "A Culinary Journey Through Delhi's Street Food",
        excerpt: "From spicy chaat to sweet jalebis, explore the vibrant and delicious world of street food in India's capital...",
        // Full content for post 2 would go here
      },
      read_more: "Read More",
      share_article: "Share this article",
      related_articles_title: "Related Articles"
    },
    booking: {
      title: "Start Your Adventure",
      description: "Ready to plan your perfect trip? Book a one-on-one consultation with our travel experts. We'll help you craft an unforgettable itinerary.",
      price_label: "Consultation Fee:",
      button: "Book Now",
      form: {
        name_label: "Full Name", name_placeholder: "Your Full Name",
        email_label: "Email Address", email_placeholder: "your.email@example.com"
      }
    },
    reviews: {
      title: "What Our Travelers Say",
      form: {
        name_label: "Your Name",
        name_placeholder: "e.g., Azeem Ishan",
        rating_legend: "Rate your experience:",
        comment_label: "Share your travel experience",
        comment_placeholder: "What did you love about your trip?",
        submit_button: "Share Your Experience"
      },
      sample1: { name: "Arjun Patel", comment: "The Taj Mahal was breathtaking and the local guides were incredibly knowledgeable." },
      sample2: { name: "Aisha Khan", comment: "Kerala backwaters were so peaceful and beautiful. The houseboat experience was unforgettable!" },
      sample3: { name: "Farhan Ahmed", comment: "Jaipur exceeded all expectations! The palaces, forts, and markets were incredible." }
    },
    rating_texts: {
      1: 'Poor', 2: 'Fair', 3: 'Good', 4: 'Very Good', 5: 'Excellent', select: 'Select a rating'
    },
    contact: {
      title: "Get In Touch",
      subtitle: "Have questions or want to plan your dream trip? We'd love to hear from you!",
      copyright: "© 2025 NomadNivaas. All rights reserved."
    },
    newsletter: {
      title: "Subscribe to Our Newsletter",
      subtitle: "Get the latest travel tips and deals straight to your inbox.",
      placeholder: "Enter your email",
      button: "Subscribe"
    }
  },
  hi: {
    nav: {
      home: "होम",
      destinations: "गंतव्य",
      gallery: "गैलरी",
      about: "हमारे बारे में",
      contact: "संपर्क",
    },
    hero: {
      title: "भारत की आत्मा की खोज करें",
      subtitle: "अविस्मरणीय यात्राएं, प्रामाणिक अनुभव।",
      button: "अभी अन्वेषण करें",
      popular_searches: "लोकप्रिय:",
      links: {
        adventure: "साहसिक",
        culture: "संस्कृति",
        nature: "प्रकृति",
        spiritual: "आध्यात्मिक"
      }
    },
    destinations: {
      title: "अतुल्य गंतव्य",
      search_placeholder: "गंतव्य खोजें...",
      learn_more: "और जानें",
      show_less: "कम दिखाएं",
    },
    filters: {
      all: "सभी",
      adventure: "साहसिक",
      culture: "संस्कृति",
      nature: "प्रकृति",
      spiritual: "आध्यात्मिक"
    },
    quiz: {
      title: "अपना आदर्श गंतव्य खोजें",
      q1: {
        title: "आपकी आदर्श छुट्टी की गति क्या है?",
        opt1: "तेज़-तर्रार और रोमांचक",
        opt2: "धीमा और आरामदायक"
      },
      q2: {
        title: "आप सबसे ज्यादा क्या ढूंढ रहे हैं?",
        opt1: "रोमांच और थ्रिल",
        opt2: "संस्कृति और इतिहास",
        opt3: "प्रकृति और शांति"
      },
      q3: {
        title: "कौन सा परिदृश्य आपको बुलाता है?",
        opt1: "राजसी पहाड़",
        opt2: "धूप वाले समुद्र तट",
        opt3: "आध्यात्मिक अभयारण्य"
      },
      results: {
        your_type_is: "आपका यात्रा व्यक्तित्व है:",
        explore_button: "गंतव्य देखें",
        restart_button: "फिर से प्रश्नोत्तरी लें",
        ladakh: { type: "निडर साहसी", desc: "आप एड्रेनालाईन और लुभावने परिदृश्यों के लिए तरसते हैं। लद्दाख का ऊबड़-खाबड़, उच्च ऊंचाई वाला रेगिस्तान आपका आदर्श खेल का मैदान है।" },
        rishikesh: { type: "रोमांच चाहने वाला", desc: "आप एक्शन और उत्साह के बारे में हैं। ऋषिकेश की रोमांचकारी व्हाइट-वाटर राफ्टिंग और आध्यात्मिक ऊर्जा आपका इंतजार कर रही है।" },
        goa: { type: "सूर्य चेज़र", desc: "आप धूप वाले दिनों और आरामदायक वाइब्स के लिए जीते हैं। गोवा के जीवंत समुद्र तट और आरामदायक माहौल आपको बुला रहे हैं।" },
        kerala: { type: "प्रकृति प्रेमी", desc: "आप शांत, प्राकृतिक परिवेश में शांति पाते हैं। केरल के शांत बैकवाटर और हरी-भरी हरियाली आपकी आत्मा को फिर से जीवंत कर देगी।" },
        varanasi: { type: "आध्यात्मिक आत्मा", desc: "आप प्राचीन परंपराओं और गहन अनुभवों की ओर आकर्षित होते हैं। वाराणसी के रहस्यमय घाट खोज की यात्रा प्रदान करते हैं।" },
        jaipur: { type: "संस्कृति गिद्ध", desc: "आप इतिहास और शाही भव्यता में डूबना पसंद करते हैं। जयपुर के राजसी किले और भव्य महल आपके आदर्श मेल हैं।" },
        jharkhand: { type: "अनूठा खोजकर्ता", desc: "आप छिपे हुए रत्नों और प्राकृतिक सुंदरता की खोज का आनंद लेते हैं। झारखंड के झरने और आदिवासी संस्कृति आपको मोहित कर लेगी।" },
        taj: { type: "क्लासिक रोमांटिक", desc: "आप कालातीत सुंदरता और प्रतिष्ठित स्थलों की सराहना करते हैं। ताज महल की अद्वितीय सुंदरता आपके लिए अवश्य देखने योग्य है।" }
      }
    },
    cards: {
      taj: {
        title: "ताज महल, आगरा",
        desc: "प्रेम का प्रतीक, यह हाथीदांत-सफ़ेद संगमरमर का मक़बरा यूनेस्को विश्व धरोहर स्थल और दुनिया के सात नए अजूबों में से एक है।",
        details: "ताजमहल की भव्यता का अनुभव करें। इसकी जटिल वास्तुकला, ऐतिहासिक महत्व और इसके निर्माण के पीछे की मार्मिक कहानी का अन्वेषण करें।",
        location_title: "📍 स्थान",
        location_desc: "आगरा, उत्तर प्रदेश, भारत",
        time_title: "🕒 घूमने का सबसे अच्छा समय",
        time_desc: "अक्टूबर से मार्च (सर्दियों के महीने)",
        fee_title: "🎫 प्रवेश शुल्क",
        fee_desc: "भारतीयों के लिए ₹50, विदेशियों के लिए ₹1100",
      },
      jaipur: {
        title: "जयपुर, राजस्थान",
        desc: "गुलाबी शहर, जो अपने राजसी किलों, भव्य महलों और जीवंत बाज़ारों के लिए प्रसिद्ध है, जो भारत के शाही अतीत की झलक पेश करता है।",
        details: "ऐतिहासिक आमेर किले में घूमें, हवा महल को देखें, और जयपुर के हलचल भरे बाज़ारों की ऊर्जा में डूब जाएँ।",
        location_desc: "जयपुर, राजस्थान, भारत",
        fee_desc: "विभिन्न आकर्षणों के लिए ₹50-200",
      },
      kerala: {
        title: "केरल बैकवॉटर्स",
        desc: "पारंपरिक हाउसबोट पर शांत नहरों के माध्यम से बहाव, हरे-भरे हरियाली और दक्षिण भारत की शांत सुंदरता से घिरा हुआ।",
        details: "केरल की अनूठी संस्कृति और प्राकृतिक वैभव का अनुभव करें। ताज़े स्थानीय व्यंजनों का आनंद लें और जीवन की शांतिपूर्ण गति देखें।",
        location_desc: "अल्लेप्पी, केरल, भारत",
        time_desc: "अक्टूबर से मार्च (मानसून के बाद)",
        fee_desc: "हाउसबोट की सवारी के लिए ₹500-2000",
      },
      varanasi: {
        title: "वाराणसी, उत्तर प्रदेश",
        desc: "सबसे पुराने जीवित शहरों में से एक, वाराणसी गंगा नदी के किनारे पवित्र घाटों, जीवंत अनुष्ठानों और प्राचीन मंदिरों के साथ एक आध्यात्मिक केंद्र है।",
        details: "भारत के आध्यात्मिक हृदय में डूब जाएँ। गंगा आरती देखें, प्राचीन मंदिरों का अन्वेषण करें, और शहर की शाश्वत ऊर्जा का अनुभव करें।",
        location_desc: "वाराणसी, उत्तर प्रदेश, भारत",
        fee_desc: "घाटों के लिए निःशुल्क; मंदिर शुल्क अलग-अलग हैं",
      },
      goa: {
        title: "गोवा के समुद्र तट",
        desc: "भारत के तटीय स्वर्ग में प्राचीन समुद्र तटों पर आराम करें, जीवंत नाइटलाइफ़ का आनंद लें, और पुर्तगाली-प्रभावित वास्तुकला का अन्वेषण करें।",
        details: "शांत समुद्र तटों से लेकर जीवंत झोपड़ियों तक, गोवा विश्राम और रोमांच का एक आदर्श मिश्रण प्रदान करता है। ऐतिहासिक चर्चों और स्थानीय बाजारों का अन्वेषण करें।",
        location_desc: "गोवा, भारत",
        time_desc: "नवंबर से मार्च (सर्दियों के महीने)",
        fee_desc: "समुद्र तटों के लिए निःशुल्क; गतिविधियाँ अलग-अलग होती हैं",
      },
      ladakh: {
        title: "लद्दाख, हिमालय",
        desc: "लद्दाख के उच्च-ऊंचाई वाले रेगिस्तान में ऊबड़-खाबड़ परिदृश्य, प्राचीन मठों और शांत झीलों की खोज करें, जो साहसिक चाहने वालों के लिए एक स्वर्ग है।",
        details: "लद्दाख की कच्ची सुंदरता का अनुभव करें। नाटकीय पहाड़ों के माध्यम से ट्रेक करें, प्राचीन मठों पर जाएँ, और पैंगोंग झील की शांति का आनंद लें।",
        location_desc: "लद्दाख, जम्मू और कश्मीर, भारत",
        time_desc: "मई से सितंबर (गर्मियों के महीने)",
        fee_desc: "परमिट के लिए ₹300-500; आकर्षण अलग-अलग होते हैं",
      },
      hyderabad: {
        title: "हैदराबाद, तेलंगाना",
        desc: "इतिहास और आधुनिकता का एक जीवंत मिश्रण, हैदराबाद अपने प्रतिष्ठित चारमीनार, ऐतिहासिक किलों और स्वादिष्ट बिरयानी के लिए जाना जाता है।",
        details: "गोलकोंडा किले की भव्यता का अन्वेषण करें, हुसैन सागर झील के चारों ओर घूमें, और हैदराबाद के समृद्ध व्यंजनों के पाक व्यंजनों का स्वाद लें।",
        location_desc: "हैदराबाद, तेलंगाना, भारत",
        fee_desc: "विभिन्न आकर्षणों के लिए ₹25-200",
      },
      jharkhand: {
        title: "झारखंड के झरने",
        desc: "झारखंड के हरे-भरे जंगलों, झरनों और जीवंत आदिवासी संस्कृति की खोज करें, जो प्रकृति और विरासत का एक अनूठा मिश्रण पेश करता है।",
        details: "दसम और हुंडरू जैसे आश्चर्यजनक झरनों पर जाएँ, आदिवासी गाँवों का अन्वेषण करें, और झारखंड के परिदृश्यों की शांत सुंदरता का अनुभव करें।",
        location_desc: "रांची, झारखंड, भारत",
        fee_desc: "अधिकांश प्राकृतिक स्थलों के लिए निःशुल्क; कुछ आकर्षण अलग-अलग हो सकते हैं",
      },
      mumbai: {
        title: "मुंबई, महाराष्ट्र",
        desc: "हलचल भरा महानगर, बॉलीवुड का घर, गेटवे ऑफ इंडिया जैसे प्रतिष्ठित स्थल और एक जीवंत स्ट्रीट फूड दृश्य।",
        details: "भारत की वित्तीय राजधानी की ऊर्जा का अनुभव करें। गेटवे ऑफ इंडिया पर जाएँ, मरीन ड्राइव का अन्वेषण करें, और शहर की गतिशील संस्कृति में गोता लगाएँ।",
        location_desc: "मुंबई, महाराष्ट्र, भारत",
        time_desc: "अक्टूबर से फरवरी (सर्दियों के महीने)",
        fee_desc: "अधिकांश सार्वजनिक स्थलों के लिए निःशुल्क; आकर्षण अलग-अलग होते हैं",
      },
      rishikesh: {
        title: "ऋषिकेश, उत्तराखंड",
        desc: "'विश्व की योग राजधानी', हिमालय में बसा, आध्यात्मिक विश्राम, रोमांचकारी नदी राफ्टिंग और प्रतिष्ठित निलंबन पुल प्रदान करता है।",
        details: "ऋषिकेश में अपना ज़ेन खोजें। गंगा के किनारे योग का अभ्यास करें, रोमांचकारी व्हाइट-वाटर राफ्टिंग का अनुभव करें, और प्रसिद्ध लक्ष्मण झूला पर चलें।",
        location_desc: "ऋषिकेश, उत्तराखंड, भारत",
        time_desc: "सितंबर से जून",
        fee_desc: "सार्वजनिक क्षेत्रों के लिए निःशुल्क; गतिविधियाँ अलग-अलग होती हैं",
      }
    },
    gallery: {
      title: "यात्रा गैलरी",
      modal_taj: {
        title: "ताज महल, आगरा",
        desc: "प्रेम का प्रतीक, यह हाथीदांत-सफ़ेद संगमरमर का मक़बरा यूनेस्को विश्व धरोहर स्थल और दुनिया के सात नए अजूबों में से एक है। मुगल सम्राट शाहजहाँ द्वारा अपनी पत्नी मुमताज महल की याद में बनवाया गया, यह मुगल वास्तुकला के शिखर का प्रतिनिधित्व करता है।"
      },
      modal_goa: {
        title: "गोवा के समुद्र तट",
        desc: "गोवा के सुनहरे रेत और जीवंत संस्कृति का अनुभव करें। अपने खूबसूरत समुद्र तटों, पुर्तगाली वास्तुकला और जीवंत नाइटलाइफ़ के लिए जाना जाने वाला गोवा, विश्राम और रोमांच का एक आदर्श मिश्रण प्रदान करता है।"
      },
      modal_kerala: {
        title: "केरल बैकवॉटर्स",
        desc: "पारंपरिक हाउसबोट पर शांत नहरों के माध्यम से बहाव, हरे-भरे हरियाली और दक्षिण भारत की शांत सुंदरता से घिरा हुआ। ताज़े स्थानीय व्यंजनों का आनंद लेते हुए अनूठी संस्कृति और प्राकृतिक वैभव का अनुभव करें।"
      },
      modal_hawa: {
        title: "हवा महल, जयपुर",
        desc: "हवाओं का महल, 953 छोटी खिड़कियों वाला एक आश्चर्यजनक पाँच मंजिला महल। इस वास्तुशिल्प चमत्कार को शाही महिलाओं को देखे बिना सड़क उत्सवों को देखने की अनुमति देने के लिए डिज़ाइन किया गया था।"
      },
      modal_kathakali: {
        title: "कथकली नृत्य",
        desc: "केरल का पारंपरिक शास्त्रीय नृत्य-नाटक, जो अपनी विस्तृत वेशभूषा, विस्तृत मेकअप और हिंदू महाकाव्यों की कहानियों को बताने वाली अभिव्यंजक गतिविधियों के लिए जाना जाता है।"
      },
      modal_varanasi: {
        title: "वाराणसी के घाट",
        desc: "भारत का आध्यात्मिक हृदय, जहाँ प्राचीन परंपराएँ पवित्र गंगा नदी से मिलती हैं। सूर्योदय और सूर्यास्त समारोहों के दौरान घाटों के रहस्यमय वातावरण का अनुभव करें।"
      },
      modal_himalayas: {
        title: "हिमालय की चोटियाँ",
        desc: "राजसी बर्फ से ढके पहाड़ जो दुनिया की छत बनाते हैं। पृथ्वी पर कुछ सबसे ऊंची चोटियों और सबसे लुभावने परिदृश्यों का घर।"
      },
      modal_default: {
        title: "सुंदर गंतव्य",
        desc: "भारत में इस अद्भुत जगह की सुंदरता और संस्कृति की खोज करें।"
      },
      modal_mumbai: {
        title: "गेटवे ऑफ इंडिया, मुंबई",
        desc: "20वीं सदी की शुरुआत में बनाया गया एक मेहराब-स्मारक, जो मुंबई में तट पर स्थित है। यह शहर का प्रतीक और एक प्रमुख पर्यटक आकर्षण है।"
      },
      modal_rishikesh: {
        title: "लक्ष्मण झूला, ऋषिकेश",
        desc: "ऋषिकेश में गंगा नदी पर बना एक प्रसिद्ध निलंबन पुल। यह नदी और आसपास के मंदिरों और आश्रमों के आश्चर्यजनक मनोरम दृश्य प्रस्तुत करता है।"
      }
    },
    about: {
      title: "नोमाडनीवास के बारे में",
      p1: "नोमाडनीवास का जन्म भारत की अविश्वसनीय विविधता और समृद्ध सांस्कृतिक ताने-बाने की खोज के जुनून से हुआ था। हमारा मानना है कि यात्रा केवल स्थानों का दौरा करने से कहीं अधिक है; यह संबंध बनाने, परंपराओं को समझने और जीवन भर याद रहने वाली यादें बनाने के बारे में है।",
      p2: "हमारा मिशन प्रामाणिक और व्यक्तिगत यात्रा अनुभव तैयार करना है जो सामान्य से परे हो। चाहे आप हिमालय में रोमांच चाहते हों, बैकवाटर में शांति, या प्राचीन शहरों की ऐतिहासिक भव्यता, हम आपको भारत के वास्तविक सार की खोज में मदद करने के लिए समर्पित हैं।",
      stats: {
        travelers: "खुश यात्री",
        destinations: "गंतव्य कवर किए गए"
      }
    },
    blog: {
      title: "यात्रा कहानियाँ और अंतर्दृष्टि",
      post1: {
        category: "साहसिक कार्य",
        title: "हिमालय में ट्रेकिंग: एक शुरुआती गाइड",
        excerpt: "सही रास्ते चुनने से लेकर सही गियर पैक करने तक, अपने पहले हिमालयी ट्रेक के लिए आवश्यक चीजों की खोज करें...",
        p1: "हिमालय केवल पहाड़ नहीं हैं; वे एक अनुभव हैं, आत्म-खोज की यात्रा। एक शुरुआत के लिए, इस राजसी श्रृंखला पर ट्रेकिंग का विचार रोमांचक और कठिन दोनों हो सकता है। यह गाइड आपको यह सुनिश्चित करने के लिए आवश्यक चीजों के बारे में बताएगा कि आपका पहला हिमालयी साहसिक कार्य सुरक्षित, यादगार और बिल्कुल लुभावना हो।",
        subtitle1: "अपना पहला ट्रेक चुनना",
        p2: "एक ऐसे ट्रेक से शुरुआत करें जिसे आसान से मध्यम दर्जा दिया गया हो। भारत में लोकप्रिय शुरुआती ट्रेक में हिमाचल प्रदेश में त्रिउंड ट्रेक, उत्तराखंड में फूलों की घाटी और पश्चिम बंगाल में संदकफू ट्रेक शामिल हैं। ये रास्ते तकनीकी चढ़ाई कौशल या अत्यधिक अनुकूलन की आवश्यकता के बिना आश्चर्यजनक दृश्य प्रस्तुत करते हैं।",
        subtitle2: "आवश्यक सामान पैक करना",
        p3: "हल्का लेकिन स्मार्ट पैकिंग करना महत्वपूर्ण है। आपकी आवश्यक चीजों में अच्छी पकड़ वाले मजबूत ट्रेकिंग जूते, स्तरित कपड़े (थर्मल, फ्लीस, और एक वाटरप्रूफ जैकेट), एक आरामदायक बैकपैक (40-50 लीटर), एक पुन: प्रयोज्य पानी की बोतल, एक प्राथमिक चिकित्सा किट, सनस्क्रीन, और एक उच्च-ऊर्जा स्नैक आपूर्ति शामिल होनी चाहिए। आश्चर्यजनक परिदृश्यों को कैद करने के लिए अपना कैमरा न भूलें!"
      },
      post2: {
        category: "भोजन और संस्कृति",
        title: "दिल्ली के स्ट्रीट फूड के माध्यम से एक पाक यात्रा",
        excerpt: "मसालेदार चाट से लेकर मीठी जलेबी तक, भारत की राजधानी में स्ट्रीट फूड की जीवंत और स्वादिष्ट दुनिया का अन्वेषण करें...",
        // Full content for post 2 would go here
      },
      read_more: "और पढ़ें",
      share_article: "इस लेख को साझा करें",
      related_articles_title: "संबंधित लेख"
    },
    booking: {
      title: "अपना साहसिक कार्य शुरू करें",
      description: "क्या आप अपनी आदर्श यात्रा की योजना बनाने के लिए तैयार हैं? हमारे यात्रा विशेषज्ञों के साथ एक-एक परामर्श बुक करें। हम आपकी रुचियों के अनुरूप एक अविस्मरणीय यात्रा कार्यक्रम तैयार करने में आपकी मदद करेंगे।",
      price_label: "परामर्श शुल्क:",
      button: "अभी बुक करें",
      form: {
        name_label: "पूरा नाम", name_placeholder: "आपका पूरा नाम",
        email_label: "ईमेल पता", email_placeholder: "your.email@example.com"
      }
    },
    reviews: {
      title: "हमारे यात्री क्या कहते हैं",
      form: {
        name_label: "आपका नाम",
        name_placeholder: "जैसे, जेन डो",
        rating_legend: "अपने अनुभव को रेट करें:",
        comment_label: "अपना यात्रा अनुभव साझा करें",
        comment_placeholder: "आपको अपनी यात्रा के बारे में क्या पसंद आया?",
        submit_button: "अपना अनुभव साझा करें"
      },
      sample1: { name: "अर्जुन पटेल", comment: "ताजमहल लुभावना था और स्थानीय गाइड अविश्वसनीय रूप से जानकार थे।" },
      sample2: { name: "आयशा खान", comment: "केरल के बैकवाटर बहुत शांतिपूर्ण और सुंदर थे। हाउसबोट का अनुभव अविस्मरणीय था!" },
      sample3: { name: "फरहान अहमद", comment: "जयपुर ने सभी उम्मीदों को पार कर दिया! महल, किले और बाजार अविश्वसनीय थे।" }
    },
    rating_texts: {
      1: 'खराब', 2: 'ठीक', 3: 'अच्छा', 4: 'बहुत अच्छा', 5: 'उत्कृष्ट', select: 'रेटिंग चुनें'
    },
    contact: {
      title: "संपर्क में रहें",
      subtitle: "प्रश्न हैं या अपनी सपनों की यात्रा की योजना बनाना चाहते हैं? हमें आपसे सुनना अच्छा लगेगा!",
      copyright: "© 2025 नोमाडनीवास। सर्वाधिकार सुरक्षित।"
    },
    newsletter: {
      title: "हमारे न्यूज़लेटर की सदस्यता लें",
      subtitle: "नवीनतम यात्रा युक्तियाँ और सौदे सीधे अपने इनबॉक्स में प्राप्त करें।",
      placeholder: "अपना ईमेल दर्ज करें",
      button: "सदस्यता लें"
    }
  }
};