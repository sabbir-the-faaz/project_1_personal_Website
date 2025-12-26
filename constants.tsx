
import React from 'react';
import { 
  Home, User, BookOpen, GraduationCap, Mail, 
  Terminal, Globe, Zap, Cpu, BarChart3, Database 
} from 'lucide-react';
import { NavItem, Skill, TimelineEvent, ResearchProject, Publication, Stat } from './types';

export const NAVIGATION: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Research', path: '/research' },
  { label: 'Publications', path: '/publications' },
  { label: 'Contact', path: '/contact' },
];

export const STATS: Stat[] = [
  { label: 'Years Experience', value: '15', suffix: '+' },
  { label: 'Publications', value: '18', suffix: '' },
  { label: 'Major Projects', value: '18' },
  { label: 'PhD CGPA', value: '3.92' },
];

export const SKILLS: Skill[] = [
  { name: 'VEDA-TIMES Modeling', level: 95, category: 'Modeling' },
  { name: 'Energy Economics', level: 90, category: 'Policy' },
  { name: 'R Programming', level: 85, category: 'Programming' },
  { name: 'Python', level: 80, category: 'Programming' },
  { name: 'Reservoir Simulation', level: 85, category: 'Engineering' },
  { name: 'Carbon Market Analysis', level: 88, category: 'Policy' },
];

export const TIMELINE: TimelineEvent[] = [
  {
    id: 'exp-1',
    type: 'experience',
    title: 'Director (Innovation)',
    organization: 'Bangladesh Energy and Power Research Council (BEPRC)',
    period: '2022 - Onwards',
    description: [
      'Leading innovation-oriented research to support national energy and power sector planning.',
      'Developing analytical frameworks and models for long-term energy system analysis.',
      'Advising government stakeholders on energy transition and sustainability strategies.'
    ]
  },
  {
    id: 'exp-2',
    type: 'experience',
    title: 'Chair Researcher',
    organization: 'Asian Institute of Technology (AIT), Thailand',
    period: '2018 - 2021',
    description: [
      'Conducted advanced research under Prof. Joyashree Roy (Nobel Peace Prize Laureate).',
      'Focused on integrated energy-economy modeling for Bangladesh.'
    ]
  },
  {
    id: 'exp-3',
    type: 'experience',
    title: 'Assistant Manager (Technical)',
    organization: 'Sylhet Gas Fields Limited',
    period: '2009 - 2017',
    description: [
      'Technical oversight of gas field operations and development planning.',
      'Supervised drilling, logging, and well testing activities.'
    ]
  },
  {
    id: 'edu-1',
    type: 'education',
    title: 'PhD in Energy Policy Planning & Economics',
    organization: 'Asian Institute of Technology, Thailand',
    period: '2018 - 2021',
    description: [
      'Dissertation: Sustainability Challenges and Solution Pathways for the Energy Sector in Bangladesh.',
      'CGPA: 3.92 out of 4.'
    ]
  },
  {
    id: 'edu-2',
    type: 'education',
    title: 'M. Sc. in Petroleum Engineering',
    organization: 'Bangladesh University of Engineering & Technology (BUET)',
    period: '2007 - 2009',
    description: [
      'Specialization in Drilling and Reservoir Simulation.'
    ]
  }
];

export const RESEARCH_PROJECTS: ResearchProject[] = [
  {
    slug: 'sludge-to-oil',
    title: 'SLUDGE to OIL: Hydrothermal Liquefaction',
    description: 'Pilot scale production of petroleum oil from waste-sludge.',
    longDescription: 'This project involves the development of a pilot-scale facility to convert municipal waste-sludge into functional petroleum-grade oil through hydrothermal liquefaction processes, addressing both waste management and energy recovery.',
    status: 'Pilot',
    thumbnail: 'https://images.unsplash.com/photo-1541888941255-081d746dbdba?auto=format&fit=crop&q=80&w=800'
  },
  {
    slug: 'smart-grid-response',
    title: 'Demand Response Enabled Smart Grid',
    description: 'Maximizing Intermittent Renewable Energy penetration.',
    longDescription: 'Development of demand-response frameworks using smart meters for priority load management, remote monitoring, and theft detection to stabilize the grid during high variable renewable energy intake.',
    status: 'Ongoing',
    thumbnail: 'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&q=80&w=800'
  },
  {
    slug: 'green-hydrogen',
    title: 'Photo electro-catalytic Green Hydrogen',
    description: 'Generation of Green Hydrogen from Water.',
    longDescription: 'Exploring novel photo-electrocatalytic panel technologies to produce zero-emission hydrogen gas from water splitting, paving the way for a hydrogen economy in Bangladesh.',
    status: 'Ongoing',
    thumbnail: 'https://images.unsplash.com/photo-1574689232449-3647318855bb?auto=format&fit=crop&q=80&w=800'
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'p1',
    type: 'Book Chapter',
    authors: 'Roy, J., Das, N., Some, S. & Mahmud, H.',
    year: 2021,
    title: 'Fast growing developing countries: dilemma and way forward in a carbon constrained world',
    journal: 'Sustainable Development Insights from India: Selected Essays in Honour of Ramprasad Sengupta (pp 23-41). Springer Nature Pte Ltd, Singapore',
    doi: '10.1007/978-981-33-4830-1',
    url: 'https://doi.org/10.1007/978-981-33-4830-1'
  },
  {
    id: 'p2',
    type: 'Book Chapter',
    authors: 'Mahmud H., Huque M. M. & Manadal P. C.',
    year: 2017,
    title: 'Developing Optimum Production Strategy of Kailashtilla Gas Field and Economic Analysis',
    journal: 'ICIPEG 2016. Springer Nature Pte Ltd, Singapore',
    url: '#'
  },
  {
    id: 'p3',
    type: 'Journal',
    authors: 'A Islam, A Malek, MT Islam, FY Nipa, O Raihan, H Mahmud, ME Uddin',
    year: 2025,
    title: 'Next frontier in photocatalytic hydrogen production through CdS heterojunctions',
    journal: 'International Journal of Hydrogen Energy 101, 173-211',
    url: 'https://doi.org/10.1016/j.ijhydene.2024.12.300'
  },
  {
    id: 'p4',
    type: 'Journal',
    authors: 'Mahmud, H., Roy, J',
    year: 2024,
    title: 'Energy sector sustainability for a fast-growing economy like Bangladesh: an empirical assessment',
    journal: 'Sustain Sci 19, 51–73 (2024)',
    url: 'https://doi.org/10.1007/s11625-023-01385-2'
  },
  {
    id: 'p5',
    type: 'Journal',
    authors: 'J. Roy, H Mahmud, F. A. Nahid',
    year: 2025,
    title: 'Past Trends, Alternative Futures, and Energy Demand Scenarios for Bangladesh',
    journal: 'Sustainability Science [Under review]',
    url: '#'
  },
  {
    id: 'p6',
    type: 'Journal',
    authors: 'Mahmud, H. & Roy, J.',
    year: 2021,
    title: 'Barriers to Overcome in Accelerating Renewable Energy Penetration in Bangladesh',
    journal: 'Sustainability 2021, 13, 7694',
    url: 'https://doi.org/10.3390/su13147694'
  },
  {
    id: 'p7',
    type: 'Journal',
    authors: 'A. Islam, T Islam, H Mahmud, O Raihan, MS Islam, HM Marwani',
    year: 2024,
    title: 'Accelerating the green hydrogen revolution: A comprehensive analysis of technological advancements and policy interventions',
    journal: 'International Journal of Hydrogen Energy 67, 458-486',
    url: 'https://doi.org/10.1016/j.ijhydene.2024.04.142'
  },
  {
    id: 'p8',
    type: 'Journal',
    authors: 'A. Islam, T Islam, H Mahmud, O Raihan, MS Islam, HM Marwani',
    year: 2024,
    title: 'Accelerating the green hydrogen revolution: Policy interventions and technological analysis',
    journal: 'International Journal of Hydrogen Energy 67, 458-486',
    url: 'https://doi.org/10.1016/j.ijhydene.2024.04.142'
  },
  {
    id: 'p9',
    type: 'Journal',
    authors: 'A Islam, MT Islam, SH Teo, H Mahmud, AM Swaraz, AI Rehan, AI Rasee',
    year: 2025,
    title: 'Progress in silicon-based materials for emerging solar-powered green hydrogen (H2) production',
    journal: 'Advances in Colloid and Interface Science 343',
    url: 'https://doi.org/10.1016/j.cis.2025.103558'
  },
  {
    id: 'p10',
    type: 'Journal',
    authors: 'A. Islam, SH Teo, MT Islam, AH Mondal, H Mahmud, S Ahmed, M Ibrahim',
    year: 2025,
    title: 'Harnessing visible light for sustainable biodiesel production with Ni/Si/MgO photocatalyst',
    journal: 'Renewable and Sustainable Energy Reviews 208',
    url: 'https://doi.org/10.1016/j.rser.2024.115033'
  },
  {
    id: 'p11',
    type: 'Journal',
    authors: 'Roy, J., Islam, S. T., Pal, I. & Mahmud, H.',
    year: 2021,
    title: 'White Paper: Top Ten Priorities in Implementation of Low Carbon Sustainable Energy Development and Adaptation Framework',
    journal: 'International Energy Journal 21, Special Issue 1A, PP 143-145',
    url: '#'
  },
  {
    id: 'p12',
    type: 'Journal',
    authors: 'Mahmud, H. & Roy, J.',
    year: 2020,
    title: 'Sustainable Energy Sector for Fast Growing Economy like Bangladesh: How Relevant are the Past Asian Precedents?',
    journal: 'International Energy Journal 20 (3A), 381-394',
    url: '#'
  },
  {
    id: 'p13',
    type: 'Journal',
    authors: 'Roy, J., Mahmud, H., Assadi, M., Iman, N., & Nikpey, H.',
    year: 2020,
    title: 'Moving beyond Gas: Can Bangladesh Leapfrog and Make the Energy Transition Just by Exploring Geothermal?',
    journal: 'International Energy Journal 20 (3A), 395-410',
    url: '#'
  },
  {
    id: 'p14',
    type: 'Journal',
    authors: 'Mahmud H., Tinni E., & Mahmud S.',
    year: 2018,
    title: 'Drilling Challenges: A Case Study of Rashidpur Field',
    journal: 'Journal of nature science and sustainable technology, 12(3), 189-197',
    url: '#'
  },
  {
    id: 'p15',
    type: 'Journal',
    authors: 'Mahmud, H., Huque, M. M., Rahman, M. M. & Islam, H.O.',
    year: 2018,
    title: 'Recompletion of KTL-5 Well: An Investigation of Excessive Water Production',
    journal: 'Journal of Nature Science and Sustainable Technology 12 (4), 221-227',
    url: '#'
  },
  {
    id: 'p16',
    type: 'Journal',
    authors: 'Hussain, I., Muzemder A. T. M. S. H. & Mahmud, H',
    year: 2016,
    title: 'Dynamic Material Balance Study of Gas Reservoir Using Production Data: A Case Study of Kailashtila',
    journal: 'International Journal of Oil, Gas and Coal Engineering. Vol. 4, No. 4, pp. 38-44',
    url: 'https://doi.org/10.11648/j.ogce.20160404.11'
  },
  {
    id: 'p17',
    type: 'Conference',
    authors: 'Roy J., Mahmud, H. & Assadi, M.',
    year: 2019,
    title: 'Drilling technology system: a win-win solution for just transition, leapfrog and international partnership',
    journal: 'International Conference on Applied Energy 2019 (ICAE2019). Vasteras, Sweden',
    url: '#'
  },
  {
    id: 'p18',
    type: 'Conference',
    authors: 'Mahmud, H.',
    year: 2020,
    title: 'Barriers to Renewable Energy Penetration in Bangladesh: An Analysis Based on ISM Methodology',
    journal: '2020 International Conference and Utility Exhibition on Energy, Environment and Climate Change (ICUE)',
    url: '#'
  }
];
