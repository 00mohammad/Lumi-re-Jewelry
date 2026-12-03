import { Fragment } from "react";
import { features } from "../../constants/features.js";
import { asset } from "../../utils/asset.js";

// One row of messages separated by stars
function FeaturesList({ duplicate = false }) {
  const props = duplicate
    ? { "aria-hidden": "true" }
    : { "aria-label": "Shopping benefits" };

  return (
    <div className="features-list" {...props}>
      {features.map((text) => (
        <Fragment key={text}>
          <img className="feature-star-icon" src={asset("icons/Star.svg")} alt="" aria-hidden="true" />
          <p>{text}</p>
        </Fragment>
      ))}
    </div>
  );
}

export default function FeaturesBar() {
  return (
    <section className="features-bar">
      <div className="features-track">
        <FeaturesList />
        {/* Duplicate row so the CSS animation loops without a gap */}
        <FeaturesList duplicate />
      </div>
    </section>
  );
}
