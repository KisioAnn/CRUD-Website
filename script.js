
    let items = JSON.parse(localStorage.getItem("todoItems")) || [];

    function saveItems() {
      localStorage.setItem("todoItems", JSON.stringify(items));
    }

    function renderItems() {
      const list = document.getElementById("itemList");
      list.innerHTML = "";
      items.forEach((item, index) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        span.textContent = item;

        const actions = document.createElement("div");
        actions.className = "actions";

        const editBtn = document.createElement("button");
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", function() {
          editItem(index);
        });

        const doneBtn = document.createElement("button");
        doneBtn.textContent = "Done";
        doneBtn.className = "done";
        doneBtn.addEventListener("click", function() {
          deleteItem(index);
        });

        actions.appendChild(editBtn);
        actions.appendChild(doneBtn);

        li.appendChild(span);
        li.appendChild(actions);
        list.appendChild(li);
      });
    }

    function addItem() {
      const input = document.getElementById("itemInput");
      const value = input.value.trim();
      if (value) {
        items.push(value);
        saveItems();
        renderItems();
        input.value = "";
      }
    }

    function editItem(index) {
      const newValue = prompt("Edit task:", items[index]);
      if (newValue !== null && newValue.trim() !== "") {
        items[index] = newValue.trim();
        saveItems();
        renderItems();
      }
    }

    function deleteItem(index) {
      if (confirm("Mark this task as done? It will be removed from the list.")) {
        items.splice(index, 1);
        saveItems();
        renderItems();
      }
    }

    document.getElementById("addBtn").addEventListener("click", addItem);
    document.getElementById("itemInput").addEventListener("keypress", function(e) {
      if (e.key === "Enter") {
        addItem();
      }
    });

    renderItems();
  