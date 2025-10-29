const challenges = [
    {
        id: 1,
        title: "Backdoor Login",
        description: "A suspicious login page has been discovered. Can you find a way to bypass its security?",
        difficulty: "Easy",
        category: "Web Security",
        points: 100,
        flag: "FLAG{sql_injection_master}"
    },
    {
        id: 2,
        title: "Image Whisper",
        description: "We intercepted an image from Shadow Protocol. There might be hidden data inside.",
        difficulty: "Medium",
        category: "Steganography",
        points: 150,
        flag: "FLAG{found_in_bytes}"
    },
    {
        id: 3,
        title: "Encrypted Orders",
        description: "Our surveillance team managed to intercept a message from their secure channel. It's encoded, but the pattern looks familiar. Can you crack their code?",
        difficulty: "Easy",
        category: "Cryptography",
        points: 100,
        flag: "FLAG{base64_decoding_not_encryption}"
    },
    {
        id: 4,
        title: "Subdomain Secrets",
        description: "We've discovered their main domain. It's heavily secured, but they might have left some breadcrumbs in unexpected places. Time to do some digital archaeology.",
        difficulty: "Medium",
        category: "Reconnaissance",
        points: 150,
        flag: "FLAG{hidden_subdomain_found}"
    },
    {
        id: 5,
        title: "The Glitch Log",
        description: "During a recent breach attempt, we managed to extract a corrupted log file from their VPS. It's a mess, but somewhere in that digital noise might be the key to their next move.",
        difficulty: "Hard",
        category: "Log Analysis",
        points: 200,
        flag: "FLAG{gl1tch3d_l0g_r3c0v3ry}"
    },
    {
        id: 6,
        title: "Secret Directory",
        description: "We've gained access to their web server, but the important files seem to be hidden. Can you find the secret directory?",
        difficulty: "Easy",
        category: "Web Security",
        points: 100,
        flag: "FLAG{hidden_page_discovered}"
    },
    {
        id: 7,
        title: "Source Code Mystery",
        description: "Their website looks normal, but we suspect they're hiding something in plain sight. Time to dig deeper into the source code.",
        difficulty: "Easy",
        category: "Web Security",
        points: 100,
        flag: "FLAG{inspect_element_master}"
    }
];

export default challenges; 