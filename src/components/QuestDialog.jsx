import { TypewriterText } from "./TypewriterText.jsx";

export function QuestDialog({ project, open, style, onClose }) {
  if (!open || !project) return null;

  return (
    <div className="quest-dialog" style={style}>
      <div className="quest-dialog-top">
        <span className="quest-dialog-title">{`[ RANK ${project.rank} QUEST ]`}</span>
        <button
          className="quest-dialog-close"
          type="button"
          onClick={onClose}
          aria-label="Close"
        >
          ✕
        </button>
      </div>

      <div className="quest-dialog-media" style={{ background: project.imgBg }}>
        <div className="quest-dialog-media-icon" aria-hidden="true">
          {project.icon}
        </div>
        <div className="quest-dialog-media-label" aria-hidden="true">
          {project.name}
        </div>
      </div>

      <div className="quest-dialog-body">
        <div className="quest-dialog-section">QUEST NAME</div>
        <div className="quest-dialog-name">{project.name}</div>

        <div className="quest-dialog-section">DESCRIPTION</div>
        <TypewriterText
          key={`${project.name}:${project.desc}`}
          text={project.desc}
          speed={12}
          className="quest-dialog-desc"
        />

        <div className="quest-tags" aria-label="Tags">
          {project.tags.map((t) => (
            <span key={t} className="quest-tag">
              {t}
            </span>
          ))}
        </div>

        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="quest-dialog-link"
          >
            ▶ LIVE SITE
          </a>
        )}
      </div>
    </div>
  );
}

