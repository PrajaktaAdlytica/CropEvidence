import React from "react";
import "./team.css";

const people = [
  {
    "name": "Mila Zlateva",
    "role": "Agronomy Workflow Lead",
    "bio": "Maps how observations from the field reach a reviewer with enough context to decide what deserves a closer look.",
    "image": "/team-portraits/mila-zlateva.jpg"
  },
  {
    "name": "Veselin Radunov",
    "role": "Field Evidence Lead",
    "bio": "Defines how coverage gaps and source quality stay visible when teams compare evidence across fields.",
    "image": "/team-portraits/veselin-radunov.jpg"
  }
];

export function Team({ standalone = false }) {
  const Heading = standalone ? "h1" : "h2";
  return (
    <section className="portfolio-team team-cropevidence" id="team" aria-labelledby="team-heading">
      <div className="portfolio-team-inner">
        <header className="portfolio-team-intro">
          <p className="portfolio-team-location">Sofia, Bulgaria</p>
          <Heading className="portfolio-team-heading" id="team-heading">Meet the CropEvidence team</Heading>
          <p>The perspectives behind CropEvidence’s work on field observations, uncertainty, and agronomy review.</p>
        </header>
        <ul className="portfolio-team-profiles" role="list">
          {people.map(({ name, role, bio, image }) => (
            <li key={name}>
              <article className="portfolio-team-profile">
                <div className="portfolio-team-photo">
                  <img src={image} alt="" width="508" height="824" loading="lazy" decoding="async" />
                </div>
                <div className="portfolio-team-copy">
                  <h3>{name}</h3>
                  <p className="portfolio-team-role">{role}</p>
                  <p>{bio}</p>
                </div>
              </article>
            </li>
          ))}
        </ul>
        {!standalone && (
          <p className="portfolio-team-page-link">
            <a href="/team/">View the Team page <span aria-hidden="true">↗</span></a>
          </p>
        )}
        <p className="portfolio-team-note">Fictional team profiles with generated portraits.</p>
      </div>
    </section>
  );
}
