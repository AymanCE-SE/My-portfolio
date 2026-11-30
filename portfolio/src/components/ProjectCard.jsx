import React, { useId, useState } from "react";
import { Card, Carousel, Modal } from "react-bootstrap";
import { FaArrowRight, FaGithub, FaExternalLinkAlt, FaVideo } from "react-icons/fa";
import '../styles/ProjectCard.css';

export default function ProjectCard({ title, description, details = [], technologies, demo, github, video, image, images, featured, credentials }) {
  const [showDetails, setShowDetails] = useState(false);
  const modalTitleId = useId();
  const projectImages = images?.length ? images : image ? [image] : [];

  return (
    <article className={`project-card-wrapper reveal-on-scroll ${featured ? "project-card-featured" : ""}`}>
      <Card className="project-card">
        {image && (
          <img
            src={image}
            alt={`${title} project preview`}
            className="project-img"
            loading={featured ? "eager" : "lazy"}
            decoding="async"
          />
        )}
        <Card.Body className="project-card-body">
          {featured && <span className="featured-label">Featured project</span>}
          <Card.Title className="project-title">{title}</Card.Title>
          <Card.Text className="project-desc">{description}</Card.Text>
          <ul className="project-technologies" aria-label={`Technologies used in ${title}`}>
            {technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
          <button type="button" className="project-details-btn" onClick={() => setShowDetails(true)}>
            View project details <FaArrowRight aria-hidden="true" />
          </button>
          <div className="project-links">
            {demo && <a href={demo} target="_blank" rel="noopener noreferrer" className="card-link"><FaExternalLinkAlt aria-hidden="true" /> Live site</a>}
            {github && <a href={github} target="_blank" rel="noopener noreferrer" className="card-link card-link-secondary"><FaGithub aria-hidden="true" /> Code</a>}
            {video && <a href={video} target="_blank" rel="noopener noreferrer" className="card-link card-link-secondary"><FaVideo aria-hidden="true" /> Video</a>}
          </div>
        </Card.Body>
      </Card>

      <Modal
        show={showDetails}
        onHide={() => setShowDetails(false)}
        centered
        scrollable
        size="lg"
        aria-labelledby={modalTitleId}
        dialogClassName="project-modal-dialog"
        contentClassName="project-modal"
      >
        <Modal.Header closeButton closeLabel="Close project details">
          <div className="project-modal-heading">
            <span className="project-modal-kicker">
              {featured ? "Featured project" : "Project case study"}
            </span>
            <Modal.Title id={modalTitleId}>{title}</Modal.Title>
          </div>
        </Modal.Header>
        <Modal.Body>
          {projectImages.length > 0 && (
            <Carousel
              className="project-carousel"
              interval={null}
              touch
              indicators={projectImages.length > 1}
              controls={projectImages.length > 1}
              aria-label={`${title} screenshots`}
            >
              {projectImages.map((projectImage, index) => (
                <Carousel.Item key={index}>
                  <img
                    src={projectImage}
                    alt={`${title} screenshot ${index + 1}`}
                    decoding="async"
                  />
                </Carousel.Item>
              ))}
            </Carousel>
          )}
          <section className="project-modal-section" aria-labelledby={`${modalTitleId}-overview`}>
            <h3 id={`${modalTitleId}-overview`} className="project-modal-section-title">
              Overview
            </h3>
            <p className="project-modal-description">{description}</p>
            <ul className="project-modal-technologies" aria-label={`Technologies used in ${title}`}>
              {technologies.map((technology) => <li key={technology}>{technology}</li>)}
            </ul>
          </section>
          {details.length > 0 && (
            <section className="project-modal-section" aria-labelledby={`${modalTitleId}-work`}>
              <h3 id={`${modalTitleId}-work`} className="project-modal-section-title">
                What I built
              </h3>
              <ul className="project-detail-list">
                {details.map((detail) => <li key={detail}>{detail}</li>)}
              </ul>
            </section>
          )}

          {credentials && credentials.length > 0 && (
            <section className="project-credentials" aria-labelledby={`${modalTitleId}-access`}>
              <h3 id={`${modalTitleId}-access`} className="project-modal-section-title">
                Demo access
              </h3>
              <ul>
                {credentials.map((cred, index) => (
                  <li key={index}>
                    <strong>{cred.role}:</strong>{" "}
                    <span className="cred-email">{cred.email}</span>
                    <code>{cred.password}</code>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <div className="project-modal-links">
            {demo && <a href={demo} target="_blank" rel="noopener noreferrer" className="card-link"><FaExternalLinkAlt aria-hidden="true" /> Live site</a>}
            {github && <a href={github} target="_blank" rel="noopener noreferrer" className="card-link card-link-secondary"><FaGithub aria-hidden="true" /> Code</a>}
            {video && <a href={video} target="_blank" rel="noopener noreferrer" className="card-link card-link-secondary"><FaVideo aria-hidden="true" /> Video</a>}
          </div>
        </Modal.Body>
      </Modal>
    </article>
  );
}