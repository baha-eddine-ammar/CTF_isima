export const challenges = [
    {
        id: 1,
        title: "Backdoor Login",
        category: "Web",
        difficulty: "Easy",
        description: "Shadow Protocol reactivated an old staging server. A login page is live, but insiders say it wasn't secure. Can you find a way in?",
        story: "Our intel suggests Shadow Protocol left a vulnerable login page active on their staging server. This could be our way in. The page appears to be using basic authentication - perfect for testing our skills.",
        flag: "FLAG{sql_injection_master}",
        hint: "Try classic SQL injection like ' OR '1'='1",
        points: 100,
        solved: false
    },
    {
        id: 2,
        title: "Image Whisper",
        category: "Forensics",
        difficulty: "Medium",
        description: "A meme posted by the group may contain something hidden in its metadata. Can you extract it?",
        story: "Our analysts noticed an unusual image posted by Shadow Protocol in their underground forums. There's something off about it - like it's hiding more than meets the eye.",
        flag: "FLAG{found_in_bytes}",
        hint: "Check EXIF data or inspect the file using 'strings' or 'exiftool'",
        points: 200,
        solved: false
    },
    {
        id: 3,
        title: "Encrypted Orders",
        category: "Crypto",
        difficulty: "Easy",
        description: "We intercepted this message from their Telegram chat: 'Uryyb, lbh sbhaq gur synt!'",
        story: "Our surveillance team managed to intercept a message from their secure channel. It's encoded, but the pattern looks familiar. Can you crack their code?",
        flag: "FLAG{you_got_it}",
        hint: "It's a simple ROT13 cipher",
        points: 150,
        solved: false
    },
    {
        id: 4,
        title: "Subdomain Secrets",
        category: "OSINT",
        difficulty: "Medium",
        description: "ShadowProtocol.net may be hosting secret subdomains. Check hidden paths or source code.",
        story: "We've discovered their main domain. It's heavily secured, but they might have left some breadcrumbs in unexpected places. Time to do some digital archaeology.",
        flag: "FLAG{you_found_the_hidden_path}",
        hint: "Inspect page source or look into robots.txt",
        points: 250,
        solved: false
    },
    {
        id: 5,
        title: "The Glitch Log",
        category: "Misc",
        difficulty: "Hard",
        description: "A corrupted log was dumped from their VPS. It may contain memory fragments with credentials.",
        story: "During a recent breach attempt, we managed to extract a corrupted log file from their VPS. It's a mess, but somewhere in that digital noise might be the key to their next move.",
        flag: "FLAG{not_all_memory_is_lost}",
        hint: "Use a hex editor or strings tool to scan the log",
        points: 300,
        solved: false
    },
    {
        id: 6,
        title: "Password Cracker",
        category: "Crypto",
        difficulty: "Medium",
        description: "We found a hash in their database. Can you crack it to reveal the password?",
        story: "Our database dump revealed a suspicious hash. It's likely a password used by one of their operatives. Cracking it could give us access to their systems.",
        flag: "FLAG{hash_cracker_expert}",
        hint: "The hash is MD5, try common password patterns",
        points: 200,
        solved: false
    },
    {
        id: 7,
        title: "Steganography Lab",
        category: "Forensics",
        difficulty: "Medium",
        description: "A suspicious image was found in their server. It might contain hidden data using steganography.",
        story: "Our forensics team discovered an image that seems too perfect to be just a regular file. It might be hiding something using advanced steganography techniques.",
        flag: "FLAG{stego_master_2024}",
        hint: "Try LSB (Least Significant Bit) analysis",
        points: 250,
        solved: false
    }
]; 