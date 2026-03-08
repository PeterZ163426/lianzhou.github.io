import { BookOpen, Brain, Code } from "lucide-react";
import "./services.css";

export default function Services() {
  return (
    <div className="servicesC" id="publications" style={{ marginBottom: "60px" }}>
      <div className="title">     PUBLICATIONS 📄</div>
      <div className="titleGap" />
      <div className="titleGap" />
      <div className="titleSmall">Research Papers</div>
      <div className="containerGap" />
      <div className="titleGap" />
      <div className="container">
        <div className="serviceItem">
          <div className="serviceIcon">
            <Brain size={40} />
          </div>
          <div className="serviceText">
            <div className="text">Domain Contrast Network for ALS Identification</div>
            <div className="textMain">
              Cross-muscle ALS disease identification with EMG signal using domain contrast networks.
            </div>
          </div>
        </div>
        <div className="serviceItem">
          <div className="serviceIcon">
            <BookOpen size={40} />{" "}
          </div>
          <div className="serviceText">
            <div className="text">UMIMO: Universal Unsupervised Learning</div>
            <div className="textMain">
              Mmwave Radar Sensing with MIMO Array Synthesis using universal unsupervised learning.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
