import { useState } from "react";
import "./styles.css";
const apikey = "http://www.omdbapi.com/?i=tt3896198&apikey=f9487144";
export default function App() {
  return (
    <div>
      <TextExpander collapsedNumWords={2} expanded={false}>
        Space travel is the ultimate adventure! Imagine soaring past the stars
        and exploring new worlds. It's the stuff of dreams and science fiction,
        but believe it or not, space travel is a real thing. Humans and robots
        are constantly venturing out into the cosmos to uncover its secrets and
        push the boundaries of what's possible.
      </TextExpander>

      <TextExpander
        collapsedNumWords={20}
        expandButtonText="Show text"
        collapseButtonText="Collapse text"
        buttonColor="#ff6622"
        expanded={false}
      >
        Space travel requires some seriously amazing technology and
        collaboration between countries, private companies, and international
        space organizations. And while it's not always easy (or cheap), the
        results are out of this world. Think about the first time humans stepped
        foot on the moon or when rovers were sent to roam around on Mars.
      </TextExpander>

      <TextExpander expanded={true} className="box" collapsedNumWords={20}>
        Space missions have given us incredible insights into our universe and
        have inspired future generations to keep reaching for the stars. Space
        travel is a pretty cool thing to think about. Who knows what we'll
        discover next!
      </TextExpander>
    </div>
  );
}

function TextExpander({
  children,
  collapsedNumWords,
  expanded,
  expandButtonText = "show more",
  collapseButtonText = "show less",
  buttonColor = "blue",
}) {
  const [isExpanded, setExpanded] = useState(expanded);
  const words = children.trim().split(/\s+/);
  let wordsToDisplay = words.slice(0, collapsedNumWords);
  console.log(words);
  console.log(wordsToDisplay);

  return (
    <div className={isExpanded ? "box" : ""}>
      {isExpanded ? children : `${wordsToDisplay.join(" ")}...`}
      <Button
        setExpanded={setExpanded}
        isExpanded={isExpanded}
        expandButtonText={expandButtonText}
        collapseButtonText={collapseButtonText}
        color={buttonColor}
      />
    </div>
  );
}

function Button({
  setExpanded,
  isExpanded,
  expandButtonText,
  collapseButtonText,
  color,
}) {
  const style = {
    color: color,
    backgroundColor: "white",
    border: "none",
    outline: "none",
    cursor: "pointer",
  };
  return (
    <button style={style} onClick={() => setExpanded((prev) => !prev)}>
      {isExpanded ? collapseButtonText : expandButtonText}
    </button>
  );
}
