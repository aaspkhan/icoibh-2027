import { Link, useNavigate } from "react-router-dom";
import {
  aboutConference,
  collaborators,
  conference,
  keyDates,
  organizedBy,
  presentation,
  schedule,
  tracks,
} from "../data/conference";
import { SectionTitle, TBA } from "../components/Common";
import Countdown from "../components/Countdown";
import { ArrowRight, Calendar, ChevronRight, Pin } from "../components/Icons";

function Hero() {
  const navigate = useNavigate();
  const { dates } = conference;
  return (
    <section className="hero" style={{ backgroundImage: "url(/images/hero-campus.jpg)" }}>
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1>
          <span>{conference.titleLine1}</span>
          <span>{conference.titleLine2}</span>
        </h1>
        <p className="hero-acronym">({conference.shortName})</p>
        <p className="hero-mode">{conference.mode}</p>
        <p className="hero-collab">
          In collaboration with{" "}
          {collaborators.map((c, i) => (
            <span key={c.name}>
              {i > 0 && " & "}
              <strong>{c.name}</strong>, {c.country}
            </span>
          ))}
        </p>

        <Countdown startsAt={dates.startsAt} endsAt={dates.endsAt} name={conference.shortName} />

        <div className="hero-cards">
          <div className="hero-card">
            <span className="hero-card-icon hero-card-icon--date">
              <Calendar className="icon-md" />
            </span>
            <span className="hero-card-text">
              <span className="hero-card-label">Date</span>
              <span className="hero-card-value">
                {dates.day1.day}
                <sup>{dates.day1.suffix}</sup> &amp; {dates.day2.day}
                <sup>{dates.day2.suffix}</sup> {dates.monthYear}
              </span>
            </span>
          </div>
          <Link to="/reach-us" className="hero-card">
            <span className="hero-card-icon hero-card-icon--venue">
              <Pin className="icon-md" />
            </span>
            <span className="hero-card-text">
              <span className="hero-card-label">Venue</span>
              <span className="hero-card-value">{conference.venueShort}</span>
            </span>
          </Link>
        </div>

        <div className="hero-buttons">
          <a
            className="btn btn-blue"
            href={conference.submissionUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Paper Submission <ArrowRight className="icon-md" />
          </a>
          <button type="button" className="btn btn-pink" onClick={() => navigate("/registration")}>
            Register <ArrowRight className="icon-md" />
          </button>
        </div>

        <div className="hero-proceedings">
          <span>{conference.proceedings.label}</span>
          <a
            href={conference.proceedings.url}
            target="_blank"
            rel="noopener noreferrer"
            className="proceedings-badge"
          >
            <strong>Springer</strong>
            <span>Conference Proceedings</span>
          </a>
        </div>
      </div>
    </section>
  );
}

function OrganizedBy() {
  return (
    <section className="organized">
      <div className="organized-text">
        <h3>Organized By</h3>
        <hr />
        <div>
          {organizedBy.map((l) => (
            <p key={l}>{l}</p>
          ))}
        </div>
        <h3 className="organized-collab-heading">In Collaboration With</h3>
        <hr />
        <div>
          {collaborators.map((c) => (
            <p key={c.name}>
              {c.name}, {c.country}
            </p>
          ))}
        </div>
      </div>
      <img src="/images/organized-by.png" alt="" className="organized-img" />
    </section>
  );
}

function About() {
  return (
    <section className="section scroll-target" id="about">
      <SectionTitle first="ABOUT THE" second="CONFERENCE" />
      <div className="about-grid">
        <div>
          <ul className="about-list">
            {aboutConference.map((p) => (
              <li key={p.slice(0, 20)}>{p}</li>
            ))}
          </ul>
          <Link to="/about" className="btn-pill">
            Read More
          </Link>
        </div>
        <div className="video-wrap">
          <iframe
            src={conference.aboutVideo}
            title="SRM IST Tiruchirappalli campus video"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function CallForPapers() {
  const subTracks = tracks.reduce((n, t) => n + t.topics.length, 0);
  return (
    <section className="section section-grey scroll-target" id="callforpapers">
      <SectionTitle first="CALL FOR" second="PAPERS" />
      <p className="cfp-count">
        {tracks.length} Tracks | {subTracks} Sub-Tracks
      </p>
      <div className="tracks">
        {tracks.map((t, i) => (
          <div className="track" key={t.title}>
            <h3>
              Track {i + 1}: {t.title}
            </h3>
            <ul>
              {t.topics.map((topic) => (
                <li key={topic}>
                  <ChevronRight className="icon-md" />
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function KeyDates() {
  return (
    <section className="section scroll-target" id="dates">
      <div className="keydates-head">
        <span className="keydates-icon">
          <Calendar />
        </span>
        <SectionTitle first="KEY" second="DATES" className="no-margin" />
      </div>
      <ol className="keydates">
        {keyDates.map((d, i) => (
          <li key={d.label}>
            <span className="keydate-num">{i + 1}</span>
            <span>
              {d.label}:{" "}
              {d.date ? (
                <strong className={d.highlight ? "" : "keydate-red"}>{d.date}</strong>
              ) : (
                <TBA />
              )}
              {d.original && <s className="keydate-old">{d.original}</s>}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}

function Schedule() {
  return (
    <section className="section scroll-target" id="schedule">
      <SectionTitle first="PROGRAM" second="SCHEDULE" />
      <div className="container-md">
        {schedule.map((day) => (
          <div key={day.title} className="schedule-day">
            <h3>{day.title}</h3>
            <div className="table-wrap">
              <table className="table">
                <thead>
                  <tr>
                    <th>Time</th>
                    <th>Event</th>
                  </tr>
                </thead>
                <tbody>
                  {day.rows.map(([time, ev]) => (
                    <tr key={time}>
                      <td>{time}</td>
                      <td>{ev}</td>
                    </tr>
                  ))}
                  <tr className="row-strong">
                    <td colSpan={2}>{day.closing}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ))}
        <div className="presentation-info">
          <p>
            Presentation Time: <strong>{presentation.time}</strong>
          </p>
          <p>
            Presentation Format: <strong>{presentation.format}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}

function Venue() {
  return (
    <section className="section scroll-target" id="venue">
      <SectionTitle first="VENUE" second="DETAILS" />
      <div className="map-wrap">
        <iframe
          src={conference.mapEmbed}
          title="SRM IST Tiruchirappalli on Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>
      <div className="center">
        <Link to="/reach-us" className="btn-pill">
          View Contact
        </Link>
      </div>
    </section>
  );
}

function Speakers() {
  return (
    <section
      className="speakers-banner"
      style={{ backgroundImage: "url(/images/meet-speakers-bg.png)" }}
    >
      <h2>Meet Our Speakers</h2>
      <p>
        Plenary presentations featuring eminent researchers will elucidate cross-disciplinary and
        swiftly evolving topics central to this conference's agenda.
      </p>
      <Link to="/program#keynote" className="btn-pill">
        Read More
      </Link>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <OrganizedBy />
      <About />
      <CallForPapers />
      <KeyDates />
      <Schedule />
      <Venue />
      <Speakers />
    </>
  );
}
