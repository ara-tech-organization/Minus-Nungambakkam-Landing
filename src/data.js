import { asset } from './router'

// All content is taken from minusslimmingclinicnungambakkam.com

export const CONTACT = {
  phoneDisplay: '+91 94104 34567',
  phoneHref: 'tel:+919410434567',
  whatsapp: 'https://wa.me/919410434567',
  email: 'info@minusclinic.com',
  address:
    'Anugraha, Ground Floor, #51/19, A Block, Uthamar Gandhi Salai, Nungambakkam, Chennai - 600 034',
  mapEmbed:
    'https://maps.google.com/maps?q=Minus%20Slimming%20Clinic%2C%20Uthamar%20Gandhi%20Salai%2C%20Nungambakkam%2C%20Chennai%20600034&t=m&z=16&output=embed&iwloc=near',
  mapLink:
    'https://www.google.com/maps/search/?api=1&query=Minus%20Slimming%20Clinic%20Uthamar%20Gandhi%20Salai%20Nungambakkam%20Chennai%20600034',
}

export const SOCIAL = {
  facebook: 'https://www.facebook.com/profile.php?id=61576192261868',
  youtube: 'https://www.youtube.com/@MinusClinicOfficial',
  instagram:
    'https://www.instagram.com/minusclinicnungambakkam?igsh=MWNjajl2dWNqcDdpag%3D%3D&utm_source=qr',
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

export const AMBIENCE = [
  asset('images/ambience-1.jpg'),
  asset('images/ambience-2.jpg'),
  asset('images/ambience-3.jpg'),
  asset('images/ambience-4.jpg'),
]

export const TRANSFORMATIONS = [
  asset('images/ba-1.jpg'),
  asset('images/ba-2.jpg'),
  asset('images/ba-3.jpg'),
  asset('images/ba-4.jpg'),
  asset('images/ba-5.jpg'),
]

export const TREATMENTS = [
  {
    icon: 'Target',
    title: 'Liposuction',
    text: 'Targets stubborn fat for a sculpted shape.',
    img: asset('images/t-liposuction.jpg'),
  },
  {
    icon: 'Snowflake',
    title: 'Coldplay Cryosphere 360°',
    text: '360° cooling to tone and tighten fat.',
    img: asset('images/t-cryosphere.jpg'),
  },
  {
    icon: 'AudioWaveform',
    title: 'AI Robotic Sonic Slim',
    text: 'Advanced ultrasound tech for deep fat breakdown.',
    img: asset('images/t-sonic-slim.jpg'),
  },
  {
    icon: 'Flame',
    title: 'Therma Wrap',
    text: 'Heat-based therapy to boost inch loss naturally.',
    img: asset('images/t-therma-wrap.jpg'),
  },
  {
    icon: 'Activity',
    title: 'V-Fit Contour',
    text: 'Firm, tone, and define your body curves.',
    img: asset('images/t-vfit.jpg'),
  },
  {
    icon: 'ScanFace',
    title: 'Double Chin Reduction',
    text: 'Gentle contouring to refine your jawline.',
    img: asset('images/t-double-chin.jpg'),
  },
]

export const VIDEOS = ['2NdhZI-BVAA', '2Uw_ty23GoU', 'Q0SUI48l4nk', 'zO8i3bXsjG4']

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
    q: 'Is MINUS a slimming clinic near me in Nungambakkam?',
    a: 'Yes — we’re located right in Nungambakkam, Chennai, so if you’ve been searching for a slimming clinic near you, we’re a short drive away. Most of our clients are from the surrounding areas and prefer visiting us for the personal, in-person guidance our treatments need.',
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
