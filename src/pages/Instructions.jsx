import { Link } from "react-router-dom";
import { authorGuidelines, conference, registrationGuidelines, tracks } from "../data/conference";
import { CheckList } from "../components/Common";
import { Download } from "../components/Icons";

export default function Instructions() {
  const { templates } = authorGuidelines;
  return (
    <div className="page container-md prose">
      <h2>Paper Submission Instructions:</h2>
      <p>
        While preparing your manuscript, we recommend to copy paste your content directly into the{" "}
        <strong>IET Conference Paper template</strong> (Word or LaTeX, available below).
      </p>
      <p>Maximum Paper size : {authorGuidelines.maxPages} Pages</p>

      <h2>Review Process:</h2>
      <CheckList items={authorGuidelines.reviewProcess} />

      <h2>Publication and Indexing:</h2>
      <p>
        The articles submitted to the {conference.fullName} ({conference.shortName}) will be
        subjected to double-blind peer review by the panel of experts. After review, the selected
        papers will be published as follows:
      </p>
      <CheckList items={authorGuidelines.publication} />

      <h2>Paper Template:</h2>
      <p>
        Authors must prepare the final paper using the <strong>IET Conference Paper template</strong>{" "}
        (two-column format, as used for IET Conference Proceedings).
      </p>
      <div className="template-buttons">
        <a className="btn-navy" href={templates.word} download>
          <Download className="icon-md" /> Download Word Template
        </a>
        <a className="btn-navy" href={templates.latex} download>
          <Download className="icon-md" /> Download LaTeX Template
        </a>
      </div>

      <h2>Best Paper Award:</h2>
      <p>
        One paper from each of the {tracks.length} tracks listed in{" "}
        <Link to="/#callforpapers">Call for Papers</Link> will be selected as Best Paper. The Best
        Papers will be announced at culmination of the conference.
      </p>

      <h2>Registration Guidelines:</h2>
      <CheckList items={registrationGuidelines} />

      <div className="cta-box">
        <h3>Ready to submit your paper?</h3>
        <a
          className="btn btn-blue"
          href={conference.submissionUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Paper Submission
        </a>
      </div>
    </div>
  );
}
