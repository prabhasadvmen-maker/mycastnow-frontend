// Original page copy for the SEO landing pages. Everything here describes features that exist
// in the product today. Do not add statistics, testimonials, guarantees or listings that are not real.

const CREATOR_SIGNUP = '/creator/signup';
const COMPANY_SIGNUP = '/company/signup';

export const LANDING_PAGES = {
  actors: {
    audience: 'actors',
    eyebrow: 'For actors',
    h1: 'Create an actor profile and explore casting calls in India',
    intro:
      'MyCastNow gives actors a professional profile, a portfolio and a direct route to casting calls posted by production teams. Build your comp card once, keep it current, and apply to the calls that fit your look, language and experience.',
    primaryCta: { label: 'Create an actor profile', to: CREATOR_SIGNUP },
    secondaryCta: { label: 'Browse live casting calls', to: '/castings' },
    sections: [
      {
        h2: 'What an actor profile on MyCastNow includes',
        body: [
          'Your profile is the first thing a casting team sees. It combines your photographs, video reels, physical details, skills and experience in one comp card that you can update from your dashboard at any time.',
        ],
        items: [
          { h3: 'Photos and showreel', text: 'Add clear, recent photographs and short video work so casting teams can judge range quickly.' },
          { h3: 'Skills and experience', text: 'List languages, training, stage and screen credits, and special skills such as dance, martial arts or instruments.' },
          { h3: 'Sub-categories', text: 'Choose how you want to be discovered, for example lead, character artist, theatre artist, commercial and TVC actor or child artist.' },
        ],
      },
      {
        h2: 'How actors find auditions here',
        body: [
          'Production houses, agencies and casting teams post their calls on the Live Casting Calls page. Each call describes the project and what the team is looking for, so you can decide whether to apply before you spend time on a submission.',
          'Applications are sent through the platform, which keeps your conversation with the casting team in one place instead of scattered across messaging apps.',
        ],
      },
      {
        h2: 'Tips for a stronger actor submission',
        items: [
          { h3: 'Read the brief first', text: 'Apply only where your age range, language and skills match the brief. Targeted applications are easier for a casting team to shortlist.' },
          { h3: 'Lead with your best work', text: 'Put your most relevant 60 to 90 seconds of footage first. Update it when you have newer work.' },
          { h3: 'Keep details truthful', text: 'Accurate measurements, ages and credits protect your reputation and avoid problems on set.' },
        ],
      },
    ],
    steps: [
      { title: 'Sign up', text: 'Register with your phone number and verify with an OTP.' },
      { title: 'Complete your profile', text: 'Add photos, video, skills and experience to your comp card.' },
      { title: 'Apply to casting calls', text: 'Choose calls that match your profile and submit through the platform.' },
      { title: 'Audition and book', text: 'Respond to shortlists and agree the booking terms with the production team.' },
    ],
    faqs: [
      { q: 'How can I become an actor?', a: 'There is no single route. Most actors combine training or workshops, practical experience in theatre, short films or advertising, and a professional portfolio. On MyCastNow you can create an actor profile, add your photos and showreel, and apply to casting calls that match your profile.' },
      { q: 'How do I create an actor profile on MyCastNow?', a: 'Sign up as a creator with your phone number, choose Actor as your category and complete the profile steps. You can add photos, video, skills and experience, and edit them later from your dashboard.' },
      { q: 'How can I find casting calls as an actor?', a: 'Open the Live Casting Calls page to see current calls from production teams. Check the brief, then apply through your creator account if your profile is a fit.' },
      { q: 'Does having a profile guarantee auditions or work?', a: 'No. A profile makes you discoverable, but casting teams decide who to shortlist. No audition, role or income is guaranteed unless a specific written offer says so.' },
    ],
    related: [
      { label: 'Audition guidelines', to: '/guidelines' },
      { label: 'Live casting calls', to: '/castings' },
      { label: 'How MyCastNow works', to: '/how-it-works' },
      { label: 'How to build an actor portfolio in India', to: '/resources/how-to-build-an-actor-portfolio-in-india' },
      { label: 'Casting safety', to: '/safety' },
    ],
  },

  models: {
    audience: 'models',
    eyebrow: 'For models',
    h1: 'Model portfolio and modelling opportunities on MyCastNow',
    intro:
      'Create a model profile with a comp card, portfolio images and measurements, then get discovered by brands, agencies and production teams searching the talent directory for fashion, commercial and print work.',
    primaryCta: { label: 'Register as a model', to: CREATOR_SIGNUP },
    secondaryCta: { label: 'See how brands search talent', to: '/talents' },
    sections: [
      {
        h2: 'Model categories you can be discovered under',
        body: ['Brands often search by the type of work, so choosing the right sub-category helps the right teams find you.'],
        items: [
          { h3: 'Fashion and runway', text: 'For editorial, lookbook and runway work where height and styling range matter.' },
          { h3: 'Commercial and print', text: 'For advertising, catalogue and everyday lifestyle campaigns.' },
          { h3: 'Fitness, parts and plus size', text: 'Specialist categories for fitness brands, hand or parts work, and plus-size campaigns.' },
        ],
      },
      {
        h2: 'What a model portfolio should contain',
        body: [
          'A strong portfolio is short, current and varied. Casting teams usually scan quickly, so every image should earn its place.',
        ],
        items: [
          { h3: 'Digitals', text: 'Simple, unretouched photos in natural light that show your current look from several angles.' },
          { h3: 'Best professional shots', text: 'A small set of high-quality images that show range, such as commercial, editorial and portrait looks.' },
          { h3: 'Accurate measurements', text: 'Height, body measurements and other details should be correct and updated when they change.' },
        ],
      },
      {
        h2: 'Working safely as a model',
        body: [
          'A genuine modelling opportunity will not ask you to pay to be considered. Be cautious of any request for upfront fees, OTPs or private photographs outside the platform. Read our casting safety guidance before you apply.',
        ],
      },
    ],
    steps: [
      { title: 'Create your account', text: 'Sign up as a creator and choose Model as your category.' },
      { title: 'Build your comp card', text: 'Upload your portfolio and add measurements and experience.' },
      { title: 'Apply and respond', text: 'Apply to calls that match your look and respond to enquiries from brands.' },
    ],
    faqs: [
      { q: 'How can models find modelling opportunities?', a: 'Keep a complete, current profile so brands can discover you in the talent directory, and apply to relevant calls on the Live Casting Calls page. Networking with photographers, stylists and agencies also helps.' },
      { q: 'What should a model portfolio include?', a: 'A small set of recent digitals, your strongest professional photographs showing different looks, and accurate measurements. Quality and variety matter more than quantity.' },
      { q: 'Do I need an agency to join?', a: 'No. You can register on MyCastNow directly as an individual and manage your own profile and applications.' },
      { q: 'Is a modelling job guaranteed after I register?', a: 'No. Registration makes your profile visible. Brands choose the models they want for each project, and no bookings are guaranteed.' },
    ],
    related: [
      { label: 'What should a model portfolio include?', to: '/resources/what-should-a-model-portfolio-include' },
      { label: 'Explore talent directory', to: '/talents' },
      { label: 'Live casting calls', to: '/castings' },
      { label: 'Spot fake casting calls', to: '/resources/how-to-spot-fake-casting-calls-and-audition-scams' },
      { label: 'Casting safety', to: '/safety' },
    ],
  },

  influencers: {
    audience: 'influencers',
    eyebrow: 'For influencers',
    h1: 'Influencer profiles and brand collaborations on MyCastNow',
    intro:
      'List your influencer profile with your niche, platforms and best content so brands and casting teams can find you for campaigns, brand shoots and creator collaborations.',
    primaryCta: { label: 'Join as an influencer', to: CREATOR_SIGNUP },
    secondaryCta: { label: 'How MyCastNow works', to: '/how-it-works' },
    sections: [
      {
        h2: 'Influencer niches you can list under',
        body: ['Brands usually search by niche first. Pick the category that best matches the content you are known for.'],
        items: [
          { h3: 'Fashion and lifestyle', text: 'Style, daily life, home and personal brand content.' },
          { h3: 'Fitness and health', text: 'Workouts, nutrition and wellness creators.' },
          { h3: 'Tech, gaming, travel, food and beauty', text: 'Specialist niches where audience trust and subject knowledge drive brand fit.' },
        ],
      },
      {
        h2: 'What brands look for in an influencer profile',
        body: ['Brands want to quickly judge fit, quality and professionalism. A clear profile makes that easy.'],
        items: [
          { h3: 'Your best content', text: 'Show a few strong, recent pieces that reflect the style you want to be hired for.' },
          { h3: 'Audience and platform details', text: 'Share the platforms you use and a truthful description of your audience. Do not inflate numbers.' },
          { h3: 'Clear deliverables and availability', text: 'Explain what formats you create and how you prefer to work with brands.' },
        ],
      },
      {
        h2: 'A simple media kit checklist',
        body: ['A media kit is a one-page summary you can share with brands. Include a short bio, niche, platform links, your best content, past collaborations you are allowed to mention, and a contact route. Keep it up to date.'],
      },
    ],
    steps: [
      { title: 'Create a creator account', text: 'Sign up and select Influencer as your category.' },
      { title: 'Describe your niche and content', text: 'Add your sub-category, platform details and your strongest content.' },
      { title: 'Get discovered and apply', text: 'Be found in the talent directory and apply to campaigns that fit.' },
    ],
    faqs: [
      { q: 'How can influencers get brand collaborations?', a: 'Present a clear niche, share your best recent work and keep your profile complete. Brands can discover you in the talent directory, and you can apply to relevant calls. Reaching out to brands that match your audience also helps.' },
      { q: 'What should an influencer media kit include?', a: 'A short bio, niche, platform links, examples of your best content, collaborations you are permitted to mention, and a contact route.' },
      { q: 'Do I need a large following to join?', a: 'MyCastNow does not require a specific follower count to create a profile. Brands decide which creators suit each campaign.' },
      { q: 'Are brand deals guaranteed?', a: 'No. Registration does not promise collaborations or income. Each brand selects creators for its own campaigns.' },
    ],
    related: [
      { label: 'UGC creators', to: '/ugc-creators' },
      { label: 'Explore the talent directory', to: '/talents' },
      { label: 'Casting calls', to: '/casting-calls' },
      { label: 'Casting safety', to: '/safety' },
    ],
  },

  'ugc-creators': {
    audience: 'ugc-creators',
    eyebrow: 'For UGC creators',
    h1: 'UGC creator profiles for brands and short-form campaigns',
    intro:
      'User-generated content (UGC) creators make authentic photo and video content for brands. On MyCastNow you can present your portfolio in a professional creator profile so brands and agencies can find you for short-form and product content.',
    primaryCta: { label: 'Join as a creator', to: CREATOR_SIGNUP },
    secondaryCta: { label: 'For brands: find creators', to: '/for-brands' },
    sections: [
      {
        h2: 'What is a UGC creator?',
        body: ['A UGC creator produces content, usually short videos and product-focused photos, that a brand can use in its own marketing. The style is natural and relatable rather than polished studio advertising.'],
      },
      {
        h2: 'What to include in a UGC portfolio',
        items: [
          { h3: 'A focused set of samples', text: 'Show different formats such as unboxing, product demo, testimonial-style and lifestyle clips.' },
          { h3: 'Quality basics', text: 'Good lighting, clear audio and steady framing matter more than expensive equipment.' },
          { h3: 'Niches and platforms', text: 'State the categories you create for, such as beauty, food, fitness or tech, and the platforms you are comfortable delivering for.' },
          { h3: 'Turnaround and formats', text: 'Describe the formats you deliver and how quickly you usually work.' },
        ],
      },
      {
        h2: 'How brands discover UGC creators here',
        body: ['Brands browse the talent directory by category and review creator profiles and portfolios. Strong profiles with clear samples are easier to shortlist for campaigns.'],
      },
    ],
    steps: [
      { title: 'Sign up as a creator', text: 'Register with your phone number and verify it.' },
      { title: 'Add your portfolio', text: 'Upload your best samples and describe your niche and formats.' },
      { title: 'Respond to brand interest', text: 'Reply to enquiries and agree the project details with the brand.' },
    ],
    faqs: [
      { q: 'Can influencers and UGC creators join MyCastNow?', a: 'Yes. Content creators can sign up as creators and build a profile to showcase their work. Influencers can select the Influencer category.' },
      { q: 'How can brands find UGC creators?', a: 'Brands can register a company account, browse the talent directory and review creator profiles and portfolios. They can also post a casting call describing the content they need.' },
      { q: 'What makes a good UGC portfolio?', a: 'A small set of clear, well-lit samples that show different formats and niches, plus accurate information about the platforms and deliverables you offer.' },
      { q: 'Will I definitely get brand work?', a: 'No. A profile makes you discoverable but brands choose creators for each project.' },
    ],
    related: [
      { label: 'Influencers', to: '/influencers' },
      { label: 'For brands', to: '/for-brands' },
      { label: 'How MyCastNow works', to: '/how-it-works' },
      { label: 'Casting safety', to: '/safety' },
    ],
  },

  'for-brands': {
    audience: 'brands',
    eyebrow: 'For brands',
    h1: 'Find actors, models, influencers and creators for your campaign',
    intro:
      'Brands and marketing teams can use MyCastNow to browse talent profiles, post a casting call for a campaign and manage shortlists and hires from one company dashboard.',
    primaryCta: { label: 'Register your company', to: COMPANY_SIGNUP },
    secondaryCta: { label: 'Browse the talent directory', to: '/talents' },
    sections: [
      {
        h2: 'What brands can do on MyCastNow',
        items: [
          { h3: 'Browse talent', text: 'Search the directory by category and review comp cards, portfolios and video work.' },
          { h3: 'Post a casting call', text: 'Describe your project, the profile you need and how to apply, so relevant talent can respond.' },
          { h3: 'Shortlist and hire', text: 'Keep shortlisted talent in your talent cart, message them from your inbox and track your hires.' },
        ],
      },
      {
        h2: 'How to brief creators well',
        body: ['A clear brief gets better applications. Include the objective, deliverables and formats, usage and licensing expectations, timeline, location, budget and how you will select talent.'],
      },
      {
        h2: 'Company registration and review',
        body: ['Company accounts go through a review step before they are approved. This helps keep the platform trustworthy for the talent who respond to your listings.'],
      },
    ],
    steps: [
      { title: 'Register your company', text: 'Provide your company details for review.' },
      { title: 'Post a call or browse talent', text: 'Publish a casting call or search the directory.' },
      { title: 'Shortlist and message', text: 'Review profiles, shortlist talent and discuss the project.' },
      { title: 'Confirm the booking', text: 'Agree the terms and manage payments through the platform.' },
    ],
    faqs: [
      { q: 'How can a brand find creators for a campaign?', a: 'Register a company account, then browse the talent directory by category or post a casting call that describes your campaign. Review profiles and portfolios, shortlist suitable creators and contact them.' },
      { q: 'How can brands find UGC creators?', a: 'Search the directory for creator profiles in your niche, check their portfolios for relevant samples and message the ones you want to work with.' },
      { q: 'Is registration free for companies?', a: 'Plans and any fees are listed on the pricing page, which is kept up to date.' },
      { q: 'How are payments handled?', a: 'The platform describes a payment protection process on its Escrow page. Read it for the current terms before you book.' },
    ],
    related: [
      { label: 'For casting directors', to: '/for-casting-directors' },
      { label: 'Pricing and plans', to: '/pricing' },
      { label: 'Escrow and payments', to: '/escrow' },
      { label: 'Casting brief checklist', to: '/resources/casting-brief-checklist-for-casting-directors' },
    ],
  },

  'for-casting-directors': {
    audience: 'casting-directors',
    eyebrow: 'For casting directors',
    h1: 'Find and shortlist talent as a casting director',
    intro:
      'Casting directors and production teams can search talent profiles, publish casting calls and manage a shortlist in a single workflow, from first brief to confirmed booking.',
    primaryCta: { label: 'Register as a casting team', to: COMPANY_SIGNUP },
    secondaryCta: { label: 'Post a casting call', to: '/post-casting' },
    sections: [
      {
        h2: 'A workflow built around the casting brief',
        body: ['Start with a clear brief, receive applications, shortlist, communicate and confirm. Keeping every step in one place makes it easier to compare candidates and share decisions with your team.'],
        items: [
          { h3: 'Search by category', text: 'Find actors, models, influencers, voice artists and other talent using the category filters.' },
          { h3: 'Review profiles properly', text: 'Open comp cards, portfolios and video work before you shortlist.' },
          { h3: 'Message and book', text: 'Talk to talent from your inbox and track confirmed hires.' },
        ],
      },
      {
        h2: 'What to put in a casting call',
        body: ['Describe the project type, role or deliverable, age range, language, location, dates, how to apply and how you will respond. Be honest about budget and any usage terms so talent can decide quickly.'],
      },
      {
        h2: 'Protecting your listings',
        body: ['Genuine calls help everyone. Never ask talent for registration fees or personal OTPs. Our fraud prevention advisory explains what talent are told to watch for.'],
      },
    ],
    steps: [
      { title: 'Register and get approved', text: 'Submit your company details for review.' },
      { title: 'Publish your call', text: 'Describe the project and who you are looking for.' },
      { title: 'Review and shortlist', text: 'Evaluate applications and profiles.' },
      { title: 'Confirm and manage', text: 'Agree terms and manage your hires.' },
    ],
    faqs: [
      { q: 'How can casting directors find talent?', a: 'Search the talent directory by category, review comp cards and portfolios, and post a casting call so relevant talent can apply to you.' },
      { q: 'What should a casting brief include?', a: 'Project type, role or deliverable, age range, language, location, dates, budget, usage terms and how to apply.' },
      { q: 'Can my team use one account?', a: 'Please check your company dashboard help section for the current options on team access.' },
      { q: 'Are bookings guaranteed to be filled?', a: 'No. Talent choose which calls to apply to and results depend on your brief and the talent available.' },
    ],
    related: [
      { label: 'For brands', to: '/for-brands' },
      { label: 'Talent directory', to: '/talents' },
      { label: 'Casting brief checklist', to: '/resources/casting-brief-checklist-for-casting-directors' },
      { label: 'Fraud prevention advisory', to: '/fraud-prevention' },
    ],
  },

  'casting-calls': {
    audience: 'talent',
    eyebrow: 'Casting calls',
    h1: 'How to find genuine casting calls in India',
    intro:
      'Casting calls are open invitations from production teams and brands looking for talent for a project. This guide explains how to find genuine calls, how to judge them and how to apply well. Current listings are on our live casting calls page.',
    primaryCta: { label: 'View live casting calls', to: '/castings' },
    secondaryCta: { label: 'Create a creator profile', to: CREATOR_SIGNUP },
    sections: [
      {
        h2: 'Where to find current casting calls',
        body: ['Open calls appear on the Live Casting Calls page, which lists what production teams have published. We do not list sample or placeholder opportunities on this guide. Always check the live page for what is currently open.'],
      },
      {
        h2: 'How to judge whether a casting call is genuine',
        items: [
          { h3: 'It names the project and the company', text: 'Genuine calls explain who is casting and what for.' },
          { h3: 'It never asks you to pay', text: 'Legitimate casting does not charge registration or audition fees to talent.' },
          { h3: 'It keeps communication on the platform', text: 'Be cautious about requests to move to unknown messaging accounts or to share OTPs.' },
        ],
      },
      {
        h2: 'How to apply well',
        body: ['Read the brief, confirm your details match, keep your profile and portfolio up to date, and apply only where you fit. Respond politely and on time if you are shortlisted.'],
      },
    ],
    steps: [
      { title: 'Create your profile', text: 'Complete your comp card and portfolio.' },
      { title: 'Open the live calls', text: 'Check the current briefs.' },
      { title: 'Apply to a good match', text: 'Submit through the platform.' },
    ],
    faqs: [
      { q: 'How can I find casting calls?', a: 'Open the Live Casting Calls page for current listings, keep your profile complete, and apply to calls that match your look, skills and experience.' },
      { q: 'How can I identify a suspicious casting call?', a: 'Warning signs include requests for money, OTPs or personal documents up front, vague project details and pressure to act immediately. Read our safety and fraud prevention pages.' },
      { q: 'Does applying guarantee an audition?', a: 'No. Production teams choose who to shortlist.' },
      { q: 'Are there city-specific pages?', a: 'Not yet. We will add them only when there are real, current listings to show.' },
    ],
    related: [
      { label: 'Live casting calls', to: '/castings' },
      { label: 'Audition guidelines', to: '/guidelines' },
      { label: 'Fraud prevention advisory', to: '/fraud-prevention' },
      { label: 'Spot fake casting calls', to: '/resources/how-to-spot-fake-casting-calls-and-audition-scams' },
    ],
  },
};

export const ABOUT_CONTENT = {
  h1: 'About MyCastNow - India\'s Premier Talent Discovery Platform',
  intro: 'MyCastNow is India\'s premier talent discovery and casting platform connecting actors, models, influencers and content creators with verified casting opportunities from production houses, OTT studios and brands. We provide a transparent, escrow-protected marketplace for talent and industry professionals to connect directly.',
  sections: [
    { h2: 'What we do', body: ['We provide verified creator profiles and portfolios, a searchable talent directory, live casting calls page and company dashboard for shortlisting and managing hires. Our platform serves actors, models, influencers, UGC creators, voice artists and other creative talent across India.'] },
    { h2: 'Who we serve', body: ['Actors, models, influencers, UGC and content creators, voice artists, dancers and other creative talent, and the brands, production houses, agencies and casting directors who work with them across film, OTT, advertising and digital content industries.'] },
    { h2: 'How we approach trust', body: ['We review company registrations, publish safety and fraud prevention guidance, and ask talent never to pay for auditions or share OTPs. Read our safety, escrow and fraud prevention pages for details. We are committed to creating a safe, transparent environment for all users.'] },
    { h2: 'Company information', body: [`MyCastNow is operated by MyCastNow Technologies India Pvt Ltd, Greater Noida, India. You can reach us at info@mycastnow.com or +91-9918309983. Our platform serves users nationally across India with city-level relevance in Mumbai, Delhi NCR, Noida, Hyderabad, Bengaluru, Pune, Chennai and Kolkata.`] },
    { h2: 'Our mission', body: ['To democratize talent discovery by providing a direct connection between verified creative professionals and industry opportunities, eliminating middlemen and ensuring transparent, escrow-protected transactions.'] }
  ],
  faqs: [
    { q: 'What is MyCastNow?', a: 'MyCastNow is India\'s premier talent discovery and casting platform connecting actors, models, influencers and content creators with verified casting opportunities from production houses, OTT studios and brands. We provide a transparent, escrow-protected marketplace for talent and industry professionals to connect directly.' },
    { q: 'How do I contact MyCastNow?', a: 'Email info@mycastnow.com or call +91-9918309983. You can also use the support page at https://mycastnow.com/support. Our office is located in Greater Noida, Uttar Pradesh, India.' },
    { q: 'Is MyCastNow free for talent?', a: 'Talent can register and create a basic profile for free. Premium membership plans with additional features such as unlimited portfolio uploads, verified badge and featured placement are available at https://mycastnow.com/pricing.' },
    { q: 'How are payments protected?', a: 'The platform uses an escrow-protected payment system where production houses deposit funds upfront, which are released to talent only after project deliverables are met. Read more at https://mycastnow.com/escrow.' },
    { q: 'What cities do you serve?', a: 'MyCastNow serves users nationally across India with city-level relevance in Mumbai, Delhi NCR, Noida, Hyderabad, Bengaluru, Pune, Chennai and Kolkata. Our platform is accessible from anywhere in India.' },
    { q: 'Are there casting opportunities for freshers?', a: 'Yes. MyCastNow lists casting opportunities for both freshers and experienced talent. Each listing includes project description, requirements, location and timelines. We believe in providing equal opportunities to all verified talent.' }
  ],
  related: [
    { label: 'How it works', to: '/how-it-works' },
    { label: 'Safety', to: '/safety' },
    { label: 'Resources', to: '/resources' },
    { label: 'Contact support', to: '/support' },
    { label: 'Pricing plans', to: '/pricing' }
  ],
};

export const SAFETY_EXTRA = {
  h1: 'Casting safety guide for talent and brands',
  intro: 'Casting should be professional and safe. Use this guide to recognise warning signs, protect your information and know where to report problems.',
  sections: [
    {
      h2: 'Warning signs of a fake casting call',
      items: [
        { h3: 'Requests for money', text: 'Genuine casting does not charge talent for registration, auditions, portfolios or selection.' },
        { h3: 'Requests for OTPs or financial details', text: 'Never share an OTP, card number or bank login with anyone claiming to be a casting team.' },
        { h3: 'Pressure and vague details', text: 'Be careful when a message is urgent, vague about the project or promises guaranteed fame or income.' },
        { h3: 'Off-platform moves', text: 'Be cautious if you are asked to leave the platform quickly for private chats with unknown accounts.' },
      ],
    },
    {
      h2: 'Protecting your personal information',
      body: ['Share only what is needed for the role. Do not send identity documents or private photographs to people you have not verified. Keep your portfolio free of sensitive personal data.'],
    },
    {
      h2: 'Where to report fraud',
      body: ['Report suspicious activity on MyCastNow through our support page or at info@mycastnow.com. If you have lost money to online fraud in India, contact your bank immediately, call the national cybercrime helpline 1930 and file a complaint at cybercrime.gov.in.'],
    },
  ],
  faqs: [
    { q: 'How can I identify a suspicious casting call?', a: 'Treat any call that asks for money, OTPs, or sensitive documents up front as suspicious. Check that the company and project are named and keep communication on the platform.' },
    { q: 'Do real casting directors charge a fee to audition?', a: 'No. Talent should not be asked to pay to be considered for a role.' },
    { q: 'Where can I report online fraud in India?', a: 'Call the national cybercrime helpline 1930 and file a complaint at cybercrime.gov.in. You can also report to MyCastNow support.' },
  ],
  related: [
    { label: 'Fraud prevention advisory', to: '/fraud-prevention' },
    { label: 'Escrow and payments', to: '/escrow' },
    { label: 'Spot fake casting calls', to: '/resources/how-to-spot-fake-casting-calls-and-audition-scams' },
    { label: 'Contact support', to: '/support' },
  ],
};

export const ARTICLES = [
  {
    slug: 'how-to-build-an-actor-portfolio-in-india',
    title: 'How to Build an Actor Portfolio in India',
    description: 'A practical checklist for building an actor portfolio: headshots, showreel, skills and credits that casting teams can review quickly.',
    audience: 'Actors',
    published: '2026-11-07',
    updated: '2026-11-07',
    intro: 'An actor portfolio is the set of materials a casting team uses to decide whether to call you in. It should be short, current and honest.',
    sections: [
      { h2: 'Start with clear headshots', body: ['Use recent, natural photographs that look like you on a normal day. Include a close-up and a mid-length shot with plain backgrounds. Avoid heavy filters because casting teams need to recognise you at the audition.'] },
      { h2: 'Create a short showreel', body: ['Aim for one to two minutes of your best work, with your strongest clip first. If you have little screen work, record a short self-tape monologue with good light and clear audio. Remove anything that does not show you well.'] },
      { h2: 'List skills and credits truthfully', body: ['Include languages, training, dance, sports and instruments you can actually perform. List credits with the project, role and year. Never invent credits, since they are easy to check and can end a working relationship.'] },
      { h2: 'Keep it current', body: ['Update photographs when your look changes and replace older footage with newer work. Review your profile before you apply for any call.'] },
      { h2: 'Put it in one place', body: ['A complete MyCastNow profile keeps your photos, reel, skills and experience in one comp card that you can update and share when you apply.'] },
    ],
    cta: { label: 'Create an actor profile', to: CREATOR_SIGNUP },
    related: [
      { label: 'Actors on MyCastNow', to: '/actors' },
      { label: 'Audition guidelines', to: '/guidelines' },
    ],
  },
  {
    slug: 'what-should-a-model-portfolio-include',
    title: 'What Should a Model Portfolio Include?',
    description: 'What to put in a model portfolio: digitals, professional shots, measurements and how to present them to brands and agencies.',
    audience: 'Models',
    published: '2026-11-07',
    updated: '2026-11-07',
    intro: 'A model portfolio shows brands your look, range and professionalism. The best portfolios are small, varied and up to date.',
    sections: [
      { h2: 'Digitals first', body: ['Digitals are simple, unretouched photos that show your natural look. Include front, side and full-length images in plain clothing against a neutral background.'] },
      { h2: 'A small set of strong professional images', body: ['Add a handful of high-quality shots that show different styles, such as commercial, editorial and portrait looks. Remove repeated or weaker images.'] },
      { h2: 'Accurate measurements and details', body: ['List height, body measurements, and clothing and shoe sizes accurately. Update them when they change so brands can trust your profile.'] },
      { h2: 'Show range without confusing your brand', body: ['Choose the sub-category you most want to be hired for, such as fashion, commercial, fitness or parts, and let your best images reflect it.'] },
    ],
    cta: { label: 'Register as a model', to: CREATOR_SIGNUP },
    related: [
      { label: 'Models on MyCastNow', to: '/models' },
      { label: 'Casting safety', to: '/safety' },
    ],
  },
  {
    slug: 'how-to-spot-fake-casting-calls-and-audition-scams',
    title: 'How to Spot Fake Casting Calls and Audition Scams',
    description: 'Warning signs of fake casting calls, how to protect your information, and where to report online fraud in India.',
    audience: 'All users',
    published: '2026-11-07',
    updated: '2026-11-07',
    intro: 'Fake casting calls target people who want to work in entertainment. Knowing the common patterns makes them easier to avoid.',
    sections: [
      { h2: 'Common warning signs', body: ['Be cautious if a message asks for registration or audition fees, an OTP, bank details or identity documents before any real audition. Other signs include vague project details, guaranteed fame or income, and pressure to respond immediately.'] },
      { h2: 'Checks you can make before you reply', body: ['Confirm that the company and project are named. Search for the company independently. Ask for details in writing. Keep communication on the platform where possible and tell someone you trust before you travel to a meeting.'] },
      { h2: 'Protect your information', body: ['Share only what a role needs. Do not send identity documents or private photographs to people you have not verified. Never share an OTP.'] },
      { h2: 'If something goes wrong', body: ['Contact your bank straight away if money was transferred. In India you can call the national cybercrime helpline 1930 and file a complaint at cybercrime.gov.in. Report suspicious MyCastNow messages to support.'] },
    ],
    cta: { label: 'Read the safety guide', to: '/safety' },
    related: [
      { label: 'Fraud prevention advisory', to: '/fraud-prevention' },
      { label: 'Casting calls guide', to: '/casting-calls' },
    ],
    external: [
      { label: 'National Cyber Crime Reporting Portal', href: 'https://cybercrime.gov.in/' },
    ],
  },
  {
    slug: 'casting-brief-checklist-for-casting-directors',
    title: 'Casting Brief Checklist for Casting Directors',
    description: 'A checklist of what to include in a casting brief so talent can apply with confidence and your shortlist is easier to build.',
    audience: 'Casting teams',
    published: '2026-11-07',
    updated: '2026-11-07',
    intro: 'A clear casting brief saves time for you and for talent. Use this checklist before you publish a call.',
    sections: [
      { h2: 'Describe the project', body: ['State the project type, the production company or brand, and the role or deliverable. Explain the tone so talent can judge fit.'] },
      { h2: 'Define who you need', body: ['Include age range, gender if relevant, languages, skills and any physical requirements. Keep requirements to what the role truly needs.'] },
      { h2: 'Logistics and terms', body: ['Share location, dates, audition format, budget and usage or licensing terms. Be clear about how and when you will respond.'] },
      { h2: 'How to apply', body: ['Say what applicants should send, such as a profile link, showreel or self-tape, and by when.'] },
      { h2: 'Keep it safe', body: ['Never ask talent to pay a fee or share OTPs. Keep communication professional and documented.'] },
    ],
    cta: { label: 'Register as a casting team', to: COMPANY_SIGNUP },
    related: [
      { label: 'For casting directors', to: '/for-casting-directors' },
      { label: 'For brands', to: '/for-brands' },
    ],
  },
];

export const RESOURCE_PLAN_NOTE = [
  'How to Prepare for a Casting Audition',
  'How to Create an Influencer Media Kit',
  'UGC Creator Portfolio: Checklist',
  'How Brands Can Find the Right UGC Creators',
];
