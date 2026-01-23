import PropTypes from "prop-types";
function UserGreetings(props) {
  //   if (props.isLoggedIn) {
  //     return (
  //       <>
  //         <h2>Welcome {props.userName}</h2>
  //       </>
  //     );
  //   } else {
  //     return (
  //       <>
  //         <h2>Please Log In to continue.</h2>
  //       </>
  //     );
  //   }
  // //  we can do the same using ternary operator
  //   return props.isLoggedIn ? (
  //     <h2 className="welcomeMsg">Welcome {props.userName}</h2>
  //   ) : (
  //     <h2 className="loginPrompt">Please Log In to continue.</h2>
  //   );
  // // or
  const welcomeMsg = <h2 className="welcomeMsg">Welcome {props.userName}</h2>;
  const loginPrompt = (
    <h2 className="loginPrompt">Plase Log In to continue.</h2>
  );

  return props.isLoggedIn ? welcomeMsg : loginPrompt;
}
UserGreetings.proptypes = {
  isLoggedIn: PropTypes.bool,
  userName: PropTypes.string,
};
UserGreetings.defaultProps = {
  isLoggedIn: false,
  userName: "Guest",
};

export default UserGreetings;
