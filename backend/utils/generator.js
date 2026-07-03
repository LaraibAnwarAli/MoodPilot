const vibesData = {
  minimalist: {
    fontPairing: {
      heading: 'Outfit',
      body: 'Inter',
      description: 'Clean geometric Sans-serif pairing reflecting extreme clarity, simplicity, and modern design precision.'
    },
    direction: 'Focuses on negative space, flat visual components, and sharp grid structures. Visual hierarchy is achieved through text sizing and contrast rather than decoration. Ideal for high-end SaaS products, architect portfolios, and modern lifestyle brands.',
    colors: {
      warm: ['#F9F6F0', '#EAE3D2', '#B4C6A6', '#8C9A86', '#1E2522'],
      cool: ['#F3F4F6', '#E5E7EB', '#9CA3AF', '#374151', '#111827'],
      pastel: ['#FAF5F5', '#EFE5E5', '#D6C7C7', '#A89F9F', '#2C2A2A'],
      vibrant: ['#FFFFFF', '#F3F4F6', '#000000', '#FF3B30', '#8E8E93'],
      dark: ['#121212', '#1E1E1E', '#2D2D2D', '#7B7B7B', '#FFFFFF'],
      'earth-tones': ['#F4F3EF', '#EAE6DF', '#C8B195', '#8C6239', '#3D312A'],
      monochrome: ['#FFFFFF', '#F2F2F2', '#CCCCCC', '#666666', '#000000']
    }
  },
  bold: {
    fontPairing: {
      heading: 'Syne',
      body: 'Space Grotesk',
      description: 'Striking, expressive display heading combined with an industrial-modern geometric body font. Expresses confidence and creativity.'
    },
    direction: 'Employs large, oversized typography, loud solid backgrounds, and high-contrast element borders. Perfect for modern agencies, design studios, disruptive e-commerce, and festival websites looking to stand out.',
    colors: {
      warm: ['#FF6B6B', '#FF8E53', '#FFAE8F', '#4D3E3E', '#1A1110'],
      cool: ['#0A2540', '#00D4B2', '#635BFF', '#F6F9FC', '#0A2540'],
      pastel: ['#FBE3B5', '#F5A9B8', '#5BCEFA', '#FFFFFF', '#333333'],
      vibrant: ['#FF0055', '#7A00FF', '#00E5FF', '#F4F5F7', '#0B0914'],
      dark: ['#0F0C20', '#1F1B3D', '#00F0FF', '#FF007A', '#FFFFFF'],
      'earth-tones': ['#D4A373', '#FAEDCD', '#FEFAE0', '#E9EDC9', '#CCD5AE'],
      monochrome: ['#000000', '#252525', '#555555', '#D5D5D5', '#FFFFFF']
    }
  },
  organic: {
    fontPairing: {
      heading: 'Playfair Display',
      body: 'DM Sans',
      description: 'Elegant, timeless serif combined with a friendly, highly legible geometric sans-serif. Portrays care, natural flow, and premium craft.'
    },
    direction: 'Utilizes rounded corners, soft shadows, custom illustrative shapes, and textured paper backdrops. Ideal for organic food stores, sustainable beauty brands, eco-friendly startups, and health practitioners.',
    colors: {
      warm: ['#F5EBE6', '#E2D4C9', '#C9A0DC', '#6E493C', '#321E18'],
      cool: ['#E6F0EE', '#BCD8C1', '#A2C4C9', '#2E5A50', '#1C322C'],
      pastel: ['#F6E5F5', '#E3D7FF', '#C7CEEA', '#97C1A9', '#4E5340'],
      vibrant: ['#3A5F43', '#8CB369', '#F4A261', '#E76F51', '#264653'],
      dark: ['#1A2421', '#2D3B36', '#4F635B', '#8FA89B', '#F4FAF8'],
      'earth-tones': ['#FDF6EC', '#F5E6CA', '#DCAE1D', '#7A6B48', '#3F3521'],
      monochrome: ['#FAFAFA', '#F0F0EE', '#D0D0CD', '#8E8E89', '#2C2C2A']
    }
  },
  luxury: {
    fontPairing: {
      heading: 'Cormorant Garamond',
      body: 'Montserrat',
      description: 'Sophisticated, traditional serif paired with a sleek, spacious modern sans-serif. Reflects high status, excellence, and legacy.'
    },
    direction: 'Utilizes dark rich backdrops, gold or metallic thin border lines, deep shadows, and generous tracking (letter-spacing) in headings. Perfect for premium hotels, high fashion houses, real estate portfolios, and fine dining operations.',
    colors: {
      warm: ['#1E1A17', '#C5A880', '#A3805B', '#FFFFFF', '#14110F'],
      cool: ['#0A1118', '#8A9BA8', '#D4AF37', '#F2F5F8', '#05080C'],
      pastel: ['#FFF8F2', '#EEDAC2', '#D3B690', '#9F8055', '#4E3A21'],
      vibrant: ['#2A0845', '#6441A5', '#D4AF37', '#F9F9FB', '#10051C'],
      dark: ['#1A1A1D', '#4E4E50', '#C3073F', '#950740', '#6F2232'],
      'earth-tones': ['#2C1B18', '#A27B5C', '#DCD7C9', '#3F4E4F', '#1F2A2B'],
      monochrome: ['#FFFFFF', '#DCDCDC', '#A9A9A9', '#555555', '#111111']
    }
  },
  energetic: {
    fontPairing: {
      heading: 'Cabinet Grotesk',
      body: 'Plus Jakarta Sans',
      description: 'Bold, expressive, punchy title letters paired with an extremely clean and legible Swiss-style body font. Communicates speed and vitality.'
    },
    direction: 'Relies on diagonal lines, glowing neon borders, interactive animations, and dynamic cards that pop up. Best suited for fitness apps, energy drinks, marketing consultancies, events startups, and tech accelerators.',
    colors: {
      warm: ['#FF4E00', '#FF8F00', '#FFD000', '#F8F9FA', '#1C0C00'],
      cool: ['#0072FF', '#00F2FE', '#00C6FF', '#FFFFFF', '#0B1A30'],
      pastel: ['#F3E9DD', '#FFBCBC', '#FFD1D1', '#D8B4F8', '#31115B'],
      vibrant: ['#FA00FF', '#00FF66', '#00EAFF', '#0D0D1E', '#FFFFFF'],
      dark: ['#0D0D0D', '#1A1A1A', '#FF0055', '#00FFCC', '#FFFFFF'],
      'earth-tones': ['#E76F51', '#F4A261', '#E9C46A', '#2A9D8F', '#264653'],
      monochrome: ['#000000', '#303030', '#808080', '#EAEAEA', '#FFFFFF']
    }
  },
  vintage: {
    fontPairing: {
      heading: 'Cinzel',
      body: 'Lora',
      description: 'Classical, Roman-inscribed capital headings with a traditional, highly comfortable editorial serif body font. Recalls heritage and timeless craft.'
    },
    direction: 'Applies paper textures, sepia filters, retro frames, and warm rustic gradients. Great for coffee roasters, barber shops, craft beer brands, historical archives, and legacy products.',
    colors: {
      warm: ['#FDF9F2', '#F3E8D3', '#D3B177', '#8E6226', '#3D270B'],
      cool: ['#ECF2F0', '#B9D1C8', '#86B0A1', '#4F7E6F', '#203A31'],
      pastel: ['#FFFBF4', '#F4EAD4', '#D4C19C', '#AB9870', '#322E2F'],
      vibrant: ['#D21F3C', '#EAA728', '#38755B', '#FDFBF7', '#25201A'],
      dark: ['#282421', '#473E37', '#938274', '#D8C6B7', '#FFFBF7'],
      'earth-tones': ['#F4ECE1', '#E4D5C3', '#C78C53', '#844D29', '#3D2112'],
      monochrome: ['#EFEFE9', '#DCDCD3', '#9D9D92', '#5A5A52', '#22221E']
    }
  },
  futuristic: {
    fontPairing: {
      heading: 'Space Grotesk',
      body: 'Chakra Petch',
      description: 'Tech-centric display sans-serif headings combined with a semi-octagonal monospaced hybrid body font. Conveys next-gen tech and AI capabilities.'
    },
    direction: 'Includes glassmorphism panels, bright neon outlines, code brackets as decoration, dark cosmic backgrounds, and glowing grid lines. Crafted for AI platforms, Web3 agencies, space tech ventures, and cyber security systems.',
    colors: {
      warm: ['#0F0818', '#260B46', '#FF0055', '#FF5500', '#FFFFFF'],
      cool: ['#050B14', '#0E2138', '#00E8FF', '#0055FF', '#FFFFFF'],
      pastel: ['#0A0A12', '#1B1437', '#C4B5FD', '#A5B4FC', '#FFFFFF'],
      vibrant: ['#08040C', '#231435', '#00FF66', '#FF00FF', '#FFFFFF'],
      dark: ['#050508', '#12121A', '#00FFC2', '#3D4251', '#FFFFFF'],
      'earth-tones': ['#090C0E', '#182428', '#D4AF37', '#6E98A6', '#FFFFFF'],
      monochrome: ['#000000', '#111111', '#444444', '#00FF66', '#FFFFFF']
    }
  }
};

const defaultVibe = vibesData.minimalist;

const generateBrandKit = (brandName, businessType, targetAudience, brandVibe, preferredColors, websiteGoal) => {
  const vibeKey = (brandVibe || 'minimalist').toLowerCase();
  const colorKey = (preferredColors || 'vibrant').toLowerCase();

  const selectedVibe = vibesData[vibeKey] || defaultVibe;
  const rawPalette = selectedVibe.colors[colorKey] || selectedVibe.colors['vibrant'] || defaultVibe.colors['vibrant'];

  // Map 5 colors into a structured palette
  const generated_palette = [
    { name: 'Primary Brand Color', hex: rawPalette[2] || '#635BFF', role: 'Main branding, CTAs, highlight components' },
    { name: 'Secondary Accent', hex: rawPalette[3] || '#00D4B2', role: 'Subheadings, badges, alerts, secondary CTAs' },
    { name: 'Base Background', hex: rawPalette[0] || '#F6F9FC', role: 'Main canvas layout background' },
    { name: 'Card Surface', hex: rawPalette[1] || '#FFFFFF', role: 'Containers, navigation cards, glass blocks' },
    { name: 'Text Dominant', hex: rawPalette[4] || '#0A2540', role: 'Titles, readable body text, input values' }
  ];

  const font_pairing = {
    heading_font: selectedVibe.fontPairing.heading,
    body_font: selectedVibe.fontPairing.body,
    description: selectedVibe.fontPairing.description
  };

  const design_direction = `The visual environment for ${brandName || 'your brand'} is designed to resonate with a ${targetAudience || 'broad creative'} audience. ${selectedVibe.direction} By applying a ${brandVibe} aesthetic, the project aims to solve the goal: "${websiteGoal || 'Create a clean online presence'}".`;

  // Standard web sections based on business type
  const website_sections = [
    {
      name: 'Navigation Bar',
      description: 'Glass-morphic sticky top-bar with dynamic scroll blur, featuring the brand logo, 4 key navigation links, and a highlighted contact button.'
    },
    {
      name: 'Hero Section',
      description: `Impactful statement header using ${font_pairing.heading_font}. Highlight a central value proposition targeted at ${targetAudience}. Includes primary CTA buttons in ${generated_palette[0].hex}.`
    },
    {
      name: 'Key Services / Products Grid',
      description: 'A responsive 3-column layout built on glassmorphic cards showing key benefits. Integrates subtle zoom-on-hover actions.'
    },
    {
      name: 'Interactive Brand Showcase',
      description: `A custom section demonstrating the brand's ${brandVibe} values. Combines rich graphic blocks styled with ${generated_palette[1].hex} outlines.`
    },
    {
      name: 'Social Proof / Testimonials',
      description: 'Carousel card sliders highlighting trusted client reviews, showcasing user-friendly credibility.'
    },
    {
      name: 'Dynamic Footer Area',
      description: `Stretched bottom section with email signups, corporate disclosures, and active social icons using ${generated_palette[4].hex} labels.`
    }
  ];

  return {
    generated_palette,
    font_pairing,
    design_direction,
    website_sections
  };
};

const generateBriefProposal = (moodboard) => {
  const brandName = moodboard.brand_name;
  const businessType = moodboard.business_type;
  const brandVibe = moodboard.brand_vibe;
  const palette = moodboard.generated_palette;
  const fonts = moodboard.font_pairing;
  
  const primaryColor = palette[0]?.hex || '#4f46e5';
  const secondaryColor = palette[1]?.hex || '#10b981';

  const project_overview = `A custom-engineered website design and technical architecture proposal for ${brandName}, structured to deliver a high-converting ${brandVibe} online experience. The layout is optimized to reach ${moodboard.target_audience} and implement cohesive styling.`;

  const website_pages = [
    { title: 'Home Page', description: 'Core landing hub featuring hero hooks, brief services grid, and CTA conversions.' },
    { title: 'About Identity', description: 'Narrative section highlighting the brand values, team profiles, and vision.' },
    { title: 'Interactive Collection', description: 'Showcase grid highlighting core products, services, or portfolios.' },
    { title: 'Inquiry & Consultation', description: 'Optimized form fields for onboarding prospects directly into your CRM.' }
  ];

  const features = [
    'Fully Responsive layout (Mobile, Tablet, Desktop)',
    `Cohesive ${brandVibe} color application (${primaryColor} and ${secondaryColor})`,
    `Aesthetic typography loading Google Fonts: ${fonts?.heading_font_family || fonts?.heading_font || 'Outfit'} & ${fonts?.body_font_family || fonts?.body_font || 'Inter'}`,
    'Glassmorphic UI card interactions with hardware-accelerated animations',
    'Secure lead generation form validation'
  ];

  const timeline = [
    { phase: 'Phase 1: Creative Discovery & Strategy', duration: 'Week 1', tasks: 'Establish layout architecture wireframes and lock-in design directions.' },
    { phase: 'Phase 2: High-Fidelity UI Prototyping', duration: 'Week 2', tasks: 'Design visual component mockups incorporating the primary brand kit color scheme.' },
    { phase: 'Phase 3: Front-End Core Development', duration: 'Week 3-4', tasks: 'Build responsive components in React, optimize images, and integrate styling transitions.' },
    { phase: 'Phase 4: API Connection & Launch', duration: 'Week 5', tasks: 'Deploy Node.js services, database schemas, conduct browser testing, and go live.' }
  ];

  const proposal_text = `Dear Creative Team,

We are thrilled to present the initial Brand Kit and Digital Strategy proposal for "${brandName}". 

Based on your target audience (${moodboard.target_audience}) and the desired "${brandVibe}" aesthetic, we have compiled a layout direction using ${fonts?.heading_font || 'Outfit'} as the primary typeface, supported by a clean color grid led by ${primaryColor}. 

Our engineering plan scopes out a 5-week build path prioritizing quick loading times and accessible layouts. We look forward to pilot testing this interface together.

Warm regards,
MoodPilot Creative Engine`;

  return {
    project_overview,
    website_pages,
    features,
    timeline,
    proposal_text
  };
};

module.exports = {
  generateBrandKit,
  generateBriefProposal
};
