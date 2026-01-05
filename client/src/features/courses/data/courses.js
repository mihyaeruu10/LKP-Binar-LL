export const coursesData = [
    {
        id: 'linux-1',
        category: 'Linux',
        title: 'Linux Fundamentals',
        description: 'Pelajari dasar sistem operasi Linux, struktur file, dan perintah dasar.',
        totalModules: 3,
        progress: 40,
        image: 'terminal',
        modules: [
            {
                id: 'mod-1',
                title: 'Pengenalan Linux',
                description: 'Apa itu Linux, Sejarah, dan Distro populer.',
                videoUrl: 'https://www.youtube.com/embed/s3ii48qYbxA', // Mock URL
                content: `
            <h3>Apa itu Linux?</h3>
            <p>Linux adalah sistem operasi open-source yang berbasis Unix. Linux sangat populer di kalangan server, developer, dan sistem embedded.</p>
            <h3>Kenapa Belajar Linux?</h3>
            <ul>
              <li>Gratis dan Open Source</li>
              <li>Stabil dan Aman</li>
              <li>Banyak digunakan di industri IT</li>
            </ul>
          `
            },
            {
                id: 'mod-2',
                title: 'Struktur File System',
                description: 'Memahami hierarki file system di Linux (/, /home, /etc, dll).',
                videoUrl: 'https://www.youtube.com/embed/HbgzrKJvDRw',
                content: `
            <h3>Hierarki File System</h3>
            <p>Linux menggunakan struktur pohon terbalik.</p>
            <ul>
              <li><strong>/</strong> : Root directory</li>
              <li><strong>/home</strong> : User directories</li>
              <li><strong>/etc</strong> : Configuration files</li>
              <li><strong>/var</strong> : Variable files (logs, web, dll)</li>
            </ul>
          `
            },
            {
                id: 'mod-3',
                title: 'Perintah Dasar (CLI)',
                description: 'Navigasi terminal dengan ls, cd, mkdir, dan lainnya.',
                videoUrl: 'https://www.youtube.com/embed/gd7Bxinn8ew',
                content: `
            <h3>Basic Commands</h3>
            <p>Berikut adalah perintah yang sering digunakan:</p>
            <pre>ls - List directory content\ncd - Change directory\nmkdir - Make directory\nrm - Remove file</pre>
          `
            }
        ],
        quiz: {
            title: 'Quiz Linux Fundamentals',
            questions: [
                {
                    id: 1,
                    question: 'Apa perintah untuk melihat isi direktori saat ini?',
                    options: ['cd', 'ls', 'mkdir', 'pwd'],
                    correctAnswer: 1 // index of 'ls'
                },
                {
                    id: 2,
                    question: 'Direktori mana yang menyimpan konfigurasi sistem?',
                    options: ['/home', '/bin', '/etc', '/tmp'],
                    correctAnswer: 2
                },
                {
                    id: 3,
                    question: 'Linux berbasis pada sistem operasi apa?',
                    options: ['Windows', 'Unix', 'MacOS', 'Android'],
                    correctAnswer: 1
                }
            ]
        }
    },
    // ... (Keep other courses brief for brevity, populate as needed)
    {
        id: 'net-1',
        category: 'Networking',
        title: 'Network Basics (CCNA Prep)',
        description: 'Konsep dasar jaringan: OSI Layer, IP Addressing, dan Subnetting.',
        totalModules: 12,
        progress: 10,
        image: 'network',
        modules: [],
        quiz: null
    },
    {
        id: 'linux-2',
        category: 'Linux',
        title: 'Shell & Bash Scripting',
        description: 'Otomatisasi tugas dengan Bash Scripting untuk pemula hingga mahir.',
        totalModules: 8,
        progress: 0,
        image: 'code',
        modules: [],
        quiz: null
    },
    {
        id: 'net-2',
        category: 'Networking',
        title: 'MikroTik Configuration',
        description: 'Panduan konfigurasi router MikroTik untuk kebutuhan kantor dan rumah.',
        totalModules: 6,
        progress: 0,
        image: 'wifi',
        modules: [],
        quiz: null
    },
    {
        id: 'prog-1',
        category: 'Programming',
        title: 'Python for Beginners',
        description: 'Mulai perjalanan codingmu dengan bahasa Python yang ramah pemula.',
        totalModules: 15,
        progress: 25,
        image: 'code',
        modules: [],
        quiz: null
    },
    {
        id: 'prog-2',
        category: 'Programming',
        title: 'Web Development (MERN)',
        description: 'Fullstack Javascript dengan MongoDB, Express, React, dan Node.js.',
        totalModules: 20,
        progress: 0,
        image: 'globe',
        modules: [],
        quiz: null
    },
    {
        id: 'sec-1',
        category: 'Cyber Security',
        title: 'Ethical Hacking Basics',
        description: 'Pengenalan keamanan siber dan teknik penetration testing dasar.',
        totalModules: 10,
        progress: 0,
        image: 'shield',
        modules: [],
        quiz: null
    },
    {
        id: 'basic-1',
        category: 'Computer Basics',
        title: 'Computer Hardware 101',
        description: 'Mengenal komponen hardware komputer dan cara merakit PC.',
        totalModules: 4,
        progress: 100,
        image: 'cpu',
        modules: [],
        quiz: null
    }
];

export const categories = [
    'Linux',
    'Networking',
    'Programming',
    'Cyber Security',
    'Computer Basics'
];
