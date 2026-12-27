import postwise from './imgs/projects/postwise.webp'
import wasl from './imgs/projects/wasl.webp'
import murabba from './imgs/projects/murabba.webp'
import ledgerly from './imgs/projects/ledgerly.webp'
import afiya from './imgs/projects/afiya.webp'
import brewBean from './imgs/projects/brew-bean.webp'
import tack from './imgs/projects/tack.webp'
import kilnStore from './imgs/projects/kiln-store.webp'
import tally from './imgs/projects/tally.webp'
import ignite from './imgs/projects/ignite.webp'
import trackerActivity from './imgs/projects/activity-tracker.webp'
import realEstate from './imgs/real-estate.jpg'

const live = (repo) => `https://cablooo.github.io/${repo}/`
const code = (repo) => `https://github.com/cablooo/${repo}`

function projectsData() {
    return [
        // Featured — shown large
        {
            name: 'Postwise',
            description: 'AI content planner: describe a small business in a sentence and get a week of social posts, in English, Arabic or both, laid out on a calendar you can edit, drag and export to CSV or iCal.',
            url: live('ai-content-planner'),
            repo: code('ai-content-planner'),
            stack: ['React', 'Node.js', 'Claude API'],
            cover: postwise,
            featured: true,
        },
        {
            name: 'Wasl Support Bot',
            description: 'Customer-support chatbot that answers from a company’s own help articles (RAG), cites its sources, speaks Arabic and English, and hands off to a human when it isn’t sure.',
            url: live('ai-support-bot'),
            repo: code('ai-support-bot'),
            stack: ['React', 'Node.js', 'RAG', 'LLM'],
            cover: wasl,
            featured: true,
        },
        {
            name: 'Murabba',
            description: 'Saudi property prices by city, district and type, on a synthetic dataset: cleaning messy records, price trends and a pricing model, published as an interactive report with a price estimator.',
            url: live('saudi-realestate-analysis'),
            repo: code('saudi-realestate-analysis'),
            stack: ['Python', 'Pandas', 'scikit-learn', 'React'],
            cover: murabba,
            featured: true,
        },
        {
            name: 'Ledgerly',
            description: 'Upload a PDF invoice and get its fields and line items as a table: extracted with an LLM or a rule-based fallback, checked for VAT and totals, and exported to Excel.',
            url: live('invoice-extractor'),
            repo: code('invoice-extractor'),
            stack: ['Python', 'FastAPI', 'React', 'LLM'],
            cover: ledgerly,
            featured: true,
        },
        {
            name: 'Afiya Clinics',
            description: 'Bilingual Arabic/English (RTL) clinic booking: browse doctors, pick a free time slot, sign in to manage visits, and run the clinic from an admin dashboard.',
            url: live('clinic-booking'),
            repo: code('clinic-booking'),
            stack: ['React', 'Express', 'SQLite', 'Auth'],
            cover: afiya,
            featured: true,
        },
        {
            // No live demo yet: it needs its own Supabase project, so the card links to the code
            name: 'Brew & Bean',
            description: 'Coffee shop website with an admin panel: an Arabic/English menu that updates live, offers, opening hours, printable table QR codes, and owner and staff roles enforced in the database.',
            repo: code('coffee-shop-template'),
            stack: ['Next.js', 'TypeScript', 'Supabase', 'Playwright'],
            cover: brewBean,
            featured: true,
        },

        // More projects — shown in the compact grid
        {
            name: 'Tack',
            description: 'Trello-style kanban board with keyboard-friendly drag and drop, checklists, labels and due dates.',
            url: live('task-board'),
            cover: tack,
        },
        {
            name: 'Kiln Store',
            description: 'Online shop with a persistent cart, three-step checkout with promo codes, and an admin dashboard.',
            url: live('mini-store'),
            cover: kilnStore,
        },
        {
            name: 'Tally',
            description: 'Upload a sales CSV and get KPIs and charts automatically, powered by a Pandas backend.',
            url: live('sales-dashboard'),
            cover: tally,
        },
        {
            name: 'Activity Tracker',
            description: 'A Python tracker logs clicks, keypresses and cursor distance; a React dashboard charts the activity.',
            url: 'https://cablooo.github.io/activity-tracker',
            cover: trackerActivity,
        },
        {
            name: 'Kingdom Realty',
            description: 'Arabic/English property listings demo: search, filter by city and type, sort, and browse on a map.',
            url: live('real-estate'),
            cover: realEstate,
        },
        {
            name: 'Ignite',
            description: 'Game discovery app with upcoming, popular and new releases from a live games API.',
            url: live('ignite'),
            cover: ignite,
        },
    ];
}

// Everything else: links only, so the page stays light
export const otherProjects = [
    { name: 'Hisab', note: 'expense analyzer', url: live('expense-analyzer') },
    { name: 'Kiln Inbox', note: 'AI email triage', url: live('email-automation') },
    { name: 'OMDB Search', note: 'movie search', url: live('omdb') },
    { name: 'Moka Coffee', note: 'landing page', url: live('moka-coffee') },
    { name: 'Zafaran', note: 'restaurant site', url: live('zafaran-restaurant') },
    { name: 'Iron Peak', note: 'gym site', url: live('iron-peak') },
    { name: 'Medical Center', note: 'healthcare site', url: live('medical-center') },
    { name: 'Kitty Kingdom', note: 'pet store', url: live('kitty-kingdom') },
]

// Projects a visitor can open right now (used for the count in the hero)
export const liveCount =
    projectsData().filter((p) => p.url).length + otherProjects.length

export default projectsData
