import { aboutUniversity, conference, objectives } from "../data/conference";
import { PageBanner, CheckList } from "../components/Common";

export default function About() {
  return (
    <>
      <PageBanner image="/images/about-cover.jpg" />
      <div className="page container-lg prose">
        <h2>About Our University:</h2>
        <p>{aboutUniversity.university}</p>

        <h2>About the Department of Computer Science and Engineering:</h2>
        <p>{aboutUniversity.department}</p>

        <div className="vm-grid">
          <div className="vm-card">
            <h3>Vision</h3>
            <p>{aboutUniversity.vision}</p>
          </div>
          <div className="vm-card">
            <h3>Mission</h3>
            <p>{aboutUniversity.mission}</p>
          </div>
        </div>

        <h2>{conference.shortName} – Conference Objectives:</h2>
        <CheckList items={objectives} />
      </div>
    </>
  );
}
