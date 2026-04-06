import "../index.css";
import { CiBookmark } from "react-icons/ci";
const Card = (props) => {
  return (
    <div className="card">
      {/* Top info */}
      <div className="top">
        <img src={props.brandLogo} alt="amazoneLogo" />
        <button className="flex items-center gap-1 text-amber-400 mb-2.5">
          save
          <CiBookmark />
        </button>
      </div>

      {/* Center Info */}
      <div className="center">
        <h2>
          {props.companyName} <span>{props.datePosted}</span>
        </h2>
        <h1 className="text-3xl text-black font-bold">
          {props.post} <br /> Designer
        </h1>
        <button className="last-btn"> {props.tag1} </button>
        <button className="last-btn"> {props.tag2} </button>
      </div>
      {/* Bottom Info */}
      <div className="bottom">
        <div className="rates">
          <h2 className="value">
            {props.pay}
            <br />
            <span> {props.location} </span>
          </h2>
        </div>
        <button className="apply-btn">Apply Now</button>
      </div>
    </div>
  );
};

export default Card;
