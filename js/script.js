"use strict";

const workspace = document.getElementById("right-panel");
let openTabs = 0;

if(openTabs == 0){
    showHero();
}

function generateUser(){

}

function addTab(){
    
}

function showHero(){
    const hero = document.getElementById("hero");
    hero.style.display = "block";
    workspace.style.display = "flex";
    workspace.style.alignItems = "center";
    workspace.style.justifyContent = "center";
}