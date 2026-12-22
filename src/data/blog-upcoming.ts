// Upcoming posts shown on /blog/ as preview cards marked "Coming soon" (no link).
// Remove an item when its post is published. Images: src/assets/blog-upcoming/
import type { ImageMetadata } from 'astro';
import choose from '../assets/blog-upcoming/choose-fit-out-company.jpg';
import fbReady from '../assets/blog-upcoming/fb-ready-unit-checklist.jpg';
import kitchen from '../assets/blog-upcoming/commercial-kitchen-food-safety.jpg';
import office from '../assets/blog-upcoming/office-fit-out-dubai.jpg';
import cost from '../assets/blog-upcoming/restaurant-fit-out-cost.jpg';
import route from '../assets/blog-upcoming/design-build-vs-designer-contractor.jpg';

export const upcoming: { topic: string; title: string; text: string; image: ImageMetadata }[] = [
  { topic: 'Choosing a contractor', title: 'How to choose a fit-out company in Dubai: 10 questions to ask', text: 'Licences, approvals experience, programme, payment terms and references — how to compare contractors beyond the price.', image: choose },
  { topic: 'Before you sign', title: 'Is this unit F&B-ready? A checklist before you sign the lease', text: 'Drainage, grease trap, gas, power, exhaust routes and landlord provisions — what to check on site before you commit.', image: fbReady },
  { topic: 'Kitchen & MEP', title: 'Designing a commercial kitchen that passes Food Safety', text: 'Layout zones, finishes, hand-wash points, hood and fire suppression — getting the kitchen right at the design stage.', image: kitchen },
  { topic: 'Offices', title: 'Office fit-out in Dubai: approvals, timeline and what to plan', text: 'From landlord NOC to completion certificate — how an office fit-out runs in Dubai\u2019s business districts and free zones.', image: office },
  { topic: 'Budget', title: 'What drives the cost of a restaurant fit-out in Dubai', text: 'Landlord, unit condition, kitchen, MEP and finishes — the factors that move a budget, and where it pays to invest.', image: cost },
  { topic: 'Delivery', title: 'Design & build or designer + contractor: which suits your project?', text: 'One team or two — how each route affects time, approvals, responsibility and the final result.', image: route },
];
