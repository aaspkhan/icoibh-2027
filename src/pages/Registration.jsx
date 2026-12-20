import { conference } from "../data/conference";

export default function Registration() {
  return (
    <div className="page container-sm">
      <h1 className="page-heading dark">Registration</h1>
      <div className="card center">
        <p>
          <strong>Registration details will be updated soon.</strong>
        </p>
        <p>
          Registration fees and the online registration link for {conference.shortName} will be
          announced on this page. Please check back later.
        </p>
      </div>
    </div>
  );
}
