import { conference, contacts } from "../data/conference";
import { Mail, Phone, Pin, User } from "../components/Icons";

function ContactGroup({ group }) {
  return (
    <div>
      <h2>{group.title}</h2>
      {group.people.map((p) => (
        <div className="contact-person" key={p.name}>
          <p>
            <User className="icon-sm" /> {p.name}
          </p>
          {p.role && <p className="contact-role">{p.role}</p>}
          <a href={`tel:${p.phone.replace(/\s/g, "")}`}>
            <Phone className="icon-sm" /> {p.phone}
          </a>
        </div>
      ))}
    </div>
  );
}

export default function ReachUs() {
  return (
    <div className="page-grey">
      <div className="page container-xl reach-grid">
        <div className="contact-card">
          <h1>Contact Information</h1>
          <div className="contact-groups">
            <ContactGroup group={contacts.chairs} />
            <ContactGroup group={contacts.convenors} />
          </div>
          <hr />
          <a className="contact-line" href={`mailto:${conference.contactEmail}`}>
            <Mail className="icon-md" /> {conference.contactEmail}
          </a>
          <div className="contact-line">
            <Pin className="icon-md" />
            <div>
              <strong>{contacts.address[0]}</strong>
              {contacts.address.slice(1).map((l) => (
                <p key={l}>{l}</p>
              ))}
            </div>
          </div>
          <span className="contact-blob blob-1" />
          <span className="contact-blob blob-2" />
        </div>
        <div className="reach-map">
          <iframe
            src={conference.mapEmbed}
            title="SRM IST Tiruchirappalli on Google Maps"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
      </div>
    </div>
  );
}
