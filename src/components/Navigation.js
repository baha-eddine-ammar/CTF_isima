export const Navigation = () => `
    <nav class="bg-darker-bg border-b border-hacker-purple py-4">
        <div class="container mx-auto px-4">
            <div class="flex justify-between items-center">
                <a href="#" onclick="loadPage('home')" class="text-2xl font-bold text-hacker-green glitch-text">
                    Digital Heist
                </a>
                <div class="flex gap-4">
                    <button onclick="loadPage('challenges')" class="hacker-button">
                        Missions
                    </button>
                    <button onclick="loadPage('leaderboard')" class="hacker-button">
                        Leaderboard
                    </button>
                    <button onclick="loadPage('about')" class="hacker-button">
                        About
                    </button>
                </div>
            </div>
        </div>
    </nav>
`; 