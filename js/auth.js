const PASSWORD_KEY =
"diaryPassword";

const lockScreen =
document.getElementById(
"lockScreen"
);

const appContainer =
document.getElementById(
"appContainer"
);

const unlockBtn =
document.getElementById(
"unlockBtn"
);

const createPasswordBtn =
document.getElementById(
"createPasswordBtn"
);

function getPassword(){

    return localStorage.getItem(
        PASSWORD_KEY
    );
}

function lockApp(){

    lockScreen.classList.remove(
        "hidden"
    );

    appContainer.classList.add(
        "hidden"
    );
}

function unlockApp(){

    lockScreen.classList.add(
        "hidden"
    );

    appContainer.classList.remove(
        "hidden"
    );
}

window.addEventListener(
"load",
() => {

    const pass =
    getPassword();

    if(pass){

        lockApp();
    }
    else{

        unlockApp();
    }
});

createPasswordBtn
.addEventListener(
"click",
() => {

    const password =
    document
    .getElementById(
    "passwordInput"
    )
    .value;

    if(!password){

        alert(
        "Enter password"
        );

        return;
    }

    localStorage.setItem(
        PASSWORD_KEY,
        password
    );

    alert(
    "Password Created"
    );

    unlockApp();
});

unlockBtn
.addEventListener(
"click",
() => {

    const inputEl =
    document
    .getElementById(
    "passwordInput"
    );

    const entered =
    (inputEl?.value || "").trim();

    if(!entered){

        alert(
        "Enter password"
        );

        return;
    }

    const stored =
    (getPassword() || "").trim();

    if(
        entered ===
        stored
    ){

        unlockApp();
    }
    else{

        alert(
        "Wrong Password"
        );
    }
});
