import { useParams } from "react-router-dom"
import { taskSchema } from "../api/taskSchema";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const EditTask = () => {
  const { taskId } = useParams();
  const [editSuccessMessage,setEditSuccessMessage] = useState('');
  const [editTask,setEditTask] = useState({});
  const [editErrors, setEditErrors] = useState({});
  const [editFormState,setEditFormState] =  useState({task: "",date: ""})
  const navigate = useNavigate();
 
  const handleEditChange = (e) => {
    setEditFormState({ ...editFormState, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    Meteor.call("tasks.byID", taskId,(error,result) => {
      if(error){
        console.error(error)
        return;
      }
      setEditFormState({
        task: result?.task ?? "",
         date: result?.date ?? ""
      });
    });
   },[]);

  function handleEditSubmit(e){
    e.preventDefault();

    const result = taskSchema.safeParse(editFormState);
    if(!result.success){
      setEditErrors(result.error.flatten().fieldErrors);
      return;
    }

    Meteor.call("tasks.update", taskId, editFormState, (error) => {
      if (error) {
        setEditErrors(error);
        console.error(error);
        return;
      }
      navigate("/", { state: { successMessage: "Task updated successfully" } });
    });
    
  }

  return(
    <>
     <h3>Editing Task: {editTask.task}</h3>
     <div className="todo-form-card-body">
          <div className="todo-form-heading">
            <p className="todo-form-eyebrow">Task Planner</p>
            <h2 className="todo-form-title">Edit a task</h2>
             
          </div>
          <div className="text-success">{editSuccessMessage}</div>
          <form onSubmit={handleEditSubmit} className="row g-3 align-items-end">
            <div className="col-12 col-md-7">
              <label htmlFor="task" className="form-label todo-form-label">Task</label>
              <input
                id="task"
                name="task"
                type="text"
                value={editFormState.task}
                className="form-control form-control-lg"
                placeholder="Finish project notes"
                onChange={handleEditChange}
              />
               {editErrors.task && <div className="text-danger">{editErrors.task[0]}</div>}
            </div>

            <div className="col-12 col-md-3">
              <label htmlFor="date" className="form-label todo-form-label">Date</label>
              <input
                id="date"
                name="date"
                type="date"
                value={editFormState.date}
                className="form-control form-control-lg"
                onChange={handleEditChange}
              />
              {editErrors.date && <div className="text-danger">{editErrors.date[0]}</div>}
            </div>

            <div className="col-12 col-md-2 d-grid">
              <button name="submit" type="submit" className="btn btn-danger btn-lg todo-form-button">
                Update
              </button>
            </div>
          </form>
        </div>
    </>
  )
}