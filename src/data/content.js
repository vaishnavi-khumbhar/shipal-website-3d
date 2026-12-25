// Single source of truth for Shipal content — taken from www.shipal.in (all pages).
// Shared by the website AND the AI assistant's knowledge base (server/knowledge.js).

export const company = {
  name: 'Shipal',
  legalName: 'Shipal Line India Private Limited',
  upperName: 'SHIPAL LINE INDIA PRIVATE LIMITED',
  shortLegal: 'Shipal Line India Pvt Ltd',
  cin: 'U63030MH2021PTC356401',
  url: 'https://www.shipal.in',
  email: 'importgroup@shipal.in',
  whatsapp: '919833858509',
  whatsappDisplay: '+91 9833858509',
  hours: [
    { days: 'Monday – Saturday', time: '9:45 AM – 6:30 PM' },
    { days: 'Sunday', time: 'Closed' },
  ],
  description:
    'Shipal is a company involved in freight forwarding services in India. Freight forwarding involves the coordination and shipment of goods from one place to another on behalf of shippers.',
  tagline: 'Enabling Cargo Worldwide',
  invite: 'We invite you to be our customer',
  heroTitle: 'Your Container Cargo Is in Our Hands',
  heroText:
    'Empowering businesses with precision logistics and seamless cargo transportation solutions. From origin to destination, Shipal connects your business to the world.',
};

export const about = {
  heading: 'Empowering Businesses with Precision Logistics',
  intro: 'A trusted logistics partner focused on efficiency and reliability in supply chain management.',
  highlights: ['Global Reach, Local Touch', 'State-of-the-Art Technology', 'Environmentally Responsible'],
  paragraphs: [
    'Shipal Line India Pvt Ltd is a rapidly evolving company in the logistics and transportation market. Our focus is on efficiently moving a diverse range of goods to and from India, ensuring timely deliveries and customer satisfaction at every step.',
    'Founded with a commitment to excellence, we provide comprehensive services tailored to meet the needs of both exporters and importers. Our offerings include customs clearance, freight forwarding, and transportation solutions, as well as modern warehousing facilities designed to streamline operations.',
    "With a global client base, we pride ourselves on offering personalized services that begin at the point of origin. Our dedicated team navigates the complexities of customs regulations, ensuring a seamless experience from start to finish, right up to our clients' doorsteps.",
  ],
  promise: [
    { title: 'Worldwide Service', text: 'Moving a diverse range of goods to and from India for exporters and importers with a global client base.' },
    { title: 'Best-In-Class Service', text: 'Personalised service that begins at the point of origin and continues right up to the doorstep.' },
  ],
  pillars: [
    { title: 'Expertise', icon: 'Award', text: 'Years of experience give our team the industry knowledge to navigate the complexities of international logistics.' },
    { title: 'Innovation', icon: 'Cpu', text: 'Technology-driven systems provide real-time visibility, tracking and analytics, giving clients actionable insights.' },
    { title: 'Reliability', icon: 'ShieldCheck', text: 'In logistics, timing matters — Shipal is committed to delivering your cargo on schedule, every time.' },
  ],
  whoWeAre: [
    'SHIPAL is a technology-driven logistics company with over 3 years of experience in the supply chain industry, headquartered in Mumbai, India.',
    'We offer end-to-end logistics solutions that help clients align their digital supply chain strategy with their business goals — Air Freight, Ocean Freight, Custom Clearance, Land Transportation, Warehousing and Value-Added Services.',
    'Our technology team, together with ecosystem partners, builds industry-aligned solutions that automate processes, improve efficiency and lower costs.',
  ],
  values: [
    { title: 'Integrity', icon: 'Handshake', text: 'We hold high standards in all our dealings, building trust and transparency with clients, partners and stakeholders.' },
    { title: 'Resilience', icon: 'Mountain', text: 'We adapt to a changing industry and overcome challenges to deliver consistent, reliable solutions.' },
  ],
  vision: 'To be an admired company and a continuously improving, integrated single-window transport and logistics provider in India.',
};

// About page — "Our story" (client copy, Dec 2026)
export const story = {
  lead: 'In a world where businesses are constantly reaching beyond borders, one thing makes it all possible: the movement of goods.',
  steps: [
    { title: 'Shipping isn’t always simple', text: 'But international shipping isn’t always simple. From finding the right shipping solutions to managing cargo across countries, businesses need a logistics partner they can rely on.' },
    { title: 'Our journey began in 2021', text: 'That’s where Shipal began its journey in 2021. Headquartered in Mumbai, India, Shipal was founded with a simple vision: to make global shipping easier and more accessible for businesses.' },
    { title: 'Growing across international markets', text: 'What started as a vision has grown into a leading freight forwarding company connecting businesses across international markets. Today, our business operations extend across Malaysia, Vietnam, the USA, Europe and Thailand.', markets: ['Malaysia', 'Vietnam', 'USA', 'Europe', 'Thailand'] },
    { title: 'Air & sea freight, across borders', text: 'With air freight and sea freight solutions, we help businesses move their cargo across borders and stay connected to opportunities around the world.' },
  ],
  close: 'But for us, logistics is about more than just moving shipments from one destination to another. It’s about building connections, supporting business growth and making every shipping journey smoother.',
};

export const director = {
  name: 'Parag Gurav',
  role: 'Director, Shipal Line India Pvt Ltd',
  heading: 'Building Connections. Moving Businesses Forward.',
  paragraphs: [
    'With a vision to simplify global logistics, Parag Gurav started Shipal in 2021 with a mission to make international freight forwarding easier, more accessible and reliable.',
    'Under his leadership, Shipal has grown its business operations across multiple international markets, offering air freight and sea freight solutions to businesses worldwide.',
    'Today, he continues to drive Shipal’s growth with a focus on building stronger global connections and creating better shipping experiences for businesses.',
  ],
  belief: 'Logistics should be accessible, dependable and available Anytime, Anywhere.',
  linkedin: 'https://www.linkedin.com/in/parag-gurav8585/',
  // Director photo: public/images/director.jpeg (if it is missing, his initials are shown).
  photo: 'images/director.jpeg',
};

// Home page — "Complete Cargo Solutions"
export const cargoSolutions = {
  heading: 'Complete Cargo Solutions for Every Shipping Need',
  intro: 'At Shipal, we understand that every shipment is different. With a strong global network and a customer-first approach, we provide reliable international freight forwarding solutions for a wide range of cargo requirements.',
  text: 'From containerized cargo, reefer shipments and break bulk to special equipment, flat rack and ODC (Over Dimensional Cargo), we handle diverse shipping needs with care and efficiency. We also offer standard 20’ GP and 40’ HC container shipping solutions to support businesses across global markets.',
  types: [
    { title: 'Containerized Cargo', icon: 'Container', text: 'FCL and LCL cargo in standard containers.' },
    { title: 'Reefer Shipments', icon: 'Snowflake', text: 'Temperature-controlled cargo kept at the right range.' },
    { title: 'Break Bulk', icon: 'Boxes', text: 'Cargo loaded piece by piece, outside containers.' },
    { title: 'Special Equipment', icon: 'Cog', text: 'Machinery and equipment handled with care.' },
    { title: 'Flat Rack', icon: 'Layers', text: 'Open-sided racks for heavy and wide loads.' },
    { title: 'ODC', icon: 'Maximize2', text: 'Over Dimensional Cargo beyond standard sizes.' },
  ],
  containers: [
    { code: '20’ GP', name: 'General Purpose', text: 'Standard 20-foot dry container for general cargo.', len: 20 },
    { code: '40’ HC', name: 'High Cube', text: '40-foot container with extra height for larger volumes.', len: 40 },
  ],
};

export const services = [
  {
    slug: 'ocean-freight',
    name: 'Ocean Freight',
    icon: 'Ship',
    short: 'LCL & FCL sea freight to destinations worldwide.',
    text: 'Shipal manages the seamless movement of goods through global sea routes. We optimize shipping routes to ensure efficient and economical transportation.',
    intro: 'Sea shipping for both LCL and FCL cargo, covering destinations worldwide — with a range of transport services fitted to your shipment size, destination and timing.',
    media: { video: 'port', image: 'ocean', image2: 'portAerial' },
    seoTitle: 'Ocean Freight Services – LCL & FCL Shipping from India | Shipal',
    seoDesc: 'Shipal ocean freight: LCL and FCL sea shipping worldwide with port-to-port, door-to-door and factory/dock delivery options and EXW, FOB, CIF Incoterms.',
    sections: [
      { title: 'Shipping Options', text: 'Flexible choices based on your cargo volume and budget.', items: [
        ['LCL – Less than Container Load', 'A lower-cost option for smaller shipments that do not need a full container.'],
        ['FCL – Full Container Load', 'Suited to larger shipments that need a container to themselves.'],
      ] },
      { title: 'Delivery Options', text: 'Several set-ups for different needs.', items: [
        ['Port to Port', 'Moves your goods from one port to another.'],
        ['Door to Door', 'We collect your goods and deliver them to the recipient’s address.'],
        ['Factory and Dock Shipments', 'Pickup from manufacturing sites or docks — built for businesses.'],
      ] },
      { title: 'Incoterms Options', text: 'How buyer and seller responsibilities are divided.', items: [
        ['EXW – Ex-Works', 'The buyer covers all transport costs and risk from the seller’s premises.'],
        ['FOB – Free on Board', 'The seller delivers the goods to the port and loads them onto the ship.'],
        ['CIF – Cost, Insurance & Freight', 'The seller pays to ship the goods to the destination port, including insurance.'],
      ] },
    ],
  },
  {
    slug: 'air-freight',
    name: 'Air Freight',
    icon: 'Plane',
    short: 'Swift, secure air cargo with trusted airlines.',
    text: 'Shipal ensures swift and secure Air Freight services, delivering your goods to destinations worldwide. Our partnerships with major airlines guarantee timely and cost-effective solutions.',
    intro: 'Reliable air transport solutions at attractive rates — delivering your goods to destinations worldwide.',
    media: { video: 'air', image: 'air', image2: 'airAlt' },
    seoTitle: 'Air Freight Services – Import & Export Air Cargo | Shipal',
    seoDesc: 'Shipal air freight: competitive rates with trusted airlines, committed transit times, project work and flight chartering, door-to-door and import/export services.',
    sections: [
      { title: 'Our Air Freight Services', text: 'Everything you need to move cargo by air.', items: [
        ['Competitive Rates with Trusted Airlines', 'We work with established airlines to offer cost-effective, dependable transport.'],
        ['Committed Transit Time', 'On-time deliveries, supported by efficient coordination for punctual arrivals.'],
        ['Project Work & Flight Chartering', 'Custom project solutions and exclusive charter flights for complex logistics needs.'],
        ['Door-to-Door Services', 'Smooth, low-effort delivery from origin to destination.'],
        ['Import & Export Freight Services', 'Full-service import and export logistics, including customs support.'],
      ] },
    ],
  },
  {
    slug: 'road-transport',
    name: 'Road Transport',
    icon: 'Truck',
    short: 'Own fleet, 24/7 pickup, road & rail.',
    text: "Shipal's road transport services provide reliable and flexible solutions for domestic and international ground shipments.",
    intro: 'Comprehensive logistics solutions — efficient transport of cargo by road, rail and air.',
    media: { video: 'road', image: 'road', image2: 'roadAlt' },
    seoTitle: 'Road Transport & Trucking Services – 24/7 Pickup | Shipal',
    seoDesc: "Shipal road transport: door-to-door delivery by our own trucks, rail for bulk freight, 24/7 pickup with own fleet, inland customs clearance and last-mile delivery.",
    sections: [
      { title: 'Transport by Road & Rail', text: 'Multimodal services give you flexibility through both road and rail options.', items: [
        ['Road Transport', 'Direct door-to-door delivery by our own trucks — fast over short distances.'],
        ['Rail Transport', 'A low-cost, lower-emission choice for bulk freight, best suited to long routes.'],
      ] },
      { title: '24/7 Pickup Facility with Own Fleet', text: 'Pickups are available around the clock.', items: [
        ['Secure, enclosed trucks', 'Our trucks are secure and enclosed to protect your cargo.'],
        ['In-house fleet management', 'Keeps pickups on time and transit reliable.'],
      ] },
      { title: 'Air Cargo & Customs Clearance', text: 'For time-sensitive shipments.', items: [
        ['Air cargo', 'Recommended for time-sensitive shipments.'],
        ['Inland customs clearance', 'Customs is cleared at inland locations, reducing delays at airports — goods arrive at the airport ready for onward transit.'],
      ] },
      { title: 'Final Delivery of Cargo', text: 'The last mile, handled.', items: [
        ['Last-mile delivery', 'Brings your goods to their final destination.'],
        ['Continuous tracking', 'Monitored delivery from origin to destination.'],
      ] },
    ],
  },
  {
    slug: 'customs-clearance',
    legacy: 'custom-clearance',
    name: 'Custom Clearance',
    icon: 'FileCheck2',
    short: 'Compliance experts — fewer fines, fewer delays.',
    text: "Navigating complex customs regulations can be challenging. Shipal's dedicated team of customs clearance experts streamlines the process, ensuring compliance and minimizing delays.",
    intro: 'Customs clearance is often the hardest step in global trade. Strict rules, changing policies and compliance demands can cause delays and extra costs — Shipal simplifies that step so you can focus on growth.',
    media: { video: 'customs', image: 'customs', image2: 'containers' },
    seoTitle: 'Customs Clearance Services in India – Import & Export | Shipal',
    seoDesc: "Shipal customs clearance: documentation, cargo clearance, shipment examination, ICD and custom warehousing, stuffing/de-stuffing and carting of goods.",
    why: "Our team knows both local and international customs laws and practices. Through our network and regional presence, we work with customs authorities, brokers and other stakeholders to keep your shipments compliant and moving through every checkpoint.",
    closing: 'Our services suit both small businesses expanding abroad and large companies managing several supply lines.',
    sections: [
      { title: 'The Benefits of Partnering with Shipal', text: '', items: [
        ['Reduced Risk of Fines and Delays', 'Full compliance with regulations helps you avoid penalties and minimise hold-ups.'],
        ['Improved Supply Chain Efficiency', 'A proactive approach that prevents bottlenecks.'],
        ['Peace of Mind with Cross-Border Shipments', 'A dedicated team handles complex paperwork and real-time issues.'],
      ] },
      { title: 'Our Custom Clearance Services', text: '', items: [
        ['Custom Documentation', 'Paperwork support to meet regulatory standards.'],
        ['Easy Cargo Clearance', 'Efficient clearance to reduce delays.'],
        ['Shipment Examination', 'Inspection of goods to confirm compliance.'],
        ["ICD's and Custom Warehousing", 'Warehousing at Inland Container Depots and customs locations.'],
        ['Stuffing and De-stuffing of Goods', 'Handling of goods at ports for smooth transport.'],
        ['Carting / Receiving of Goods', 'Organised receiving and management of cargo.'],
      ] },
    ],
  },
  {
    slug: 'warehousing',
    name: 'Warehousing',
    icon: 'Warehouse',
    short: 'Secure, technology-enabled storage near key routes.',
    text: 'Shipal offers state-of-the-art warehousing solutions to meet your storage and distribution needs. Our strategically located warehouses are equipped with advanced technology to optimize inventory management and order fulfillment.',
    intro: 'Shipal warehousing solutions — technology, location and security working together for your inventory.',
    media: { video: 'warehouse', image: 'warehouse', image2: 'warehouseAlt' },
    seoTitle: 'Warehousing & Distribution Services | Shipal',
    seoDesc: 'Shipal warehousing: advanced inventory technology, streamlined order fulfilment, flexible and temperature-controlled storage, strategic locations and 24/7 security.',
    sections: [
      { title: 'Shipal Warehousing Solutions', text: '', items: [
        ['Advanced Technology Integration', 'Modern technology for efficient inventory management, with accurate stock tracking and real-time updates.'],
        ['Streamlined Order Fulfillment', 'A shorter fulfilment process that reduces lead times, so your customers get deliveries faster.'],
        ['Flexible Storage Options', 'From small items to bulk products, with temperature-controlled options for sensitive goods.'],
        ['Strategic Location Advantage', 'Warehouses near major distribution routes, lowering transportation costs and speeding delivery.'],
        ['Comprehensive Inventory Management', 'Full visibility of stock levels, optimised reordering and predictive analytics to prevent stock-outs.'],
        ['Enhanced Security Measures', '24/7 surveillance, access control and trained security staff keep your products safe.'],
      ] },
    ],
  },
];

// Listed on shipal.in/services (no dedicated page on the current site)
export const reefer = {
  name: 'Reefer',
  icon: 'Snowflake',
  text: 'Temperature-controlled shipping for sensitive cargo, with professionals in over 85 countries.',
};

export const whyChoose = {
  heading: 'Why Choose Us',
  text: 'Get expert assistance from a team with extensive knowledge and experience in the logistics industry.',
  items: [
    { title: 'Cost-efficient Services', icon: 'BadgeIndianRupee', media: 'containers', text: 'Save money on transportation and warehousing costs by outsourcing your logistics operations to us. We negotiate better rates with carriers and lower warehousing costs.' },
    { title: 'Scalability', icon: 'TrendingUp', media: 'warehouse', text: 'Our flexible logistics solutions scale with your business, allowing you to easily adapt to demand changes without investing in your own infrastructure.' },
    { title: 'Efficiency and Reliability', icon: 'Gauge', media: 'portSunset', text: 'We use advanced technology like real-time tracking, automated inventory management, and analytics to enhance efficiency, cut costs, and boost supply chain reliability.' },
  ],
};

export const tariffs = {
  heading: 'Local Tariffs & Surcharges',
  sections: [
    'Shipal India Terminal Handling Charges',
    'Shipal India Detention Charges',
    'Shipal India Local Charges',
    'Shipal India Export Haulage',
    'Shipal India Import Haulage',
  ],
};

export const careers = {
  heading: 'Careers',
  tagline: 'Join our team and build your career',
  text: 'Shipal offers career opportunities for people who want to build their skills and grow. We invite dedicated, passionate professionals to join our team.',
};

export const offices = [
  {
    id: 'mumbai', group: 'Our Location', title: 'Corporate Office – Mumbai', city: 'Mumbai', country: 'India',
    lines: ['209, Nirma Plaza, Makwana Road, Marol,', 'Near Marol Metro, Andheri East,', 'Mumbai – 400059'],
    phones: [
      { label: 'Telephone', display: '+022-44553345', tel: '+912244553345' },
      { label: 'Mobile', display: '+91 9833858509', tel: '+919833858509' },
    ],
    map: '209, Nirma Plaza, Makwana Road, Marol, Andheri East, Mumbai 400059', coords: [72.88, 19.12], primary: true,
  },
  {
    id: 'thailand', group: 'Overseas Branches', title: 'Overseas Branch – Thailand', city: 'Bangkok', country: 'Thailand',
    lines: ['559 Harn Building, Room No. 216, 2nd Floor,', 'Soi Soonvijai 4, Rama 9 Rd, Bankapi,', 'Huaykwang, Bangkok 10310, Thailand.'],
    phones: [], map: '559 Harn Building, Soi Soonvijai 4, Rama 9 Road, Bangkok 10310', coords: [100.58, 13.75],
  },
  {
    id: 'delhi', group: 'Branches', title: 'Delhi-NCR', city: 'Noida', country: 'India',
    lines: ['A-60, IInd Floor, Office No. S7,', 'Sector – 2, Noida 201301, Uttar Pradesh.'],
    phones: [
      { label: 'Mobile', display: '+91 8178947097', tel: '+918178947097' },
      { label: 'Mobile', display: '+91 7053348212', tel: '+917053348212' },
      { label: 'Telephone', display: '+120 4148720', tel: '+911204148720' },
    ],
    map: 'A-60, Sector 2, Noida 201301, Uttar Pradesh', coords: [77.32, 28.58],
  },
  {
    id: 'chennai', group: 'Branches', title: 'Chennai', city: 'Chennai', country: 'India',
    lines: ['Old No.76, New No.130,', 'PS Sivasamy Salai, Mylapore,', 'Chennai 600004.'],
    phones: [
      { label: 'Telephone', display: '+91 9443727248', tel: '+919443727248' },
      { label: 'Telephone', display: '+9384197139', tel: '+919384197139' },
    ],
    map: 'PS Sivasamy Salai, Mylapore, Chennai 600004', coords: [80.27, 13.03],
  },
];

export const faqs = [
  { q: 'What services does Shipal offer?', a: 'Ocean Freight (LCL & FCL), Air Freight, Road Transport (road & rail, 24/7 pickup with own fleet), Custom Clearance, Warehousing and Reefer (temperature-controlled) shipping — for both exporters and importers moving goods to and from India.', tags: 'services offer provide do what reefer' },
  { q: 'Do you handle both imports and exports?', a: 'Yes. Shipal provides services tailored to both exporters and importers, with personalised service that begins at the point of origin and continues to the doorstep.', tags: 'import export both' },
  { q: 'What is the difference between LCL and FCL?', a: 'LCL (Less than Container Load) is a lower-cost option for smaller shipments that don’t need a full container. FCL (Full Container Load) suits larger shipments that need a container to themselves.', tags: 'lcl fcl container load difference full less' },
  { q: 'Which Incoterms do you work with?', a: 'Our ocean freight page explains EXW (Ex-Works), FOB (Free on Board) and CIF (Cost, Insurance and Freight). Our team will advise which suits your shipment.', tags: 'incoterms exw fob cif terms' },
  { q: 'Can Shipal handle customs clearance?', a: 'Yes — custom documentation, cargo clearance, shipment examination, ICD and custom warehousing, stuffing and de-stuffing, and carting/receiving of goods.', tags: 'customs clearance documents compliance border duty icd' },
  { q: 'Do you offer 24/7 pickup?', a: 'Yes. Our road transport offers a 24/7 pickup facility with our own fleet of secure, enclosed trucks.', tags: 'pickup 24 7 truck fleet collect' },
  { q: 'Where are your offices?', a: 'Corporate Office in Marol, Andheri East, Mumbai; branches in Delhi-NCR (Noida) and Chennai (Mylapore); and an overseas branch in Bangkok, Thailand.', tags: 'office location address branch where mumbai delhi noida chennai bangkok thailand' },
  { q: 'What are your working hours?', a: 'Monday to Saturday, 9:45 AM to 6:30 PM. Closed on Sunday.', tags: 'hours timing open time sunday saturday' },
  { q: 'Where can I see your tariffs?', a: 'Our Tariff page lists our local tariffs and surcharges — terminal handling, detention, local charges and export/import haulage. Current rates are shared on request by our team.', tags: 'tariff charges rates surcharge thc detention haulage price' },
  { q: 'How do I get a freight quote?', a: 'Fill in the Shipment Enquiry Form on our Get a Quote page (mode, ports, container type, commodity, weight and contact details). Our team replies with a quotation.', tags: 'quote price rate cost how much quotation enquiry' },
  { q: 'Can I track my cargo online?', a: 'Our Cargo Tracking page lets you search by Reference No or Container No. Live tracking is coming soon — until then our team shares the latest status on request.', tags: 'track tracking status where is my shipment container reference' },
  { q: 'Are you hiring?', a: 'We invite dedicated, passionate professionals to join our team. Apply with your resume on our Careers page.', tags: 'career job hiring work vacancy resume apply' },
];

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services', children: services.map((s) => ({ label: s.name, to: `/services/${s.slug}`, short: s.short, icon: s.icon, video: s.media.video })) },
  { label: 'Tariff', to: '/tariffs' },
  { label: 'Cargo Tracking', to: '/tracking' },
  { label: 'Careers', to: '/careers' },
  { label: 'Contact', to: '/contact' },
];

/* Social media — paste each profile URL here. Only entries with a URL are shown in the footer. */
export const social = [
  { id: 'instagram', label: 'Instagram', url: 'https://www.instagram.com/shipallineindiapvtltd' },
  { id: 'facebook', label: 'Facebook', url: 'https://www.facebook.com/profile.php?id=61567835177672' },
  { id: 'google', label: 'Google Business Profile', url: 'https://share.google/y5bGG51cR5CdUUws1' },
  { id: 'x', label: 'X (Twitter)', url: 'https://x.com/Shipalline' },
  { id: 'linkedin', label: 'LinkedIn', url: '' },
  { id: 'youtube', label: 'YouTube', url: '' },
];

export const credit = { label: 'Advertising Branding & Marketing', url: 'https://www.advertisingandbrandingmarketing.com/' };