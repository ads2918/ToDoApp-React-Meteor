import { ToDoListTable } from "./ToDoListTable.jsx";
import { ToDoListForm } from "./ToDoListForm.jsx";
import { taskSchema } from "../api/taskSchema";
import { useEffect, useState } from "react";
import { EditTask } from "./EditTask.jsx";
import { Routes, Route } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useTracker } from "meteor/react-meteor-data";
import { Meteor } from "meteor/meteor";
import { RegisterForm } from "./RegistrationForm";
import { LoginForm } from "./LoginForm";

import { Accounts } from "meteor/accounts-base";
window.Accounts = Accounts;

export const App = () => {
  const [formState,setFormState] =  useState({task: "",date: ""})
  const [tasks, setTasks] = useState([]);
  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const location = useLocation();
  const [showRegister, setShowRegister] = useState(false);
  const user = useTracker(() => Meteor.user());
  const handleSubmit = (e) => {
    e.preventDefault();

    const result = taskSchema.safeParse(formState);

    if(!result.success){
      setErrors(result.error.flatten().fieldErrors);
      return;
    }

    Meteor.call("tasks.insert", formState, (error) => {
      if (error) {
        setErrors(error);
        return;
      }
    });
    setFormState({ ...formState, date: "",task: ""});
    setErrors({});
    setSuccessMessage("Task added successfully")
    loadTasks()
    setTimeout(() => setSuccessMessage(""), 3000); // clears after 3 seconds
  }

  const loadTasks = () => {
    Meteor.call("tasks.listByDateAsc",(error, result) =>{
      if(error){
        console.error(error)
        return;
      }
      setTasks(result || [])
    });
  };
  
  useEffect(() => {
    loadTasks()
  },[]);

  useEffect(() => {
    if (user?._id) {
      loadTasks();
      return;
    }
    setTasks([]);
  }, [user?._id]);

  useEffect(() => {
    if (location.state && location.state.successMessage) {
      setSuccessMessage(location.state.successMessage);
      window.history.replaceState({}, document.title);
      setTimeout(() => setSuccessMessage(""), 3000); // clears after 3 seconds
      loadTasks()
    }
  }, [location.state]);
 
  const handleChange = (e) => {
    console.log(e.target.value)
    setFormState({ ...formState, [e.target.name]: e.target.value });
  };

  return( 
  <div className="page">
  <header>
    {user ? (
      <>
        <main className="main">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem', padding: '1rem 1.25rem', borderRadius: 16, background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', boxShadow: '0 8px 24px rgba(15, 23, 42, 0.08)' }}>
            <div>
              <p style={{ margin: 0, fontSize: '0.78rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: '#64748b', fontWeight: 700 }}>Signed In</p>
              <h2 style={{ margin: '0.2rem 0 0', fontSize: '1.05rem', color: '#0f172a', fontWeight: 700 }}>Welcome, {user.emails[0].address}</h2>
            </div>
            <button
              onClick={() => Meteor.logout()}
              style={{ border: 'none', borderRadius: 999, padding: '0.7rem 1.1rem', background: '#0f172a', color: '#fff', fontWeight: 700, cursor: 'pointer', boxShadow: '0 6px 16px rgba(15, 23, 42, 0.18)' }}
            >
              Log Out
            </button>
          </div>
          <Routes>
            <Route path="/" element={
              <>
                <ToDoListForm errors={errors} formState={formState} handleSubmit={handleSubmit} handleChange={handleChange} successMessage={successMessage}/>
                <ToDoListTable tasks={tasks} loadTasks={loadTasks} />
              </>
            }/>
            <Route path="/edit/:taskId" element={<EditTask/>} /> 
            </Routes>
        </main>    
      </>
    ) : (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#f7fafc' }}>
        <div style={{ width: '100%', maxWidth: 380, background: '#fff', borderRadius: 16, boxShadow: '0 4px 24px rgba(0,0,0,0.10)', padding: '2.5rem 2rem' }}>
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div style={{ fontSize: 56 }}>✅</div>
            <h1 style={{ fontWeight: 800, fontSize: '1.8rem', color: '#2d3748', margin: '0.5rem 0 0.25rem' }}>ToDoApp</h1>
            <p style={{ color: '#718096', fontSize: '0.95rem' }}>Stay organized, get things done.</p>
          </div>
          {showRegister ? <RegisterForm /> : <LoginForm />}
          <div style={{ textAlign: 'center', marginTop: '1rem' }}>
            <button
              onClick={() => setShowRegister(r => !r)}
              style={{ background: 'none', border: 'none', color: '#3182ce', cursor: 'pointer', fontWeight: 600, fontSize: '0.95rem', textDecoration: 'underline' }}
            >
              {showRegister ? 'Already have an account? Log in' : 'Need an account? Register'}
            </button>
          </div>
        </div>
      </div>
    )} 
  </header>
  

  </div>
  )
};
