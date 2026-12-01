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
            description: 'An activity tracker app to monitor daily mouse and keyboard usage',
            url: 'https://cablooo.github.io/activity-tracker',
            stack: ['React', 'Python'],
            cover: trackerActivity,
            featured: true,
        },
        {
            name: 'Ignite',
            description: 'An amazing website for searching up games',
            url: 'https://cablooo.github.io/ignite/',
            stack: ['React'],
            cover: ignite,
            featured: true,
        },
        {
            name: 'Music App',
            description: 'Small website for cool songs',
            url: 'https://cablooo.github.io/music-app/',
            stack: ['React', 'Sass'],
            cover: musicApp,
            featured: true,
        },
        {
            name: 'OMDB Search',
            description: 'Search engine for TV shows, movies, and cartoons using OMDB API',
            url: 'https://cablooo.github.io/omdb/',
            stack: ['React', 'OMDB API'],
            cover: omdbCover,
            featured: true,
        },
        {
            name: 'Kitty Kingdom',
            description: 'Random websites for cats',
            url: 'https://cablooo.github.io/kitty-kingdom/',
            stack: ['React'],
            cover: kittyKingdom,
            featured: true,
        },

        // More websites — shown in the compact grid
        {
            name: 'Moka Coffee',
            description: 'A modern specialty coffee shop landing page',
            url: 'https://cablooo.github.io/moka-coffee/',
            stack: [],
            cover: mokaCoffee,
        },
        {
            name: 'Kingdom Realty',
            description: 'A real estate listings platform for Saudi Arabia',
            url: 'https://cablooo.github.io/real-estate/',
            stack: [],
            cover: realEstate,
        },
        {
            name: 'Zafaran Restaurant',
            description: 'An elegant Arabic restaurant website',
            url: 'https://cablooo.github.io/zafaran-restaurant/',
            stack: [],
            cover: zafaran,
        },
        {
            name: 'Iron Peak Gym',
            description: 'A bold gym & fitness training website',
            url: 'https://cablooo.github.io/iron-peak/',
            stack: [],
            cover: ironPeak,
        },
        {
            name: 'Medical Center',
            description: 'A professional healthcare & medical website',
            url: 'https://cablooo.github.io/medical-center/',
            stack: [],
            cover: medicalCenter,
        },
    ];
}

export default projectsData
