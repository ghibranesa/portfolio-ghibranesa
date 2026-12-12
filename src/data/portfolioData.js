// ─── Portfolio Data (single source of truth for site content) ────
//
// This is the LIVE data the site renders and the AI assistant reads. It is
// imported by `src/services/aiContext.js` and `src/components/ChatWidget.jsx`.
//
// CUSTOMIZING: edit the values below with your own details. For a clean,
// fully-commented starter template (with guidance on every field), see
// `src/data/examplePortfolioData.js`. See also `docs/customization.md`.
//
// FIELDS TO EDIT:
//   profile.name / role / bio / location / email / socials  → your identity
//   experience[]   → your work / organization / education history
//   techStack[]    → your skills, grouped by `category`
//   projects[]     → short project summaries (keep `slug` in sync with
//                    projectMeta.js + projectDetailsData.js)
//   achievements[] → awards / hackathons (optional)
//   capabilities[] → high-level specializations
import { EXPERIENCES } from './siteContent';

export const PORTFOLIO_DATA = {
    profile: {
        name: "Ghibran",
        role: "Network Engineer",
        bio: "Network Engineer experienced in enterprise multi-vendor networking — LAN operations, switching and routing, FortiGate NGFW, and SD-WAN. Certified in Fortinet, Cisco, Oracle, and AWS, with a solid engineering foundation across FTTx, embedded systems, IoT, and digital signal processing.",
        location: "Jakarta, Indonesia",
        email: "ghibranesa71576@gmail.com",
        socials: {
            linkedin: "ghibranesa",
            instagram: "ghibraines"
        }
    },
    experience: EXPERIENCES,
    techStack: [
        // Networking Infrastructure & Monitoring
        { name: "Cisco", category: "Networking Infrastructure & Monitoring" },
        { name: "MikroTik", category: "Networking Infrastructure & Monitoring" },
        { name: "Huawei", category: "Networking Infrastructure & Monitoring" },
        { name: "Fortinet", category: "Networking Infrastructure & Monitoring" },
        { name: "Grafana", category: "Networking Infrastructure & Monitoring" },
        { name: "Zabbix", category: "Networking Infrastructure & Monitoring" },
        { name: "Wireshark", category: "Networking Infrastructure & Monitoring" },
        { name: "OpenVPN", category: "Networking Infrastructure & Monitoring" },
        { name: "WireGuard", category: "Networking Infrastructure & Monitoring" },
        // Embedded Systems & IoT
        { name: "ESP32", category: "Embedded Systems & IoT" },
        { name: "Arduino", category: "Embedded Systems & IoT" },
        { name: "C", category: "Embedded Systems & IoT" },
        { name: "C++", category: "Embedded Systems & IoT" },
        { name: "MQTT", category: "Embedded Systems & IoT" },
        { name: "Node-RED", category: "Embedded Systems & IoT" },
        { name: "Postman", category: "Embedded Systems & IoT" },
        // Web Development
        { name: "Node.js", category: "Web Development" },
        { name: "React", category: "Web Development" },
        { name: "JavaScript", category: "Web Development" },
        { name: "PHP", category: "Web Development" },
        { name: "HTML5", category: "Web Development" },
        { name: "CSS3", category: "Web Development" },
        { name: "Tailwind CSS", category: "Web Development" },
        { name: "MySQL", category: "Web Development" },
        { name: "XAMPP", category: "Web Development" },
        { name: "Laragon", category: "Web Development" },
        { name: "Vite", category: "Web Development" },
        { name: "Vercel", category: "Web Development" },
        // Engineering Software
        { name: "Python", category: "Engineering Software" },
        { name: "Linux", category: "Engineering Software" },
        { name: "Git", category: "Engineering Software" },
        { name: "GitHub", category: "Engineering Software" },
        { name: "AutoCAD", category: "Engineering Software" },
        { name: "SketchUp", category: "Engineering Software" },
        { name: "EasyEDA", category: "Engineering Software" },
        { name: "Proteus", category: "Engineering Software" },
        { name: "GNU Octave", category: "Engineering Software" },
        { name: "CST Studio", category: "Engineering Software" },
    ],
    projects: [
        {
            slug: "iot-smart-camera",
            title: "IoT-Based Smart Camera Cabinet",
            category: "Internet of Things (IoT) & Embedded Systems",
            description: "Intelligent camera cabinet with automated hysteresis climate control, real-time web dashboard, and UVC sterilization."
        },
        {
            slug: "water-management",
            title: "Water Resource Monitoring & Billing Management System",
            category: "Web Application / Smart Water Management System",
            description: "Web-based water management system digitalizing meter recording, billing, and real-time distribution monitoring."
        },
        {
            slug: "radar-detection",
            title: "Radar Target Detection via Matched Filtering",
            category: "Digital Signal Processing (DSP) / Radar Systems",
            description: "Complete radar signal processing simulation using LFM chirp, matched filtering, peak detection, and range estimation for multi-target detection in AWGN environments."
        },
        {
            slug: "ofdm-wireless-simulator",
            title: "OFDM Wireless Communication Simulator",
            category: "Wireless Communications / Digital Signal Processing",
            description: "OFDM communication system simulation implementing QAM modulation, AWGN and Rayleigh channels, BER analysis, and constellation visualization using GNU Octave."
        },
        {
            slug: "ecg-arrhythmia-detection",
            title: "ECG Heart Rate Detection & Arrhythmia Analysis System",
            category: "Biomedical Signal Processing / Digital Signal Processing (DSP)",
            description: "Modular ECG signal processing system in GNU Octave analyzing MIT-BIH Arrhythmia Database recordings with R-peak detection, heart rate estimation, and arrhythmia classification."
        },
        {
            slug: "single-microstrip-antenna",
            title: "Single Microstrip Antenna Design 902–928 MHz ISM Band",
            category: "RF Engineering / Antenna Design",
            description: "Microstrip antenna designed and simulated with CST Studio Suite for sub-GHz wireless communication."
        },
        {
            slug: "array-antenna-2x2",
            title: "2×2 Microstrip Array Antenna Design 902–928 MHz ISM Band",
            category: "RF Engineering / Antenna Array Design",
            description: "2×2 microstrip array antenna designed and simulated for improved gain and directional radiation."
        },
        {
            slug: "array-antenna-4x1",
            title: "4×1 Microstrip Array Antenna Design 902–928 MHz ISM Band",
            category: "RF Engineering / Antenna Array Design",
            description: "4×1 microstrip array antenna focused on improving gain and radiation directivity for sub-GHz systems."
        }
    ],
    achievements: [
        {
            title: "Silver Medal & Bronze Medal - Pekan Essay Nasional (PENA) 2",
            rank: "National",
            category: "Essay",
            organizer: "Universitas Dhyana Pura",
            year: "2026",
            description: "Awarded Silver Medal 1 and Bronze Medal 1 in a national essay competition organized by Universitas Dhyana Pura."
        },
        {
            title: "1st Place - Sultan Agung Literacy Fest Essay Competition 2025",
            rank: "National",
            category: "Essay",
            organizer: "Badan Eksekutif Mahasiswa Universitas Sultan Agung",
            year: "2025",
            description: "Achieved 1st Place in a national literacy essay competition organized by the Student Executive Board of Universitas Sultan Agung."
        },
        {
            title: "Best Paper - National Essay Competition 2025",
            rank: "National",
            category: "Essay",
            organizer: "Universitas Negeri Semarang Scholarship Community",
            year: "2025",
            description: "Received the Best Paper award in a national essay competition organized by the Universitas Negeri Semarang Scholarship Community."
        },
        {
            title: "2nd Runner-Up - February Fair Essay Competition 2025",
            rank: "National",
            category: "Essay",
            organizer: "Forum Komunikasi Mahasiswa Politeknik Indonesia - Polines",
            year: "2025",
            description: "Awarded 2nd Runner-Up in a national essay competition organized by the Forum Komunikasi Mahasiswa Politeknik Indonesia."
        },
        {
            title: "2nd Place - LKS Kab. Tegal, Information Network Cabling 2022",
            rank: "Regional",
            category: "Technology",
            organizer: "MKKS SMK Kabupaten Tegal",
            year: "2022",
            description: "Achieved 2nd Place in the Student Competency Competition of Tegal Regency in the Information Network Cabling category."
        }
    ],
    capabilities: [
        { title: "Enterprise Routing & Switching", desc: "Hands-on experience with multi-vendor switches and routers, VLAN configuration, subnetting, high availability, and network operations." },
        { title: "Next-Gen Firewalls & Security", desc: "Proficient in Fortinet FortiGate administration, firewall security policies, NAT/SNAT, threat prevention, and secure remote access." },
        { title: "SD-WAN & Secure Connectivity", desc: "Configuring SD-WAN policies, multi-WAN failover, high-availability IPsec VPN tunnels, and BGP dynamic routing for resilient site-to-site connectivity." },
        { title: "RF & Wireless Networks", desc: "Understanding RF fundamentals, microstrip antenna design, cellular network concepts, signal propagation, and wireless communication standards." },
        { title: "Fiber Optics & FTTx Infrastructure", desc: "Practical experience in FTTx deployment, fusion splicing, OLT/ODC/ODP maintenance, OTDR testing, and fiber link troubleshooting." },
        { title: "Embedded Systems & C/C++", desc: "Firmware development for microcontrollers using ESP32/Arduino, handling sensors, actuators, and hardware control logic." },
        { title: "IoT & System Integration", desc: "Building end-to-end connected systems, integrating sensors, HTTP communication, web monitoring platforms, and hardware-software components." },
    ],
    education: [
        {
            institution: "Politeknik Negeri Semarang (Polines)",
            program: "D3 Teknik Telekomunikasi",
            period: "2023 - 2026",
            status: "Graduated, class of 2026",
            gpa: "3.67",
            finalProject: "IoT Smart Camera Cabinet (project slug: iot-smart-camera)",
            reasonForChoosing: "Ghibran chose Telecommunications Engineering as a continuation of the networking field he pursued at vocational school (Computer and Network Engineering). The program also gave him a broader foundation spanning fiber optics, RF, enterprise networking, and IoT."
        },
        {
            institution: "SMKN 1 Slawi",
            program: "Teknik Komputer dan Jaringan (Computer and Network Engineering)",
            period: "Graduated 2023"
        },
    ],
    languageTests: [
        { name: "TOEIC", year: "2026", total: "660", sections: "Listening 400, Reading 260" },
        { name: "TOEFL", year: "2023", total: "553", sections: "L 52, R 51, W 63 (as shown on the portfolio)" },
    ],
    goals: [
        "Plans to take the CCNA and MTCNA certifications."
    ],
    contacts: {
        email: "ghibranesa71576@gmail.com",
        linkedin: "https://www.linkedin.com/in/ghibranesa",
        instagram: "https://instagram.com/ghibraines",
    },
};
