import { exhibitors } from './exhibitors';

export const homeContent = {
  // Closable bar shown above the navigation on the home page.
  // Set `show: false` to hide it. Change `id` when you change the message,
  // so visitors who closed the previous announcement see the new one.
  announcement: {
    show: true,
    id: "2026-12-abstract-submission-closed",
    text: "Abstract submission for IPAC'27 has closed. Late submissions will be considered case by case. Registration is open.",
    links: [
      { text: "Late submissions", href: "/authors/abstract-submission#late-submissions" },
      { text: "Register now", href: "https://indico.jacow.org/event/109/registrations/127/" }
    ]
  },

  hero: {
    title: "IPAC' 27",
    subtitle: "18th International Particle Accelerator Conference",
    backgroundImage: "/images/detroit_skyline_night.jpg", // You can change this to your desired image
    conferenceDetails: {
      dates: "May 23-28, 2027",
      location: "Detroit, MI",
      venue: "Huntington Place"
    },
    callToAction: {
      primary: {
        text: "Register Now",
        href: "https://indico.jacow.org/event/109/registrations/127/"
      },
      secondary: {
        text: "Important Dates",
        href: "/#important-dates"
      }
    }
  },
  
  countdown: {
    title: "Countdown to IPAC'27",
    targetDate: "2027-05-23T09:00:00"
  },
  
  importantDates: {
    title: "Important Dates",
    subtitle: "",
    dates: [
      {
        period: "May. 1, 2026",
        title: "Exhibitor Registration Opened",
        description: "",
        link: "/exhibitors/exhibition-registration"
      },
      {
        period: "Oct. 1, 2026",
        title: "Abstract Submission Opens",
        description: "",
        link: "/authors/abstract-submission"
      },
      {
        period: "Oct. 1, 2026",
        title: "Early Registration Opens",
        description: "",
        link: "/registration/conference-registration"
      },
      {
        period: "Oct. 1, 2026",
        title: "Student Grant Applications Open",
        description: "",
        link: "/registration/student-grant"
      },
      {
        period: "Dec. 2, 2026",
        title: "Abstract Submission Deadline",
        description: "",
        link: "/authors/abstract-submission"
      },
      {
        period: "Dec. 2, 2026",
        title: "Student Grant Applications Deadline",
        description: "",
        link: "/registration/student-grant"
      },
      {
        period: "Feb. 27, 2027",
        title: "Early Registration Deadline",
        description: "",
        link: "/registration/conference-registration"
      },
    {
        period: "May 2027",
        title: "Final Online Registration",
        description: "",
        link: "/registration/conference-registration"
      }      

    ],
    conferenceStart: {
      date: "May 23, 2027",
      title: "🎉 Conference Begins!"
    }
  },
  
  about: {
    title: "Welcome to IPAC' 27",
    description: [
      "The 18th International Particle Accelerator Conference (IPAC' 27) will be held in Detroit, Michigan at Huntington Place. The IPAC'27 conference is sponsored by the IEEE Nuclear and Plasma Science Society (NPSS) and the American Physical Society (APS) Division of Physics of Beams (DPB) and hosted by the Facility for Rare Isotope Beams, Michigan State University.",
    ],
    learnMoreLink: {
      text: "Learn more about IPAC27",
      href: "/about"
    },
    chairWelcome: {
      message: "We are delighted to welcome you to IPAC’27 in Detroit, Michigan. Over the past decade, Detroit has been experiencing an extraordinary revival, from its renowned industrial legacy to today’s creativity, innovation, and energy. Every year, around 8.7 million people visit downtown Detroit, drawn by its revitalized waterfront and world-class venues. \n\n The world around us is changing rapidly. Environments continue to evolve in ways that are often hard to predict. Yet as scientists and engineers, we instinctively look for what remains unchanged and search for invariants. I hope the IPAC community and the collaboration spirit behind it, can be on the top of our invariant list. \n\n So let us meet again in Detroit. Let us continue our conversations. Let us build new collaborations, and celebrate both changes and what remains constant. \n\n I look forward to seeing you at IPAC’27. ",
      chair: {
        name: "Prof. Wei, Jie",
        title: "Conference Chair",
        institution: "FRIB & Michigan State University",
        image: "/images/chair.jpg"
      }
    }
  },
  
  globalImpact: {
    title: "Join the Annual Gathering of International Accelerator Experts",
    subtitle: "",
    description: "",
    stats: {
      years: 18,
      expectedAttendees: 1200,
      countries: 40,
      presentations: 800
    },
    statsLabels: {
      years: "Years of Excellence",
      expectedAttendees: "Expected Attendees",
      countries: "Countries Represented",
      presentations: "Scientific Presentations"
    }
  },
  
  programHighlights: {
    title: "Conference Programs",
    subtitle: "Explore cutting-edge research across multiple scientific tracks and technical sessions",
    tracks: [
      {
        title: "Accelerator Science",
        description: "Novel advancements in:",
        icon: "M13 10V3L4 14h7v7l9-11h-7z",
        highlights: [
          "Accelerator design",
          "Beam dynamics & EM fields",
          "Novel acceleration methods", 
          "Particle sources",
          "AI/ML applications"
        ],
        link: "/program/scientific-program",
        color: "blue"
      },
      {
        title: "Accelerator Technology",
        description: "Latest developments in:",
        icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z",
        highlights: [
          "Superconducting magnets",
          "RF systems & cavities",
          "Vacuum technology",
          "Instrumentations",
          "Control systems"
        ],
        link: "/program/scientific-program",
        color: "cyan"
      },
      {
        title: "Student Program",
        description: "For students, early career researchers, and educational initiatives",
        icon: "M12 14l9-5-9-5-9 5 9 5z M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z",
        highlights: [
          "Student poster sessions",
          "Career development",
          "Poster Awards"
        ],
        link: "/program/student-program",
        color: "green"
      }, 
      {
        title: "Awards & Recognitions",
        description: "Join us to recognize and celebrate excellence in accelerator science and technology",
        icon: "M6 9V2h12v7c0 2.21-1.79 4-4 4v3h2a1 1 0 110 2H8a1 1 0 110-2h2v-3c-2.21 0-4-1.79-4-4zm2-5v5c0 1.1.9 2 2 2h4c1.1 0 2-.9 2-2V4H8z",
        highlights: [
          "Awards ceremony",
          "Awardee presentations",
        ],
        link: "/program/accelerator-prizes",
        color: "orange"
      },
    ]
  },
  
  community: {
    title: "Connect the Global Accelerator Community",
    subtitle: "Interact with researchers, institutions, and industry leaders worldwide",
    stats: {
      communities: 25,
      institutions: 100,
      industries: 100
    },
    statsLabels: {
      communities: "On-going Projects",
      institutions: "Leading Institutions",
      industries: "Exhibition Spots"
    },
    statsDescriptions: {
      communities: "Worldwide investments",
      institutions: "Universities & labs",
      industries: "For business partners"
    },
    sponsorsTitle: "IPAC' 27 Exhibitors",
    sponsors: exhibitors,
    sponsorCta: {
      title: "Become an Exhibitor",
      description: "Join us to expand business opportunities and support the future of particle accelerator science",
      buttons: {
        primary: {
          text: "Exhibitor Opportunities",
          href: "/exhibitors/opportunities"
        },
        secondary: {
          text: "Contact Us",
          href: "/contact"
        }
      }
    }
  },  
  news: {
    title: "Latest Updates and Announcements",
    subtitle: "Stay informed about IPAC27 Announcements",
    articles: [
      {
        date: "Dec. 11, 2026",
        title: "Abstract submission and student grant applications have closed",
        excerpt: "Abstract submission and student grant applications for IPAC'27 closed on December 2, 2026. Late abstract submissions will be considered on a case-by-case basis; please email the Scientific Secretariat at scientific.secretariat@ipac27.org.",
        link: "/authors/abstract-submission#late-submissions"
      },
      {
        date: "Nov. 6, 2026",
        title: "Beware of phishing emails",
        excerpt: "IPAC'27 organizers will never send you emails with links to pay, register or book a hotel, and will never contact you to offer hotel reservations. Book only through the official link on our Accommodation page.",
        link: "/travel/accommodation"
      },
      {
        date: "Oct. 12, 2026",
        title: "IEEE NPSS PAST award accepts nominations now",
        excerpt: "The IEEE NPSS (PAST) Award recognizes outstanding contributions to the field. Nominations are now open for the 2027 award. Submit your nominations by the deadline of March 31, 2027.",
        link: "/program/accelerator-prizes"
      },
      {
        date: "Oct. 1, 2026",
        title: "Conference Registration and abstract submission opens",
        excerpt: "Conference registration and abstract submission for IPAC'27 is now open! Secure your spot to showcase your research and be part of the global accelerator community.",
        link: "http://www.ipac26.org"
      },
      {
        date: "May 17, 2026",
        title: "Meet us at IPAC'26, Booth #111",
        excerpt: "IPAC'27 team will be at IPAC'26 from May 17-22. Visit us at Booth #111 to learn about IPAC'27 and be part of the excitement EARLY!",
        link: "http://www.ipac26.org"
      },
      {
        date: "May 1, 2026",
        title: "Exhibitor Registration Opens",
        excerpt: "Exhibitor registration for IPAC27 is now open! Secure your spot to showcase your products and services to global accelerator experts.",
        link: "/exhibitors/opportunities"
      },
      {
        date: "Apr.29, 2026",
        title: "IPAC27 Website Launch",
        excerpt: "We're excited to announce the launch of the official IPAC27 website. Stay tuned for important updates about the conference.",
        link: "#"
      },
      
    ]
  }
};
