import { useNavigate } from "react-router-dom";
import React from 'react';
export const ToDoListTable = ({tasks,loadTasks}) => {
  const navigate = useNavigate();

  function deleteTask(taskID){
    const ok = window.confirm("Are you sure you want to delete this task?");
    if (ok){
      Meteor.call("tasks.delete", taskID,(error,removedCount) => {
        if(error){
          console.error(error)
          return;
        }
        console.log("Removed:", removedCount);
        loadTasks()
      });
    }else{
      return;
    }
  }

  function editTask(taskID){
    navigate(`/edit/${taskID}`);
  }

  return (
    <section className="container todo-table-shell">
      <div className="todo-table-card card shadow-sm">
        <div className="todo-table-header">
          <p className="todo-table-eyebrow">Task List</p>
          <h3 className="todo-table-title">Upcoming tasks</h3>
        </div>

        <div className="table-responsive">
          <table className="table align-middle mb-0 todo-table">
            <thead>
              <tr>
                <th scope="col" className="w-75">Task</th>
                <th scope="col">Date</th>
                <th scope="col">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              {tasks.length == 0 ? (
              <tr>
                <td colSpan="3" className="todo-table-empty text-center py-4">
                  Tasks will appear here after you submit the form.
                </td>
              </tr>
              ):(
                tasks.map((task) => (
                  <tr key={task._id}>
                    <td>{task.task}</td>
                    <td>{ new Date(task.date + "T00:00:00").toLocaleDateString("en-US") }</td>
                    <td>
                      <div style={{ display: 'flex', gap: '0.5rem' }}>
                        <button onClick={() => editTask(task._id)} className="btn btn-warning btn-sm todo-form-button" style={{ minWidth: '60px', fontWeight: 'bold', borderRadius: '6px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>Edit</button>
                        <button onClick={() => deleteTask(task._id)} className="btn btn-danger btn-sm todo-form-button" style={{ minWidth: '60px', fontWeight: 'bold', borderRadius: '6px', boxShadow: '0 2px 6px rgba(0,0,0,0.08)' }}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
