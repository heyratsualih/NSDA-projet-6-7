/* week 6 Task */
    let task = {
    task1: { name: "Fajir", id: 1, completed: true },
    task2: { name: "Azekar", id: 2, completed: true },
    task3: { name: "Shower", id: 3, completed: false },
    task4: { name: "Breakfast", id: 4, completed: true },
    task5: { name: "Shopping", id: 5, completed: false }
};
console.log(task);

/* week 7 Task */

if (task.task1.completed) {
    console.log(task.task1.name + " completed");
}
else {
  console.log(task.task1.name + " not completed");
}
if (task.task2.completed) {
  console.log(task.task2.name + " completed");
}
else {
  console.log(task.task2.name + " not completed");
}
if (task.task3.completed){
  console.log(task.task3.name + " completed");
}
else {
  console.log(task.task3.name + " not completed");
}
if (task.task4.completed){
console.log(task.task4.name + " completed");
}
else {
  console.log(task.task4.name + " not completed");
}
if (task.task5.completed){
  console.log(task.task5.name + " completed");
}
else {
  console.log(task.task5.name + " not completed");
}