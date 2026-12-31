import type { CSSProperties } from "react";
import GooeyNav from "../gooey-nav/GooeyNav";
import { PROFILE_IDS, PROFILES } from "../../data/profiles";
import type { ProfileId } from "../../types/portfolio";

interface ProfileSwitcherProps {
  activeProfile: ProfileId;
  onChange: (profile: ProfileId) => void;
}

const items = PROFILE_IDS.map((id) => ({ label: PROFILES[id].label }));

// Match the portfolio's existing olive and dark-green palette.
const navStyle = {
  "--gn-frame": "rgba(17, 24, 17, 0.35)",
  "--gn-frame-edge": "var(--color-border)",
  "--gn-frame-highlight": "rgba(245, 241, 225, 0.055)",
  "--gn-frame-shadow": "none",
  "--gn-ink": "var(--color-cream)",
  "--gn-muted": "var(--color-cream-soft)",
} as CSSProperties;

export function ProfileSwitcher({ activeProfile, onChange }: ProfileSwitcherProps) {
  return (
    <div className="profile-switcher" role="group" aria-label="Select a role profile">
      <span className="profile-switcher__label">View for</span>
      <GooeyNav
        items={items}
        activeIndex={PROFILE_IDS.indexOf(activeProfile)}
        theme="dark"
        size="md"
        frame
        color="#b8ba90"
        activeTextColor="#090d09"
        particleCount={15}
        spread={56}
        animationTime={600}
        timeVariance={300}
        gooeyness={0.5}
        wobble={0.5}
        hoverEffect
        style={navStyle}
        onChange={(index) => onChange(PROFILE_IDS[index])}
      />
    </div>
  );
}
