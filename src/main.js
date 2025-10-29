import { challenges } from './data/challenges.js';
import { Navigation } from './components/Navigation.js';

// Initialize game state
let gameState = {
    username: localStorage.getItem('username') || '',
    score: parseInt(localStorage.getItem('score')) || 0,
    completedChallenges: JSON.parse(localStorage.getItem('completedChallenges')) || []
};

// DOM Elements
const app = document.getElementById('app');

// Utility Functions
const saveGameState = () => {
    localStorage.setItem('username', gameState.username);
    localStorage.setItem('score', gameState.score);
    localStorage.setItem('completedChallenges', JSON.stringify(gameState.completedChallenges));
};

const checkFlag = (challengeId, submittedFlag) => {
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge) return false;
    
    if (submittedFlag === challenge.flag) {
        if (!gameState.completedChallenges.includes(challengeId)) {
            gameState.completedChallenges.push(challengeId);
            gameState.score += challenge.points;
            saveGameState();
        }
        return true;
    }
    return false;
};

// Page Components
const HomePage = () => `
    <div class="min-h-screen flex flex-col">
        ${Navigation()}
        <div class="flex-grow flex flex-col items-center justify-center text-center px-4">
            <div class="matrix-bg"></div>
            <h1 class="text-6xl font-bold mb-4 glitch-text">Digital Heist</h1>
            <h2 class="text-3xl mb-8 text-hacker-purple">The Hacker's Trail</h2>
            <p class="text-xl mb-12 max-w-2xl">
                Shadow Protocol has breached our systems. We need your help, Agent.
                Track their digital breadcrumbs and stop their attack before it's too late.
            </p>
            <button onclick="loadPage('challenges')" class="hacker-button">
                🕵️ Begin Investigation
            </button>
        </div>
    </div>
`;

const ChallengesPage = () => {
    const challengesHtml = challenges.map(challenge => `
        <div class="hacker-card mb-6">
            <div class="flex justify-between items-start mb-4">
                <h3 class="text-2xl font-bold text-hacker-green">${challenge.title}</h3>
                <span class="px-3 py-1 rounded-full text-sm 
                    ${challenge.difficulty === 'Easy' ? 'bg-green-900' : 
                      challenge.difficulty === 'Medium' ? 'bg-yellow-900' : 'bg-red-900'}">
                    ${challenge.difficulty}
                </span>
            </div>
            <p class="mb-4">${challenge.description}</p>
            <div class="flex justify-between items-center">
                <span class="text-hacker-purple">${challenge.category}</span>
                <button onclick="loadChallenge(${challenge.id})" class="hacker-button">
                    Start Mission
                </button>
            </div>
        </div>
    `).join('');

    return `
        <div class="min-h-screen flex flex-col">
            ${Navigation()}
            <div class="flex-grow container mx-auto px-4 py-8">
                <h2 class="text-4xl font-bold mb-8 glitch-text">Active Missions</h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    ${challengesHtml}
                </div>
            </div>
        </div>
    `;
};

const ChallengePage = (challengeId) => {
    const challenge = challenges.find(c => c.id === challengeId);
    if (!challenge) return '<p>Challenge not found</p>';

    // Get the challenge URL based on the challenge ID
    const getChallengeUrl = (id) => {
        return `/challenges/mission${id}/index.html`;
    };

    return `
        <div class="min-h-screen flex flex-col">
            ${Navigation()}
            <div class="flex-grow container mx-auto px-4 py-8">
                <button onclick="loadPage('challenges')" class="mb-6 hacker-button">
                    ← Back to Missions
                </button>
                <div class="hacker-card">
                    <h2 class="text-3xl font-bold mb-4 glitch-text">${challenge.title}</h2>
                    <div class="mb-6">
                        <h3 class="text-xl font-bold mb-2 text-hacker-purple">Mission Brief</h3>
                        <p class="mb-4">${challenge.story}</p>
                    </div>
                    <div class="mb-6">
                        <a href="${getChallengeUrl(challenge.id)}" target="_blank" class="hacker-button inline-block">
                            Launch Challenge Environment
                        </a>
                    </div>
                    <div class="mb-6">
                        <h3 class="text-xl font-bold mb-2 text-hacker-purple">Submit Flag</h3>
                        <div class="flex gap-4">
                            <input type="text" id="flagInput" 
                                class="flex-1 bg-darker-bg border border-hacker-green px-4 py-2 
                                       text-hacker-green focus:outline-none focus:border-hacker-blue"
                                placeholder="Enter flag...">
                            <button onclick="submitFlag(${challenge.id})" class="hacker-button">
                                Submit
                            </button>
                        </div>
                    </div>
                    <div class="mb-4">
                        <button onclick="toggleHint(${challenge.id})" class="hacker-button">
                            Show Hint
                        </button>
                        <div id="hint-${challenge.id}" class="hidden mt-4 p-4 bg-darker-bg border border-hacker-purple">
                            ${challenge.hint}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
};

const LeaderboardPage = () => {
    const leaderboard = JSON.parse(localStorage.getItem('leaderboard') || '[]');
    const sortedLeaderboard = [...leaderboard].sort((a, b) => b.score - a.score);

    return `
        <div class="min-h-screen flex flex-col">
            ${Navigation()}
            <div class="flex-grow container mx-auto px-4 py-8">
                <h2 class="text-4xl font-bold mb-8 glitch-text">Leaderboard</h2>
                <div class="overflow-x-auto">
                    <table class="w-full">
                        <thead>
                            <tr class="border-b border-hacker-purple">
                                <th class="text-left py-4">Rank</th>
                                <th class="text-left py-4">Agent</th>
                                <th class="text-left py-4">Score</th>
                                <th class="text-left py-4">Missions Completed</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${sortedLeaderboard.map((entry, index) => `
                                <tr class="border-b border-hacker-purple">
                                    <td class="py-4">#${index + 1}</td>
                                    <td class="py-4">${entry.username}</td>
                                    <td class="py-4">${entry.score}</td>
                                    <td class="py-4">${entry.completedChallenges.length}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;
};

const AboutPage = () => `
    <div class="min-h-screen flex flex-col">
        ${Navigation()}
        <div class="flex-grow container mx-auto px-4 py-8">
            <h2 class="text-4xl font-bold mb-8 glitch-text">About</h2>
            <div class="hacker-card mb-6">
                <h3 class="text-2xl font-bold mb-4 text-hacker-purple">What is a CTF?</h3>
                <p class="mb-4">
                    Capture The Flag (CTF) is a cybersecurity competition where participants solve challenges
                    to find hidden flags. These challenges simulate real-world security scenarios and help
                    develop practical cybersecurity skills.
                </p>
            </div>
            <div class="hacker-card mb-6">
                <h3 class="text-2xl font-bold mb-4 text-hacker-purple">How to Play</h3>
                <p class="mb-4">
                    1. Start with any challenge that interests you<br>
                    2. Read the scenario and try to find the hidden flag<br>
                    3. Submit the flag in the format: FLAG{example_flag}<br>
                    4. Earn points and climb the leaderboard
                </p>
            </div>
            <div class="hacker-card">
                <h3 class="text-2xl font-bold mb-4 text-hacker-purple">Disclaimer</h3>
                <p>
                    This is a simulated environment for educational purposes only.
                    All challenges are designed to teach cybersecurity concepts in a safe, legal manner.
                </p>
            </div>
        </div>
    </div>
`;

// Navigation Functions
window.loadPage = (page) => {
    switch (page) {
        case 'home':
            app.innerHTML = HomePage();
            break;
        case 'challenges':
            app.innerHTML = ChallengesPage();
            break;
        case 'leaderboard':
            app.innerHTML = LeaderboardPage();
            break;
        case 'about':
            app.innerHTML = AboutPage();
            break;
        default:
            app.innerHTML = HomePage();
    }
};

window.loadChallenge = (challengeId) => {
    app.innerHTML = ChallengePage(challengeId);
};

window.submitFlag = (challengeId) => {
    const flagInput = document.getElementById('flagInput');
    const submittedFlag = flagInput.value.trim();
    
    if (checkFlag(challengeId, submittedFlag)) {
        alert('Access Granted! Flag accepted.');
        loadPage('challenges');
    } else {
        alert('Access Denied! Invalid flag.');
    }
};

window.toggleHint = (challengeId) => {
    const hintElement = document.getElementById(`hint-${challengeId}`);
    hintElement.classList.toggle('hidden');
};

// Initialize the app
document.addEventListener('DOMContentLoaded', () => {
    loadPage('home');
}); 