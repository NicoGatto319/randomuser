"use strict";

function toggleFolder(e){
    console.log(e.currentTarget.children[0].src);
    
    e.currentTarget.children[0].src = e.currentTarget.children[0].dataset.open == "true" ? "./img/openFolder.png" : "./img/closedFolder.png";
    e.currentTarget.children[0].dataset.open =  e.currentTarget.children[0].dataset.open == "true" ? "false" : "true";
}