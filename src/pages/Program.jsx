import { committee, speakers } from "../data/conference";
import { TBA } from "../components/Common";

const TITLES = /^(prof|dr|mr|ms|mrs)\.?$/i;

function initials(name) {
  const parts = name.split(/\s+/).filter((w) => !TITLES.test(w));
  return (parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase();
}

function SpeakerCard({ s }) {
  return (
    <article className="speaker-card">
      <div className="speaker-photo">
        {s.image ? (
          <img src={s.image} alt={s.name} loading="lazy" />
        ) : (
          <span className="speaker-initials" aria-hidden="true">
            {initials(s.name)}
          </span>
        )}
      </div>
      <h3>{s.name}</h3>
      {s.lines.map((l) => (
        <p
          key={l.text}
          className={(l.strong ? "speaker-role" : "") + (l.italic ? " speaker-italic" : "")}
        >
          {l.text}
        </p>
      ))}
      {s.email && <a href={`mailto:${s.email}`}>{s.email}</a>}
      {s.linkedin && (
        <a href={s.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn profile
        </a>
      )}
    </article>
  );
}

function Group({ title, items }) {
  return (
    <div className="committee-group">
      <h3>{title}:</h3>
      <ul className="dot-list">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </div>
  );
}

function PeopleTable({ title, rows }) {
  return (
    <div className="committee-group">
      <h3>{title}:</h3>
      <div className="table-wrap">
        <table className="table table-navy">
          <thead>
            <tr>
              <th>NAME</th>
              <th>DESIGNATION</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([n, d]) => (
              <tr key={n}>
                <td>{n}</td>
                <td>{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function Program() {
  return (
    <div className="page-grey">
      <section className="page container-xl scroll-target" id="keynote">
        <h1 className="page-heading">KEYNOTE SPEAKERS</h1>
        {speakers.length ? (
          <div className="speaker-grid">
            {speakers.map((s) => (
              <SpeakerCard key={s.name} s={s} />
            ))}
          </div>
        ) : (
          <p className="center">
            <TBA />
          </p>
        )}
      </section>

      <section className="page container-xl scroll-target" id="organizers">
        <h1 className="page-heading">ORGANISING COMMITTEE</h1>
        <Group title="Vice Patron" items={committee.vicePatron} />
        <Group title="Chief Patron" items={committee.chiefPatron} />
        <Group title="Patron" items={committee.patron} />
        <Group title="Conference Chair" items={committee.chair} />
        <Group title="Conference Co-chair" items={committee.coChair} />
        <Group title="Convenors" items={committee.convenors} />
        <div id="committee" className="scroll-target">
          <PeopleTable title="Technical Chair" rows={committee.technicalChair} />
        </div>
        <PeopleTable title="Conference Treasurers" rows={committee.treasurers} />
        <PeopleTable title="Committee Members" rows={committee.members} />
      </section>

      <section className="page container-xl scroll-target" id="students">
        <h1 className="page-heading">ORGANISING COMMITTEE (STUDENTS)</h1>
        <div className="student-grid">
          {committee.students.map(([n, cls]) => (
            <div key={n} className="student-card">
              {n} <span>({cls})</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
