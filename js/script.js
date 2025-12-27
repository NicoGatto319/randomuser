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

function toggleActiveTab(tab){
    const activeTab = document.getElementsByClassName("tab active")[0];
    
    if(activeTab.textContent != tab.textContent){
        activeTab.classList.remove("active");

        tab.classList.add("active");
        if(tab.style.display == "none"){
            tab.style.display = "flex"
        }
    }

    const oldActiveFileContainer = document.getElementsByClassName("file-container active")[0];
    console.log(oldActiveFileContainer);
    
    oldActiveFileContainer.classList.remove("active");

    const fileContainers = [...document.querySelectorAll(`.file-container`)];
    const currentContainer = fileContainers.find(l => l.dataset.id == tab.dataset.id);
    currentContainer.classList.add("active");

    const sideFiles = [...document.getElementsByClassName("side-file")];

    const sideFile = sideFiles.find(f => f.dataset.id === tab.dataset.id);
    if(sideFile){
        toggleActiveSideFile(sideFile);
    }
}

function toggleActiveSideFile(file){
    const activeFile = document.getElementsByClassName("side-file active")[0];
    
    if(activeFile.textContent != file.textContent){
        activeFile.classList.remove("active");
        file.classList.add("active");
    }
}

function closeTab(tab){
    tab.style.display = "none";

    const openFiles = [...document.querySelectorAll(".tab")];
    const found = openFiles.find(el => {
        return getComputedStyle(el).display !== 'none';
    });

    if(tab.classList.contains("active") && found){
        toggleActiveTab(tab.nextElementSibling ? tab.nextElementSibling : tab.previousElementSibling);
    }
}