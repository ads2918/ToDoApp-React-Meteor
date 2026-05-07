import { useState } from "react";

export const ToDoListForm = ({errors,formState,handleSubmit,handleChange,successMessage}) => {
 
 
  return (
        
    <section className="container todo-form-shell">
      <div className="todo-form-card card shadow-sm">
        <div className="todo-form-card-body">
          <div className="todo-form-heading">
            <p className="todo-form-eyebrow">Task Planner</p>
            <h2 className="todo-form-title">Add a task</h2>
            <p className="todo-form-copy">Enter what needs to get done and when you want to do it.</p>
          </div>
          <div className="text-success">{successMessage}</div>
          <form onSubmit={handleSubmit} className="row g-3 align-items-end">
            <div className="col-12 col-md-7">
              <label htmlFor="task" className="form-label todo-form-label">Task</label>
              <input
                id="task"
                name="task"
                type="text"
                value={formState.task}
                className="form-control form-control-lg"
                placeholder="Finish project notes"
                onChange={handleChange}
              />
               {errors.task && <div className="text-danger">{errors.task[0]}</div>}
            </div>

            <div className="col-12 col-md-3">
              <label htmlFor="date" className="form-label todo-form-label">Date</label>
              <input
                id="date"
                name="date"
                type="date"
                value={formState.date}
                className="form-control form-control-lg"
                onChange={handleChange}
              />
              {errors.date && <div className="text-danger">{errors.date[0]}</div>}
            </div>

            <div className="col-12 col-md-2 d-grid">
              <button name="submit" type="submit" className="btn btn-danger btn-lg todo-form-button">
                Submit
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};
