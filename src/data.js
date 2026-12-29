import { asset } from './router'

// MINUS Slimming Clinic, Velachery.
// Contact details, email and map match the existing MINUS Velachery landing pages
// (minusclinicvelachery.com). Treatments: non-invasive list from minusclinic.com/services/.

export const CONTACT = {
  phoneDisplay: '+91 98437 34567',
  phoneHref: 'tel:+919843734567',
  whatsapp: 'https://wa.me/919843734567',
  email: 'velachery@minusclinic.com',
  address:
    'Ground Floor, No.30-30A, KG Towers, Velachery Bypass Rd, Devi Karumariamman Nagar Extension, Velachery, Chennai, Tamil Nadu 600042',
  mapEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.893895051443!2d80.21379337620768!3d12.97863778210005!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525d4b8e10c01b%3A0x42635b2e08ebe0ac!2sMINUS%20SLIMMING%20CLINIC%20-%20Velachery!5e0!3m2!1sen!2sin!4v1774269239865!5m2!1sen!2sin',
  mapLink: 'https://maps.app.goo.gl/3FGMBV3ts8wVWcwH7',
}

// Enquiries are emailed to velachery@minusclinic.com by the same endpoint the other
// MINUS Velachery landing pages use.
export const ENQUIRY = {
  endpoint: 'https://minusclinicvelachery.com/api/email.php',
  source: 'Minus Velachery - Slimming Clinic Landing Page',
}

export const SOCIAL = {
  facebook: 'https://www.facebook.com/profile.php?id=61586135985822',
  youtube: 'https://www.youtube.com/@MinusClinicOfficial',
  instagram: 'https://www.instagram.com/minusclinicvelachery/',
}

export const NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'transformation', label: 'Transformation' },
  { id: 'services', label: 'Services' },
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'review', label: 'Review' },
  { id: 'faqs', label: 'Faqs' },
]

export const HERO_SLIDES = [
  asset('images/hero-1.jpg'),
  asset('images/hero-2.jpg'),
  asset('images/hero-3.jpg'),
  asset('images/hero-4.jpg'),
]

export const FORM_SERVICES = [
  'Inch Loss',
  'Fat Loss',
  'Tummy Reduction',
  'Targeted Fat Loss',
  'Body Sculpting',
  'Jawline Sculpting',
]

export const VALUES = [
  {
    icon: 'Award',
    title: 'Expert Professionals',
    text: 'Care by certified slimming and wellness professionals.',
  },
  {
    icon: 'HeartHandshake',
    title: 'Client-First',
    text: 'We listen, guide, and support your journey.',
  },
  {
    icon: 'SlidersHorizontal',
    title: 'Tailored Treatments',
    text: 'Every body is different — so is our plan.',
  },
]

// Velachery clinic: storefront first (large tile), then interiors
export const AMBIENCE = [
  asset('images/vel-front.png'),
  asset('images/vel-clinic-1.png'),
  asset('images/vel-clinic-2.png'),
  asset('images/vel-clinic-3.png'),
]

export const TRANSFORMATIONS = [
  asset('images/ba-1.jpg'),
  asset('images/ba-2.jpg'),
  asset('images/ba-3.jpg'),
  asset('images/ba-4.jpg'),
  asset('images/ba-5.jpg'),
]

// Non-invasive procedures only (minusclinic.com/services/)
export const TREATMENTS = [
  {
    icon: 'Droplets',
    title: 'Lymph Detoxify',
    text: 'Gentle rhythmic therapy that clears fluid build-up, bloating and puffiness.',
    img: asset('images/tv-lymph-detoxify.jpg'),
  },
  {
    icon: 'ScanFace',
    title: 'JawDefine Contour',
    text: 'Skin Fusion RF that tightens and sculpts a sharper jawline, without surgery.',
    img: asset('images/tv-jawdefine-contour.jpg'),
  },
  {
    icon: 'Ruler',
    title: 'Lipo Contour',
    text: 'Inch-loss body sculpting that melts fat, tones skin and boosts metabolism.',
    img: asset('images/tv-lipo-contour.jpg'),
  },
  {
    icon: 'Sparkles',
    title: 'Slim Smart',
    text: 'Therma Wraps, Lymph Detoxify and thermo packs to detox, sculpt and energise.',
    img: asset('images/tv-slim-smart.jpg'),
  },
  {
    icon: 'Activity',
    title: 'V-Fit Contour',
    text: 'Electrical muscle stimulation that firms and defines, with no gym hours.',
    img: asset('images/tv-vfit-contour.jpg'),
  },
  {
    icon: 'Radio',
    title: 'Skin Fusion RF Sculpting',
    text: 'Radiofrequency skin tightening and contouring for firmer, smoother skin.',
    img: asset('images/tv-skin-fusion-rf.jpg'),
  },
  {
    icon: 'AudioWaveform',
    title: 'AI Robotic Sonic Slim',
    text: 'Low-frequency ultrasound that breaks down stubborn fat, with no needles.',
    img: asset('images/tv-sonic-slim.jpg'),
  },
  {
    icon: 'Zap',
    title: 'CryoFlash',
    text: 'Extreme-cold cryotherapy for rapid fat loss, skin tightening and recovery.',
    img: asset('images/tv-cryoflash.jpg'),
  },
  {
    icon: 'ThermometerSnowflake',
    title: 'CryoMax Sculpting',
    text: '10D MaxLipo with cryotherapy for faster inch loss in fewer sessions.',
    img: asset('images/tv-cryomax.jpg'),
  },
  {
    icon: 'Snowflake',
    title: 'Coldplay-CryoSphere 360°',
    text: 'Freezes fat, tightens skin and boosts metabolism in minutes.',
    img: asset('images/tv-cryosphere.jpg'),
  },
  {
    icon: 'Gem',
    title: 'CryoSculpt',
    text: 'Precise fat-freezing for stubborn areas that resist diet and exercise.',
    img: asset('images/tv-cryosculpt.jpg'),
  },
]

export const VIDEOS = ['H4vOFv-tXPA', 'Kb8A11jm8iM', 'zO8i3bXsjG4', '8ncPx0UVtVQ']

export const TESTIMONIALS = [
  {
    name: 'Rubini Natarajan',
    img: asset('images/r-1.png'),
    text: 'I had a very positive experience at this slimming clinic. The staff were professional, friendly, and took the time to understand my health goals before recommending a personalized program. The consultants explained the process clearly and provided practical advice on diet and lifestyle changes. The clinic was clean, well-organized, and appointments were handled efficiently. Over the course of my treatment, I noticed steady progress and felt well-supported throughout the journey. I would recommend this clinic to anyone looking for professional guidance on weight management.',
  },
  {
    name: 'Kaviya Sona',
    img: asset('images/r-2.png'),
    text: 'The clinic had a calm and welcoming atmosphere that made me feel comfortable from the beginning. The consultation was detailed and tailored to my specific concerns rather than being general or rushed. The consultant was patient, took time to listen, and clearly explained all the available treatment options, including what results I can realistically expect. I was also shown detailed visuals and progress photos, which helped me understand the process better and set clear expectations. Overall, I felt well-informed, confident, and ready to begin my journey with Minus.',
  },
  {
    name: 'Satish Kumar',
    img: asset('images/r-3.png'),
    text: 'I honestly couldn’t be happier with my experience at Minus Clinic. After trying Cryo Sculpt, I saw a real and noticeable change in my midsection, and for the first time in a long while, I feel more confident and comfortable in my own body. Seeing my waistline look more sculpted and defined was incredibly motivating and rewarding.',
  },
  {
    name: 'Sangeetha Mani',
    img: asset('images/r-4.png'),
    text: 'Very happy with the service at Minus Slimming Clinic. The therapists were caring and knowledgeable, and the treatments were comfortable and effective. I could see gradual improvement within a short time. The atmosphere is pleasant and relaxing. Thank you to the whole team for the excellent care!',
  },
  {
    name: 'Rahul',
    img: asset('images/r-5.png'),
    text: 'Excellent experience at Minus Slimming Clinic. Professional staff, clean atmosphere, and very caring therapists. I felt comfortable from day one and could see good results with their treatment and guidance. Highly recommended for anyone looking for quality slimming and wellness care.',
  },
]

export const FAQS = [
  {
    q: 'Will this actually work for me?',
    a: 'You’re not alone — many of our clients come to us feeling the same way. That’s why we don’t do cookie-cutter plans. We start by understanding your body, your lifestyle, and your goals. Then we guide you through a plan that’s designed just for you — step by step, with real support throughout.',
  },
  {
    q: 'Do I need to follow a strict diet with the treatments?',
    a: 'Not unless it’s part of a plan you’re comfortable with. We focus on balanced guidance, not rigid rules. Our experts will help you make smart, sustainable changes if needed — nothing extreme or overwhelming.',
  },
  {
    q: 'How soon can I see results?',
    a: 'Every body is different, so results vary. Some clients feel a difference in just a few sessions, while others take more time — and that’s okay. What matters most is that your progress is healthy, safe, and long-lasting.',
  },
  {
    q: 'What if I’ve never done anything like this before?',
    a: 'That’s perfectly fine — most of our clients are trying this for the first time too. We’ll take the time to explain everything in simple terms, answer all your questions, and make sure you’re completely comfortable before starting.',
  },
  {
    q: 'Will I gain weight again after stopping the treatments?',
    a: 'That depends on how you care for yourself afterward. Our goal isn’t just to help you slim down — it’s to teach you how to maintain it. With a little guidance and smart habits, you can enjoy your results long-term.',
  },
  {
    q: 'Is MINUS a slimming clinic near me in Velachery?',
    a: 'Yes — we’re located right in Velachery, Chennai, so if you’ve been searching for a slimming clinic near you, we’re a short drive away. Most of our clients are from the surrounding areas and prefer visiting us for the personal, in-person guidance our treatments need.',
  },
  {
    q: 'What makes MINUS different from other fat loss clinics?',
    a: 'Unlike clinics that push the same package to everyone, we treat every body differently. Our team studies your body composition first, then recommends a combination of treatments — like Liposuction, Cryosphere 360°, or AI Robotic Sonic Slim — based on what will actually work for you, not a one-size-fits-all fat loss plan.',
  },
  {
    q: 'What kind of weight loss treatment do you offer in Chennai?',
    a: 'We offer a range of non-invasive weight loss treatments designed around your goals — from targeted inch loss to full-body contouring. Every plan starts with an in-person consultation at our Chennai clinic so we can recommend the right combination for your body type.',
  },
  {
    q: 'I’m not sure where to start. What should I do?',
    a: 'Totally understandable, and you’re not alone — most first-time visitors feel the same way. Just book a consultation, and our team will walk you through how a slimming clinic actually works, explain each treatment option in simple terms, and help you decide what’s realistic for you.',
  },
  {
    q: 'Is this weight loss clinic suitable for stubborn fat areas like the tummy or double chin?',
    a: 'Yes, this is actually one of the areas we specialize in. Treatments like Therma Wrap and our Double Chin Reduction program are built specifically for stubborn, hard-to-shift areas that don’t respond well to diet and exercise alone.',
  },
]
