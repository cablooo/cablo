import ignite from './imgs/ignite.png'
import musicApp from './imgs/musicapp.png'
import kittyKingdom from './imgs/kitty kingdom.png'
import trackerActivity from './imgs/tracker activity.png'
import omdbCover from './imgs/Screenshot (18).png'
import mokaCoffee from './imgs/moka-coffee.jpg'
import realEstate from './imgs/real-estate.jpg'
import zafaran from './imgs/zafaran.jpg'
import ironPeak from './imgs/iron-peak.jpg'
import medicalCenter from './imgs/medical-center.jpg'

function projectsData() {
    return [
        // Featured — shown large
        {
            name: 'Activity Tracker',
            description: 'Personal analytics dashboard: a Python tracker logs mouse clicks, keypresses and cursor distance, and a React front-end charts daily and weekly activity.',
            url: 'https://cablooo.github.io/activity-tracker',
            stack: ['Python', 'React', 'Data Viz'],
            cover: trackerActivity,
            featured: true,
        },
        {
            name: 'Kingdom Realty',
            description: 'Bilingual Arabic/English real estate platform for Saudi Arabia. Browse listings across 25+ cities and filter by property type, city and sale or rent.',
            url: 'https://cablooo.github.io/real-estate/',
            stack: ['React', 'RTL / Bilingual', 'Search & Filters'],
            cover: realEstate,
            featured: true,
        },
        {
            name: 'Ignite',
            description: 'Game discovery app that pulls live data from a games API to show upcoming, popular and new releases, with search and detail views.',
            url: 'https://cablooo.github.io/ignite/',
            stack: ['React', 'Redux', 'REST API'],
            cover: ignite,
            featured: true,
        },
        {
            name: 'OMDB Search',
            description: 'Movie and TV search engine built on the OMDb API, returning titles, posters and details as you search.',
            url: 'https://cablooo.github.io/omdb/',
            stack: ['React', 'OMDb API'],
            cover: omdbCover,
            featured: true,
        },
        {
            name: 'Waves Music Player',
            description: 'Music player with a song library, playback controls, a seekable progress bar and track switching.',
            url: 'https://cablooo.github.io/music-app/',
            stack: ['React', 'Sass'],
            cover: musicApp,
            featured: true,
        },

        // More websites — shown in the compact grid
        {
            name: 'Moka Coffee',
            description: 'Bilingual landing page for a Jeddah specialty coffee shop, with menu, story and visit sections.',
            url: 'https://cablooo.github.io/moka-coffee/',
            stack: [],
            cover: mokaCoffee,
        },
        {
            name: 'Zafaran Restaurant',
            description: 'Elegant Middle Eastern restaurant site with a featured menu and table booking section.',
            url: 'https://cablooo.github.io/zafaran-restaurant/',
            stack: [],
            cover: zafaran,
        },
        {
            name: 'Iron Peak Gym',
            description: 'Bilingual fitness site with services, trainer profiles, gallery and contact.',
            url: 'https://cablooo.github.io/iron-peak/',
            stack: [],
            cover: ironPeak,
        },
        {
            name: 'Medical Center',
            description: 'Healthcare website with department listings and appointment booking.',
            url: 'https://cablooo.github.io/medical-center/',
            stack: [],
            cover: medicalCenter,
        },
        {
            name: 'Kitty Kingdom',
            description: 'Pet store landing page for cat food, accessories and toys.',
            url: 'https://cablooo.github.io/kitty-kingdom/',
            stack: [],
            cover: kittyKingdom,
        },
    ];
}

export default projectsData
