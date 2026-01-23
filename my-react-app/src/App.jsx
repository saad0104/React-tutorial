// ############  1. Components Basic  ################

import UserGreetings from "./UserGreeting";

// import Header from "./Header.jsx";
// import Footer from "./Footer.jsx";
// import Food from "./Food.jsx";

// function App() {
//   //   return <Header></Header>;
//   return (
//     <>
//       <Header /> {/* This is a component. */}
//       <Food />
//       <Footer />
//     </>
//   );
// }

// export default App;

// ..
//.
//.
// ############### 2. Card Components  #######################
// import Card from "./Card.jsx";

// function App() {
//   return (
//     <>
//       <Card />
//       <Card />
//       <Card />
//       <Card />
//       <Card />
//     </>
//   );
// }

// export default App;

// .
// .
// #############3. Style React Component with CSS(without external framework like Tailwind)  ###############

// // 1. External - styling with the className in the index.css
// // 2. Module - dedicated css stylesheet for each component
// // 3. Inline - styling inside App.jsx

// // import Button from "./Button.jsx"; //external
// // import Button from "./Button/Button.jsx";   // module
// // no import for Inline
// function App() {
//   // Inline starts
//   // different than css - > CamelCase property name, values are string and comma seperated
//   const styles = {
//     backgroundColor: "hsl(200, 100%, 50%)",
//     color: "white",
//     padding: "10px 20px",
//     borderRadius: "5px",
//     border: "none",
//     cursor: "pointer",
//   };
//   return <button style={styles}>Click Here Inline</button>;
//   // Inline ends

//   // return (
//   //   <>
//   //     <Button />
//   //   </>
//   // );
// }

// export default App;
//.
//.

//.

//.
// ##################### 4. Props  #################
// Short form of properties, this is the mechanism of passing data from parent to child component.
// Read only properties that are shared between components.
// A parent component can send data to a child component.
// <component key=value />
// ##### PropTypes --> A mechanism to ensure the passed values
//                      are in correct datatype.
// ######## Default Props  -->> Dafault values for props incase they are not passed from the
//                          parent component.

// import Student from "./Student.jsx";
// function App() {
//   return (
//     <>
//       <Student name="Sansa Stark" age={17} isBeautiful={true} />
//       <Student name="Red Woman" age={30} isBeautiful={true} />
//       <Student name="Cersie Lannister" age={35} isBeautiful={true} />
//       <Student name="Lysa Arryn" age={47} isBeautiful={false} />
//       <Student name="Margaery Tyrell" age={24} isBeautiful={true} />
//     </>
//   );
// }
// export default App;

//.

//.

//.
// #################  5. Conditional Rendering    #################
//      allows you to control what gets rendered in your app
//       based on certain conditions (show, hide or change components)

import UserGreeting from "./UserGreeting.jsx";

function App() {
  return (
    <>
      <UserGreeting isLoggedIn={false} userName="Reek" />
    </>
  );
}

export default App;
