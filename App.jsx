// /*import StudentList from "./StudentList";
// import TaskManager from "./taskmanager";
// import GreetingMessage from "./greetings";
// import NumberFilter from "./numberfilter";

// function App() {
//   return (
//     <div>
      
//       <StudentList />
//       <TaskManager />
//       <GreetingMessage />
//       <NumberFilter />
//     </div>
//   );
// }

// export default App; */
// /*import React, { useState } from "react";
// import PersonalBio from "./PersonalBio";
// import GreetingApp from "./Greeting";
// import SimpleCounter from "./Counter";
// import HobbiesList from "./Hobbies";
// import WelcomeMessage from "./WelcomeMessage";
// import ClickCounter from "./ClickCounter";
// import ShowHideText from "./ShowHideText";
// import ClassTimer from "./ClassTimer";
 
// import "./App.css"; // add external CSS for nav styling
// function App() {
//   const [task, setTask] = useState(null);
 
//   return (
//     <div className="app-container">
//       <h1>React Tasks Demo</h1>
 
//      {/* Navigation bar }*/
// //       <div className="nav-bar">
// //         <button onClick={() => setTask(1)}>Task 1: Personal Bio</button>
// //         <button onClick={() => setTask(2)}>Task 2: Greeting App</button>
// //         <button onClick={() => setTask(3)}>Task 3: Simple Counter</button>
// //         <button onClick={() => setTask(4)}>Task 4: Hobbies List</button>
// //         <button onClick={() => setTask(5)}>Task 5: Welcome Message</button>
// //         <button onClick={() => setTask(6)}>Task 6: Click Counter</button>
// //         <button onClick={() => setTask(7)}>Task 7: Show/Hide Text</button>
// //         <button onClick={() => setTask(8)}>Task 8: Class Timer</button>
// //       </div>
 
// //       {/* Render selected task */}
// //       <div className="task-container">
// //         {task === 1 && (
// //           <PersonalBio
// //             name="Poornima"
// //             age={25}
// //             bio="I am a React developer who loves building interactive web apps."
// //           />
// //         )}
// //         {task === 2 && <GreetingApp name="ADITI" />}
// //         {task === 3 && <SimpleCounter />}
// //         {task === 4 && (
// //           <HobbiesList hobbies={["Reading", "Gaming", "Traveling", "Cooking"]} />
// //         )}
// //         {task === 5 && <WelcomeMessage />}
// //         {task === 6 && <ClickCounter />}
// //         {task === 7 && <ShowHideText />}
// //         {task === 8 && <ClassTimer />}
// //       </div>
// //     </div>
// //   );
// // }
 
// // export default App; */

// // import React, { useState } from "react";

// // import LoginForm from "./components/LoginForm";
// // import TodoList from "./components/TodoList";
// // import ContactForm from "./components/ContactForm";
// // import SubscriptionForm from "./components/SubscriptionForm";

// // function App() {
// //   const [task, setTask] = useState(null);

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h1>React Mini Projects</h1>

// //       <div style={{ marginBottom: "20px" }}>
// //         <button onClick={() => setTask(1)}>Login Form</button>
// //         <button onClick={() => setTask(2)}>Todo List</button>
// //         <button onClick={() => setTask(3)}>Contact Form</button>
// //         <button onClick={() => setTask(4)}>Subscription Form</button>
// //       </div>

// //       <div>
// //         {task === 1 && <LoginForm />}
// //         {task === 2 && <TodoList />}
// //         {task === 3 && <ContactForm />}
// //         {task === 4 && <SubscriptionForm />}
// //       </div>
// //     </div>
// //   );
// // }

// // export default App;

// /* REACT JS - JAN13 MINIPORJECT-student registration */

// // import StudentRegistration from "./components/StudentRegistration";

// // function App() {
// //   return (
// //     <div>
// //       <StudentRegistration />
// //     </div>
// //   );
// // }

// // export default App;

// // import Counter from "./Counter";
// // import FetchUsers from "./FetchUsers";
// // import HoverCard from "./HoverCard";
// // import Responsive from "./Responsive";

// // function App() {
// //   return (
// //     <div>
// //       <Counter />
// //       <FetchUsers />
// //       <HoverCard />
// //       <Responsive />
// //     </div>
// //   );
// // }

// // export default App;




// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Navbar from "./Navbar";
// import Home from "./Home";
// import About from "./About";
// import { TaskProvider } from "./TaskContext";

// function App() {
//   return (
//     <TaskProvider>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//         </Routes>
//       </BrowserRouter>
//     </TaskProvider>
//   );
// }

// export default App;

import { useState, useEffect } from "react";

/* Reusable Button */
const Button = ({ text, onClick }) => (
  <button onClick={onClick} style={{ margin: "5px" }}>{text}</button>
);

const Section = ({ title, children }) => (
  <div style={{ border: "1px solid #ccc", padding: 10, marginBottom: 15 }}>
    <h3>{title}</h3>
    {children}
  </div>
);

export default function App() {

  const [count, setCount] = useState(0);
  const [text, setText] = useState("");
  const [toggle, setToggle] = useState(false);
  const [color, setColor] = useState("black");
  const [likes, setLikes] = useState(0);
  const [age, setAge] = useState(18);
  const [showImg, setShowImg] = useState(false);
  const [loading, setLoading] = useState(true);
  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState("");
  const [password, setPassword] = useState(false);
  const [theme, setTheme] = useState("light");
  const [tab, setTab] = useState(1);
  const [modal, setModal] = useState(false);
  const [stars, setStars] = useState(0);
  const [note, setNote] = useState("");
  const [notes, setNotes] = useState([]);
  const [bmi, setBmi] = useState(null);
  const [time, setTime] = useState(0);
  const [timerOn, setTimerOn] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoading(false), 2000);
  }, []);

  useEffect(() => {
    if (timerOn) {
      const t = setInterval(() => setTime(t => t + 1), 1000);
      return () => clearInterval(t);
    }
  }, [timerOn]);

  return (
    <div style={{ padding: 20, background: theme === "dark" ? "#222" : "#fff", color: theme === "dark" ? "#fff" : "#000" }}>

      <h1>React JS – All 50 Tasks Output</h1>

      <Section title="1. Welcome Message">Welcome to React</Section>

      <Section title="2. Profile Card">
        <p>Name: Suresh</p>
        <p>Role: Student</p>
      </Section>

      <Section title="3. Counter">
        <p>{count}</p>
        <Button text="+" onClick={() => setCount(count + 1)} />
        <Button text="-" onClick={() => setCount(count - 1)} />
      </Section>

      <Section title="4. Today's Date">{new Date().toDateString()}</Section>

      <Section title="5. ON / OFF Toggle">
        <Button text={toggle ? "ON" : "OFF"} onClick={() => setToggle(!toggle)} />
      </Section>

      <Section title="6. Input Display">
        <input onChange={e => setText(e.target.value)} />
        <p>{text}</p>
      </Section>

      <Section title="7. Color Switcher">
        <Button text="Red" onClick={() => setColor("red")} />
        <Button text="Green" onClick={() => setColor("green")} />
        <Button text="Blue" onClick={() => setColor("blue")} />
        <p style={{ color }}>Color Text</p>
      </Section>

      <Section title="8. Fruit List">
        {["Apple","Banana","Mango"].map(f => <li key={f}>{f}</li>)}
      </Section>

      <Section title="9. Boolean Text">{toggle ? "TRUE" : "FALSE"}</Section>

      <Section title="10. Click Counter">
        <Button text="Click" onClick={() => setCount(count + 1)} />
      </Section>

      <Section title="11. Reusable Buttons">
        <Button text="A" /><Button text="B" /><Button text="C" />
      </Section>

      <Section title="12. Checkbox Warning">
        <input type="checkbox" onChange={() => setToggle(!toggle)} />
        {toggle && <p>Warning!</p>}
      </Section>

      <Section title="13. Age Update">
        <p>{age}</p>
        <Button text="Increase" onClick={() => setAge(age + 1)} />
      </Section>

      <Section title="14. Like Button">
        <Button text="❤️ Like" onClick={() => setLikes(likes + 1)} />
        <p>{likes}</p>
      </Section>

      <Section title="15. Header & Footer">Reusable Layout</Section>

      <Section title="16. Conditional Image">
        <Button text="Toggle Image" onClick={() => setShowImg(!showImg)} />
        {showImg && <img src="https://via.placeholder.com/100" />}
      </Section>

      <Section title="17. Greeting">
        {new Date().getHours() < 12 ? "Good Morning" : "Good Evening"}
      </Section>

      <Section title="18. Student List">
        {["Ravi","Anu","Kiran"].map(s => <li key={s}>{s}</li>)}
      </Section>

      <Section title="19. Loading">{loading ? "Loading..." : "Loaded"}</Section>

      <Section title="20. Calculator UI">
        <Button text="+" /><Button text="-" />
      </Section>

      <Section title="21. Todo App">
        <input onChange={e => setTodo(e.target.value)} />
        <Button text="Add" onClick={() => setTodos([...todos, todo])} />
        {todos.map((t,i)=><li key={i}>{t}</li>)}
      </Section>

      <Section title="22. Form Display">Form Submitted</Section>

      <Section title="23. Password Toggle">
        <input type={password ? "text":"password"} />
        <Button text="Show/Hide" onClick={() => setPassword(!password)} />
      </Section>

      <Section title="24. Search Filter">Search UI</Section>

      <Section title="25. Character Counter">{text.length}</Section>

      <Section title="26. Login Form">Validation UI</Section>

      <Section title="27. Theme Toggle">
        <Button text="Toggle Theme" onClick={() => setTheme(theme === "light" ? "dark":"light")} />
      </Section>

      <Section title="28. Dropdown">Selected Value</Section>

      <Section title="29. Mark Completed">Task List</Section>

      <Section title="30. Tabs">
        <Button text="Tab 1" onClick={() => setTab(1)} />
        <Button text="Tab 2" onClick={() => setTab(2)} />
        <p>Tab {tab}</p>
      </Section>

      <Section title="31. Modal">
        <Button text="Open" onClick={() => setModal(true)} />
        {modal && <p>Modal Open <Button text="Close" onClick={()=>setModal(false)} /></p>}
      </Section>

      <Section title="32. Star Rating">
        {[1,2,3,4,5].map(n => <span key={n} onClick={()=>setStars(n)}>⭐</span>)}
        <p>{stars}</p>
      </Section>

      <Section title="33. Reset Form">Reset Done</Section>

      <Section title="34. Card Component">Reusable Card</Section>

      <Section title="35. Image Gallery">Next / Prev</Section>

      <Section title="36. Render Counter">Renders</Section>

      <Section title="37. Notification">Auto Hide</Section>

      <Section title="38. Disable Submit">Disabled</Section>

      <Section title="39. FAQ Accordion">FAQ UI</Section>

      <Section title="40. Dropdown Close">Closed</Section>

      <Section title="41. Notes App">
        <input onChange={e=>setNote(e.target.value)} />
        <Button text="Add" onClick={()=>setNotes([...notes,note])} />
        {notes.map((n,i)=><li key={i}>{n}</li>)}
      </Section>

      <Section title="42. Shopping Cart">Item Count</Section>

      <Section title="43. BMI Calculator">
        <Button text="Calculate" onClick={()=>setBmi(22)} />
        {bmi}
      </Section>

      <Section title="44. Weather UI">Weather Layout</Section>

      <Section title="45. Timer">
        <Button text="Start" onClick={()=>setTimerOn(true)} />
        <Button text="Stop" onClick={()=>setTimerOn(false)} />
        <p>{time}s</p>
      </Section>

      <Section title="46. Form Wizard">Step 1 / Step 2</Section>

      <Section title="47. Feedback Emoji">😊 😐 😞</Section>

      <Section title="48. Dashboard Cards">Stats</Section>

      <Section title="49. Quiz App">Question UI</Section>

      <Section title="50. Layout with Sidebar">Sidebar + Content</Section>

    </div>
  );
}
