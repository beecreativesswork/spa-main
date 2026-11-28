export interface Service {
  id: string;
  name: string;
  subtitle: string;
  shortDescription: string;
  detailedDescription: string;
  category: string;
  image: string;
  featuredPhoto?: string;
  number?: string;
  hindiName?: string;
  focusAreas: string[];
  oilUsed: string;
  pressure: "Light" | "Light to Medium" | "Medium" | "Medium to Firm" | "Firm to Deep";
}

export const SERVICES_DATA: Service[] = [
  {
    id: "ayurvedic-massage",
    number: "01",
    name: "Ayurvedic Abhyanga Ritual",
    hindiName: "अभ्यंग उपचार",
    subtitle: "Traditional Warm Botanical Bodywork",
    shortDescription:
      "A rhythmic full-body therapy using warm herbal sesame infusions to release physical fatigue, nourish the skin, and restore vitality.",
    detailedDescription:
      "Rooted in classical Indian wellness traditions and reinterpreted for contemporary rest, our Abhyanga ritual uses warm cold-pressed sesame oil infused with traditional botanicals. Long, harmonic strokes along the energy pathways soothe overworked muscles, enhance circulation, and ground the senses before an attached ensuite hot rain shower.",
    category: "Signature Ritual",
    image: "/images/modern/ayurvedic-massage.webp",
    featuredPhoto: "/images/modern/ayurvedic-massage.webp",
    focusAreas: ["Full body alignment", "Spine & lower lumbar", "Joint flexibility", "Scalp & temples"],
    oilUsed: "Warm cold-pressed herbal sesame oil infused with therapeutic botanicals",
    pressure: "Medium",
  },
  {
    id: "deep-tissue-massage",
    number: "02",
    name: "Targeted Deep Tissue Therapy",
    hindiName: "गहन ऊतक चिकित्सा",
    subtitle: "Chronic Tension & Postural Relief",
    shortDescription:
      "Focused, deliberate pressure addressing deep muscular layers to alleviate chronic tightness from desk hours and travel.",
    detailedDescription:
      "Designed specifically for guests carrying persistent stiffness in the neck, trapezius, and lower back. Slow, deliberate strokes and sustained thumb and forearm pressure release localized adhesions, improve range of motion, and reset postural alignment.",
    category: "Therapeutic Bodywork",
    image: "/images/modern/deep-tissue-therapy.webp",
    featuredPhoto: "/images/modern/deep-tissue-therapy.webp",
    focusAreas: ["Cervical spine & neck", "Trapezius & shoulder blades", "Lumbar & sacrum", "Hamstrings"],
    oilUsed: "Warm pressed mustard and botanical carrier oil",
    pressure: "Firm to Deep",
  },
  {
    id: "swedish-massage",
    number: "03",
    name: "Classic Swedish Relaxation",
    hindiName: "स्वीडिश मालिश",
    subtitle: "Full-Body Stress Release",
    shortDescription:
      "Long, flowing effleurage strokes and gentle kneading to melt physical fatigue, improve blood flow, and quiet the mind.",
    detailedDescription:
      "A world-renowned relaxation therapy prioritizing fluid, continuous gliding strokes, gentle friction, and light joint mobilization. Tailored to your preferred pace, this treatment calms the nervous system and leaves you feeling completely refreshed.",
    category: "Restorative Massage",
    image: "/images/modern/swedish-massage.webp",
    featuredPhoto: "/images/modern/swedish-massage.webp",
    focusAreas: ["Full body", "Arms & shoulders", "Upper back", "Legs & calves"],
    oilUsed: "Light golden jojoba and sweet almond oil",
    pressure: "Light to Medium",
  },
  {
    id: "aromatherapy-massage",
    number: "04",
    name: "Botanical Aromatherapy Care",
    hindiName: "अरोमाथेरेपी",
    subtitle: "Sensory Calm & Essential Oils",
    shortDescription:
      "Soothing rhythmic touch combined with pure organic essential oils to ease mental overload and encourage deep rest.",
    detailedDescription:
      "A multi-sensory wellness journey combining gentle circulatory massage with custom-blended botanical essences. Inhaling and absorbing natural extracts of lavender, eucalyptus, and bergamot eases respiratory breathing, releases temple tension, and induces peaceful sleep.",
    category: "Sensory Therapy",
    image: "/images/modern/aromatherapy-care.jpg",
    featuredPhoto: "/images/modern/aromatherapy-care.jpg",
    focusAreas: ["Full body", "Chest & collarbone", "Temples & scalp", "Feet"],
    oilUsed: "Organic botanical essential oils blended with pure cold-pressed carrier oil",
    pressure: "Light to Medium",
  },
  {
    id: "head-shoulder-massage",
    number: "05",
    name: "Express Neck, Head & Shoulder",
    hindiName: "सिर एवं कंधा मालिश",
    subtitle: "Concentrated Desk Strain Relief",
    shortDescription:
      "Focused 30-to-45-minute treatment relieving upper-body stiffness, computer headache pressure, and jaw tightness.",
    detailedDescription:
      "Ideal for professionals and travelers on a tight schedule. A targeted therapy concentrating exclusively on the occipital ridge, neck extensors, trapezius, and shoulder caps where modern lifestyle tension accumulates.",
    category: "Targeted Express",
    image: "/images/modern/head-shoulder-relief.jpg",
    featuredPhoto: "/images/modern/head-shoulder-relief.jpg",
    focusAreas: ["Scalp & crown", "Occiput & cervical neck", "Trapezius", "Upper thoracic"],
    oilUsed: "Warm botanical Brahmi and cooling coconut oil blend",
    pressure: "Medium to Firm",
  },
  {
    id: "foot-massage",
    number: "06",
    name: "Foot Reflexology & Lower Leg",
    hindiName: "पाद अभ्यंग",
    subtitle: "Circulation & Grounding Care",
    shortDescription:
      "Warm botanical foot bath followed by deliberate thumb and palm pressure on reflex points to restore energy.",
    detailedDescription:
      "Begins with a warm botanical foot soak followed by precise reflex point stimulation along the soles, arches, ankles, and calf muscles. Promotes whole-body circulation, reduces water retention, and restores a grounded sense of lightness.",
    category: "Lower Body Recovery",
    image: "/images/modern/foot-reflexology.webp",
    featuredPhoto: "/images/modern/foot-reflexology.webp",
    focusAreas: ["Plantar fascia & arches", "Ankles & heels", "Calf muscles", "Shin lines"],
    oilUsed: "Herbal infused massage balm with refreshing mint and camphor",
    pressure: "Medium to Firm",
  },
];
