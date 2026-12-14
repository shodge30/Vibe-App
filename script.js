// ========================================
// VIBE PROFILE STUDIO JAVASCRIPT
// ========================================

// ---------- ELEMENTS ----------

const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const bio = document.getElementById("bio");

const previewName = document.getElementById("previewName");
const previewBio = document.getElementById("previewBio");
const previewHandle = document.getElementById("previewHandle");

const bioCount = document.getElementById("bioCount");

const buildProfile = document.getElementById("buildProfile");

const generatedHandle = document.getElementById("generatedHandle");
const generateHandle = document.getElementById("generateHandle");

const saveHandle = document.getElementById("saveHandle");
const handleMessage = document.getElementById("handleMessage");

const charCount = document.getElementById("charCount");
const initialsDisplay = document.getElementById("initialsDisplay");
const styleDisplay = document.getElementById("styleDisplay");

const styleButtons = document.querySelectorAll(".style-option");

const dirtyText = document.getElementById("dirtyText");
const cleanText = document.getElementById("cleanText");
const cleanResult = document.getElementById("cleanResult");

const savedList = document.getElementById("savedList");
const savedCount = document.getElementById("savedCount");
const clearSaved = document.getElementById("clearSaved");

const profilePhoto = document.getElementById("profilePhoto");
const avatarInitials = document.getElementById("avatarInitials");


// ---------- VARIABLES ----------

let selectedStyle = "classic";

let savedHandles = JSON.parse(
    localStorage.getItem("savedHandles")
) || [];


// ========================================
// PROFILE BUILDER
// ========================================

function updateProfile() {

    let first = firstName.value.trim();
    let last = lastName.value.trim();

    let fullName = `${first} ${last}`.trim();

    previewName.textContent = fullName || "Your Name";

    previewBio.textContent =
        bio.value || "Tell the world about yourself.";

    bioCount.textContent =
        `${bio.value.length} / 100`;

    let initials =
        (first.charAt(0) + last.charAt(0)).toUpperCase();

    initialsDisplay.textContent =
        initials || "--";


    if (initials) {
        avatarInitials.textContent = initials;
    }


    updateStats();
}


// ========================================
// BUILD PROFILE BUTTON
// ========================================

buildProfile.addEventListener("click", () => {

    updateProfile();

    buildProfile.innerHTML =
        "✓ Profile Generated <span>→</span>";

    setTimeout(() => {

        buildProfile.innerHTML =
        "✦ Generate my profile <span>→</span>";

    },1500);

});


// ========================================
// LIVE INPUT UPDATES
// ========================================

[firstName,lastName,bio].forEach(input => {

    input.addEventListener(
        "input",
        updateProfile
    );

});


// ========================================
// USERNAME GENERATOR
// ========================================


function createUsername(){

    let first =
        firstName.value
        .toLowerCase()
        .replace(/\s/g,"");

    let last =
        lastName.value
        .toLowerCase()
        .replace(/\s/g,"");


    if(!first){
        first="user";
    }

    let username="";


    if(selectedStyle==="classic"){

        username =
        first.slice(0,3) +
        last.slice(0,3);

    }


    if(selectedStyle==="mirror"){

        username =
        first.split("")
        .reverse()
        .join("")
        +
        last;

    }


    if(selectedStyle==="initials"){

        username =
        first.charAt(0) +
        last.charAt(0) +
        "vibe";

    }


    return "@" + username;

}


generateHandle.addEventListener(
"click",
()=>{

    let handle =
    createUsername();


    generatedHandle.textContent =
    handle;


    previewHandle.textContent =
    handle;


    styleDisplay.textContent =
    selectedStyle
    .charAt(0)
    .toUpperCase()
    +
    selectedStyle.slice(1);


    updateStats();


});


// ========================================
// STYLE BUTTONS
// ========================================

styleButtons.forEach(button=>{


    button.addEventListener(
    "click",
    ()=>{


        styleButtons.forEach(btn=>{

            btn.classList.remove(
                "selected"
            );

            btn.setAttribute(
                "aria-pressed",
                "false"
            );

        });


        button.classList.add(
            "selected"
        );


        button.setAttribute(
            "aria-pressed",
            "true"
        );


        selectedStyle =
        button.dataset.style;


        styleDisplay.textContent =
        selectedStyle
        .charAt(0)
        .toUpperCase()
        +
        selectedStyle.slice(1);


    });


});


// ========================================
// HANDLE STATS
// ========================================

function updateStats(){

    let handle =
    generatedHandle.textContent
    .replace("@","");


    charCount.textContent =
    handle.length;

}



// ========================================
// SAVE USERNAME
// ========================================


saveHandle.addEventListener(
"click",
()=>{


    let handle =
    generatedHandle.textContent;


    if(
        !savedHandles.includes(handle)
        &&
        handle !== ""
    ){

        savedHandles.push(handle);

        localStorage.setItem(
            "savedHandles",
            JSON.stringify(savedHandles)
        );


        handleMessage.textContent =
        "Saved successfully ✦";


        renderSaved();

    }


});



// ========================================
// DISPLAY SAVED HANDLES
// ========================================


function renderSaved(){


    savedList.innerHTML="";


    if(savedHandles.length===0){

        savedList.innerHTML =
        `<li class="empty">
        Your saved usernames will appear here.
        </li>`;

    }


    savedHandles.forEach(
    handle=>{


        let li =
        document.createElement("li");


        li.innerHTML = `

        <span>${handle}</span>

        <button>
        ✕
        </button>

        `;


        li.querySelector("button")
        .addEventListener(
        "click",
        ()=>{

            savedHandles =
            savedHandles.filter(
                item=>item!==handle
            );


            localStorage.setItem(
                "savedHandles",
                JSON.stringify(savedHandles)
            );


            renderSaved();


        });


        savedList.appendChild(li);


    });


    savedCount.textContent =
    `${savedHandles.length} SAVED`;

}


clearSaved.addEventListener(
"click",
()=>{

    savedHandles=[];


    localStorage.removeItem(
        "savedHandles"
    );


    renderSaved();

});



// ========================================
// TEXT CLEANER
// ========================================


cleanText.addEventListener(
"click",
()=>{


    let text =
    dirtyText.value;


    let cleaned =
    text.slice(2,-2);


    cleanResult.textContent =
    cleaned;


});



// ========================================
// PROFILE IMAGE FALLBACK
// ========================================


profilePhoto.addEventListener(
"error",
()=>{


    profilePhoto.style.display =
    "none";


    avatarInitials.hidden =
    false;


});



// ========================================
// INITIAL LOAD
// ========================================


updateProfile();

renderSaved();

updateStats();