export interface PortfolioItem {
    url: string;
    domain: string;
    imageUrl: string;
    imageAlt: string;
    gradient: string;
    category: string;
    name: string;
    location: string;
    description: string;
  }
  
  export const portfolioItems: PortfolioItem[] = [
    {
      url: 'https://hillcountryplumbing.com',
      domain: 'hillcountryplumbing.com',
      imageUrl: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      imageAlt: 'Hill Country Plumbing website preview',
      gradient: 'from-blue-900/40 via-transparent to-transparent',
      category: 'Plumber',
      name: 'Hill Country Plumbing',
      location: 'Austin, TX',
      description: '3× more booked jobs in 60 days. Now ranks #1 for "emergency plumber Austin."',
    },
    {
      url: 'https://brightsparkelectric.com',
      domain: 'brightsparkelectric.com',
      imageUrl: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      imageAlt: 'Bright Spark Electric website preview',
      gradient: 'from-amber-700/40 via-transparent to-transparent',
      category: 'Electrician',
      name: 'Bright Spark Electric',
      location: 'Round Rock, TX',
      description: 'Cut lead response time from 6 hours to 4 minutes via WhatsApp booking.',
    },
    {
      url: 'https://lonestarsolar.co',
      domain: 'lonestarsolar.co',
      imageUrl: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      imageAlt: 'Lone Star Solar website preview',
      gradient: 'from-orange-600/40 via-transparent to-transparent',
      category: 'Solar Installer',
      name: 'Lone Star Solar',
      location: 'San Antonio, TX',
      description: '42 qualified consult requests in first month from Google Ads alone.',
    },
    {
      url: 'https://capitalairandheat.com',
      domain: 'capitalairandheat.com',
      imageUrl: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      imageAlt: 'Capital Air & Heat website preview',
      gradient: 'from-cyan-700/40 via-transparent to-transparent',
      category: 'HVAC',
      name: 'Capital Air & Heat',
      location: 'Austin, TX',
      description: 'Booked out 3 weeks ahead during their slowest season. Maps calls up 280%.',
    },
    {
      url: 'https://cedarparkroofing.com',
      domain: 'cedarparkroofing.com',
      imageUrl: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      imageAlt: 'Cedar Park Roofing website preview',
      gradient: 'from-slate-800/50 via-transparent to-transparent',
      category: 'Roofing',
      name: 'Cedar Park Roofing',
      location: 'Cedar Park, TX',
      description: 'Went from 0 Google reviews to 47 five-star reviews in 90 days post-launch.',
    },
    {
      url: 'https://greenscapetx.com',
      domain: 'greenscapetx.com',
      imageUrl: 'https://images.pexels.com/photos/414837/pexels-photo-414837.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
      imageAlt: 'GreenScape Landscaping website preview',
      gradient: 'from-emerald-800/40 via-transparent to-transparent',
      category: 'Landscaper',
      name: 'GreenScape Landscaping',
      location: 'Pflugerville, TX',
      description: 'Filled spring schedule 2 months early. Stopped paying for Angi leads entirely.',
    },
  ];