document.addEventListener("DOMContentLoaded", () => {
  const url = "";
  getToken();
  getData();

  const subUserForm = document.getElementById("subUserForm");
  const subUserTableBody = document.getElementById("subUserTableBody");

  const submitBtn = document.getElementById("submitBtn");
  const cancelEditBtn = document.getElementById("cancelEditBtn");

  function redirectToLogin() {
    localStorage.removeItem("token");
    window.location.href = "/login/login.html";
  }

  function getToken() {
    const token = localStorage.getItem("token");
    if (!token) redirectToLogin();
    return token;
  }

  async function getData() {
    try {
      const token = getToken();

      const res = await fetch(
        `https://crud-api-5f45.onrender.com/dashboard/users`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      const users = await res.json();

      document.getElementById(
        "userCount"
      ).textContent = `Total Users: ${users.length}`;

      subUserTableBody.innerHTML = "";

      users.forEach((user) => addUser(user));
      return users;
    } catch (err) {
      console.log(`This is an error: ${err}`);
      return [];
    }
  }

  function addUser(user) {
    const row = document.createElement("tr");
    row.setAttribute("data-id", user.id);
    row.innerHTML = `
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td>${user.department}</td>
      <td>
        <button class="btn btn-primary editBtn">Edit</button>
        <button class="btn btn-danger deleteBtn">Delete</button>
      </td>
    `;
    subUserTableBody.appendChild(row);

    const editBtn = row.querySelector(".editBtn");
    const deleteBtn = row.querySelector(".deleteBtn");

    editBtn.addEventListener("click", () =>
      editDeleteHandler(user, (isEdited = true))
    );
    deleteBtn.addEventListener("click", () =>
      editDeleteHandler(user, (isEdited = false))
    );
    return row;
  }

  subUserForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nameInput = document.getElementById("name").value;
    const emailInput = document.getElementById("email").value;
    const deptInput = document.getElementById("department").value;

    const userData = {
      name: nameInput,
      email: emailInput,
      department: deptInput,
    };

    const isEditing = submitBtn.classList.contains("btn-warning")
      ? true
      : false;
    const userId = submitBtn.getAttribute("data-user-id");

    try {
      const token = getToken();

      const url = isEditing
        ? `https://crud-api-5f45.onrender.com/dashboard/user/${userId}`
        : `https://crud-api-5f45.onrender.com/dashboard/user`;
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method: method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(userData),
      });

      if (res.ok) {
        const user = await res.json();
        if (isEditing) {
          getData();
          resetForm();
        } else {
          addUser(user);
          getData();
        }
        subUserForm.reset();
      } else {
        console.log(
          `Failed to ${
            isEditing ? "update" : "add"
          } user. Error: ${await res.Text}`
        );
      }
    } catch (err) {
      console.log(
        `Failed to ${isEditing ? "update" : "add"} user. Error: ${err}`
      );
    }
  });

  async function editDeleteHandler(user, isEdited) {
    if (isEdited) {
      try {
        document.getElementById("name").value = user.name;
        document.getElementById("email").value = user.email;
        document.getElementById("department").value = user.department;

        submitBtn.textContent = "Update User";
        submitBtn.setAttribute("data-user-id", user.id);
        submitBtn.classList.replace("btn-primary", "btn-warning");
        cancelEditBtn.classList.replace("d-none", "inline-block");

        return true;
      } catch (err) {
        console.log(`Failed to edit user. Error: `, err);
        return false;
      }
    } else {
      if (!confirm(`Are you sure you want to delete ${user.name}?`)) return;

      try {
        const token = getToken();

        const res = await fetch(
          `https://crud-api-5f45.onrender.com/dashboard/user/${user.id}`,
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (res.ok) {
          const row = document.querySelector(`tr[data-id="${user.id}"]`);
          if (row) {
            row.remove();
            getData();
            return true;
          } else {
            console.log(`Failed to ${user.name}. Error: `, err);
            return false;
          }
        }
      } catch (err) {
        console.log(`Failed to delete user. Error: `, err);
        return false;
      }
    }
  }

  cancelEditBtn.addEventListener("click", () => resetForm());

  function resetForm() {
    submitBtn.textContent = "Add User";
    submitBtn.removeAttribute("data-user-id");
    submitBtn.classList.replace("btn-warning", "btn-primary");
    submitBtn.removeAttribute("data-editing");
    cancelEditBtn.style.display = "none";
    subUserForm.reset();
  }

  document.getElementById("logoutBtn").addEventListener("click", () => {
    redirectToLogin()
  })

});
