"use strict";
var TaskModel;
(function (TaskModel) {
    let nextTaskId = 1;
    function addTask(tasks, title) {
        const newTask = {
            id: nextTaskId++,
            title,
            status: "todo",
        };
        return [...tasks, newTask];
    }
    TaskModel.addTask = addTask;
    function completeTask(tasks, id) {
        return tasks.map((task) => task.id === id ? { ...task, status: "done" } : task);
    }
    TaskModel.completeTask = completeTask;
    function filterByStatus(tasks, status) {
        return tasks.filter((task) => task.status === status);
    }
    TaskModel.filterByStatus = filterByStatus;
    function deleteTask(tasks, id) {
        return tasks.filter((task) => task.id !== id);
    }
    TaskModel.deleteTask = deleteTask;
})(TaskModel || (TaskModel = {}));
module.exports = TaskModel;
//# sourceMappingURL=model.js.map