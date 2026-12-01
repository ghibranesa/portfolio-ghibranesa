import { useMemo, useState } from 'react';
import { Gsap, GsapPresence } from '../utils/gsapAnimate';
import { Plus, Calendar, Building2, Award, ExternalLink, BadgeCheck } from 'lucide-react';

// HOW TO ADD/CHANGE CREDENTIAL LOGOS:
// 1. Put your logo image into: public/images/skills/<filename>.webp
// 2. Add a `logo` field to the certification entry below.
// Example: logo: "/images/skills/cisco-logo.webp"

const certifications = [
  {
    name: 'Fortinet NSE 1, 2, & 3',
    logo: '/images/skills/fortinet.png',
    issuer: 'Fortinet',
    program: 'Fortinet Training Institute',
    period: '2026',
    credentialId: '5614961247GE 0224179619GE 5110630435GE',
    impact: 'Progressive Fortinet certification track covering cybersecurity fundamentals, Next-Generation Firewall architectures, SD-WAN, the Fortinet Security Fabric ecosystem, and hands-on FortiGate administration for real-world enterprise network defense.',
    tags: ['Fortinet', 'FortiGate', 'NGFW', 'SD-WAN', 'Security Fabric', 'Firewall Policy', 'VPN', 'IPS', 'Web Filtering', 'SSL Inspection', 'Cybersecurity', 'Cloud Security'],
    description: [
      'Identified core cybersecurity threats, attack vectors, and cloud computing models (IaaS, PaaS, SaaS), and evaluated social engineering and data protection practices to strengthen organizational security posture.',
      'Analyzed Next-Generation Firewall (NGFW) architectures, deep packet inspection, SD-WAN fundamentals, and the Fortinet Security Fabric ecosystem for centralized visibility and integrated network defense across distributed environments.',
      'Managed FortiGate operational workflows, firewall policies, NAT rules, and secure VPN connections, and configured Security Profiles including Antivirus, Web Filtering, IPS, and SSL inspection for proactive threat management.',
    ],
    documentUrl: 'https://drive.google.com/file/d/1FFuo49i89lD2GXNPs2gB-GAIHK5FF3v3/view?usp=drive_link',
    documentLabel: 'View Certificate',
  },
  {
    name: 'Ruijie RCNA RS & WLAN',
    logo: '/images/skills/ruijie.png',
    issuer: 'Ruijie Networks',
    program: 'Ruijie Academy',
    period: '2026',
    credentialId: '202610191208591598 202610191322581440',
    impact: 'Comprehensive network certification track covering enterprise routing and switching foundations, WLAN deployment, network virtualization, and cloud-managed infrastructure using Ruijie Networks solution ecosystem.',
    tags: ['Ruijie Networks', 'RCNA', 'Routing & Switching', 'WLAN', 'OSPF', 'VLAN', 'STP', 'Ruijie Cloud', 'Enterprise Wi-Fi', 'Network Infrastructure'],
    description: [
      'Mastered Layer 2 and Layer 3 networking fundamentals, including VLAN segmentation, Spanning Tree Protocol (STP/RSTP), Link Aggregation (LACP), inter-VLAN routing, and OSPF dynamic routing for efficient traffic management.',
      'Designed and deployed Enterprise WLAN architectures, configuring Access Points, Wireless LAN Controllers (WLC), RF channel optimization, seamless roaming, and WPA2/WPA3 Enterprise authentication.',
      'Managed end-to-end device provisioning, network monitoring, and centralized troubleshooting using Ruijie Command Line Interface (CLI) and Ruijie Cloud management platform.',
    ],
    documentUrl: 'https://drive.google.com/file/d/1r4eLdG4FXTj8UPhIevP6b6W3MZyjPKVW/view?usp=drive_link',
    documentLabel: 'View Certificate',
  },
  {
    name: 'Cisco CCNA NetAcad ITN, SRWE & ENSA',
    logo: '/images/skills/cisco.png',
    issuer: 'Cisco',
    program: 'Cisco Networking Academy',
    period: '2024 - 2026',
    credentialId: null,
    impact: 'Complete three-part Cisco Networking Academy curriculum covering networking fundamentals, advanced switching and routing, and enterprise networking with security and automation — validating end-to-end skills from IP addressing and VLANs to dynamic routing, WAN technologies, QoS, network security, and network virtualization.',
    tags: [
      'Cisco', 'CCNA', 'Routing', 'Switching', 'VLANs', 'OSPF', 'EIGRP',
      'BGP', 'NAT', 'WAN', 'QoS', 'ACL', 'Network Security', 'VPN',
      'Network Automation', 'Virtualization', 'IPv4', 'IPv6', 'Wireless LAN'
    ],
    description: [
      'Mastered networking fundamentals including OSI model, TCP/IP stack, IP addressing, subnetting, and Cisco IOS router and switch configuration, with hands-on practice via Packet Tracer simulations covering VLANs, inter-VLAN routing, STP, EtherChannel, DHCPv4/v6, HSRP, and wireless LAN security protocols.',
      'Implemented dynamic routing and scalable network architecture using OSPF multi-area, EIGRP, and BGP fundamentals, alongside WAN technologies and Network Address Translation (NAT) strategies for enterprise-grade connectivity.',
      'Applied network security and access control through ACL configuration, VPN fundamentals, and security best practices, while configuring Quality of Service (QoS) policies and traffic prioritization to manage bandwidth and ensure mission-critical application performance.',
      'Explored network virtualization concepts and automation basics including SDN architecture, network programmability, and infrastructure-as-code principles for modern scalable enterprise environments.',
    ],
    documentUrl: 'https://drive.google.com/file/d/1hwByNEbX9IOIIytuRgF8wicotV4LjBJj/view?usp=drive_link',
    documentLabel: 'View Certificate',
  },
  {
    name: 'Oracle Cloud Infrastructure Architect Associate',
    logo: '/images/skills/oracle.png',
    issuer: 'Oracle',
    program: 'Oracle University',
    period: '2026',
    credentialId: null,
    impact: 'Professional-level OCI certification validating the ability to design and architect scalable, secure cloud infrastructure using Oracle Cloud Infrastructure services, spanning identity management, virtual networking, compute, storage, and traffic management.',
    tags: ['Oracle', 'OCI', 'Cloud Architecture', 'IAM', 'VCN', 'Compute', 'Auto Scaling', 'Load Balancer', 'Object Storage', 'Block Storage', 'DNS', 'Cloud Infrastructure'],
    description: [
      'Implemented OCI Identity and Access Management (IAM) including Identity Domains, Users, Groups, Policies, Compartments, Dynamic Groups, and Advanced Policies to enforce secure and granular access control across cloud resources.',
      'Designed and configured OCI Virtual Cloud Networks (VCN) covering IP management, connectivity options, DNS and Traffic Management, Network Command Center services, and Load Balancer deployment for highly available architectures.',
      'Provisioned and managed OCI Compute instances with Autoscaling configurations, and deployed Object Storage, Block Storage, and File Storage solutions to meet diverse workload performance and durability requirements.',
    ],
    documentUrl: 'https://drive.google.com/file/d/1-lM7bQ1y4s1HOCW3btIeHQy0U7ypYYJG/view?usp=drive_link',
    documentLabel: 'View Certificate',
  },
  {
    name: 'AWS Cloud Quest: Cloud Practitioner',
    logo: '/images/skills/aws.png',
    issuer: 'Amazon Web Services (AWS)',
    program: 'AWS Skill Builder',
    period: '2026',
    credentialId: null,
    impact: 'Hands-on cloud practitioner certification earned through AWS Cloud Quest, a role-playing learning experience that validates practical skills in core AWS services including compute, storage, networking, identity management, and high-availability architecture.',
    tags: ['AWS', 'Cloud Practitioner', 'Amazon VPC', 'AWS IAM', 'EC2', 'Auto Scaling', 'Elastic Load Balancing', 'AWS Storage', 'Cloud Database', 'High Availability'],
    description: [
      'Configured Amazon VPC environments including subnets, route tables, internet gateways, and security groups to establish isolated and secure cloud network architectures with hybrid connectivity support.',
      'Implemented AWS Identity and Access Management (IAM) to define users, groups, roles, and policies that enforce least-privilege access control across AWS services and resources.',
      'Deployed and managed AWS compute resources using EC2 and Auto Scaling groups, and configured Elastic Load Balancing to distribute traffic and maintain high availability across fault-tolerant application architectures.',
    ],
    documentUrl: 'https://drive.google.com/file/d/1lB14YJd7nmLbK37us3qPFqX6n_eAhr_K/view?usp=drive_link',
    documentLabel: 'View Certificate',
  },
  {
    name: 'Radio Frequency Engineer',
    logo: '/images/skills/blsdm-komdigi.png',
    issuer: 'Balai Pelatihan Sumber Daya Manusia Komunikasi dan Digital (BLSDM Komdigi) Yogyakarta',
    program: 'Vocational School Graduate Academy – Digital Talent Scholarship 2025',
    period: '2025',
    credentialId: '19310750111044 VSGA/BLSDM.Komdigi/2025',
    impact: 'Competency-based training focused on cellular radio frequency engineering, drive test operation, network performance analysis, and RF optimization for 2G, 3G, and 4G networks.',
    tags: ['Radio Frequency', 'Drive Test', '4G LTE', 'Cellular Network', 'Digital Talent'],
    description: [
      'Studied fundamental concepts of Radio Frequency (RF) and cellular networks, including 2G, 3G, and 4G technologies.',
      'Performed drive test activities to collect and evaluate cellular network performance data and measurement results.',
      'Analyzed drive test data and network performance parameters to identify RF coverage and quality issues.',
      'Applied RF troubleshooting and optimization concepts to investigate network degradation and formulate recommendations for improving cellular network performance.',
    ],
    documentUrl: 'https://drive.google.com/file/d/1VpgfYGj6iH_eDMqrDAqgioo3a2eFmmge/view?usp=drive_link',
    documentLabel: 'View Certificate',
  },
  {
    name: 'KKNI Level II – Computer and Network Engineering Competency',
    logo: '/images/skills/bnsp.png',
    issuer: 'Badan Nasional Sertifikasi Profesi (BNSP)',
    program: null,
    period: '2023',
    credentialId: '61100 3513 2 0000258 2023',
    impact: 'National professional competency certification at KKNI Level II in computer and network engineering, issued by Indonesia\'s official certification authority.',
    tags: ['BNSP', 'KKNI Level II', 'Network Engineering', 'Professional Certification'],
    description: [
      'Assessed and certified for national competency standards in computer and network engineering at KKNI (Indonesian Qualification Framework) Level II.',
      'Demonstrated proficiency in network installation, configuration, maintenance, and troubleshooting aligned with BNSP occupational standards.',
      'Certification is nationally recognized and issued by Badan Nasional Sertifikasi Profesi, Indonesia\'s official professional certification body.',
    ],
    documentUrl: 'https://drive.google.com/file/d/18zjr66yie4BNPpYbHcBqvHeBWwUF5MfC/view?usp=drive_link',
    documentLabel: 'View Certificate',
  },
  {
    name: 'Introduction to IoT and Digital Transformation',
    logo: '/images/skills/cisco.png',
    issuer: 'Cisco',
    program: 'Cisco Networking Academy',
    period: '2026',
    credentialId: '74ac5432-6b60-41c8-9252-da66493d013e',
    impact: 'Certification covering the convergence of IoT, AI, big data, and cloud computing as foundational drivers of enterprise digital transformation, with hands-on exposure to smart device simulation and OT/IT security.',
    tags: ['Cisco', 'IoT', 'Digital Transformation', 'Packet Tracer', 'OT Security', 'AI', 'Cloud', 'Big Data'],
    description: [
      'Analyzed the intersection of IoT, artificial intelligence, big data, and cloud computing driving modern enterprise digital transformation and the evolution of connected infrastructure.',
      'Configured basic IoT automation scenarios and simulated smart device connectivity using Cisco Packet Tracer to replicate real-world sensor and actuator network behavior.',
      'Evaluated IoT security vulnerabilities, threat vectors, and mitigation strategies across operational technology (OT) and IT networks to address the expanding attack surface of connected systems.',
    ],
    documentUrl: 'https://drive.google.com/file/d/1B8d-P3SYYKO3oNNtmhq8xeefyBf_X43q/view?usp=drive_link',
    documentLabel: 'View Certificate',
  },
  {
    name: 'Offshore Oil and Gas Processing',
    logo: '/images/skills/engineering-academy.png',
    issuer: 'Engineering Academy by Anak Teknik Indonesia',
    program: 'Free Class',
    period: '2024',
    credentialId: 'FreeClass/1905/2024/311',
    impact: 'Specialized training in offshore oil and gas processing systems, covering production processes, equipment, and safety standards.',
    tags: ['Oil & Gas', 'Offshore', 'Process Engineering', 'Safety'],
    description: [
      'Studied the fundamentals of offshore oil and gas processing including separation, compression, and treatment systems.',
      'Learned about production equipment operation, safety procedures, and industry standards relevant to offshore platforms.',
      'Gained exposure to engineering workflows for offshore processing facilities as part of a structured online engineering class.',
    ],
    documentUrl: 'https://drive.google.com/file/d/1r3HNiyWXF-FTM4MZRz7xtj7QnnkgPKXA/view?usp=drive_link',
    documentLabel: 'View Certificate',
  },
];

const CertificationItem = ({ cert, isExpanded, onToggle }) => {
  return (
    <article className="relative min-w-0">
      <div className="absolute left-[15px] top-0 h-full w-px bg-black/[0.08]" />

      <div className="relative pl-8 min-w-0">
        <span
          className={`absolute left-[10px] top-8 h-[11px] w-[11px] rounded-full border ${
            isExpanded ? 'border-lime-500 bg-lime-500' : 'border-black/25 bg-[#FAF9F6]'
          }`}
        />

        <button
          onClick={onToggle}
          type="button"
          className="w-full max-w-full rounded-[6px] border border-black/[0.08] bg-white text-left px-5 md:px-7 py-6 md:py-7 hover:border-black/20 hover:shadow-[0_8px_24px_rgba(0,0,0,0.05)] transition-all duration-300"
        >
          <div className="flex items-start justify-between gap-4">
            {/* Issuer Logo */}
            {cert.logo && (
              <div className="shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-[6px] border border-black/[0.08] bg-white overflow-hidden flex items-center justify-center p-1.5">
                <img
                  src={cert.logo}
                  alt={cert.issuer + ' logo'}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-contain"
                />
              </div>
            )}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5 mb-3">
                {cert.period && (
                  <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.16em] text-black/45 border border-black/[0.1] px-2.5 py-1 rounded-[2px] inline-flex items-center gap-1.5">
                    <Calendar className="w-3 h-3" />
                    {cert.period}
                  </span>
                )}
                {cert.inProgress && (
                  <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.16em] text-lime-700 border border-lime-400/50 bg-lime-50 px-2.5 py-1 rounded-[2px] inline-flex items-center gap-1.5">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime-500 opacity-60" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-lime-500" />
                    </span>
                    In Progress
                  </span>
                )}
                {cert.credentialId && (
                  <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.16em] text-black/38 border border-black/[0.07] px-2.5 py-1 rounded-[2px] inline-flex items-center gap-1.5">
                    <BadgeCheck className="w-3 h-3" />
                    ID: {cert.credentialId}
                  </span>
                )}
              </div>

              <h3 className="text-[20px] md:text-[26px] lg:text-[30px] font-black uppercase tracking-[-0.02em] leading-[1.0] text-black">
                {cert.name}
              </h3>

              <p className="mt-2 font-mono text-[10px] md:text-[11px] uppercase tracking-[0.16em] text-black/45 inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 shrink-0" />
                {cert.issuer}
                {cert.program && (
                  <span className="text-black/30 normal-case tracking-normal font-sans text-[10px] ml-1">
                    · {cert.program}
                  </span>
                )}
              </p>

              <p className="mt-5 text-sm md:text-[15px] font-light leading-relaxed text-black/60 max-w-3xl">
                {cert.impact}
              </p>
            </div>

            <Gsap.div
              animate={{ rotate: isExpanded ? 45 : 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className={`mt-1 w-10 h-10 shrink-0 rounded-full border flex items-center justify-center ${
                isExpanded ? 'border-black bg-black text-white' : 'border-black/20 text-black/60'
              }`}
            >
              <Plus className="w-4.5 h-4.5" strokeWidth={1.8} />
            </Gsap.div>
          </div>
        </button>

        <GsapPresence>
          {isExpanded && (
            <Gsap.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{
                height: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                opacity: { duration: 0.22, ease: 'easeOut' },
              }}
              className="overflow-hidden"
            >
              <div className="mt-2 ml-0 rounded-[6px] border border-black/[0.08] bg-[#F7F7F3] px-5 md:px-7 py-5 md:py-6">
                <ul className="space-y-3 max-w-3xl">
                  {cert.description.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-black/60 font-light text-sm md:text-[15px] leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black/30 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-2">
                    {cert.tags.map((tag) => (
                      <span
                        key={tag}
                        className="font-mono text-[9.5px] md:text-[10px] uppercase tracking-[0.14em] text-black/68 border border-black/[0.1] bg-white px-2.5 py-1 rounded-[2px]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {cert.inProgress || !cert.documentUrl || cert.documentUrl === '#' ? (
                    <span className="inline-flex items-center gap-2 font-mono text-[9.5px] md:text-[10px] uppercase tracking-[0.14em] text-black/30 border border-black/[0.1] bg-black/[0.02] px-3.5 py-2 rounded-[2px] shrink-0 cursor-not-allowed select-none">
                      <ExternalLink className="w-3 h-3" />
                      {cert.inProgress ? 'Certificate Pending' : cert.documentLabel}
                    </span>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(cert.documentUrl, '_blank');
                      }}
                      className="inline-flex items-center gap-2 font-mono text-[9.5px] md:text-[10px] uppercase tracking-[0.14em] text-black border border-black/20 bg-white hover:bg-black hover:text-white hover:border-black px-3.5 py-2 rounded-[2px] transition-all duration-200 shrink-0"
                    >
                      <ExternalLink className="w-3 h-3" />
                      {cert.documentLabel}
                    </button>
                  )}
                </div>
              </div>
            </Gsap.div>
          )}
        </GsapPresence>
      </div>
    </article>
  );
};

const Certifications = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const statCards = useMemo(() => {
    const total = certifications.length;
    const withId = certifications.filter((c) => c.credentialId).length;
    const issuers = new Set(certifications.map((c) => c.issuer)).size;
    const latestYear = certifications
      .map((c) => c.period ? Number(c.period) : null)
      .filter(Boolean)
      .reduce((max, y) => Math.max(max, y), 0);

    return [
      { label: 'Certifications', value: String(total).padStart(2, '0') },
      { label: 'With Credential ID', value: String(withId).padStart(2, '0') },
      { label: 'Issuers', value: String(issuers).padStart(2, '0') },
      { label: 'Latest', value: latestYear ? String(latestYear) : 'N/A' },
    ];
  }, []);

  return (
    <section
      id="certifications-section"
      className="pt-20 md:pt-24 pb-24 md:pb-32 w-full relative bg-[#FAF9F6] overflow-hidden overflow-x-clip"
    >
      {/* Background blob */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute left-0 top-20 w-[460px] h-[460px] bg-black/[0.025] rounded-full blur-[100px]" />
      </div>

      <div className="max-w-[1400px] mx-auto px-6 md:px-12 relative z-10">

        {/* ── SECTION LABEL — centered like TechnicalCapabilities ── */}
        <Gsap.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex justify-center items-center gap-4 mb-14 md:mb-16"
        >
          <div className="w-8 h-[2px] bg-black" />
          <span className="font-mono text-[10px] md:text-[11px] font-bold uppercase tracking-[0.18em] md:tracking-[0.24em] text-black">
            04 - Skills_&_Credentials
          </span>
          <div className="w-8 h-[2px] bg-black" />
        </Gsap.div>

        {/* ── TWO-COLUMN LAYOUT — same as ProfessionalExperience ── */}
        <div className="grid lg:grid-cols-[360px_1fr] gap-10 lg:gap-14 items-start min-w-0">

          {/* LEFT: Sticky sidebar */}
          <aside className="lg:sticky lg:top-24 min-w-0">
            <h2 className="text-[34px] sm:text-[46px] lg:text-[56px] font-black uppercase tracking-[-0.03em] leading-[0.95] text-black">
              Skills &
              <br />
              Credentials.
            </h2>

            <p className="mt-5 text-[14px] md:text-[15px] font-light leading-[1.8] text-black/60 max-w-[320px]">
              Professional certifications in networking, telecommunications, and engineering that validate technical competency and commitment to continuous learning.
            </p>

            <div className="mt-7 grid grid-cols-2 gap-2.5">
              {statCards.map((stat) => (
                <div
                  key={stat.label}
                  className="border border-black/[0.09] bg-white rounded-[4px] px-3.5 py-3.5"
                >
                  <p className="font-mono text-[8.5px] uppercase tracking-[0.14em] text-black/38">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 text-[22px] leading-none font-black tracking-tight text-black">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-2 text-black/42">
              <Award className="w-3.5 h-3.5" />
              <p className="font-mono text-[9px] uppercase tracking-[0.16em]">
                Expand each entry to view details
              </p>
            </div>
          </aside>

          {/* RIGHT: Certification list */}
          <div className="relative space-y-3 min-w-0 overflow-x-clip">
            {certifications.map((cert, index) => (
              <CertificationItem
                key={cert.name + cert.issuer}
                cert={cert}
                index={index}
                isExpanded={expandedIndex === index}
                onToggle={() =>
                  setExpandedIndex((current) => (current === index ? null : index))
                }
              />
            ))}

            <div className="pl-9 pt-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-black/28 inline-flex items-center gap-1.5">
                End of certifications
                <BadgeCheck className="w-3 h-3" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
