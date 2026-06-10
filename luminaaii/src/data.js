export const TESTIMONIALS = [
  {
    id: '1',
    name: 'David Chen',
    rating: 4.8,
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAq3og3MCuUgDjb_Uabvgzw7Bwy-li2aBj4ddeEGwpaWMymxc6YZ2oSvFbcIaljTupDndjizFphxL3WfPPZL2NMpQTPZ0wLEq1dhG-vRK1BOk-R6SSMjfcpFDnOOVwJO9CfhoueZpIRTpMHsJr9LZ7sQ7CnUo_MZ3LRgLCTZGwCpP2vBFmMZ-Pk_qCWnrV3B6HVLFfntrCrBvD1pBuRDnUEEe4sNHnBCtzfdNXfUNKMaJ6-9boE_4K5FH4wnmap84wdSju0zw5mi8a',
    quote: '"The Lumina Fellowship completely rewired my understanding of LLMs. I went from a curious dev to leading the AI division at my startup within 6 months."',
    role: 'Lead Architect, CoreML Solutions'
  },
  {
    id: '2',
    name: 'Sarah Jenkins',
    rating: 5,
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDhuIazh1Q0KJeKlhCy4sg4ezM6oWlIqsw_AfbWjyzKu-Cls1GbpQ7eP8gjmGcmf82zwQsqW7fNl7fAdTFkFTbgPKKAZ9a0EYbygYOB3karB6ue1BNdPVNqtRF9ee89ibL6cdjrnuqUP7_lioB1CSbaPMywlH2whPKJI0pmKuLN5Sbe3nF6fxyPdzQFDX0X2mlfO8UNkyUU8rYof9D5ea0_7frl9ArX9cVsywQUrUk6-syPLqHIHiDFq7gAzt1BUwzy-lzEX72Xr3QB',
    quote: '"The expert-led workshops provide clarity that you just can\'t get from documentation. Being able to ask OpenAI engineers direct questions was priceless."',
    role: 'Senior Staff Scientist, Research Laboratories'
  },
  {
    id: '3',
    name: 'Marcus Thorne',
    rating: 5,
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    quote: '"Lumina provided the exact mathematical and engineering foundations I needed to design multi-agent workflows. A game-changing community of elite peers."',
    role: 'Director of AI, Enterprise Solutions'
  },
  {
    id: '4',
    name: 'Elena Rostova',
    rating: 4.9,
    avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    quote: '"The direct networking with Google DeepMind and Meta scientists was worth it alone. The hybrid learning was incredibly flexible for active leaders."',
    role: 'ML Developer and Tech Lead'
  }
];

export const AUDIENCE_LEVELS = [
  {
    years: '3-7 years',
    description: 'Accelerate your career trajectory with specialized AI implementation skills and architectural patterns.',
    theme: 'primary',
  },
  {
    years: '7-12 years',
    description: 'Transition from technical expert to strategic AI lead, managing complex model deployments and teams.',
    theme: 'secondary',
  },
  {
    years: '12+ years',
    description: 'Shape the vision and governance of AI across enterprise ecosystems as a C-level executive or architect.',
    theme: 'accent',
  }
];

export const WORKSHOPS = [
  {
    id: 'w1',
    title: 'Transformer Architectures Deep Dive',
    instructor: 'Dr. Charles Vance (ex-DeepMind)',
    date: 'June 27 - June 28, 2026',
    duration: '2 Days',
    time: '9:00 AM - 5:00 PM EST',
    seatsRemaining: 4,
    description: 'Build your own decoder-only GPT architecture from scratch. Implement multi-head self-attention, Rotary Position Embeddings (RoPE), and KV caching optimization.'
  },
  {
    id: 'w2',
    title: 'Advanced Agentic Workflows & Multi-Agent Systems',
    instructor: 'Anya Silva (Senior Principal, OpenAI)',
    date: 'July 15 - July 16, 2026',
    duration: '2 Days',
    time: '10:00 AM - 6:00 PM EST',
    seatsRemaining: 12,
    description: 'Implement robust agent communication, stateful tool authorization pipelines, and complex self-healing execution graphs using graph-based state management.'
  },
  {
    id: 'w3',
    title: 'Diffusion Models & Latent Synthesis',
    instructor: 'Kenji Sato (Synthetics Lead, Meta AI)',
    date: 'August 08 - August 09, 2026',
    duration: '2 Days',
    time: '9:00 AM - 5:00 PM EST',
    seatsRemaining: 8,
    description: 'Learn the underlying math of DDPM, Latent Diffusion and flow-matching structures, writing diffusion reverse loops, and customized stable diffusion embeddings.'
  }
];

export const SELF_PACED_COURSES = [
  {
    id: 'c1',
    title: 'Introduction to Neural Graphics & NeRFs',
    description: 'Understand the core concepts of Neural Radiance Fields, volume rendering, and accelerated coordinate representations.',
    duration: '18 hours of lectures',
    badge: 'Flexible',
    highlights: ['Volume rendering frameworks', 'Instant-NGP algorithms', '3D Gaussian Splatting fundamentals']
  },
  {
    id: 'c2',
    title: 'RLHF & Alignment Engineering',
    description: 'Direct Instruction on Reward Modeling, PPO (Proximal Policy Optimization), and Direct Preference Optimization (DPO) mechanisms.',
    duration: '24 hours of lectures',
    badge: 'Flexible',
    highlights: ['Pairwise comparison rewards', 'Kullback-Leibler divergence math', 'DPO implementation protocols']
  },
  {
    id: 'c3',
    title: 'Inference Acceleration & Quantization',
    description: 'Master FP8, INT4, AWQ, GPTQ and FlashAttention 2 implementation layers for high-performance low-memory model scaling.',
    duration: '15 hours of lectures',
    badge: 'Flexible',
    highlights: ['Hardware tensor core alignment', 'Mixed-precision quantization', 'FlashAttention matrix multiplications']
  }
];

export const FELLOWSHIP_TRACKS = [
  {
    id: 'f1',
    title: 'AI Fellowship (L1 Architect)',
    weeks: '12 Weeks',
    starts: 'Cohort Starts Dec 1',
    capacity: '25 Scholars Per Cohort',
    topics: [
      'Tokenization & Neural Lexicon design',
      'Advanced Fine-tuning (LoRA, QLoRA, DeepSpeed)',
      'Vector Embeddings & Hybrid RAG architectures',
      'Production monitoring, safety guards & alignment'
    ]
  }
];
