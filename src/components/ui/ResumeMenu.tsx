import { CONTACT } from "../../data/portfolio";

interface ResumeMenuProps {
  placement?: "hero" | "footer";
  onSelect?: () => void;
}

export function ResumeMenu({ placement = "footer", onSelect }: ResumeMenuProps) {
  return (
    <details className={`resume-menu resume-menu--${placement}`}>
      <summary className={placement === "hero" ? "hero__resume" : undefined}>
        Resume
        {placement === "hero" && (
          <span className="hero__resume-icon" aria-hidden="true">
            <svg viewBox="0 0 12 12" focusable="false">
              <path d="M3 9 9 3M4 3h5v5" />
            </svg>
          </span>
        )}
      </summary>
      <div className="resume-menu__options">
        {CONTACT.resumes.map(({ label, url }) => (
          <a key={label} href={url} target="_blank" rel="noreferrer" onClick={(event) => {
            event.currentTarget.closest("details")?.removeAttribute("open");
            onSelect?.();
          }}>
            {label} · PDF
          </a>
        ))}
      </div>
    </details>
  );
}
