import React from "react";
import "./index.css";

const experience = [
  {
    period: "2022 – Present",
    role: "Land Surveyor",
    company: "Welltech Construction Pte Ltd  · Singapore",
    logo: "welltech_logo.png",
    projects: [{ name: "Kallang Whampoa C74", url: "https://welltech.com.sg/projects_uri/kallang-whampoa-c74/" }, { name: "Tampines South N9C13-14", url: "https://welltech.com.sg/projects_uri/tampines-south-n9c13-14/" }],
    bullets: [
      "Perform and check all site surveying works for the projects I’m assigned to, following the instructions of the Project Manager and project requirements.",
      "Verify the accuracy of all survey measurements and data collected on site before they are used for construction or reports.",
      "Compute geodetic measurements and interpret survey data to confirm positions, shapes, and elevations of topographic and structural features.",
      "Monitor and record settlement marker readings when required to track ground and structural movement.",
      "Set out survey points, gridlines, and levels on site to guide construction works and ensure correct positioning.",
      "Prepare, update, and submit pre-construction and post-construction survey drawings and documentation."
    ],
  },

];

const experience_myanmar = [
  {
    period: "2020 – 2022",
    role: "Land Surveyor",
    company: "ITD Cemetation India Ltd  · Myanmar",
    logo: "ITD_logo.jpg",
    projects: ["The Yangon International Terminal (Adani Port)"],
    bullets: [
      "Establish control points and reference benchmarks along shoreline and marine structures to support construction layout and positioning.",
      "Perform bathymetric and topographic surveys to capture seabed profiles, tidal levels, shoreline features, and existing marine infrastructure.",
      "Set out coordinates for pile foundations,  bollards,  and access bridges according to engineering drawings.",
      "Conduct pile position and verticality checks during marine piling works to ensure correct pile driving alignment and tolerance.",
      "Monitor tidal variations and coordinate survey activities according to tide schedules to ensure accurate measurements and construction alignment.",
      "Coordinate with marine engineers, barge operators, and construction supervisors to align survey controls with marine operations.",
      "Check and calibrate survey instruments regularly to maintain measurement accuracy under harsh marine environments.",
      "Perform settlement monitoring for quay structures, embankments, and reclaimed areas to assess stability and long-term movement.",
      "Prepare and submit survey reports, as-built drawings, bathymetric charts, and progress documentation for client verification and project handover."
    ],
  },
  {
    period: "2017 – 2020",
    role: "Land Surveyor",
    company: "Keisoku Giken Myanmar Co ., Ltd · Myanmar",
    logo: "KGM_Logo.png",
    projects: ["Fujita Y complex", "Yankin PPP Redevelopment Project", "Yangon-Mandalay Railway Improvement Project"],
    bullets: [
      "Conduct topographic, boundary, construction, and engineering surveys according to client and regulatory requirements.",
      "Establish control networks, benchmarks, and reference points to support accurate positioning for various survey projects.",
      "Set out gridlines, levels, centerlines, and structural points for building and infrastructure works.",
      "Perform as-built surveys for structural elements, utilities, road alignments, and finished surfaces.",
      "Collect survey data using Total Station, GNSS/RTK, Auto Level, and laser tools, ensuring accuracy and reliability.",
      "Verify and validate survey measurements before submission to consultants or project teams.",
      "Prepare topographic maps, cadastral plans, cross-sections, profiles, and as-built drawings in CAD format for project documentation.",
      "Coordinate with project managers, engineers, architects, and clients to clarify survey requirements and ensure alignment with design.",
      "Maintain survey instruments, check calibration, and perform field troubleshooting when needed.",
      "Manage survey records, field notes, and digital data storage for future reference and project handover.",
      "Comply with safety standards and adhere to site procedures during fieldwork activities.",

    ],
  }

];


const languages = [
  { name: "English", level: "Upper-Intermediate (B2) Duolingo Score 105" },
  { name: "Burmese", level: "Native" },
  { name: "Japanese", level: "Basic (N4)" },
];

const Duolingo = {
  score: "105",
  link: "https://certs.duolingo.com/dg6r35dlwcpit065"
}





const projects = [
  {
    title: "High-Rise Projects",
    year: "2022-2026",
    meta: "HDB, Kallang Whampoa",
    image: "https://vgacuwindrtuzwwibavg.supabase.co/storage/v1/object/public/project-photos/High-rise/high-rise2.jpeg", // put your photo here
  },
  {
    title: "Slab Setting Out",
    year: "2023",
    meta: "Gridlines · Settingout",
    image: "https://vgacuwindrtuzwwibavg.supabase.co/storage/v1/object/public/project-photos/Slab-marking/slab-marking1.jpeg",
  },
  ,
  {
    title: "Jetty ,Port Project",
    year: "2019-2022",
    meta: "Gridlines · Settingout",
    image: "https://vgacuwindrtuzwwibavg.supabase.co/storage/v1/object/public/project-photos/Jetty/Jetty1.jpg",
  },
  {
    title: "Railway / GNSS survey",
    year: "2017",
    meta: "Railway · GPS",
    image: "https://vgacuwindrtuzwwibavg.supabase.co/storage/v1/object/public/project-photos/GPS_GNSS/GPS-GNSS1.jpg",
  },
];

function App() {
  return (
    <div className="app-root">
      {/* Header */}
      <header className="header">
        <nav className="nav">
          <div className="logo">
            <img src="/Logo.png" alt="logo" className="logo-img" />
            <div>
              <div className="logo-text-title">Zaw Min Lat</div>
              <div className="logo-text-sub">Portfolio</div>
            </div>
          </div>

          <div className="nav-links">
            <a href="#about" className="nav-link">
              About
            </a>
            <a href="#experience" className="nav-link">
              Experience
            </a>
            <a href="#projects" className="nav-link">
              Projects
            </a>
            <a href="#contact" className="nav-link primary">
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main className="page">
        {/* Hero */}
        <section className="hero" id="top">
          <div>
            <h1 className="hero-heading">
              Hi, I&apos;m <span>Zaw Min Lat</span>
              <br />
              <span className="hero-subheading">
                Land Surveyor <span className="experiences-year">(2017 - Present)</span>
              </span>
            </h1>
            <p className="hero-subtitle">
              I work on construction layout,As-built,Topographic surveying.
              This portfolio shows my previous work experiences and a selection of
              project photos.
            </p>

            <div className="company-icons">
              <img src="/SISV.jpg" alt="SISV-logo" className="icons" />
              <img src="/welltech_logo.png" alt="Welltech-logo" className="icons" />
              <img src="/ITD_logo.jpg" alt="ITD-logo" className="icons" />
              <img src="/KGM_Logo.png" alt="KGM-logo" className="icons" />
            </div>

            <div className="hero-badges">
              <div className="badge">
                <span className="badge-dot" />
                Open to new opportunities
              </div>
              <div className="badge">Based in Singapore</div>

            </div>

            <div className="hero-actions">
              <a href="#projects" className="btn btn-primary">
                <span className="btn-icon">📷</span>
                View Projects
              </a>
              <a href="#experience" className="btn btn-ghost">
                <span className="btn-icon">💼</span>
                Work Experience
              </a>
            </div>
          </div>
          <aside className="hero-photo-wrapper">
            <img src="https://vgacuwindrtuzwwibavg.supabase.co/storage/v1/object/public/project-photos/Me/me.png" alt="My Photo" className="hero-photo" />
          </aside>


        </section>

        {/* About */}
        <section className="section" id="about">
          <div className="section-header">
            <h2 className="section-title">About</h2>
            <span className="section-tagline">Who I am and what I do</span>
          </div>

          <div className="about-grid">
            <article className="card">
              <p className="about-text">
                {/* Write about yourself here */}
                I handle the full cycle of site surveying work — from setting out points and levels, checking accuracy of measurements, monitoring settlement markers, to preparing pre- and post-construction drawings. I work closely with the Project Manager and site team to make sure all survey data and layouts are correct, so construction can proceed safely and according to design
              </p>
            </article>

            <article className="card">
              <ul className="about-list">
                <li>
                  <span className="about-label">Location:</span> Singapore
                </li>
                <li>
                  <span className="about-label">Experience: </span><strong>9</strong>  years in land
                  surveying
                </li>
                <li>
                  <span className="about-label">Focus:</span> Construction layout,
                  HDB projects,High-rise,Jetty,Railway
                </li>
                <li>
                  <span className="about-label">Tech:</span> Web and app development,Machine Learning

                </li>
              </ul>
            </article>
          </div>
        </section>

        {/* Experience in Singapore */}
        <section className="section" id="experience">
          <div className="section-header">
            <h2 className="section-title">Experience in Sigapore</h2>
            <span className="section-tagline">Recent work history</span>
          </div>

          <div className="card">
            <div className="timeline">
              {experience.map((job) => (
                <div className="timeline-item" key={job.period + job.role}>
                  <div className="timeline-date">{job.period}</div>
                  <div className="timeline-card">
                    <div className="timeline-role">{job.role}</div>

                    <div className="timeline-company">
                      <img src={job.logo} alt="company-logo" className="timeline-company-logo" />
                      {job.company}
                    </div>

                    <div className="timeline-projects">
                      <p>Projects : </p>
                      <div className="project_links">
                        {job.projects.map((p) => (
                          <a href={p.url} target="_blank" >{p.name} ,</a>
                        ))}
                      </div>
                    </div>
                    <ul className="timeline-bullets">
                      {job.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Experience in Myanmar */}

        <section className="section" id="experience">
          <div className="section-header">
            <h2 className="section-title">Experience in Myanmar</h2>

          </div>

          <div className="card">
            <div className="timeline">
              {experience_myanmar.map((job) => (
                <div className="timeline-item" key={job.period + job.role}>
                  <div className="timeline-date">{job.period}</div>
                  <div className="timeline-card">
                    <div className="timeline-role">{job.role}</div>
                    <div className="timeline-company">
                      <img src={job.logo} alt="company-logo" className="timeline-company-logo" />
                      {job.company}</div>

                    <div className="timeline-projects">
                      <p>Projects : </p>
                      <div className="project_name">
                        {job.projects.map((name) => (
                          <p>{name}</p>
                        ))}
                      </div>
                    </div>
                    <ul className="timeline-bullets">
                      {job.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>



        {/* Education */}
        <section className="section" id="education">
          <div className="section-header">
            <h2 className="section-title">Education</h2>
            <span className="section-tagline">Academic background</span>
          </div>

          <div className="card">
            <ul className="edu-list">
              <li>
                <span className="edu-degree">Bachelor of Science in Geology </span>
                <span className="edu-school">East Yangon University (Myanmar)</span>
                <span className="edu-year">2013 – 2017</span>
              </li>
              <li>
                <span className="edu-degree">Certificate in  Land Surveying Course</span>
                <span className="edu-school">Singapore Institute of Surveyors and Valuers (SISV)</span>
                <span className="edu-year">2025</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Certificates */}
        <section className="section" id="certificates">
          <div className="section-header">
            <h2 className="section-title">Certificates</h2>
            <span className="section-tagline">Professional training & licenses</span>
          </div>

          <div className="card cert-list">
            <ul>
              <li>AutoCAD 2D & 3D</li>
              <li>Land Surveying Course</li>
              <li>Supervise Construction Work for Workplace Safety and Health</li>

            </ul>
          </div>
        </section>


        <section className="section" id="languages">
          <div className="section-header">
            <h2 className="section-title">Languages</h2>
            <span className="section-tagline">Proficiency levels</span>
          </div>

          <div className="card">
            <ul className="lang-list">

              <li >
                <span className="lang-name">English</span>
                <div className="lang-score-level">
                  <p className="lang-level">Upper-Indermediate(B2)</p>
                  <div className="duolingo-box">
                    <img src="/duolingo.png" className="duolingo-icon" alt="duolingo-icon" />
                    <a href={Duolingo.link} className="lang-score" target="_blank">

                      Duolingo score 105</a>
                  </div>


                </div>

              </li>
              <li >
                <span className="lang-name">Burmese</span>
                <span className="lang-level">Native</span>
              </li>
              <li >
                <span className="lang-name">Japanese</span>
                <span className="lang-level">Basic(N4)</span>
              </li>

            </ul>
          </div>
        </section>





        {/* Projects */}
        <section className="section" id="projects">
          <div className="section-header">
            <h2 className="section-title">Projects</h2>
            <span className="section-tagline">
              Selected site photos &amp; project highlights
            </span>
          </div>

          <div className="project-grid">
            {projects.map((p) => (
              <article className="project-card" key={p.title}>
                <div className="project-img-wrapper">
                  {/* Make sure image paths exist in /public/images */}
                  <img src={p.image} alt={p.title} />
                </div>
                <div className="project-body">
                  <h3 className="project-title">{p.title}</h3>
                  <div className="project-meta">
                    <span>{p.year}</span>
                    <span>{p.meta}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section className="section" id="contact">
          <div className="section-header">
            <h2 className="section-title">Contact</h2>
            <span className="section-tagline">Let&apos;s work together</span>
          </div>

          <div className="card contact-grid">
            <div>
              <ul className="contact-list">
                <li>
                  <span className="contact-label">Email:</span>{" "}
                  <a href="mailto:zawminlatt2131@gmail.com">zawminlatt2131@gmail.com</a>
                </li>
                <li>
                  <span className="contact-label">Phone:</span> +65 98850470
                </li>

              </ul>

            </div>


          </div>
        </section>

        <footer className="footer">
          © {new Date().getFullYear()} Zaw Min Lat — All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default App;
