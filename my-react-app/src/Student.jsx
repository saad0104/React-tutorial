import React from "react";
import PropTypes from "prop-types";

function Student(props) {
  return (
    <>
      <div className="student">
        <p>Name: {props.name}</p>
        <p>Age : {props.age}</p>
        <p>
          Is she beautiful? :{" "}
          {props.isBeautiful ? "Yes, She is." : "No, she is gross."}
        </p>
      </div>
    </>
  );
}

Student.propTypes = {
  name: PropTypes.string,
  age: PropTypes.number,
  isBeautiful: PropTypes.bool,
};
Student.defaultProps = {
  name: "Guest",
  age: 0,
  isBeautiful: false,
};
export default Student;
