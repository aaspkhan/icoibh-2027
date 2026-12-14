import { useState } from "react";
import { advisoryBoard, advisoryIntro } from "../data/conference";
import { PageBanner } from "../components/Common";

const tabs = [
  { key: "international", label: "INTERNATIONAL", col: "COUNTRY" },
  { key: "national", label: "NATIONAL", col: "CITY" },
];

export default function AdvisoryBoard() {
  const [tab, setTab] = useState(tabs[0]);
  return (
    <>
      <PageBanner image="/images/advisory-cover.jpg" title="International Advisory Board" />
      <div className="page container-lg">
        <div className="prose">
          {advisoryIntro.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>

        <div className="tabs" role="tablist">
          {tabs.map((t) => (
            <button
              key={t.key}
              role="tab"
              aria-selected={tab.key === t.key}
              className={"tab" + (tab.key === t.key ? " active" : "")}
              onClick={() => setTab(t)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div className="table-wrap" role="tabpanel">
          <table className="table table-navy">
            <thead>
              <tr>
                <th>NAME</th>
                <th>UNIVERSITY</th>
                <th>{tab.col}</th>
              </tr>
            </thead>
            <tbody>
              {advisoryBoard[tab.key].map(([n, u, c]) => (
                <tr key={n}>
                  <td>{n}</td>
                  <td>{u}</td>
                  <td>{c}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
