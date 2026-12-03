import { asset } from "../../utils/asset.js";

// Brand logo: "header" (default) or "footer" (white icon)
export default function Logo({ variant = "header" }) {
  if (variant === "footer") {
    return (
      <div className="footer-logo">
        <img src={asset("icons/logo-w.svg")} alt="" aria-hidden="true" />
        <span>Sun</span>
      </div>
    );
  }

  return (
    <div className="logo">
      <img className="logo-icon" src={asset("icons/logo.svg")} alt="" />
      <span className="logo-name">Sun</span>
    </div>
  );
}
