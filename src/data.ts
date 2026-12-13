export interface Service { n: string; title: string; desc: string; items: string[] }
export interface Plan { name: string; min: number; max: number; openEnded?: boolean; featured?: boolean; features: string[] }

export const CONTACT = {
  phones: ['6284823649', '8789227328'],
  emails: ['contact@scalfer.com', 'business@scalfer.com'],
  whatsappNumber: '916284823649', // enquiry form messages are delivered to this WhatsApp number (assumes +91)
  whatsappLink: 'https://wa.me/916284823649?text=' + encodeURIComponent('Hi SCALFER, I would like to discuss a project.'), // assumes +91
}
export const NAV = ['Home', 'Services', 'Solutions', 'Pricing', 'About', 'Portfolio', 'Contact']
export const SERVICES: Service[] = [
  { n: '01', title: 'Website Development', desc: 'Premium sites and web apps, from landing pages to interactive 3D experiences.',
    items: ['Business & portfolio websites', 'E-commerce websites', 'Custom web applications', 'Premium UI/UX design', 'Interactive 3D websites', 'Landing pages', 'Website redesign'] },
  { n: '02', title: 'App Development', desc: 'Custom mobile and business applications connected to your data.',
    items: ['Custom mobile applications', 'Business applications', 'Database-connected apps', 'Application UI/UX', 'API integrations', 'Custom software solutions'] },
  { n: '03', title: 'AI Solutions', desc: 'Practical AI that supports customers and streamlines your workflows.',
    items: ['AI-powered applications', 'AI chatbots', 'Intelligent workflows', 'AI integrations', 'Automated customer support', 'Business AI solutions'] },
  { n: '04', title: 'Business Automation', desc: 'Replace repetitive work with reliable automated workflows.',
    items: ['WhatsApp automation', 'Lead generation automation', 'CRM integrations', 'Email automation', 'Appointment automation', 'E-commerce automation', 'Data entry automation', 'Inventory and billing automation', 'Custom business workflows'] },
]
export const WEB_PRICING: Plan[] = [
  { name: 'Normal SPA', min: 6999, max: 8999, features: ['Single-page website', 'Responsive layout', 'Modern design', 'Basic animations', 'Contact section', 'Basic SEO', 'Deployment'] },
  { name: 'Best UI', min: 14999, max: 20999, featured: true, features: ['7–8 pages', 'Premium UI/UX', 'Advanced layouts', 'Interactive sections', 'Smooth animations', 'Contact forms', 'Social media integration', 'Basic 3D elements', 'Six-month support'] },
  { name: 'Business Website', min: 30999, max: 44999, features: ['Multi-page website', 'Premium custom design', 'Backend integration', 'Database integration', 'Admin dashboard', 'API integration', 'Basic AI features', 'Lead management', 'Interactive 3D elements'] },
  { name: 'Enterprise', min: 54999, max: 99999, openEnded: true, features: ['Advanced custom development', 'Custom backend architecture', 'Advanced database', 'Admin dashboard', 'API integrations', 'Advanced 3D experience', 'AI integration', 'Security', 'Performance optimization'] },
]
export const AUTO_PRICING: Plan[] = [
  { name: 'Starter Automation', min: 7999, max: 14999, features: ['Google Sheets automation', 'Form submission automation', 'Email notifications', 'Automated data entry', 'File organization', 'Invoice generation', 'Basic inventory updates', 'Billing automation'] },
  { name: 'Business Automation', min: 19999, max: 150000, openEnded: true, featured: true, features: ['WhatsApp Business API automation', 'CRM integration', 'Lead generation automation', 'Automated customer follow-ups', 'API integrations', 'Multi-step workflows', 'Business process automation'] },
]
export const PROCESS: [string, string, string][] = [
  ['01', 'Discover', "Understand the client's requirements and goals."],
  ['02', 'Strategize', 'Prepare the project structure and technical roadmap.'],
  ['03', 'Design', 'Create the UI/UX and visual experience.'],
  ['04', 'Develop', 'Build the frontend, backend and integrations.'],
  ['05', 'Test', 'Test functionality, performance and responsiveness.'],
  ['06', 'Deploy', 'Launch the project and provide support.'],
]
export const MAINTENANCE = {
  websitePerYear: 3000,
  freeHostingYears: 1,
  automationNote: 'Automation maintenance and ongoing support are available at a customized price based on your system requirements and service scope. Contact us for a quotation.',
}

export type ProjectCategoryId = 'web' | 'automation' | 'ai' | 'management'
export const PROJECT_CATEGORIES: { id: ProjectCategoryId; label: string }[] = [
  { id: 'web', label: 'Websites & Web Applications' },
  { id: 'automation', label: 'Business Automation' },
  { id: 'ai', label: 'AI & Technology Solutions' },
  { id: 'management', label: 'Management Systems' },
]
export interface Project {
  id: string; title: string; category: ProjectCategoryId
  tag: string; description: string; highlights: string[]
  tech?: string[]
  url?: string      // "View Project" shows only when a real URL is set
  github?: string
  image?: string    // real screenshot path (e.g. /projects/zerosadmission.webp); otherwise a typographic visual is shown
}
// To add a project: append an object here. Filters, cards and layout pick it up automatically.
export const PROJECTS: Project[] = [
  { id: 'zerosadmission', title: 'ZEROSADMISSION', category: 'web', tag: 'Education / Counselling Services',
    description: 'A digital platform and website for counselling services, helping students access educational guidance, admission-related information and counselling support.',
    highlights: ['Student counselling services', 'Admission assistance', 'Educational guidance', 'Lead generation and enquiry management'] },
  { id: 'kanha-transport', title: 'Kanha Transport', category: 'automation', tag: 'Business Automation / GST & Billing Automation',
    description: 'A business automation system developed for Kanha Transport to simplify billing operations, invoice generation and GST-related record management.',
    highlights: ['Automated bill generation', 'GST-related calculations and records', 'Invoice management', 'Reduced manual paperwork', 'Improved business workflow'] },
  { id: 'gupta-library', title: 'Gupta Library', category: 'management', tag: 'Library Management System',
    description: 'A library management system designed to simplify daily library operations, fee collection and member management.',
    highlights: ['Student and member management', 'Fee management and tracking', 'Library operations management', 'Slot and membership-related information', 'Organized records and administration'] },
]
export const SERVICE_OPTIONS = ['Website Development', 'App Development', 'AI Solutions', 'WhatsApp Automation', 'Business Automation', 'Custom Software', 'Other']
export const BUDGET_OPTIONS = ['Below ₹10,000', '₹10,000 – ₹15,000', '₹15,000 – ₹30,000', '₹30,000 – ₹50,000', '₹50,000 – ₹1,00,000', 'Above ₹1,00,000', 'Not decided yet']
export const SOCIALS: { label: string; href: string }[] = [{ label: 'Instagram', href: '' }, { label: 'LinkedIn', href: '' }, { label: 'GitHub', href: '' }] // EDIT
