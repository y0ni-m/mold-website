export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  features: string[];
  benefits: string[];
  process: { step: number; title: string; description: string }[];
  faqs: { question: string; answer: string }[];
  icon: string;
}

export const services: Service[] = [
  {
    id: "mold-inspection",
    title: "Mold Inspection",
    subtitle: "Comprehensive Assessment & Detection",
    description: "Our certified inspectors use state-of-the-art technology to identify mold growth, even in hidden areas. We provide detailed reports with findings and recommendations.",
    longDescription: "A thorough mold inspection is the first step in protecting your home and family. Our certified inspectors use advanced technology including thermal imaging cameras and professional-grade moisture meters to detect mold growth in visible and hidden areas. We examine your entire property, from the attic to the crawl space, identifying not just existing mold but also conditions that could lead to future growth. Every inspection includes air quality sampling sent to an accredited laboratory for analysis.",
    features: [
      "Thermal imaging cameras to detect moisture behind walls",
      "Moisture meters for accurate readings",
      "Air quality sampling and lab analysis",
      "Visual inspection of all accessible areas",
      "Detailed written report with photos",
      "Remediation plan and cost estimate",
      "HVAC system inspection",
      "Crawl space and attic assessment",
    ],
    benefits: [
      "Early detection prevents costly damage",
      "Identify hidden moisture problems",
      "Protect your family's health",
      "Document evidence for insurance claims",
      "Peace of mind about your indoor air quality",
      "Professional recommendations for prevention",
    ],
    process: [
      { step: 1, title: "Initial Consultation", description: "We discuss your concerns and schedule a convenient inspection time." },
      { step: 2, title: "Visual Inspection", description: "Our inspector examines all accessible areas of your property for signs of mold and moisture." },
      { step: 3, title: "Moisture Detection", description: "Using thermal imaging and moisture meters, we identify hidden water sources." },
      { step: 4, title: "Air Sampling", description: "We collect air samples to determine the type and concentration of mold spores." },
      { step: 5, title: "Lab Analysis", description: "Samples are sent to an accredited lab for detailed analysis." },
      { step: 6, title: "Report Delivery", description: "You receive a comprehensive report with findings and recommendations." },
    ],
    faqs: [
      { question: "How long does a mold inspection take?", answer: "A typical residential inspection takes 1-3 hours depending on the size of your property. Commercial inspections may take longer." },
      { question: "Do I need to prepare anything before the inspection?", answer: "Please ensure access to all areas including attics, crawl spaces, and behind large furniture. Move items away from walls where you've noticed moisture or odors." },
      { question: "Will I receive the results immediately?", answer: "You'll receive preliminary findings on-site. Lab results for air samples typically take 3-5 business days." },
      { question: "Is mold inspection covered by insurance?", answer: "Coverage varies by policy. We can provide documentation to support your insurance claim." },
    ],
    icon: "search",
  },
  {
    id: "mold-removal",
    title: "Mold Removal & Remediation",
    subtitle: "Safe & Complete Elimination",
    description: "Our IICRC-certified technicians safely remove all types of mold, including black mold, using EPA-approved methods. We ensure your property is completely mold-free.",
    longDescription: "Mold remediation requires expertise, proper equipment, and strict safety protocols. Our IICRC-certified technicians follow industry best practices to safely and completely remove mold from your property. We use containment barriers to prevent spore spread, HEPA air filtration to clean the air, and EPA-approved antimicrobial treatments to eliminate mold at its source. Every remediation project includes post-treatment testing to verify successful removal.",
    features: [
      "Containment barriers to prevent spread",
      "HEPA air filtration throughout process",
      "Safe removal of contaminated materials",
      "Antimicrobial treatment application",
      "Proper disposal of hazardous materials",
      "Post-remediation verification testing",
      "Structural drying if needed",
      "Odor removal and air purification",
    ],
    benefits: [
      "Complete elimination of mold colonies",
      "Improved indoor air quality",
      "Prevention of health issues",
      "Protection of property value",
      "Prevents structural damage",
      "Peace of mind with verification testing",
    ],
    process: [
      { step: 1, title: "Assessment", description: "We evaluate the extent of mold growth and create a customized remediation plan." },
      { step: 2, title: "Containment", description: "Plastic barriers and negative air pressure prevent spores from spreading." },
      { step: 3, title: "Air Filtration", description: "HEPA air scrubbers capture airborne mold spores throughout the process." },
      { step: 4, title: "Removal", description: "Contaminated materials are safely removed and disposed of properly." },
      { step: 5, title: "Treatment", description: "Remaining surfaces are treated with EPA-approved antimicrobial solutions." },
      { step: 6, title: "Verification", description: "Post-remediation testing confirms successful mold removal." },
    ],
    faqs: [
      { question: "How long does mold remediation take?", answer: "Most residential projects take 1-5 days depending on the extent of contamination. Large or complex projects may take longer." },
      { question: "Do I need to leave my home during remediation?", answer: "For extensive remediation, we recommend staying elsewhere. For smaller projects, you may be able to stay in unaffected areas." },
      { question: "Will the mold come back?", answer: "If the moisture source is addressed, mold should not return. We identify and help you resolve the underlying cause." },
      { question: "Is mold remediation covered by homeowners insurance?", answer: "Coverage depends on the cause of the mold. Sudden water damage is often covered; long-term neglect typically is not." },
    ],
    icon: "trash",
  },
  {
    id: "air-quality-testing",
    title: "Air Quality Testing",
    subtitle: "Indoor Environmental Analysis",
    description: "Professional air quality assessment to detect airborne mold spores and other contaminants. Essential for verifying indoor air safety for your family or employees.",
    longDescription: "Indoor air quality directly impacts your health and well-being. Our comprehensive air quality testing services detect airborne mold spores, allergens, and other contaminants that may be affecting your indoor environment. We use professional spore trap sampling methods and work with accredited laboratories to provide accurate, detailed results. Air quality testing is essential before and after remediation, for real estate transactions, or whenever you have concerns about your indoor environment.",
    features: [
      "Spore trap air sampling",
      "Laboratory analysis by accredited lab",
      "Comparison to outdoor baseline levels",
      "Identification of mold species present",
      "Health risk assessment",
      "Recommendations for improvement",
      "Multiple sampling locations",
      "Detailed lab report interpretation",
    ],
    benefits: [
      "Understand what you're breathing",
      "Identify invisible air quality issues",
      "Verify remediation effectiveness",
      "Protect family or employee health",
      "Documentation for real estate transactions",
      "Peace of mind about your environment",
    ],
    process: [
      { step: 1, title: "Consultation", description: "We discuss your concerns and determine the appropriate testing protocol." },
      { step: 2, title: "Site Setup", description: "Sampling equipment is calibrated and positioned in strategic locations." },
      { step: 3, title: "Sample Collection", description: "Air is drawn through spore traps to capture airborne particles." },
      { step: 4, title: "Outdoor Baseline", description: "We collect outdoor samples for comparison to indoor levels." },
      { step: 5, title: "Lab Analysis", description: "Samples are analyzed by an accredited laboratory." },
      { step: 6, title: "Results Review", description: "We explain your results and provide recommendations." },
    ],
    faqs: [
      { question: "How is air quality testing different from a mold inspection?", answer: "Air testing measures airborne spore levels, while inspection looks for visible mold and moisture. Both provide valuable but different information." },
      { question: "How long do results take?", answer: "Standard results are available in 3-5 business days. Rush processing is available for an additional fee." },
      { question: "What mold levels are considered safe?", answer: "Indoor levels should generally be similar to or lower than outdoor levels. Our report explains what your specific results mean." },
      { question: "Can air testing detect all types of mold?", answer: "Spore trap testing identifies most common mold types. For specific species identification, additional testing may be recommended." },
    ],
    icon: "monitor",
  },
  {
    id: "water-damage-restoration",
    title: "Water Damage Restoration",
    subtitle: "Emergency Response & Recovery",
    description: "Rapid response to water damage from floods, leaks, or storms. We extract water, dry your property, and prevent mold growth before it starts.",
    longDescription: "Water damage requires immediate action. Every hour counts when it comes to preventing secondary damage and mold growth. Our emergency response team is available 24/7 to extract standing water, set up professional drying equipment, and monitor the drying process until your property is completely restored. We work with all major insurance companies and can help you navigate the claims process.",
    features: [
      "24/7 emergency response available",
      "Industrial water extraction equipment",
      "Commercial dehumidifiers and air movers",
      "Structural drying and monitoring",
      "Content cleaning and restoration",
      "Insurance claim assistance",
      "Moisture mapping and documentation",
      "Antimicrobial treatment to prevent mold",
    ],
    benefits: [
      "Minimize damage with fast response",
      "Prevent mold growth",
      "Save belongings with proper restoration",
      "Reduce overall restoration costs",
      "Insurance claim support",
      "Return to normal life faster",
    ],
    process: [
      { step: 1, title: "Emergency Response", description: "We arrive quickly to assess the situation and begin mitigation." },
      { step: 2, title: "Water Extraction", description: "Powerful pumps and vacuums remove standing water." },
      { step: 3, title: "Moisture Assessment", description: "We map moisture levels to create a targeted drying plan." },
      { step: 4, title: "Drying Setup", description: "Industrial dehumidifiers and air movers are strategically placed." },
      { step: 5, title: "Monitoring", description: "Daily readings ensure optimal drying progress." },
      { step: 6, title: "Restoration", description: "Once dry, we restore your property to pre-loss condition." },
    ],
    faqs: [
      { question: "How quickly can you respond to an emergency?", answer: "We typically arrive within 1-2 hours for emergencies in our service area. Call us immediately for the fastest response." },
      { question: "Will my insurance cover water damage?", answer: "Most policies cover sudden water damage from burst pipes or appliance failures. Flood damage requires separate flood insurance." },
      { question: "How long does the drying process take?", answer: "Typical residential drying takes 3-5 days, but can vary based on the extent of damage and materials affected." },
      { question: "Can you save water-damaged belongings?", answer: "Many items can be saved with proper restoration techniques. We assess each item and recommend the best course of action." },
    ],
    icon: "water",
  },
  {
    id: "mold-prevention",
    title: "Mold Prevention Services",
    subtitle: "Proactive Protection",
    description: "Don't wait for mold to become a problem. Our prevention services address moisture issues and create an environment where mold cannot thrive.",
    longDescription: "Prevention is always better than remediation. Florida's humid climate makes mold prevention especially important. Our prevention services identify and address conditions that lead to mold growth before it starts. We assess your property for moisture vulnerabilities, evaluate your HVAC system, recommend humidity control solutions, and provide ongoing maintenance programs to keep your home or business mold-free.",
    features: [
      "Humidity control solutions",
      "Ventilation system assessment",
      "Waterproofing recommendations",
      "HVAC mold prevention treatments",
      "Dehumidifier installation",
      "Ongoing maintenance programs",
      "Crawl space encapsulation",
      "Bathroom and kitchen ventilation",
    ],
    benefits: [
      "Avoid costly remediation",
      "Protect your health proactively",
      "Maintain property value",
      "Reduce allergens and improve air quality",
      "Lower energy costs with proper humidity control",
      "Peace of mind in Florida's humid climate",
    ],
    process: [
      { step: 1, title: "Assessment", description: "We evaluate your property for mold risk factors and moisture vulnerabilities." },
      { step: 2, title: "Recommendations", description: "You receive a customized prevention plan based on your specific situation." },
      { step: 3, title: "Implementation", description: "We install recommended solutions like dehumidifiers or improved ventilation." },
      { step: 4, title: "HVAC Treatment", description: "Your air conditioning system is treated to prevent mold growth in ducts." },
      { step: 5, title: "Education", description: "We teach you best practices for maintaining a mold-free environment." },
      { step: 6, title: "Maintenance", description: "Optional ongoing service keeps your prevention systems working effectively." },
    ],
    faqs: [
      { question: "What humidity level should I maintain indoors?", answer: "Keep indoor humidity between 30-50%. In Florida, this often requires active dehumidification." },
      { question: "How often should prevention maintenance be performed?", answer: "We recommend annual assessments and HVAC treatments. High-risk properties may benefit from more frequent service." },
      { question: "Is prevention worth the cost?", answer: "Absolutely. Prevention services cost a fraction of remediation and protect your health and property value." },
      { question: "Can I do prevention myself?", answer: "Basic maintenance like running exhaust fans and fixing leaks helps. Professional assessment ensures comprehensive protection." },
    ],
    icon: "shield",
  },
  {
    id: "emergency-response",
    title: "24/7 Emergency Response",
    subtitle: "Immediate Assistance When You Need It",
    description: "Mold and water emergencies don't wait for business hours. Our team is available around the clock to respond to urgent situations and minimize damage.",
    longDescription: "When disaster strikes, every minute counts. Our emergency response team is available 24 hours a day, 7 days a week, 365 days a year. Whether you've discovered a burst pipe at midnight, flooding from a storm, or sudden mold exposure, we're ready to respond. Our rapid response minimizes damage, protects your health, and gets you back to normal as quickly as possible.",
    features: [
      "Response within 1-2 hours",
      "Available nights, weekends, holidays",
      "Immediate damage assessment",
      "Emergency water extraction",
      "Temporary containment measures",
      "Priority scheduling for remediation",
      "Direct insurance communication",
      "24/7 phone support",
    ],
    benefits: [
      "Minimize damage with rapid response",
      "Reduce total restoration costs",
      "Protect your family's health",
      "Peace of mind any time of day",
      "Professional guidance in crisis",
      "Faster return to normalcy",
    ],
    process: [
      { step: 1, title: "Emergency Call", description: "Call our 24/7 hotline and speak with a live representative immediately." },
      { step: 2, title: "Rapid Dispatch", description: "Our nearest available team is dispatched to your location." },
      { step: 3, title: "Arrival & Assessment", description: "We arrive within 1-2 hours and assess the situation." },
      { step: 4, title: "Immediate Action", description: "Emergency mitigation begins to stop further damage." },
      { step: 5, title: "Documentation", description: "We document everything for insurance purposes." },
      { step: 6, title: "Next Steps", description: "We create a plan for complete restoration and schedule follow-up work." },
    ],
    faqs: [
      { question: "What qualifies as an emergency?", answer: "Active water intrusion, sewage backups, discovered flooding, or situations where mold is causing immediate health concerns." },
      { question: "Is there an extra charge for emergency service?", answer: "Emergency response may have additional fees, but acting quickly typically reduces total project costs significantly." },
      { question: "What should I do while waiting for your team?", answer: "If safe, turn off the water source and electricity to affected areas. Don't enter flooded areas with electrical hazards." },
      { question: "Will you work with my insurance company?", answer: "Yes, we work with all major insurance companies and can communicate directly with your adjuster." },
    ],
    icon: "clock",
  },
];

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((service) => service.id === slug);
}

export function getAllServiceSlugs(): string[] {
  return services.map((service) => service.id);
}
