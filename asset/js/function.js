function portfolioApp() {
  return {
    theme: "dark",
    activeSlide: "development",
    activeContent: "project",
    searchProject: "",
    searchDevops: "",
    searchDatabase: "",
    searchDeveloper: "",
    searchInfrastructure: "",
    certificateModal: null,

    // Di dalam return { ... } pada portfolioApp()
    githubUsername: "piyo12052004",
    contributionWeeks: [],
    totalContributions: 0,
    isLoadingContributions: true,
    selectedYear: "last",
    // Berikan nilai default tahun statis agar tombol langsung muncul di UI
    availableYears: ["2026", "2025", "2024", "2023"],

    async fetchGitHubContributions(year = "last") {
      this.selectedYear = year;
      this.isLoadingContributions = true;

      try {
        const response = await fetch(
          `https://github-contributions-api.jogruber.de/v4/${this.githubUsername}?y=${year}`,
        );
        const data = await response.json();

        // AUTO-DETECT TAHUN
        if (data && data.years && Array.isArray(data.years)) {
          const detectedYears = data.years
            .map((y) => (y.year !== undefined ? y.year : y).toString())
            .sort((a, b) => b - a);
          if (detectedYears.length > 0) {
            this.availableYears = detectedYears;
          }
        }

        if (data && data.contributions) {
          this.totalContributions =
            data.total && (data.total[year] || data.total.lastYear)
              ? data.total[year] || data.total.lastYear
              : data.contributions.reduce((acc, curr) => acc + curr.count, 0);

          const contributions = data.contributions;
          const weeks = [];
          let currentWeek = [];
          let lastMonth = -1;

          // Mengelompokkan hari langsung secara presisi berdasarkan urutan kalender API
          contributions.forEach((day, index) => {
            const dateObj = new Date(day.date);
            const month = dateObj.toLocaleString("en-US", { month: "short" });

            // Deteksi perubahan bulan untuk label di atas kolom
            if (currentWeek.length === 0) {
              const monthIndex = dateObj.getMonth();
              if (monthIndex !== lastMonth) {
                currentWeek.monthLabel = month;
                lastMonth = monthIndex;
              } else {
                currentWeek.monthLabel = "";
              }
            }

            currentWeek.push({
              ...day,
              isEmpty: false,
            });

            // Selesaikan 1 minggu jika sudah genap 7 hari atau data habis
            if (
              currentWeek.length === 7 ||
              index === contributions.length - 1
            ) {
              weeks.push({
                monthLabel: currentWeek.monthLabel || "",
                days: [...currentWeek],
              });
              currentWeek = [];
            }
          });

          this.contributionWeeks = weeks;
        }
      } catch (error) {
        console.error("Gagal memuat data GitHub contributions:", error);
      } finally {
        this.isLoadingContributions = false;
      }
    },

    getContributionColor(level) {
      switch (level) {
        case 1:
          return "bg-emerald-950 border border-emerald-900";
        case 2:
          return "bg-emerald-700";
        case 3:
          return "bg-emerald-500";
        case 4:
          return "bg-emerald-300";
        default:
          return "bg-slate-800/90";
      }
    },

    projects: [
      {
        id: 3,
        category: "project",
        badge: "Project",
        badgeColor: "bg-green-100 text-green-700",
        borderColor: "border-t-green-500",
        icon: "fa-solid fa-cash-register",
        image: "asset/img-project-pos.jpeg",
        hoverColor: "hover:text-blue-600",
        year: 2026,
        month: 11,
        dateLabel: "Nov 2026",
        title: "Point of Sale (POS) System",
        subtitle: "React · PHP · Python · Node.js · PostgreSQL · Redis",
        description:
          "A multi-service Point of Sale (POS) platform consisting of a React/TypeScript frontend (Frontend-Pos), PHP backend (POS-Backend), Python face recognition service (POS_Face_Recognation), and a JavaScript WebSocket and print server (socket-server), backed by PostgreSQL and Redis and deployed with Docker and Kubernetes.",
        tech: [
          "React",
          "TypeScript",
          "PHP",
          "Python",
          "Node.js",
          "WebSocket",
          "PostgreSQL",
          "Redis",
          "Docker",
          "Kubernetes",
        ],
        links: [
          {
            label: "Live Demo",
            url: "https://chronalink.resahmu.com/",
            icon: "fa-solid fa-arrow-up-right-from-square",
          },
        ],
      },
      {
        id: 4,
        category: "project",
        badge: "Project",
        badgeColor: "bg-cyan-100 text-cyan-800",
        borderColor: "border-t-cyan-500",
        icon: "fa-solid fa-building",
        image: "asset/img-app-kos.jpeg", // sesuaikan dengan file gambar project Kos Anda
        hoverColor: "hover:text-cyan-400",
        year: 2026,
        month: 11,
        dateLabel: "Nov 2026",
        title: "Boarding House Management System",
        subtitle:
          "Laravel · Laravel Reverb · Vue.js · TypeScript · PostgreSQL · Redis",
        description:
          "A boarding house management web application featuring a Laravel backend (backend-kos) with Laravel Reverb for real-time WebSocket events and a Vue.js/TypeScript frontend (frontend-kos), supported by PostgreSQL, Redis, Docker, and Kubernetes deployments.",
        tech: [
          "Laravel",
          "Laravel Reverb",
          "WebSocket",
          "Vue.js",
          "TypeScript",
          "PostgreSQL",
          "Redis",
          "Docker",
          "Kubernetes",
        ],
        links: [
          {
            label: "Live Demo",
            url: "https://kostra.resahmu.com/login?redirect=/dashboard",
            icon: "fa-solid fa-arrow-up-right-from-square",
          },
        ],
      },
      {
        id: 5,
        category: "project",
        badge: "Project",
        badgeColor: "bg-emerald-100 text-emerald-800",
        borderColor: "border-t-emerald-500",
        icon: "fa-solid fa-graduation-cap",
        image: "asset/img-app-ppdb.jpeg", // sesuaikan jika sudah ada gambarnya
        hoverColor: "hover:text-emerald-400",
        year: 2025,
        month: 4,
        dateLabel: "Apr 2025",
        title: "School Admissions System (PPDB)",
        subtitle: "Laravel · PostgreSQL · Tailwind CSS · REST API · Midtrans",
        description:
          "A web-based student admissions system (PPDB) built with Laravel, PostgreSQL, and Tailwind CSS, featuring REST APIs and Midtrans Payment Gateway integration for registration transactions.",
        tech: ["Laravel", "PostgreSQL", "Tailwind CSS", "REST API", "Midtrans"],
        links: [
          {
            label: "Source Code",
            url: "https://github.com/piyo12052004/frelance_ppdb_sekolah",
            icon: "fa-solid fa-code",
          },
        ],
      },
      {
        id: 6,
        category: "project",
        badge: "Project",
        badgeColor: "bg-blue-100 text-blue-800",
        borderColor: "border-t-blue-500",
        icon: "fa-solid fa-mug-hot",
        image: "asset/img-app-kopi.jpeg", // sesuaikan jika sudah ada gambarnya
        hoverColor: "hover:text-blue-400",
        year: 2026,
        month: 7,
        dateLabel: "Jul 2026",
        title: "CoffeeHunter — Coffee Shop Recommendation",
        subtitle: "Flask · MySQL · Docker · Nginx · Let's Encrypt",
        description:
          "A web-based coffee shop recommendation platform built with Flask and MySQL, containerized using Docker and Docker Compose, and deployed on a Linux VPS with Nginx reverse proxy and Let's Encrypt SSL/TLS.",
        tech: [
          "Python",
          "Flask",
          "MySQL",
          "Docker",
          "Docker Compose",
          "Nginx",
          "Linux VPS",
        ],
        links: [
          {
            label: "Source Code",
            url: "https://github.com/piyo12052004/coffeeshop-recommendation-frelance",
            icon: "fa-solid fa-code",
          },
        ],
      },
    ],

    get projectItems() {
      return this.projects.filter((project) => project.category === "project");
    },

    get devopsProjects() {
      return this.projects.filter((project) => project.category === "devops");
    },

    get databaseDocumentasi() {
      return this.projects.filter((project) => project.category === "database");
    },

    get developerDokumentasi() {
      return this.projects.filter(
        (project) => project.category === "developer",
      );
    },

    get infrastructureDokumentasi() {
      return this.projects.filter(
        (project) => project.category === "infrastructure",
      );
    },

    get filteredProjects() {
      const search = this.searchProject.toLowerCase().trim();
      if (!search) return this.projectItems;

      return this.projectItems.filter((project) => {
        const title = project.title?.toLowerCase() || "";
        const subtitle = project.subtitle?.toLowerCase() || "";
        const badge = project.badge?.toLowerCase() || "";
        const description = project.description?.toLowerCase() || "";
        const technologies = (project.tech || []).join(" ").toLowerCase();

        return (
          title.includes(search) ||
          subtitle.includes(search) ||
          badge.includes(search) ||
          description.includes(search) ||
          technologies.includes(search)
        );
      });
    },

    get filteredDevopsProjects() {
      const search = this.searchDevops.toLowerCase().trim();
      if (!search) return this.devopsProjects;

      return this.devopsProjects.filter((project) => {
        const title = project.title?.toLowerCase() || "";
        const subtitle = project.subtitle?.toLowerCase() || "";
        const badge = project.badge?.toLowerCase() || "";
        const description = project.description?.toLowerCase() || "";
        const technologies = (project.tech || []).join(" ").toLowerCase();

        return (
          title.includes(search) ||
          subtitle.includes(search) ||
          badge.includes(search) ||
          description.includes(search) ||
          technologies.includes(search)
        );
      });
    },

    get filteredDatabaseProjects() {
      const search = this.searchDatabase.toLowerCase().trim();
      if (!search) return this.databaseDocumentasi;

      return this.databaseDocumentasi.filter((project) => {
        const title = project.title?.toLowerCase() || "";
        const subtitle = project.subtitle?.toLowerCase() || "";
        const badge = project.badge?.toLowerCase() || "";
        const description = project.description?.toLowerCase() || "";
        const technologies = (project.tech || []).join(" ").toLowerCase();

        return (
          title.includes(search) ||
          subtitle.includes(search) ||
          badge.includes(search) ||
          description.includes(search) ||
          technologies.includes(search)
        );
      });
    },

    get filteredDeveloper() {
      const search = this.searchDeveloper.toLowerCase().trim();
      if (!search) return this.developerDokumentasi;

      return this.developerDokumentasi.filter((project) => {
        const title = project.title?.toLowerCase() || "";
        const subtitle = project.subtitle?.toLowerCase() || "";
        const badge = project.badge?.toLowerCase() || "";
        const description = project.description?.toLowerCase() || "";
        const technologies = (project.tech || []).join(" ").toLowerCase();

        return (
          title.includes(search) ||
          subtitle.includes(search) ||
          badge.includes(search) ||
          description.includes(search) ||
          technologies.includes(search)
        );
      });
    },

    get filteredInfrastructure() {
      const search = this.searchInfrastructure.toLowerCase().trim();
      if (!search) return this.infrastructureDokumentasi;

      return this.infrastructureDokumentasi.filter((project) => {
        const title = project.title?.toLowerCase() || "";
        const subtitle = project.subtitle?.toLowerCase() || "";
        const badge = project.badge?.toLowerCase() || "";
        const description = project.description?.toLowerCase() || "";
        const technologies = (project.tech || []).join(" ").toLowerCase();

        return (
          title.includes(search) ||
          subtitle.includes(search) ||
          badge.includes(search) ||
          description.includes(search) ||
          technologies.includes(search)
        );
      });
    },

    activeCertificate: 0,

    certificates: [
      {
        id: 1,
        badge: "Cloud & DevOps",
        title: "AWS EKS Kubernetes-Masterclass | DevOps, Microservices",
        description:
          "Kursus praktik membangun dan mengelola cluster Kubernetes di AWS EKS, mulai dari arsitektur Kubernetes, pembuatan cluster dan node group dengan eksctl, pengelolaan resource dengan kubectl, hingga IAM OIDC provider, VPC, dan konsep deployment aplikasi microservices.",
        image:
          "asset/sertifikat - udemy - AWS EKS Kubernetes-Masterclass | DevOps_Microservices.jpg",
        url: "https://drive.google.com/file/d/1ugAs5VeTkM9E1TVBF7JYgf1Y5Pg726hd/view?usp=sharing",
      },
      {
        id: 2,
        badge: "AWS Training & Certification",
        title: "AWS Cloud Practitioner Essentials",
        description:
          "Sertifikat penyelesaian pelatihan AWS Cloud Practitioner Essentials yang diberikan kepada Piyo Aswandi pada tanggal 27 September 2026.",
        image: "asset/sertifikat-aws-coude.jpeg",
        url: "https://drive.google.com/file/d/1wC9pfjdwTZwFZmQeG3aRX5TcSzqZpk0y/view?usp=sharing",
      },
      {
        id: 3,
        badge: "Work Experience Certificate",
        title: "Certificate of Employment",
        description:
          "Certificate of employment from PT Jasamedika Saranatama verifying completed tenure and contributions to the development of IT-based systems and applications.",
        image: "asset/sertifikat_jasmed.jpeg",
        url: "https://drive.google.com/file/d/1khA_G4-ErLRl1b5ax1PRQ1lct124ZGEN/view?usp=drive_link",
      },
      {
        id: 4,
        badge: "BBPVP Certificate",
        title: "Junior Web Developer Training",
        description:
          "Certificate of completion for the Junior Web Developer vocational training at BBPVP Bekasi, covering web development fundamentals, HTML, CSS, JavaScript, databases, and standard industry practices.",
        image: "asset/setifikat_bbpvp.jpeg",
        url: "https://drive.google.com/file/d/1GZimXp7tX_L3cFrOWFL_xvTXHrmvSgYK/view?usp=drive_link",
      },
      {
        id: 5,
        badge: "Competency Certificate",
        title: "Junior Web Developer Competency Certificate",
        description:
          "National competency certificate certifying successful qualification in the Junior Web Developer competency assessment, demonstrating proficiency in web application development against national standards.",
        image: "asset/sertifikat-bbpvp-kompetensi.jpeg",
        url: "https://drive.google.com/file/d/1dew8desS_XVJNzPGI2g3vObVg_2NWcqj/view?usp=drive_link",
      },
      {
        id: 6,
        badge: "Seminar Certificate",
        title: "Metaverse: The Future of Virtual Technology",
        description:
          "Certificate of participation in a technology seminar discussing the metaverse and emerging virtual world trends, held on August 8, 2023.",
        image: "asset/ser-2.jpeg",
        url: "https://drive.google.com/file/d/1ffliZrWs3xICKtxLZWJWmMibve0MZJR3/view?usp=drive_link",
      },
      {
        id: 7,
        badge: "PPKMB Certificate - Universitas Pelita Bangsa",
        title: "Campus Life Orientation Program",
        description:
          "Certificate of participation in the Campus Life Orientation Program (PPKMB) at Universitas Pelita Bangsa, covering the introduction to the academic environment, campus culture, and student life.",
        image: "asset/Sertifikat-PPKMB-PIYO-ASWANDI.jpg",
        url: "https://drive.google.com/file/d/1-JOWn7uw2c3J8RYdP7fKkW89Kfk1ZQys/view?usp=drivesdk",
      },
      {
        id: 8,
        badge: "Kemnaker RI · BBPVP Bekasi",
        title: "Junior Web Programmer (260 JP)",
        description:
          "Certificate of completion issued by the Ministry of Manpower (Kemnaker RI) through BBPVP Bekasi for the 260-hour Junior Web Programmer training program, covering software tools setup, structured programming, debugging, data structures, user interface implementation, and coding best practices.",
        image: "asset/img-kemenket.png",
        url: "https://drive.google.com/file/d/114SQBKzMRNUFthbPV4cpLhmp2mONCKLN/view?usp=sharing",
      },
    ],

    nextCertificate() {
      if (!this.certificates.length) return;
      this.activeCertificate =
        (this.activeCertificate + 1) % this.certificates.length;
    },

    prevCertificate() {
      if (!this.certificates.length) return;
      this.activeCertificate =
        (this.activeCertificate - 1 + this.certificates.length) %
        this.certificates.length;
    },

    selectCertificate(index) {
      this.activeCertificate = index;
    },

    getCertificateStyle(index) {
      const total = this.certificates.length;
      if (!total) return "";

      const current = this.activeCertificate;
      let position = index - current;

      if (position > total / 2) position -= total;
      if (position < -total / 2) position += total;

      if (position === 0) {
        return `
            transform: translate(-50%, -50%) translateX(0) scale(1);
            opacity: 1;
            z-index: 30;
            pointer-events: auto;
          `;
      }

      if (position === -1) {
        return `
            transform: translate(-50%, -50%) translateX(-82%) scale(.82);
            opacity: .25;
            z-index: 20;
            pointer-events: none;
          `;
      }

      if (position === 1) {
        return `
            transform: translate(-50%, -50%) translateX(82%) scale(.82);
            opacity: .25;
            z-index: 20;
            pointer-events: none;
          `;
      }

      return `
          transform: translate(-50%, -50%) scale(.7);
          opacity: 0;
          z-index: 0;
          pointer-events: none;
        `;
    },

    init() {
      const savedTheme = localStorage.getItem("theme");
      const systemPrefersLight = window.matchMedia(
        "(prefers-color-scheme: light)",
      ).matches;
      this.theme = savedTheme || (systemPrefersLight ? "light" : "dark");
      this.applyTheme();
      this.fetchGitHubContributions();
    },

    applyTheme() {
      document.body.classList.toggle("light-mode", this.theme === "light");
    },

    toggleTheme() {
      this.theme = this.theme === "light" ? "dark" : "light";
      localStorage.setItem("theme", this.theme);
      this.applyTheme();
    },
  };
}
