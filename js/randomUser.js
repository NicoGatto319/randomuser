"use strict";
let usersGenerated = 2;

function generateUsers() {
    const nResults = results.value;
    const nationalities = nat.value;
    const g = gender.value;

    ajax.sendRequest("GET", "/", {
        results: nResults,
        nat: nationalities,
        gender: g
    })
        .then(httpResponse => {
            const users = httpResponse.data.results;
            console.log(users);

            users.forEach((user, i) => {
                const side_file = document.createElement("div");
                side_file.innerHTML = `
                <span style="color:#808080" class="file-icon">PR</span>
                <span class="file-name">${user.name.first}_${user.name.last}.preview</span>
                `;

                side_file.classList.add("user-file", "side-file");
                side_file.dataset.id = usersGenerated;
                side_file.addEventListener("click", function () {
                    const fileContainer = document.getElementById("file-container");
                    let containerCreated = false;

                    [...fileContainer.children].forEach(container => {
                        if (container.dataset.id == this.dataset.id) {
                            containerCreated = true;
                        }
                    });

                    if (!containerCreated) {
                        const container = document.createElement("div");
                        container.classList.add("file-container", "active");
                        container.dataset.id = this.dataset.id;

                        const userCard = document.createElement("div");
                        container.append(userCard);
                        userCard.classList.add("user-card");
                        userCard.innerHTML = `
                        <div class="profile-card position-relative p-3">
                            <div class="user-header text-center position-relative">
                                <button
                                    class="btn btn-primary btn-sm position-absolute top-0 end-0 m-2 z-3"
                                    onclick="toggleView(event, ${this.dataset.id})">
                                    Mostra JSON
                                </button>

                                <img class="avatar" src="${user.picture.large}" />
                            </div>

                            <div class="user-text text-center">
                                Ciao, il mio nome è
                            </div>
                            <h1 class="user-value text-black text-center">
                                ${user.name.first} ${user.name.last}
                            </h1>

                            <div class="icon-row mt-3">

                                <div class="icon-wrapper active"
                                    data-label="Il mio nome è"
                                    data-value="${user.name.first} ${user.name.last}">
                                    <i class="bi bi-person-circle"></i>
                                </div>

                                <div class="icon-wrapper"
                                    data-label="La mia email è"
                                    data-value="${user.email}">
                                    <i class="bi bi-envelope"></i>
                                </div>

                                <div class="icon-wrapper"
                                    data-label="La mia età è"
                                    data-value="${user.dob.age}">
                                    <i class="bi bi-card-checklist"></i>
                                </div>

                                <div class="icon-wrapper"
                                    data-label="Vivo a"
                                    data-value="${user.location.city}, ${user.location.country}">
                                    <i class="bi bi-geo-alt"></i>
                                </div>

                                <div class="icon-wrapper"
                                    data-label="Il mio telefono è"
                                    data-value="${user.phone}">
                                    <i class="bi bi-telephone"></i>
                                </div>

                                <div class="icon-wrapper"
                                    data-label="Password"
                                    data-value="${user.login.password}">
                                    <i class="bi bi-lock"></i>
                                </div>

                            </div>
                        </div>
                        `;

                        const jsonCode = document.createElement("div");
                        jsonCode.style.display = "none";

                        const button = document.createElement("div");
                        button.classList.add("btn","btn-primary", "btn-sm", "position-absolute", "top-5","end-0", "z-3");
                        button.textContent = "Mostra preview";
                        button.addEventListener("click", () => {
                            toggleView(null, this.dataset.id);
                        });

                        jsonCode.append(button);

                        const pre = document.createElement("pre");
                        pre.textContent = 
                        `{
    gender: "${user.gender}",
    email: "${user.email}",
    phone: "${user.phone}",
    cell: "${user.cell}",
    dob: {
        date: "${user.dob.date}",
        age: ${user.dob.age}
    },
    id: {
        name: "${user.id.name}",
        value: "${user.id.value}"
    },
    location: {
        city: "${user.location.city}",
        state: "${user.location.state}",
        country: "${user.location.country}"
    },
    login: {
        uuid: "${user.login.uuid}",
        username: "${user.login.username}",
        password: "${user.login.password}"
    },
    name: {
        title: "${user.name.title}",
        first: "${user.name.first}",
        last: "${user.name.last}"
    },
    nat: "${user.nat}",
    picture: {
        large: "${user.picture.large}",
        medium: "${user.picture.medium}",
        thumbnail: "${user.picture.thumbnail}"
    },
    registered: {
        date: "${user.registered.date}",
        age: ${user.registered.age}
    }
}
                        `;
                        jsonCode.append(pre);
                        jsonCode.classList.add("json-code", "relative");
                        container.append(jsonCode);

                        fileContainer.append(container);
                        initProfileCard(userCard);
                    }

                    const editorTabs = document.getElementById("editor-tabs");
                    let tabCreated = false;

                    [...editorTabs.children].forEach(tab => {
                        if (tab.dataset.id == this.dataset.id) {
                            tab.style.display = "flex";
                            toggleActiveTab(tab);
                            tabCreated = true;
                        }
                    });

                    if (!tabCreated) {
                        const file_tab = document.createElement("div");
                        file_tab.innerHTML = `
                        <span style="color:#808080" class="file-icon">PR</span>
                        <span class="file-name active">${user.name.first}_${user.name.last}.preview</span>
                        <span class="close">✕</span>
                    `;

                        file_tab.classList.add("tab");
                        file_tab.dataset.id = this.dataset.id;
                        editorTabs.appendChild(file_tab);
                        toggleActiveTab(file_tab);
                    }
                });

                sidebar.appendChild(side_file);
                usersGenerated++;
            });
        })
        .catch(err => ajax.errore(err));
}

function initProfileCard(card) {
    const labelEl = card.querySelector(".user-text");
    const valueEl = card.querySelector(".user-value");

    if (!labelEl || !valueEl) return;

    card.querySelectorAll(".icon-wrapper").forEach(icon => {
        icon.addEventListener("mouseenter", () => {
            labelEl.textContent = icon.dataset.label;
            valueEl.textContent = icon.dataset.value;

            card.querySelector(".icon-wrapper.active")?.classList.remove("active");
            icon.classList.add("active");
        });
    });
}

function toggleView(e, id){
    console.log("SOMETHIGN AINT RIGHT", id);

    const currentFileContainer = document.querySelector(`.file-container[data-id="${id}"]`);
    console.log(currentFileContainer);
    
    const userCard = currentFileContainer.getElementsByClassName("user-card")[0];
    const jsonCode = currentFileContainer.getElementsByClassName("json-code")[0];

    if(userCard.style.display == "none"){
        userCard.style.display = "block";
        jsonCode.style.display = "none";
    }
    else{
        userCard.style.display = "none";
        jsonCode.style.display = "block";
    }
}