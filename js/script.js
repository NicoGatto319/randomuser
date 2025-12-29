"use strict";

setup();

function setup(){
    const tabsContainer = document.getElementById("editor-tabs");

    tabsContainer.addEventListener("click", function (event) {
        const tab = event.target.closest(".tab");
        if (!tab) return;

        if (event.target.classList.contains("close")) {
            closeTab(tab);        
            return;
        }

        toggleActiveTab(tab);
    });

    const sideFiles = [...document.getElementsByClassName("side-file")];
    const tabs = [...document.getElementsByClassName("tab")];

    sideFiles.forEach(file => {
        file.addEventListener("click", function(){            
            const tab = tabs.find(t => t.dataset.id === this.dataset.id);
            if(tab){
                tab.style.display = "flex";
                toggleActiveTab(tab);
            }

            toggleActiveSideFile(this);
        });
    });
}

function toggleFolder(e){
    e.currentTarget.children[0].src = e.currentTarget.children[0].dataset.open == "true" ? "./img/openFolder.png" : "./img/closedFolder.png";
    e.currentTarget.children[0].dataset.open =  e.currentTarget.children[0].dataset.open == "true" ? "false" : "true";

    if(e.currentTarget.textContent.includes("Users")){
        const users = [...document.getElementsByClassName("user-file")];
    
        users.forEach(user => {
            user.style.display = e.currentTarget.children[0].dataset.open == "true" ? "none" : "flex";
        });
    }else{
        const sideFiles = [...document.getElementsByClassName("side-file")];
    
        sideFiles.forEach(file => {
            file.style.display = e.currentTarget.children[0].dataset.open == "true" ? "none" : "flex";
        });

        users_folder.style.display = e.currentTarget.children[0].dataset.open == "true" ? "none" : "flex";

        users_folder.children[0].src = "./img/openFolder.png";
        users_folder.dataset.open = "true";
    }

}

function toggleActiveTab(tab) {
    if (!tab) return;

    const activeTab = document.querySelector(".tab.active");
    if (activeTab === tab) return;

    activeTab.classList.remove("active");
    tab.classList.add("active");

    const oldContainer = document.querySelector(".file-container.active");
    oldContainer?.classList.remove("active");

    const currentContainer = document.querySelector(
        `.file-container[data-id="${tab.dataset.id}"]`
    );
    currentContainer.classList.add("active");

    const sideFile = document.querySelector(
        `.side-file[data-id="${tab.dataset.id}"]`
    );
    if (sideFile) toggleActiveSideFile(sideFile);
}

function toggleActiveSideFile(file){
    const activeFile = document.getElementsByClassName("side-file active")[0];
    
    if(activeFile.textContent != file.textContent){
        activeFile.classList.remove("active");
        file.classList.add("active");
    }
}

function closeTab(tab) {
    const openTabs = getOpenTabs();
    const index = openTabs.indexOf(tab);

    const wasActive = tab.classList.contains("active");

    if (wasActive) {
        const remainingTabs = openTabs.filter(t => t !== tab);
        if(remainingTabs.length == 0){
            
        }

        const nextTab = remainingTabs[index] || remainingTabs[index - 1];

        toggleActiveTab(nextTab);
    }

    tab.classList.remove("active");
    tab.style.display = "none";
}

function getOpenTabs(){
    return [...document.querySelectorAll(".tab")]
    .filter(tab => getComputedStyle(tab).display === "flex");
}