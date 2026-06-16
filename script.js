const OBJECTIF_GLOBAL = 1125000;
const OBJECTIF_USER = 25000;

let utilisateurs = []
try{
    utilisateurs = JSON.parse(
        localStorage.getItem("sassSafarUsers")
    ) || [];
}
catch{
    utilisateurs = [];
}

let utilisateurActif = null;

const usersContainer =
document.getElementById("usersContainer");

const globalBar =
document.getElementById("globalBar");

const totalVerse =
document.getElementById("totalVerse");

const modal =
document.getElementById("modal");

function verifierMotDePasse(){

    const mdp =
    prompt("Entrez le mot de passe");

    if(
        !mdp ||
        mdp.trim() !== "MF&2026"
    ){
        alert("Erreur : mot de passe incorrect");
        return false;
    }

    return true;
}

function sauvegarder(){

    localStorage.setItem(
        "sassSafarUsers",
        JSON.stringify(utilisateurs)
    );

}

function totalCollecte(){

    return utilisateurs.reduce(
        (total,user)=>
        total + user.montant,
        0
    );

}

function updateGlobalBar(){

    const total = totalCollecte();

    const pourcentage =
    Math.min(
        (total / OBJECTIF_GLOBAL) * 100,
        100
    );

    globalBar.style.width =
    pourcentage + "%";

    globalBar.textContent =
    pourcentage.toFixed(1) + "%";

    totalVerse.textContent =
    `Total Collecté : ${total.toLocaleString()} F / ${OBJECTIF_GLOBAL.toLocaleString()} F`;

}

function afficherUtilisateurs(){

    usersContainer.innerHTML = "";

    utilisateurs.forEach(user=>{

        const percent =
        Math.min(
            (user.montant / OBJECTIF_USER)
            * 100,
            100
        );

        const card =
        document.createElement("div");

        card.className = "user";

        card.innerHTML = `
            <h3>${user.nom}</h3>

            <p>
            ${user.montant.toLocaleString()} F
            </p>

            <div class="small-progress">
                <div
                class="small-fill"
                style="width:${percent}%">
                </div>
            </div>

            <p>
            ${percent.toFixed(0)}%
            </p>
        `;

        card.addEventListener(
            "click",
            ()=>{
                ouvrirModal(user);
            }
        );

        usersContainer.appendChild(card);

    });

    updateGlobalBar();

}

function ouvrirModal(user){

    utilisateurActif = user;

    const reste =
    Math.max(
        OBJECTIF_USER - user.montant,
        0
    );

    const percent =
    Math.min(
        (user.montant / OBJECTIF_USER)
        * 100,
        100
    );

    document.getElementById("mNom")
    .textContent =
    "Nom : " + user.nom;

    document.getElementById("mVerse")
    .textContent =
    "Versé : " +
    user.montant.toLocaleString() +
    " F";

    document.getElementById("mReste")
    .textContent =
    "Reste : " +
    reste.toLocaleString() +
    " F";

    document.getElementById("mPercent")
    .textContent =
    "Progression : " +
    percent.toFixed(1) +
    "%";

    modal.style.display = "flex";

}

document
.getElementById("closeModal")
.addEventListener(
    "click",
    ()=>{
        modal.style.display="none";
    }
);

document
.getElementById("addUser")
.addEventListener(
    "click",
    ()=>{

        if(!verifierMotDePasse()){
            return;
        }

        const nom =
        document
        .getElementById("username")
        .value
        .trim();

        if(!nom){
            alert("Entrez un nom");
            return;
        }

        utilisateurs.push({
            nom,
            montant:0
        });

        sauvegarder();

        afficherUtilisateurs();

        document
        .getElementById("username")
        .value = "";

    }
);

document
.getElementById("addVersement")
.addEventListener(
    "click",
    ()=>{

        if(!verifierMotDePasse()){
            return;
        }

        const montant =
        Number(
            prompt(
                "Montant du versement"
            )
        );

        if(
            isNaN(montant) ||
            montant <= 0
        ){
            return;
        }

        utilisateurActif.montant += montant;

        sauvegarder();

        afficherUtilisateurs();

        ouvrirModal(
            utilisateurActif
        );

    }
);

document
.getElementById("deleteUser")
.addEventListener(
    "click",
    ()=>{

        if(!verifierMotDePasse()){
            return;
        }

        if(
            !confirm(
                "Supprimer cet utilisateur ?"
            )
        ){
            return;
        }

        utilisateurs =
        utilisateurs.filter(
            u =>
            u !== utilisateurActif
        );

        sauvegarder();

        afficherUtilisateurs();

        modal.style.display =
        "none";

    }
);

window.addEventListener(
    "click",
    (e)=>{

        if(e.target === modal){
            modal.style.display =
            "none";
        }

    }
);

afficherUtilisateurs();