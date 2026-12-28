// [What] THIS functions are supposed to be in a file... (src).
function activate_editable (id) {
    var id = id;
    var direct_id = document.querySelector("main").childNodes[id].id; 

    // DEACTIVATING [what] ==> Deactivating the attribute.
    document.querySelector("#delete_btn").setAttribute("aria-disabled", "true");
    // DEACTIVATING [what] == > Deactivating the href return (SHORT HAND METHOD simillar as: id.click.preventDefault(); ).
    document.querySelector("#delete_btn").setAttribute("href", "javascript:void(0)");

    var idToEdit = id.toString();
    editate_text(idToEdit);
}

function editate_text (id) {

    var id = id.toString(); // In a future maybe is not necessary to make it STRING again.
    var elementToChoose = ("diary_showcase_#_" + id).toString();
    var direct_id = document.getElementById(elementToChoose).getAttribute("id");

    const regex = /^diary_showcase_/;
    var length_of_sections = document.querySelector("main").childNodes.length;

    var count = 1;

    let elementChose;

    while (count <= length_of_sections) {
        if(regex.test(direct_id)) // Starting with: diary_showcase_ [In cycle process]
        {
            elementChose = document.getElementById(elementToChoose);
            elementChose.childNodes[5].setAttribute("contenteditable", true); // title
            elementChose.childNodes[8].setAttribute("contenteditable", true); // diary text

            elementChose.style.backgroundColor = "white";
            elementChose.style.color = "black";
            elementChose.childNodes[1].style.color = "white";
            elementChose.childNodes[12].style.color = "black";
            elementChose.childNodes[12].style.backgroundColor = "white";
            elementChose.childNodes[12].style.border = "black";
            elementChose.childNodes[12].style.borderRadius = "5px";

            elementChose.childNodes[12].style.borderColor = "black";
            elementChose.childNodes[12].style.borderStyle = "solid";
            elementChose.childNodes[12].style.borderWidth = "1px";

            count = length_of_sections + 1; // To break the loop
        } else {
            console.log("Is not present");
            count++;
        }
    };

    //🪶 TO send the UPDATE with an EVENT LISTENER - NEXT task.
    // sendUpdate(id, count); // TO remove later.
    var elementToChoose = ("diary_showcase_#_" + id).toString();
    var elementChoseTOchangeBTN = undefined;
    elementChoseTOchangeBTN = elementChose.querySelector("#update_btn");
    elementChoseTOchangeBTN.addEventListener("click", function() {
        sendUpdate(id, count);
    });
}

function sendUpdate(id, max_count) {
    var elementToChoose = ("diary_showcase_#_" + id).toString();
    elementChose = document.getElementById(elementToChoose);
    var max_count = max_count;
    
    let btn_to_update = elementChose.querySelector("#update_btn");

    let diary_text_to_update = elementChose.querySelector("#text_to_update").textContent;
    let diary_title_to_update = elementChose.querySelector(".title_to_update").textContent;
    
    //🪶 TO send the UPDATE with an EVENT LISTENER - NEXT task.
    
    let count = localStorage.setItem("count", "0");

    let sum = Number(localStorage.getItem("count")) + 1;
    let max_count_in_this_scope = Number(max_count) + 1;

    if (sum >= 0 && max_count < max_count_in_this_scope ) {
        max_count_in_this_scope = Number(max_count) + 1;

        window.location.href = "/simply_diary/controllers/php_statements_.php?update_id=" + id + "&diary_text=" + diary_text_to_update + "&title_=" + diary_title_to_update; // To update later

    };

};