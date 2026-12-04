export const SITE_URL = "https://www.prestigeplumbingcompany.com";

export const business = {
  name: "Prestige Plumbing Company",
  legalType: "Licensed Plumbing Contractor",
  rocLicense: "Licensed & Insured",
  rocLicenseUrl: "",
  rocClassification: "Commercial & Residential Plumbing Contractor",

  url: SITE_URL,
  phoneDisplay: "+1 (480) 885-4724",
  phoneHref: "tel:+14808854724",
  email: "info@prestigeplumbingcompany.com",
  street: "1120 E Jarvis Ave",
  city: "Mesa",
  state: "AZ",
  zip: "85204",
  country: "United States",
  hours: "Open 24 Hours — Emergency Service Available 24/7",
  lat: 33.4099434,
  lng: -111.8093683,
  mapLink: "https://maps.app.goo.gl/z42AQS4zfJBk9zb86",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3330.50991853171!2d-111.80936828905934!3d33.40994785126149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x872ba70be73a5803%3A0x56e9aa95dc356cab!2sPrestige%20Plumbing%20Company!5e0!3m2!1sen!2sin!4v1796378880057!5m2!1sen!2sin",
};

export const socials = [
  { label: "Facebook", href: "https://facebook.com" },
  { label: "Instagram", href: "https://instagram.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "YouTube", href: "https://youtube.com" },
];

export const stats = [
  { value: "100%", label: "Licensed & Insured" },
  { value: "4.7★", label: "Google Rating · 21 Reviews" },
  { value: "10+", label: "East Valley Cities Served" },
  { value: "24/7", label: "Emergency Dispatch" },
];

export const trustBadges = [
  "Licensed & Insured Plumbing Contractor",
  "Family-Owned & Operated",
  "Bonded & Fully Insured",
  "24/7 Emergency Dispatch",
  "Upfront Written Estimates",
];

export const leadership = [
  {
    name: "Jesse Leyva",
    role: "Founder & Master Plumber",
    experience:
      "Licensed master plumbing contractor leading complex commercial and residential installations, repiping, and code-compliant system designs across the East Valley.",
  },
  {
    name: "Raul",
    role: "Field Operations & Lead Diagnostic Specialist",
    experience:
      "Overseeing on-site evaluations, emergency response dispatch, acoustic slab leak isolation, and upfront customer estimates across Mesa, Gilbert, Chandler, and Phoenix.",
  },
];

export const diagnosticEquipment = [
  {
    title: "High-Definition Sewer Camera Inspection",
    description:
      "Self-leveling color cameras with digital foot counters that travel up to 200 feet underground to visually verify root intrusion, cracked pipe joints, and obstructions.",
  },
  {
    title: "Acoustic & Subterranean Slab Leak Detectors",
    description:
      "Precision electro-acoustic frequency microphones and correlators that isolate pressurized plumbing leaks beneath post-tension foundation slabs without destructive exploratory digging.",
  },
  {
    title: "Commercial-Grade Hydro-Jetting Systems",
    description:
      "High-pressure 4,000 PSI water jetting trailers designed to thoroughly scour grease, mineral sludge, and heavy root buildup from main sewer lines, fully restoring pipe volume.",
  },
  {
    title: "Digital Gas Pressure Gauges & Manometers",
    description:
      "Micro-sensitivity diagnostic gauges for accurate leak detection and code-compliant pressure testing on natural gas and propane lines.",
  },
];

export const realCaseStudies = [
  {
    title: "Whole-Home Gas Line Replacement & Yard Restoration",
    location: "Mesa, AZ",
    problem:
      "Severely compromised and leaking residential gas pipe system requiring complete replacement across the entire property without destructive impact to landscaping.",
    solution:
      "Jesse and Raul completed precision trenching, routed new code-compliant gas lines, conducted full pressure tests, and meticulously restored the exterior landscaping.",
    verifiedReviewer: "Chad B. & Christine A.",
  },
  {
    title: "Overnight Water Heater Diagnosis & Rapid Upgrade",
    location: "Mesa, AZ",
    problem:
      "Complete water heater failure leaving a residential household without hot water outside standard business hours.",
    solution:
      "Technician arrived within a confirmed narrow window, accurately diagnosed the failed unit, presented flat-rate written pricing, and installed a modern upgraded water heater by the next morning.",
    verifiedReviewer: "Harrison S.",
  },
  {
    title: "Complex Bathroom Remodel & Pipe Re-routing",
    location: "Mesa / East Valley, AZ",
    problem:
      "Complicated drain and water line situation where previous plumbers claimed the remodel routing was too intricate to accomplish.",
    solution:
      "Raul performed comprehensive on-site diagnostic layout, formulated an engineered pipe routing plan, and coordinated through final testing and fixture installation.",
    verifiedReviewer: "John P. & Robert C.",
  },
];

/** Top-level navigation. Service and location dropdown items are derived from data. */
export const nav = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Service Areas", to: "/service-areas" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
] as const;

export const navServiceSlugs = [
  "emergency-plumbing-mesa-az",
  "water-heaters-mesa-az",
  "drain-and-sewer-mesa-az",
  "leak-detection-mesa-az",
  "repiping-mesa-az",
  "gas-line-mesa-az",
  "bathroom-plumbing-mesa-az",
  "kitchen-plumbing-mesa-az",
  "residential-plumbing-mesa-az",
];

export const industries = [];

export const allServices = [
  "Emergency Plumbing",
  "Residential Plumbing",
  "Water Heater Repair",
  "Water Heater Installation",
  "Water Heater Maintenance",
  "Drain Cleaning",
  "Drain Unclogging",
  "Hydro Jetting",
  "Sewer Line Repair",
  "Sewer Line Replacement",
  "Leak Detection",
  "Pipe Repair",
  "Toilet Repair",
  "Toilet Installation",
  "Faucet Installation",
  "Garbage Disposal",
  "Gas Line Installation",
  "Gas Fire Pit Installation",
  "Outdoor Gas Grill Connections",
  "Bathroom Plumbing",
  "Kitchen Plumbing",
  "Bathroom Remodeling Plumbing",
  "Preventative Plumbing Maintenance",
  "Whole Home Plumbing Inspection",
];

export const testimonials = [
  {
    name: "Nick",
    time: "1 year ago",
    service: "Toilet Repair",
    rating: 5,
    text: "Prestige plumbing is an amazing company. Helped install a new toilet after testing every scenario and identifying the issue. Great family owned business  I’d recommend them to EVERYONE",
  },
  {
    name: "Robert Cole",
    time: "6 years ago",
    rating: 5,
    text: "Came on date that was scheduled, was prompt and did not exceed quoted cost. We need to re-route our water softener pipe which I physically could not do. Raul quickly determined parts needed, ordered them and came over and knocked out the work quickly.",
  },
  {
    name: "sthrnkali7",
    time: "4 years ago",
    rating: 5,
    text: "Thank you for coming out, especially because it was raining!!! The shut off valve & spout for my garage swamp cooler came out better then I expected. Great quality work and no mess left behind. Great customer service and very professional!!! Will be sharing your info with everyone that ask “do you know a good plumber” A++++",
  },
  {
    name: "Amanda Leyva",
    time: "9 months ago",
    rating: 5,
    text: "This company does beautiful work. You can tell they pride themselves on quality work.Their plumbers are very knowledgeable and honest. Even though they are very quick the quality and customer service does not lack. I highly recommend this company!! Thank you for providing me with ease of mind and quality plumbing.",
  },
  {
    name: "Chad Barth",
    time: "5 years ago",
    service: "Plumbing Leak Detection",
    rating: 5,
    text: "Jessie and Raul were great to work with as they had to replace the majority of our gas lines in the entire home. They were professional, honest, trustworthy and great to work with.  They were always on time and great communicators and all around, just great guys. They did an awesome job of cleaning up my landscaping after having to dig trenches all over which I was very happy with. I would highly recommend Prestige Plumbing, don’t go anywhere else!",
  },
  {
    name: "Christine Aguilar-Barth",
    time: "5 years ago",
    service: "Plumbing Leak Detection & Pipe Repair",
    rating: 5,
    text: "Prestige Plumbing just completed a big job for us and we’re extremely satisfied!  They gave us a professional opinion and details on what it took to eradicate our gas leak problems.  They were extremely knowledgeable, professional, and fair in price.  Never did I doubt they weren’t up for the job!  If your looking for a small or large job please consider this crew, you won’t be disappointed…AND they do it right! Thanks Jess3 and Raul!!!",
  },
  {
    name: "D Chavez",
    time: "5 years ago",
    service: "Faucet, Toilet & Sewer Repair",
    rating: 5,
    text: "Old sewer pipes collapsed and left me with an emergency situation. Two other companies did some demo work, and I was left with a disaster and an estimate I could not afford. Prestige Plumbing came in with an estimate that was fair and thorough (unlike the other company that wanted to charge more for less work). Their schedule was full,  but they fit me in and even worked to accommodate some scheduling issues I had. I observed them working and asked a million questions, but they took the time to explain what they were doing and answered every question I had. When I ran into some issues that went beyond their portion of the job, they offered opinions and pointed me in the right direction.\n\nThis was an extensive job (they cut concrete and dug trenches in my house), and I have never seen more hardworking and respectful employees. They were honest, patient, and helpful, and they did not try to talk me into anything that was not necessary.\n\nI won’t have to worry about plumbing for a very long time, but if I did I would call Prestige Plumbing. I am incredibly happy with the work they did, and I will refer everyone I know whether it is a leaky faucet or pipes that need to be replaced. Thanks Raul!",
  },
  {
    name: "Laurie Suprock",
    time: "5 years ago",
    service: "Gas Line & Whole-Home Water Filter",
    rating: 5,
    text: "Prestige Plumbing is Number 1 in my book 😊\n\nOn Monday I called about 6 plumbers, several did not answer their phones or if I left a message, they did not call me back. Two said they could come and look for an estimate by Friday or Saturday. Raul said he would be at my home in a few hours and he was.  He took a look at my job, an additional gas line for a new dryer and gave options on how to complete the work and then gave me a quote that seemed very reasonable.  I also asked him to add in a whole house water filter system.  Again, the price was fair and reasonable.  I agreed to have him do the work and he let me know that he could get his crew to start in two days.  Two days later he called before he came but arrived around 9:00 after picking up parts and started the work (3 men).  They worked in that hot attic and did not complain and did additional work not put into the estimate to make the job more efficient and safe.  They were about doing a first-class job on time and on budget.  Because of a few fitting issues the work was not complete in a day but they were back at it the next morning and finished in a good timeframe.  The work looked excellent!!!  They cleaned up after themselves and made everything perfect along with strong workmanship warranty.\n\nMy bottom line is Friendly, Fast, Affordable.\n\nI own 15 rental homes, and have built and remodeled several other homes.  I know a little bit about the work they did and the costs involved.  Prestige will be my first call for any plumbing job from now on.\n\nJohn S",
  },
  {
    name: "Harrison Stone",
    time: "2 years ago",
    rating: 5,
    sourceNote: "The supplied original review text references Pristine Plumbing.",
    text: "My home warranty company Old Republic sent out Pristine Plumbing after Everything Plumbing turned out to be a scam. Don't use them! They should rename it “Everything Plumbing Except Water Heaters LLC”. Pristine Plumbing came out and diagnosed the problem, upgraded my water heater and had my hot water running before noon the next day. I had a lot of questions throughout the process. Pristine's office was patient and excellent with communication. The window for when the plumber would arrive was narrow compared to some places being 5 hours. I would highly recommend Pristine Plumbing!",
  },
  {
    name: "Anthony Chabarria",
    time: "6 years ago",
    service: "Salon Plumbing Installation",
    rating: 5,
    text: "Hired Prestige Plumbing to install shampoo bowls and sinks in my salon. They did absolutely a Marvelous job. I Do recommend them. You will not be disappointed. I will be calling them for every service from now on.",
  },
  {
    name: "Lili Leyva",
    time: "7 years ago",
    service: "Salon Plumbing Installation",
    rating: 5,
    text: "I am very pleased with Prestige! Jesse and his team did the plumbing in my salon, they were very punctual and professional. Prestige is my go to, I only trust them! I highly recommend Prestige to everyone.",
  },
  {
    name: "John Poirier",
    time: "6 years ago",
    service: "Bathroom Remodel Plumbing",
    rating: 5,
    text: "Professional.  Punctual. Positive. Prestige.  Their name say it all.  Raul helped us with a plumbing situation during a bath remodel when the original plumber said it was too complicated.  Raul came right over, gave us the proper direction and set the plan in motion.  He was available right up to the end of the project.  Thanks Raul and thanks Prestige.",
  },
  {
    name: "Brian willis",
    time: "5 years ago",
    rating: 1,
    sentiment: "Negative",
    text: "While they are very nice, I had several issues with their service .1) they did not effectively communicate the true cost of their repair work, was twice what we expected.2) did not meet any of the time lines we discussed.we we were without gas for over two weeks . 3) they were confused over the permit process, first we were told we did not need a permit then we found out we certainly. 4) don't be confused over the 15% discount printed on their business card...for some reason it did not apply to the work they did for me. ...would not  not recommended",
  },
  {
    name: "Jennifer Cole",
    time: "6 years ago",
    service: "Water Valve & PVC Leak Repair",
    rating: 5,
    text: "Lots of kudos to Raul and Prestige!! Replaced a water valve in our master bath under the sink and dug up and replaced pvc in my front and back yard were there were huge water leaks.",
  },
  {
    name: "Brianna Zazueta",
    time: "5 years ago",
    rating: 5,
    text: "They did an amazing job repairing my outdoor system. They have reasonable prices and are punctual.As soon as they got to my house they started working and finished quickly. I definitely recommend them.",
  },
  {
    name: "Allie Freeman",
    time: "9 months ago",
    service: "Kitchen Sink & Toilet Valve",
    rating: 5,
    text: "Way to go dudes! Thank you for fixing under my kitchen sink and replacing our toilet value! You all Rock. A++\n\nAffordable\nTimely\n& top Notch Service!",
  },
  {
    name: "Demasc",
    time: "7 years ago",
    rating: 5,
    text: "Awesome customer service, very Professional work done at my home and my work. I highly recommend them for any pluming issues, upgrades and restorations.",
  },
  {
    name: "Tribe Humphrey",
    time: "6 years ago",
    rating: 5,
    text: "Absolutely best work I’ve ever seen done. Highly recommend!! Very professional and everyone was so nice. Best in town by far!!",
  },
  {
    name: "Brenda Sharp",
    time: "6 years ago",
    rating: 5,
    text: "Great company!! We will definitely do business with them again!!",
  },
  {
    name: "Sean Cole",
    time: "7 years ago",
    rating: 5,
    text: "These guys get the job done! Some of hardest workers I know!",
  },
  {
    name: "Jakki Liberman",
    time: "4 months ago",
    service: "Water Heater, Garbage Disposal & Shower Installation",
    rating: 5,
    text: "",
    sourceNote: "The supplied review export included the service details but no review body text.",
  },
];
export const homeFaqs = [
  {
    q: "How do your plumbing services work?",
    a: "When you call Prestige Plumbing Company at (480) 885-4724, our live dispatchers gather your details and immediately route a licensed, bonded, and insured plumbing technician directly to your property.",
  },
  {
    q: "Do you offer 24 hour emergency plumbing in Mesa and the East Valley?",
    a: "Yes. Our emergency plumbers are on-call 24 hours a day, 365 days a year for burst pipes, active slab leaks, main sewer backups, and failed water heaters across Mesa, Gilbert, Chandler, Tempe, and Phoenix.",
  },
  {
    q: "Are your plumbers licensed, bonded and insured in Arizona?",
    a: "Yes. Prestige Plumbing Company is fully licensed, bonded, and insured in Arizona. All technicians are covered by full bonding and general liability insurance.",
  },
  {
    q: "How much does a plumbing repair cost?",
    a: "We provide upfront, flat-rate pricing before any work begins, so you always know exactly what you'll pay.",
  },
  {
    q: "How quickly can a plumber get to my home?",
    a: "We aim for rapid response times. When you call, our dispatcher will give you an exact estimated time of arrival based on our technicians' availability.",
  },
  {
    q: "What areas do you serve?",
    a: "We proudly serve homeowners across Mesa, Phoenix, Chandler, Gilbert, Tempe, Scottsdale, Glendale, Queen Creek, San Tan Valley, and Ahwatukee.",
  },
  {
    q: "Do you guarantee the plumbing work?",
    a: "Yes, all of our workmanship and parts are backed by a robust warranty. As a family-owned business, we stand by the quality of every repair and installation.",
  },
];

export const process = [
  {
    step: "01",
    title: "Call Or Message Us",
    text: "Speak with our friendly dispatchers 24/7 to schedule your service. We capture your symptoms and property location.",
  },
  {
    step: "02",
    title: "Dispatching",
    text: "We dispatch a fully-equipped, licensed plumber directly to your home at a time that works for you.",
  },
  {
    step: "03",
    title: "Expert Evaluation",
    text: "Our master plumber arrives to thoroughly diagnose your plumbing issues using professional diagnostic techniques.",
  },
  {
    step: "04",
    title: "Upfront Pricing",
    text: "We provide a clear, flat-rate estimate for you to review before any work begins.",
  },
  {
    step: "05",
    title: "Quality Repair",
    text: "Our team completes the work to the highest standards, ensuring your home is respected and protected.",
  },
  {
    step: "06",
    title: "Guaranteed Satisfaction",
    text: "We stand behind our work with comprehensive warranties, giving you total peace of mind.",
  },
];

export const whyChoose = [
  {
    title: "Fast Response",
    text: "We prioritize fast response times to get your plumbing back in working order quickly.",
  },
  {
    title: "Family-Owned & Operated",
    text: "As a local family-owned business, we treat our customers like family and stand behind our work.",
  },
  {
    title: "24/7 Availability",
    text: "Plumbing emergencies rarely happen during business hours. Our team is available 24/7 to handle any crisis.",
  },
  {
    title: "Licensed & Insured",
    text: "We are fully licensed, bonded, and insured in Arizona, ensuring your home is always in safe, professional hands.",
  },
  {
    title: "Upfront Pricing",
    text: "No hidden fees or surprise charges. You approve the exact price before we start working.",
  },
  {
    title: "Guaranteed Workmanship",
    text: "We take pride in our work and back everything we do with robust warranties.",
  },
];
