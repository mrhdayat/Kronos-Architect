export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  location: string;
  image: string;
  description: string;
};

export const projects: Project[] = [
  {
    id: '01',
    title: 'Silent Pavilion',
    category: 'Cultural',
    year: '2024',
    location: "48°51'53.0\"N 2°19'59.0\"E",
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1200&auto=format&fit=crop',
    description: 'A meditation space constructed entirely of raw concrete and natural light. The geometry forces shadows to act as the primary ornamentation.'
  },
  {
    id: '02',
    title: 'Monolith House',
    category: 'Residential',
    year: '2023',
    location: "35°39'10.1\"N 139°43'53.6\"E",
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200&auto=format&fit=crop', // Fixed image URL
    description: 'Conceived as a single stone carved by the elements, this residential project minimizes windows on the street facade to maximize an internal courtyard oasis.'
  },
  {
    id: '03',
    title: 'Urban Void',
    category: 'Commercial',
    year: '2025',
    location: "40°42'46.0\"N 74°00'21.0\"W",
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop',
    description: 'A commercial tower that rebels against maximizing floor space. By carving a massive void through its center, it brings wind and light into the dense urban fabric.'
  },
  {
    id: '04',
    title: 'Echo Gallery',
    category: 'Exhibition',
    year: '2022',
    location: "51°30'26.0\"N 0°07'39.0\"W",
    image: 'https://images.unsplash.com/photo-1502005229762-cf1b2da7c5d6?q=80&w=1200&auto=format&fit=crop',
    description: 'An underground exhibition space utilizing vaulted ceilings to control acoustics. Footsteps echo deliberately before settling into absolute silence in the main artery.'
  },
  {
    id: '05',
    title: 'The Brutalist Sanctuary',
    category: 'Institutional',
    year: '2026',
    location: "1°17'24.0\"N 103°51'00.0\"E",
    image: 'https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=1200&auto=format&fit=crop',
    description: 'A modern brutalist library prioritizing the tactile experience of reading. Polished steel meets rough board-formed concrete in an imposing yet sheltering structure.'
  },
  {
    id: '06',
    title: 'Zenith Observatory',
    category: 'Research',
    year: '2023',
    location: "64°08'40.0\"N 21°55'50.0\"W",
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=2000&auto=format&fit=crop',
    description: 'Perched on a remote cliff, this structure acts as an instrument precisely calibrated to the solstices. Materials were chosen to weather gracefully with the salt air.'
  }
];
