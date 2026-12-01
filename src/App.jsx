import { useEffect, useState } from "react";
import { siteData } from "./data/siteData";

const PROJECTS_ROUTE = "#/projects";

const getPageFromHash = () =>
  window.location.hash === PROJECTS_ROUTE ? "projects" : "home";

const sortProjectsByLastCommit = (projects = []) =>
  [...projects].sort((projectA, projectB) => {
    const dateA = projectA.lastCommitDate
      ? new Date(projectA.lastCommitDate).getTime()
      : 0;
    const dateB = projectB.lastCommitDate
      ? new Date(projectB.lastCommitDate).getTime()
      : 0;

    return dateB - dateA;
  });

const isExternalLink = (href = "") =>
  href.startsWith("http://") ||
  href.startsWith("https://") ||
  href.startsWith("mailto:");

function SmartLink({ href, label, className }) {
  if (!href || !label) {
    return null;
  }

  const external = isExternalLink(href);

  return (
    <a
      className={className}
      href={href}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      {label}
    </a>
  );
}

function SectionHeading({ eyebrow, title }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </div>
  );
}

function AffiliationGrid({ affiliations }) {
  return (
    <div className="affiliation-grid" aria-label="Affiliations and profiles">
      {affiliations.map((affiliation) => (
        <article className="affiliation-card" key={affiliation.title}>
          <p className="affiliation-role">{affiliation.role}</p>
          <h3 className="affiliation-title">{affiliation.title}</h3>
          <p className="affiliation-description">{affiliation.description}</p>
          <div className="affiliation-links">
            {affiliation.links.map((link) => (
              <SmartLink
                className="text-link"
                href={link.href}
                key={`${affiliation.title}-${link.label}`}
                label={link.label}
              />
            ))}
          </div>
        </article>
      ))}
    </div>
  );
}

function SkillsSnapshot({ highlights, groups, researchStrengths, summary }) {
  return (
    <section className="section skills-section reveal delay-2" id="skills">
      <div className="skills-intro">
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Robotics, software, hardware, and research.</h2>
        </div>
        <p className="skills-summary">{summary}</p>
      </div>

      <div className="skills-highlight-row" aria-label="Core strengths">
        {highlights.map((highlight) => (
          <span className="skill-highlight" key={highlight}>
            {highlight}
          </span>
        ))}
      </div>

      <div className="skills-grid">
        {groups.map((group) => (
          <article className="skill-card" key={group.title}>
            <h3 className="skill-card-title">{group.title}</h3>
            <div className="skill-list" aria-label={`${group.title} skills`}>
              {group.skills.map((skill) => (
                <span className="skill-chip" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="research-strip">
        <p className="subsection-label">Research Strengths</p>
        <div className="skill-list" aria-label="Research strengths">
          {researchStrengths.map((strength) => (
            <span className="skill-chip skill-chip-research" key={strength}>
              {strength}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProjectHighlights({ highlights }) {
  if (!highlights?.length) {
    return null;
  }

  return (
    <ul className="project-highlights">
      {highlights.map((highlight) => (
        <li key={highlight}>{highlight}</li>
      ))}
    </ul>
  );
}

function ProjectVideo({ project }) {
  if (!project.videoEmbedUrl) {
    return null;
  }

  return (
    <div className="project-media">
      <iframe
        className="project-video"
        src={project.videoEmbedUrl}
        title={project.videoTitle ?? project.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </div>
  );
}

function ProjectCard({ project, compact = false, showTitle = false }) {
  return (
    <article className={`project-card${compact ? " project-card-compact" : ""}`}>
      <div className="project-meta">
        <span className="pill">{project.status}</span>
        <span className="project-year">
          {[project.year, project.lastCommit].filter(Boolean).join(" - ")}
        </span>
      </div>

      {showTitle ? <h3 className="project-card-title">{project.title}</h3> : null}

      {project.summary ? <p className="project-summary">{project.summary}</p> : null}
      <ProjectHighlights highlights={project.highlights} />
      {project.impact ? <p className="project-impact">{project.impact}</p> : null}

      <ProjectVideo project={project} />

      {project.tags?.length ? (
        <div className="tag-row" aria-label="Project tags">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      ) : null}

      {project.links?.length ? (
        <div className="project-link-row">
          {project.links.map((link) => (
            <SmartLink
              className="text-link"
              href={link.href}
              key={`${project.title}-${link.label}`}
              label={link.label}
            />
          ))}
        </div>
      ) : (
        <SmartLink
          className="text-link"
          href={project.href}
          label={project.linkLabel}
        />
      )}
    </article>
  );
}

function ProjectsPage({ projects, intro }) {
  return (
    <div className="page-shell" id="top">
      <header className="hero section reveal delay-1">
        <div className="topbar">
          <a className="brand-mark" href="#top" aria-label="Back to profile">
            Profile
          </a>
          <nav className="top-nav" aria-label="Main navigation">
            <a href="#skills">Skills</a>
            <a href="#project">Latest Project</a>
            <a href="#papers">Papers</a>
            <a href="#passions">Passions</a>
          </nav>
        </div>

        <div className="subpage-copy">
          <p className="eyebrow">Projects</p>
          <h1>Projects</h1>
          {intro ? <p className="hero-intro">{intro}</p> : null}

          {projects.map((project) => (
            <div className="subpage-project" key={`${project.title}-${project.year}`}>
              <div className="project-meta">
                <span className="pill">{project.status}</span>
                <span className="project-year">
                  {[project.year, project.lastCommit].filter(Boolean).join(" - ")}
                </span>
              </div>

              <h2 className="subpage-project-title">{project.title}</h2>

              <div className="subpage-project-layout">
                <div className="subpage-project-copy">
                  <p className="project-summary">{project.summary}</p>
                  <ProjectHighlights highlights={project.highlights} />
                  {project.impact ? <p className="project-impact">{project.impact}</p> : null}
                </div>

                {project.image ? (
                  <figure className="subpage-project-media">
                    <img src={project.image} alt={project.imageAlt ?? project.title} />
                  </figure>
                ) : null}
              </div>

              <ProjectVideo project={project} />

              {project.tags?.length ? (
                <div className="tag-row" aria-label="Project tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              ) : null}

              {project.links?.length ? (
                <div className="project-link-row">
                  {project.links.map((link) => (
                    <SmartLink
                      className="text-link"
                      href={link.href}
                      key={`${project.title}-${link.label}`}
                      label={link.label}
                    />
                  ))}
                </div>
              ) : null}
            </div>
          ))}

          <div className="subpage-actions">
            <SmartLink
              className="button button-secondary"
              href="#project"
              label="Back to main page"
            />
          </div>
        </div>
      </header>
    </div>
  );
}

export default function App() {
  const {
    featuredProject: configuredFeaturedProject,
    affiliations = [],
    intro,
    kicker,
    name,
    passions,
    papers,
    photoCaption,
    primaryLink,
    projects = [],
    projectsIntro,
    profileImage,
    profileImageAlt,
    quickFacts,
    researchStrengths = [],
    role,
    secondaryLink,
    skillGroups = [],
    skillHighlights = [],
    skillSummary,
  } = siteData;
  const [page, setPage] = useState(getPageFromHash);
  const fallbackProject = {
    title: "Add your first project",
    status: "Coming soon",
    year: "",
    summary:
      "Add at least one project in src/data/siteData.js to feature it here on the landing page.",
    impact: "",
    tags: [],
  };
  const featuredProject = configuredFeaturedProject ?? projects[0] ?? fallbackProject;
  const projectArchive = sortProjectsByLastCommit(
    configuredFeaturedProject ? projects : projects.slice(1),
  );

  useEffect(() => {
    const handleHashChange = () => setPage(getPageFromHash());

    window.addEventListener("hashchange", handleHashChange);
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  useEffect(() => {
    document.title =
      page === "projects" ? `${name} | Projects` : `${name} | Profile Page`;
  }, [name, page]);

  useEffect(() => {
    if (page !== "home") {
      return;
    }

    const hash = window.location.hash;

    if (!hash || hash.startsWith("#/")) {
      return;
    }

    requestAnimationFrame(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    });
  }, [page]);

  if (page === "projects") {
    return <ProjectsPage intro={projectsIntro} projects={projectArchive} />;
  }

  return (
    <div className="page-shell" id="top">
      <header className="hero section reveal delay-1">
        <div className="topbar">
          <a className="brand-mark" href="#top" aria-label="Back to top">
            Profile
          </a>
          <nav className="top-nav" aria-label="Main navigation">
            <a href="#skills">Skills</a>
            <a href="#project">Latest Project</a>
            <a href="#papers">Papers</a>
            <a href="#passions">Passions</a>
          </nav>
        </div>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">{kicker}</p>
            <h1>{name}</h1>
            <p className="hero-role">{role}</p>
            <p className="hero-intro">{intro}</p>

            <div className="hero-actions">
              <SmartLink
                className="button button-primary"
                href={primaryLink.href}
                label={primaryLink.label}
              />
              <SmartLink
                className="button button-secondary"
                href={secondaryLink.href}
                label={secondaryLink.label}
              />
            </div>

            <ul className="quick-facts" aria-label="Highlights">
              {quickFacts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>

          <aside className="portrait-card reveal delay-2">
            <div className="portrait-frame">
              <img src={profileImage} alt={profileImageAlt} />
            </div>
            <p className="portrait-caption">{photoCaption}</p>
          </aside>
        </div>

        <AffiliationGrid affiliations={affiliations} />
      </header>

      <main>
        <SkillsSnapshot
          groups={skillGroups}
          highlights={skillHighlights}
          researchStrengths={researchStrengths}
          summary={skillSummary}
        />

        <section className="section reveal delay-2" id="project">
          <SectionHeading eyebrow="Latest Project" title={featuredProject.title} />

          <ProjectCard project={featuredProject} />

          {projectArchive.length > 0 ? (
            <div className="section-actions">
              <SmartLink
                className="button button-secondary"
                href={PROJECTS_ROUTE}
                label="Check out more projects"
              />
            </div>
          ) : null}
        </section>

        <section className="section reveal delay-3" id="papers">
          <SectionHeading
            eyebrow="Selected Papers"
            title="Research and writing worth highlighting."
          />

          <div className="papers-grid">
            {papers.map((paper) => (
              <article
                className={`paper-card${paper.firstAuthor ? " paper-card-featured" : ""}`}
                key={`${paper.title}-${paper.year}`}
              >
                <div className="paper-meta">
                  <span>{paper.venue}</span>
                  <span>&bull;</span>
                  <span>{paper.year}</span>
                  {paper.firstAuthor ? <span className="paper-badge">First author</span> : null}
                </div>
                <h3 className="paper-title">
                  {paper.href ? (
                    <a
                      className="paper-title-link"
                      href={paper.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {paper.title}
                    </a>
                  ) : (
                    paper.title
                  )}
                </h3>
                <p className="paper-description">{paper.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section reveal delay-4" id="passions">
          <SectionHeading
            eyebrow="Passions"
            title="The ideas and communities that keep me curious."
          />

          <div className="passions-grid">
            {passions.map((passion) => (
              <article className="passion-card" key={passion.title}>
                {passion.image ? (
                  <div className="passion-card-media">
                    <img
                      className="passion-card-image"
                      src={passion.image}
                      alt={passion.imageAlt ?? passion.title}
                    />
                  </div>
                ) : null}
                <h3 className="passion-title">{passion.title}</h3>
                <p className="passion-description">{passion.description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

    </div>
  );
}
