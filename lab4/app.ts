
interface Task {
    id: number;
    text: string;
    completed: boolean;
}

let tasks: Task[] = [];
let filter = "all";
let nextId = 1;

const form = document.getElementById("taskForm") as HTMLFormElement;
const input = document.getElementById("taskInput") as HTMLInputElement;
const list = document.getElementById("taskList") as HTMLUListElement;
const count = document.getElementById("count") as HTMLElement;

function render(): void {
    list.innerHTML = "";

    const visible = tasks.filter(task => {
        if (filter === "active") return !task.completed;
        if (filter === "completed") return task.completed;
        return true;
    });

    visible.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed ? "completed" : "";

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onchange = () => {
            task.completed = checkbox.checked;
            render();
        };

        const span = document.createElement("span");
        span.textContent = task.text;

        span.ondblclick = () => {
            const editor = document.createElement("input");
            editor.value = task.text;
            span.replaceWith(editor);
            editor.focus();

            editor.onkeydown = event => {
                if (event.key === "Enter") {
                    if (editor.value.trim()) {
                        task.text = editor.value.trim();
                    }
                    render();
                }
                if (event.key === "Escape") render();
            };

            editor.onblur = () => render();
        };

        const remove = document.createElement("button");
        remove.textContent = "Delete";
        remove.className = "delete";

        remove.onclick = () => {
            tasks = tasks.filter(t => t.id !== task.id);
            render();
        };

        li.append(checkbox, span, remove);
        list.appendChild(li);
    });

    count.textContent =
        `${tasks.filter(t => !t.completed).length} items left`;
}

form.addEventListener("submit", event => {
    event.preventDefault();

    if (input.value.trim()) {
        tasks.push({
            id: nextId++,
            text: input.value.trim(),
            completed: false
        });

        input.value = "";
        render();
    }
});

document.querySelectorAll<HTMLButtonElement>("[data-filter]")
    .forEach(button => {
        button.onclick = () => {
            filter = button.dataset.filter || "all";

            document.querySelectorAll("[data-filter]")
                .forEach(b => b.classList.remove("active"));

            button.classList.add("active");
            render();
        };
    });

document.getElementById("clearCompleted")!.onclick = () => {
    tasks = tasks.filter(t => !t.completed);
    render();
};

document.getElementById("clearAll")!.onclick = () => {
    tasks = [];
    render();
};

render();
