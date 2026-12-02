import starIcon from "../../../../assets/icons/Star.svg";

// Messages shown in the marquee strip
const ITEMS = ["Free delivery", "Support 7 days a week"];

// How many times the items repeat inside one group.
// Increase this if you see empty space on very wide screens.
const REPEAT = 4;

// One group = pills + star icons repeated REPEAT times.
// The group is rendered twice so the loop looks seamless.
function Group({ hidden = false }) {
  return (
    <div className="marquee__group" aria-hidden={hidden}>
      {Array.from({ length: REPEAT }).flatMap((_, i) =>
        ITEMS.flatMap((text, j) => [
          <span className="marquee__pill" key={`t-${i}-${j}`}>
            {text}
          </span>,
          <img
            className="marquee__icon"
            src={starIcon}
            alt=""
            key={`s-${i}-${j}`}
          />,
        ]),
      )}
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee">
      <div className="marquee__track">
        <Group />
        {/* Duplicate group, hidden from screen readers to avoid reading twice */}
        <Group hidden />
      </div>
    </div>
  );
}
