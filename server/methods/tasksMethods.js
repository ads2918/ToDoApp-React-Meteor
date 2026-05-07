import { Meteor } from "meteor/meteor";
import { TaskCollection } from "/imports/api/tasks";
import { check } from "meteor/check";

Meteor.methods({
  async "tasks.insert"(taskData){
    if (!this.userId) {
      throw new Meteor.Error("not-authorized", "You must be logged in to create tasks");
    }
    check(taskData, {
      task: String,
      date: String, // or Date if you use Date objects
    })
    await TaskCollection.insertAsync({
      task: taskData.task,
      date: taskData.date,
      createdAt: new Date(),
      userId: this.userId
    });
  },
  async "tasks.listByDateAsc"(){
    if (!this.userId) {
      throw new Meteor.Error("not-authorized", "You must be logged in to view tasks");
    }
    return await TaskCollection.find(
      { userId: this.userId },{sort:{date:1}}
    ).fetchAsync()
  },

  async "tasks.byID"(taskID) {
    if (!this.userId) {
      throw new Meteor.Error("not-authorized", "You must be logged in to view tasks");
    }
    check(taskID, String);
    if (!taskID) {
      throw new Meteor.Error("bad-request", "Task ID is required");
    }
    return await TaskCollection.findOneAsync({ _id: taskID, userId: this.userId });
  },

  async "tasks.delete"(taskID){
    if (!this.userId) {
      throw new Meteor.Error("not-authorized", "You must be logged in to delete tasks");
    }
    check(taskID, String);
    if(!taskID){
      throw new Meteor.Error("bad-request","Task ID is requierd")
    }
    return await TaskCollection.removeAsync({ _id: taskID, userId: this.userId });
  },

  async "tasks.update"(taskID,updatedFields){
    if (!this.userId) {
      throw new Meteor.Error("not-authorized", "You must be logged in to update tasks");
    }
    if(!taskID){
      throw new Meteor.Error("bad-request","TaskID")
    }
    check(taskID, String);
    check(updatedFields, {
      task: String,
      date: String,
    });
    return await TaskCollection.updateAsync({ _id: taskID, userId: this.userId }, {$set: updatedFields});
  }
});
