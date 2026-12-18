const test = require("node:test");
const assert = require("node:assert");
const { defaultTasks, addTask, toggleTask, removeTask, countRemaining } = require("../tasks.js");

test("la liste de départ contient quatre tâches", function () {
    const tasks = defaultTasks();
    assert.strictEqual(tasks.length, 4);
});

test("addTask ajoute la tâche à la fin de la liste", function () {
    const tasks = defaultTasks();
    addTask(tasks, "Nouvelle tâche");
    assert.strictEqual(tasks.length, 5);
    assert.strictEqual(tasks[4].title, "Nouvelle tâche");
});

test("addTask crée une tâche non terminée", function () {
    const tasks = defaultTasks();
    addTask(tasks, "Nouvelle tâche");
    assert.strictEqual(tasks[4].done, false);
});

test("addTask ignore un titre vide", function () {
    const tasks = defaultTasks();
    addTask(tasks, "   ");
    assert.strictEqual(tasks.length, 4);
});

test("addTask retire les espaces autour du titre", function () {
    const tasks = defaultTasks();
    addTask(tasks, "  Déployer  ");
    assert.strictEqual(tasks[4].title, "Déployer");
});

test("toggleTask change le statut d'une tâche", function () {
    const tasks = defaultTasks();
    toggleTask(tasks, 1);
    assert.strictEqual(tasks[1].done, true);
    toggleTask(tasks, 1);
    assert.strictEqual(tasks[1].done, false);
});

test("removeTask supprime uniquement la tâche demandée", function () {
    const tasks = defaultTasks();
    const kept = tasks[2].title;
    removeTask(tasks, 1);
    assert.strictEqual(tasks.length, 3);
    assert.strictEqual(tasks[1].title, kept);
});

test("countRemaining compte les tâches à faire", function () {
    const tasks = defaultTasks();
    assert.strictEqual(countRemaining(tasks), 3);
});