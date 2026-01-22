import ProfilePic from "./assets/resizecom_jon.jpg";

function Card() {
  return (
    <div className="card">
      <img
        className="profilePic"
        src={ProfilePic}
        alt="image of Jon Snow."
      ></img>
      <h2>Knows Nothing.</h2>
      <p>This is Jon Snow.</p>
    </div>
  );
}

export default Card;
