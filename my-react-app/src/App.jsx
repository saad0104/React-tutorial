// ###  1. Components Basic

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
// ### 2. Card Components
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
// ###### 3. Style React Component with CSS(without external framework like Tailwind)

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

// ###### 4. Props


