import { conference } from "../data/conference";

export default function Submissions() {
  return (
    <div className="page container-sm">
      <h1 className="page-heading dark">Paper Submission</h1>
      <div className="card center">
        <p>
          The Microsoft CMT service was used for managing the peer-reviewing process for this
          conference. This service was provided for free by Microsoft and they bore all expenses,
          including costs for Azure cloud services as well as for software development and support.
        </p>
        <a
          className="btn-navy rounded"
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
