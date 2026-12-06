let dateEnergie = new Date().toLocaleDateString("fr-FR");

let energieActuelle =
    localStorage.getItem("dateEnergie") === dateEnergie
    ? localStorage.getItem("energieClarea") || "moyen"
    : "moyen";
function choisirEnergie(niveau) {
    energieActuelle = niveau;
    document.querySelectorAll("button[onclick^='choisirEnergie']")
    .forEach(function(bouton) {

        let selectionne = bouton.getAttribute("onclick") ===
            "choisirEnergie('" + niveau + "')";

        bouton.classList.toggle(
            "energieSelectionnee", selectionne
        );

        bouton.setAttribute("aria-pressed", selectionne);
    });
    localStorage.setItem("energieClarea", niveau);
localStorage.setItem("dateEnergie", new Date().toLocaleDateString("fr-FR"));
    let message = "";

    if (niveau === "faible") {
        message = "Aujourd'hui, avançons doucement. Une petite action suffit.";
    }

    if (niveau === "moyen") {
        message = "Organisons ta journée sans te surcharger.";
    }

    if (niveau === "eleve") {
        message = "Profitons de ton énergie, sans en faire trop.";
    }

    document.getElementById("message").textContent = message;
}

// Charger les tâches sauvegardées
let taches = [];

try {
    taches = JSON.parse(localStorage.getItem("clareaTaches")) || [];
} catch (erreur) {
    taches = [];
}

// Sauvegarder les tâches
function sauvegarderTaches() {
    try {
        localStorage.setItem("clareaTaches", JSON.stringify(taches));
    } catch (erreur) {
        alert("La sauvegarde est indisponible dans ce navigateur.");
    }
}

// Ajouter une tâche
function ajouterTache() {
    let champ = document.getElementById("nouvelleTache");
    let texte = champ.value.trim();

    if (texte === "") {
        return;
    }
let existe = taches.some(tache =>
    !tache.terminee &&
    tache.texte.trim().toLowerCase() ===
    texte.toLowerCase()
);
// Détection des tâches similaires
function simplifierTache(texte) {
    return texte.toLowerCase()
        .replace(/\b(faire|ranger|nettoyer) ma chambre\b/g, "chambre")
        .replace(/\b(aller faire|faire) les courses\b/g, "courses")
        .replace(/\b(faire la lessive|laver le linge)\b/g, "lessive")
        .replace(/\b(faire|ranger|nettoyer) la cuisine\b/g, "cuisine")
        .trim();
}

let similaire = taches.some(tache =>
    !tache.terminee &&
    simplifierTache(tache.texte) === simplifierTache(texte)
);

if (similaire) {
    let confirmer = confirm(
        "Une tâche similaire existe déjà. Souhaites-tu quand même l'ajouter ?"
    );

    if (!confirmer) return;
}
if (existe) {
    alert("Cette tâche est déjà dans ta liste. ♡");
    return;
}
    taches.push({
        texte: texte,
        terminee: false
    });

    sauvegarderTaches();
    afficherTaches();
    champ.value = "";
}

// Afficher les tâches
function afficherTaches() {
    let liste = document.getElementById("listeTaches");
    liste.innerHTML = "";

    taches.forEach(function(tache, index) {
        if (tache.reporteeAu && tache.reporteeAu > Date.now()) {
    return;
}
        let element = document.createElement("li");
        element.dataset.indexTache = String(index);

        let caseACocher = document.createElement("input");
        caseACocher.type = "checkbox";
        caseACocher.checked = tache.terminee;
        caseACocher.setAttribute("aria-label", tache.texte);

        let texte = document.createElement("span");
        texte.textContent = tache.texte;

        if (tache.terminee) {
            texte.style.textDecoration = "line-through";
        }

      caseACocher.onchange = function() {
    tache.terminee = caseACocher.checked;
    tache.etapesCochees = tache.terminee ? null : [];
    sauvegarderTaches();
    afficherTaches();
};

        let supprimer = document.createElement("button");
        supprimer.innerHTML = `
<svg width="18" height="18" viewBox="0 0 24 24"
fill="none" stroke="currentColor" stroke-width="1.5"
stroke-linecap="round" stroke-linejoin="round"
style="vertical-align: middle;">
<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>
</svg>`;
        supprimer.setAttribute("aria-label", "Supprimer " + tache.texte);

        supprimer.onclick = function() {
            taches.splice(index, 1);
            sauvegarderTaches();
            afficherTaches();
        };

        element.appendChild(caseACocher);
        element.appendChild(texte);
        element.appendChild(supprimer);

let boutonAide = document.createElement("button");
boutonAide.type = "button";
boutonAide.innerHTML = `
<svg width="20" height="20" viewBox="0 0 24 24"
fill="none" stroke="currentColor" stroke-width="1.5"
stroke-linecap="round" stroke-linejoin="round"
aria-hidden="true">
<path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z"/>
</svg>`;

boutonAide.title = "M'aider";
boutonAide.setAttribute("aria-label", "M'aider");
boutonAide.onclick = function() {
    let ancienPlan = document.getElementById("aideTache");

    if (ancienPlan) {
        ancienPlan.remove();
    }

    let bloc = document.createElement("div");
    bloc.id = "aideTache";
    bloc.style.padding = "20px";
    bloc.style.background = "white";
    bloc.style.borderRadius = "15px";
    bloc.style.marginTop = "15px";

    let titre = document.createElement("h3");
    titre.textContent = "✦ " + tache.texte;
    bloc.appendChild(titre);

    let etapes;

   let nomTache = tache.texte.toLowerCase();

if (nomTache.includes("chambre")) {
    etapes = [
        "Ramasser les vêtements sales",
        "Jeter les déchets",
        "Faire mon lit",
        "Ranger les objets",
        "Nettoyer les surfaces"
    ];
} else if (nomTache.includes("facture")) {
    etapes = [
        "Retrouver ma facture",
        "Vérifier le montant et la date limite",
        "Choisir mon moyen de paiement",
        "Effectuer le paiement",
        "Conserver le justificatif"
    ];
} else if (nomTache.includes("courses")) {
    etapes = [
        "Vérifier ce qu'il me reste",
        "Préparer ma liste de courses",
        "Définir mon budget",
        "Faire les courses",
        "Ranger mes achats"
    ];
} else if (nomTache.includes("lessive")) {
    etapes = [
        "Rassembler le linge sale",
        "Trier les vêtements",
        "Remplir la machine",
        "Ajouter la lessive",
        "Lancer la machine",
        "Étendre le linge"
    ];
} else {
    etapes = [
        "Préparer ce dont j'ai besoin",
        "Commencer pendant 5 minutes",
        "Avancer une étape à la fois",
        "Vérifier si j'ai terminé"
    ];
}

    let progression = document.createElement("p");
progression.textContent = "0 étape sur " + etapes.length;
bloc.appendChild(progression);

let barre = document.createElement("progress");
barre.max = etapes.length;
barre.value = 0;
barre.style.width = "100%";
barre.style.height = "15px";
barre.style.accentColor = "#795E4B";
bloc.appendChild(barre);


let cases = [];

if (tache.terminee) {
    tache.etapesCochees = [...etapes];
} else if (!Array.isArray(tache.etapesCochees)) {
    tache.etapesCochees = [];
}



function actualiserProgression(modification = false) {
    let total = cases.filter(c => c.checked).length;

    barre.value = total;

    progression.textContent =
        total + " étape(s) sur " + etapes.length +
        " — " + Math.round(total / etapes.length * 100) + "%";

    if (total === etapes.length) {
        progression.textContent = "✓ Bravo, tu as terminé !";
    }

    if (modification || total === etapes.length) {
        tache.terminee = total === etapes.length;
        caseACocher.checked = tache.terminee;

        texte.style.textDecoration =
            tache.terminee ? "line-through" : "none";

        sauvegarderTaches();
    }
}

etapes.forEach(function(etape) {
    let ligne = document.createElement("p");
    ligne.style.textAlign = "left";

    let caseEtape = document.createElement("input");
    caseEtape.type = "checkbox";
    caseEtape.checked = tache.etapesCochees.includes(etape);
    cases.push(caseEtape);

    let label = document.createElement("label");
    label.appendChild(caseEtape);
    label.appendChild(document.createTextNode(" " + etape));

    label.style.textDecoration =
        caseEtape.checked ? "line-through" : "none";

    caseEtape.onchange = function() {
        tache.etapesCochees = etapes.filter(
            (e, i) => cases[i].checked
        );

        label.style.textDecoration =
            caseEtape.checked ? "line-through" : "none";

        actualiserProgression(true);
        sauvegarderTaches();
    };

    ligne.appendChild(label);
    bloc.appendChild(ligne);
});

actualiserProgression();

    let boutonFocus = document.createElement("button");
boutonFocus.type = "button";
boutonFocus.textContent = "✦ Me concentrer";
boutonFocus.style.width = "100%";
boutonFocus.style.marginTop = "15px";

boutonFocus.onclick = function() {
    if (document.getElementById("espaceFocus")) {
        return;
    }

    let espace = document.createElement("div");
    espace.id = "espaceFocus";
    espace.style.textAlign = "center";
    espace.style.padding = "20px";
    espace.style.marginTop = "15px";
    espace.style.background = "#F8F4EF";
    espace.style.borderRadius = "20px";

    let titreFocus = document.createElement("h3");
   titreFocus.textContent = "✧ Mon instant Focus";

    let nom = document.createElement("p");
    nom.textContent = tache.texte;

    let chrono = document.createElement("h1");
    chrono.textContent = "05:00";
    chrono.style.fontSize = "48px";
    chrono.style.color = "#795E4B";
chrono.className = "chronoFocus";
    let duree = document.createElement("select");

    [5, 15, 25].forEach(function(minutes) {
        let option = document.createElement("option");
        option.value = minutes;
        option.textContent = minutes + " minutes";
        duree.appendChild(option);
    });
duree.style.display = "none";

let choixDuree = document.createElement("div");
choixDuree.className = "choixDureeFocus";

[5, 15, 25].forEach(function(minutes) {
    let bouton = document.createElement("button");
    bouton.type = "button";
    bouton.textContent = minutes + " min";
    bouton.classList.toggle("actif", minutes === 5);

    bouton.onclick = function() {
        if (duree.disabled) return;

        duree.value = String(minutes);
        duree.dispatchEvent(new Event("change"));

        choixDuree.querySelectorAll("button")
            .forEach(b => b.classList.remove("actif"));

        bouton.classList.add("actif");
    };

    choixDuree.appendChild(bouton);
});
    duree.onchange = function() {
        chrono.textContent =
            duree.value.padStart(2, "0") + ":00";
    };

    let commencer = document.createElement("button");
    commencer.textContent = "▷ Commencer";
    commencer.style.marginTop = "15px";
    commencer.style.width = "100%";

    let conseil = document.createElement("p");
    conseil.textContent =
        "Une seule chose à la fois, sans pression.";

    let secondes = Number(duree.value) * 60;
let minuterie = null;
let fin = 0;

function afficherChrono() {
    let minutes = Math.floor(secondes / 60);
    let reste = secondes % 60;

    chrono.textContent =
        String(minutes).padStart(2, "0") + ":" +
        String(reste).padStart(2, "0");
        let totalSecondes = Number(duree.value) * 60;

let progression = Math.max(0, Math.min(100,
    (secondes / totalSecondes) * 100
));

chrono.style.setProperty("--progression", progression + "%");
}

duree.onchange = function() {
    secondes = Number(duree.value) * 60;
    afficherChrono();
    commencer.textContent = "▷ Commencer";
};

let audioClarea;

function jouerSonFin() {
    if (!sonActif.checked || !audioClarea) return;

    let instant = audioClarea.currentTime;

    [523.25, 659.25, 783.99].forEach(function(note, i) {
        let son = audioClarea.createOscillator();
        let volume = audioClarea.createGain();
        let debut = instant + i * 0.3;

        son.type = "sine";
        son.frequency.value = note;

        volume.gain.setValueAtTime(0.001, debut);
        volume.gain.exponentialRampToValueAtTime(0.08, debut + 0.05);
        volume.gain.exponentialRampToValueAtTime(0.001, debut + 0.6);

        son.connect(volume);
        volume.connect(audioClarea.destination);

        son.start(debut);
        son.stop(debut + 0.6);
    });
}

commencer.onclick = function() {
    try {
        if (!audioClarea) {
            audioClarea = new (window.AudioContext || window.webkitAudioContext)();
        }
        audioClarea.resume().catch(() => {});
    } catch (erreur) {
        console.log(erreur);
    }
    if (minuterie !== null) {
        clearInterval(minuterie);
        minuterie = null;
        secondes = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
        afficherChrono();
        commencer.textContent = "▷ Reprendre";
        conseil.textContent = "Prends ton temps.";
        return;
    }

    if (secondes === 0) {
        secondes = Number(duree.value) * 60;
    }

    fin = Date.now() + secondes * 1000;
    duree.disabled = true;
    commencer.textContent = "Ⅱ Pause";
    conseil.textContent = "Une seule chose à la fois.";

    minuterie = setInterval(function() {
        if (!espace.isConnected) {
            clearInterval(minuterie);
            minuterie = null;
            return;
        }

        secondes = Math.max(0, Math.ceil((fin - Date.now()) / 1000));
        afficherChrono();

        if (secondes === 0) {
            clearInterval(minuterie);
            minuterie = null;
            duree.disabled = false;
            commencer.textContent = "▷ Recommencer";
            conseil.textContent =
    "✦ Bravo ! Prends un moment pour toi.";

jouerSonFin();
        }
    }, 250);
};

espace.appendChild(titreFocus);
    espace.appendChild(nom);

let etapeFocus = document.createElement("h3");
etapeFocus.style.color = "#795E4B";
etapeFocus.style.marginTop = "20px";

let compteurFocus = document.createElement("p");

let validerEtape = document.createElement("button");
validerEtape.type = "button";
validerEtape.textContent = "✓ J'ai terminé cette étape";
validerEtape.style.width = "100%";

function afficherEtapeFocus() {
    let index = cases.findIndex(c => !c.checked);

    if (index === -1) {
        etapeFocus.textContent = "✦ Tout est terminé !";
        compteurFocus.textContent = "Bravo pour tes efforts.";
        validerEtape.style.display = "none";
    } else {
        etapeFocus.textContent = etapes[index];
        compteurFocus.textContent =
            cases.filter(c => c.checked).length +
            " étape(s) terminée(s) sur " + etapes.length;
        validerEtape.style.display = "";
    }
}

validerEtape.onclick = function() {
    let index = cases.findIndex(c => !c.checked);

    if (index !== -1) {
        cases[index].checked = true;
        cases[index].dispatchEvent(new Event("change"));
        afficherEtapeFocus();
    }
};

espace.appendChild(compteurFocus);
espace.appendChild(etapeFocus);
espace.appendChild(validerEtape);

afficherEtapeFocus();
    espace.appendChild(chrono);
    espace.appendChild(duree);
espace.appendChild(choixDuree);
    

let terminer = document.createElement("button");
terminer.type = "button";
terminer.textContent = "Terminer ma session";
terminer.style.width = "100%";
terminer.style.marginTop = "10px";

terminer.onclick = function() {
    clearInterval(minuterie);
    minuterie = null;
    espace.remove();
    boutonFocus.style.display = "";
};

// Boutons Focus alignés
let actionsFocus = document.createElement("div");

actionsFocus.style.display = "flex";
actionsFocus.style.gap = "10px";
actionsFocus.style.width = "100%";
actionsFocus.style.marginTop = "10px";

commencer.style.flex = "1";
commencer.style.width = "auto";
commencer.style.marginTop = "0";
commencer.style.minWidth = "0";

terminer.style.flex = "1";
terminer.style.width = "auto";
terminer.style.marginTop = "0";
terminer.style.minWidth = "0";

actionsFocus.appendChild(commencer);
actionsFocus.appendChild(terminer);

espace.appendChild(actionsFocus);
    espace.appendChild(conseil);

let optionSon = document.createElement("label");
optionSon.style.display = "block";
optionSon.style.marginTop = "15px";

let sonActif = document.createElement("input");
sonActif.type = "checkbox";
sonActif.checked = localStorage.getItem("sonClarea") !== "false";

sonActif.onchange = function() {
    localStorage.setItem("sonClarea", sonActif.checked);
};

optionSon.appendChild(sonActif);
optionSon.appendChild(
    document.createTextNode(" Activer le son de fin")
);

espace.appendChild(optionSon);

    espace.style.position = "fixed";
espace.style.inset = "0";
espace.style.zIndex = "9999";
espace.style.background = "#f5f0eb";
espace.style.margin = "0";
espace.style.padding = "30px";
espace.style.borderRadius = "0";
espace.style.overflowY = "auto";

bloc.style.display = "none";
document.body.appendChild(espace);

espace.style.maxWidth = "550px";

const retourFocus = document.createElement("button");
retourFocus.type = "button";
retourFocus.textContent = "← Retour aux étapes";

retourFocus.onclick = function() {
    terminer.click();
};

espace.prepend(retourFocus);

terminer.addEventListener("click", function() {
    bloc.style.display = "";
    window.scrollTo(0, 0);
});

window.scrollTo(0, 0);
    boutonFocus.style.display = "none";
};

bloc.appendChild(boutonFocus);

let retourAide = document.createElement("button");
retourAide.type = "button";
retourAide.textContent = "← Retour aux tâches";

retourAide.onclick = function() {
    bloc.remove();
    ouvrirPage("taches");
};

bloc.prepend(retourAide);

document.querySelectorAll("body > section")
    .forEach(section => {
        section.style.display = "none";
    });

document.body.appendChild(bloc);
window.scrollTo(0, 0);
};

element.appendChild(boutonAide);

if (!tache.terminee) {
    let boutonReporter = document.createElement("button");
    boutonReporter.type = "button";
  boutonReporter.innerHTML = `
<svg width="20" height="20" viewBox="0 0 24 24"
fill="none" stroke="currentColor" stroke-width="1.5"
stroke-linecap="round" stroke-linejoin="round"
aria-hidden="true">
<rect x="3" y="5" width="18" height="16" rx="3"/>
<path d="M7 3V7M17 3V7M3 10H21"/>
<path d="M9 15H15M12 12L15 15L12 18"/>
</svg>`;

boutonReporter.title = "Reporter à demain";
    boutonReporter.setAttribute("aria-label", "Reporter à demain");
    boutonReporter.onclick = function() {
    let demain = new Date();
    demain.setDate(demain.getDate() + 1);
    demain.setHours(0, 0, 0, 0);

    tache.reporteeAu = demain.getTime();

sauvegarderTaches();
afficherTaches();
afficherTachesDemain();
};

element.appendChild(boutonReporter);
}

        liste.appendChild(element);
    });
}

afficherTaches();

function organiserPensees() {
    let pensees = document.getElementById("mesPensees").value.trim();
    let plan = document.getElementById("planAction");

    plan.innerHTML = "";

    if (pensees === "") {
        plan.textContent = "Écris d'abord ce que tu as en tête.";
        return;
    }

    let actions = pensees
        .split(/[,;\n]+|\s+(?:et puis|puis|ensuite|et aussi)\s+/i)
        .map(action => action.trim())
        .filter(action => action !== "");

    let titre = document.createElement("h3");
    titre.textContent = "Ton petit plan d'action";
    plan.appendChild(titre);

    let limite = 2;

function priorite(action) {
    let texte = action.toLowerCase();

    if (/pas urgent|sans urgence|quand j'aurai le temps|plus tard/.test(texte)) {
        return 0;
    }

    if (/urgent|aujourd'hui|aujourd’hui|ce soir|immédiatement|impérativement|date limite|échéance/.test(texte)) {
        return 3;
    }

    if (/facture|rendez-vous|médicament|document|important/.test(texte)) {
        return 2;
    }

    return 1;
}

actions.sort((a, b) => priorite(b) - priorite(a));

if (energieActuelle === "faible") {
    limite = 1;
}

if (energieActuelle === "eleve") {
    limite = 3;
}

actions.slice(0, limite).forEach(function(action, index) {
        let etape = document.createElement("p");
        etape.textContent = (index + 1) + ". " + action;
        plan.appendChild(etape);
    });

    let conseil = document.createElement("p");

let boutonAjouter = document.createElement("button");
boutonAjouter.type = "button";
boutonAjouter.textContent = "Ajouter à ma journée";

boutonAjouter.onclick = function() {
    let nombreAjoute = 0;

    actions.slice(0, limite).forEach(function(action) {
        let normaliser = texte => texte
            .toLowerCase()
            .replace(/[.!?]+$/g, "")
            .replace(/\s+/g, " ")
            .trim();

        let existe = taches.some(function(tache) {
            return normaliser(tache.texte) === normaliser(action);
        });

        if (!existe) {
            taches.push({
                texte: action,
                terminee: false
            });

            nombreAjoute++;
        }
    });

    sauvegarderTaches();
    afficherTaches();

    if (nombreAjoute === 0) {
        boutonAjouter.textContent = "Déjà dans tes tâches";
    } else {
        boutonAjouter.textContent = "✓ Priorités enregistrées";
    }

    boutonAjouter.disabled = true;
};

plan.appendChild(boutonAjouter);


let reste = actions.slice(limite);

if (reste.length > 0) {
    let titreReste = document.createElement("h3");
    titreReste.textContent = "Pour plus tard";
    plan.appendChild(titreReste);

    reste.forEach(function(action) {
        let ligne = document.createElement("p");
        ligne.textContent = "• " + action;
        plan.appendChild(ligne);
    });

    let boutonDemain = document.createElement("button");
    boutonDemain.type = "button";
    boutonDemain.textContent = "Ajouter à demain";

    boutonDemain.onclick = function() {
        let demain = new Date();
        demain.setDate(demain.getDate() + 1);
        demain.setHours(0, 0, 0, 0);

        let nombreAjoute = 0;

        let normaliser = texte => texte
            .toLowerCase()
            .replace(/[.!?]+$/g, "")
            .replace(/\s+/g, " ")
            .trim();

        reste.forEach(function(action) {
            let existe = taches.some(tache =>
                normaliser(tache.texte) === normaliser(action)
            );

            if (!existe) {
                taches.push({
                    texte: action,
                    terminee: false,
                    reporteeAu: demain.getTime()
                });

                nombreAjoute++;
            }
        });

        sauvegarderTaches();
        afficherTaches();
        afficherTachesDemain();

        boutonDemain.textContent = nombreAjoute > 0
            ? "✓ Enregistré pour demain"
            : "Déjà dans tes tâches";

        boutonDemain.disabled = true;
    };

    plan.appendChild(boutonDemain);
}

    conseil.textContent = "Une chose à la fois. Avance à ton rythme.";
    plan.appendChild(conseil);
}

let rappelsClarea = JSON.parse(
    localStorage.getItem("rappelsClarea") || "[]"
);

function sauvegarderRappels() {
    localStorage.setItem(
        "rappelsClarea",
        JSON.stringify(rappelsClarea)
    );
}
let rappelEnModification = null;
function ajouterRappel() {
    let nom = document.getElementById("nomRappel");
    let date = document.getElementById("dateRappel");
    let heure = document.getElementById("heureRappel");

    if (!nom.value.trim() || !date.value || !heure.value) {
        alert("Complète les trois champs.");
        return;
    }

    if (rappelEnModification && rappelsClarea.includes(rappelEnModification)) {
    rappelEnModification.nom = nom.value.trim();
    rappelEnModification.date = date.value;
    rappelEnModification.heure = heure.value;
    rappelEnModification.notifie = false;
    rappelEnModification = null;
} else {
    rappelsClarea.push({
        nom: nom.value.trim(),
        date: date.value,
        heure: heure.value
    });
    rappelEnModification = null;
}

    sauvegarderRappels();
    afficherRappels();

    nom.value = "";
    date.value = "";
    heure.value = "";
    document.getElementById("boutonValiderRappel").textContent =
    "Ajouter mon rappel";
document.getElementById("formulaireRappel").hidden = true;
}
let ongletRappels = "actifs";

function changerOngletRappels(onglet) {
    ongletRappels = onglet;

    document.getElementById("rappelsActifs")
        .classList.toggle("actif", onglet === "actifs");

    document.getElementById("rappelsTermines")
        .classList.toggle("actif", onglet === "termines");

    afficherRappels();
}
function afficherRappels() {
    let liste = document.getElementById("listeRappels");
    liste.innerHTML = "";

    let rappelsTries = [...rappelsClarea].sort((a, b) =>
    new Date(a.date + "T" + a.heure) -
    new Date(b.date + "T" + b.heure)
);

rappelsTries.forEach(function(rappel) {
    let index = rappelsClarea.indexOf(rappel);
        if (ongletRappels === "actifs" && rappel.termine) return;
if (ongletRappels === "termines" && !rappel.termine) return;
        let ligne = document.createElement("li");

        let texte = document.createElement("span");
        texte.textContent = rappel.nom + " — " +
            rappel.date.split("-").reverse().join("/") +
            " à " + rappel.heure;
let moment = new Date(
    rappel.date + "T" + rappel.heure
).getTime();

let statut = document.createElement("small");

if (rappel.termine) {
    statut.textContent = "✓ Terminé";
    statut.style.color = "#65806B";
} else if (Date.now() >= moment) {
    statut.textContent = "À faire maintenant";
    statut.style.color = "#B97845";
} else {
    statut.textContent = "À venir";
    statut.style.color = "#795E4B";
}

statut.style.display = "block";
statut.style.marginTop = "8px";
statut.style.fontSize = "13px";

texte.appendChild(statut);
        let supprimer = document.createElement("button");
        let modifier = document.createElement("button");
modifier.type = "button";
modifier.innerHTML = `
<svg width="20" height="20" viewBox="0 0 24 24"
fill="none" stroke="currentColor" stroke-width="1.5"
stroke-linecap="round" stroke-linejoin="round">
<path d="M12 20h9M16 3l5 5L8 21H3v-5Z"/>
</svg>`;
modifier.title = "Modifier le rappel";
modifier.setAttribute("aria-label", "Modifier le rappel");
modifier.onclick = function() {
    rappelEnModification = rappel;
    document.getElementById("boutonValiderRappel").textContent =
    "Enregistrer la modification";
    document.getElementById("nomRappel").value = rappel.nom;
    document.getElementById("dateRappel").value = rappel.date;
    document.getElementById("heureRappel").value = rappel.heure;

    document.getElementById("formulaireRappel").hidden = false;

    document.getElementById("formulaireRappel").scrollIntoView({
        behavior: "smooth"
    });
};
       supprimer.innerHTML = `
<svg width="20" height="20" viewBox="0 0 24 24"
fill="none" stroke="currentColor" stroke-width="1.5"
stroke-linecap="round" stroke-linejoin="round">
<path d="M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7M14 10v7"/>
</svg>`;
supprimer.setAttribute("aria-label", "Supprimer le rappel");

        supprimer.onclick = function() {
            rappelsClarea.splice(index, 1);
            sauvegarderRappels();
            afficherRappels();
        };

        let terminer = document.createElement("button");

terminer.textContent = rappel.termine ? "↶" : "✓";
terminer.style.color = "#65806B";

terminer.onclick = function() {
    rappel.termine = !rappel.termine;
    sauvegarderRappels();
    afficherRappels();
};

ligne.appendChild(texte);
ligne.appendChild(terminer);
        ligne.appendChild(modifier);
ligne.appendChild(supprimer);
        liste.appendChild(ligne);
    });
}

afficherRappels();

// Alertes automatiques des rappels

function verifierRappels() {
    let maintenant = Date.now();

    rappelsClarea.forEach(function(rappel) {
        let moment = new Date(
            rappel.date + "T" + rappel.heure
        ).getTime();

        if (maintenant >= moment && !rappel.notifie && !rappel.termine) {
            rappel.notifie = true;
            sauvegarderRappels();

           afficherAlerteClarea(rappel);
        }
    });
}

setInterval(verifierRappels, 1000);
verifierRappels();

function afficherAlerteClarea(rappel) {
    let message = rappel.nom;
    let fond = document.createElement("dialog");

    fond.style.cssText = `
        background: #FAF6F1;
        border: 1px solid #E0D3C5;
        border-radius: 25px;
        padding: 30px;
        width: 85%;
        max-width: 380px;
        text-align: center;
        color: #795E4B;
        box-sizing: border-box;
    `;

    fond.innerHTML = `
        <p>✦ C L A R É A</p>
        <div style="font-size: 40px;">🔔</div>
        <h2>Un petit rappel pour toi</h2>
        <h3></h3>
        <p>Une chose à la fois, à ton rythme.</p>
        <button style="
            background: #795E4B;
            color: white;
            width: 100%;
            padding: 15px;
            border: none;
            border-radius: 12px;
        ">✓ C'est compris</button>
    `;

    fond.querySelector("h3").textContent = message;

    fond.querySelector("button").onclick = function() {
        fond.close();
    };

    fond.onclose = function() {
        fond.remove();
    };
[5, 15, 60].forEach(function(minutes) {
    let reporter = document.createElement("button");

    reporter.textContent = minutes === 60
        ? "Reporter d'une heure"
        : "Reporter de " + minutes + " minutes";

    reporter.style.width = "100%";
    reporter.style.margin = "8px 0 0";

    reporter.onclick = function() {
        let nouvelleDate = new Date(
            Date.now() + minutes * 60000
        );

        let annee = nouvelleDate.getFullYear();
        let mois = String(nouvelleDate.getMonth() + 1).padStart(2, "0");
        let jour = String(nouvelleDate.getDate()).padStart(2, "0");

        rappel.date = annee + "-" + mois + "-" + jour;

        rappel.heure =
            String(nouvelleDate.getHours()).padStart(2, "0") + ":" +
            String(nouvelleDate.getMinutes()).padStart(2, "0");

        rappel.notifie = false;
        rappel.termine = false;

        sauvegarderRappels();
        afficherRappels();
        fond.close();
    };

    fond.appendChild(reporter);
});
    document.body.appendChild(fond);
    fond.showModal();
    try {
    let audio = new (window.AudioContext || window.webkitAudioContext)();
    let note = audio.createOscillator();
    let volume = audio.createGain();

    note.type = "sine";
    note.frequency.value = 660;

    volume.gain.setValueAtTime(0.15, audio.currentTime);
    volume.gain.exponentialRampToValueAtTime(
        0.001, audio.currentTime + 1
    );

    note.connect(volume);
    volume.connect(audio.destination);

    note.start();
    note.stop(audio.currentTime + 1);
    note.onended = () => audio.close();
} catch (erreur) {
    console.log("Son indisponible");
}
}
// Tableau de bord Mon aujourd'hui

function actualiserAujourdhui() {
    let maintenant = new Date();

    document.getElementById("dateAujourdhui").textContent =
        maintenant.toLocaleDateString("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    let restantes = taches.filter(tache =>
    !tache.terminee &&
    (!tache.reporteeAu || tache.reporteeAu <= Date.now())
);
document.getElementById("boutonPriorite").style.display =
    restantes.length === 0 ? "none" : "";

    let aVenir = rappelsClarea.filter(rappel =>
        !rappel.termine &&
        new Date(rappel.date + "T" + rappel.heure) > maintenant
    );

    document.getElementById("nombreTaches").textContent =
        restantes.length;

    document.getElementById("nombreRappels").textContent =
        aVenir.length;

    document.getElementById("prioriteJour").textContent =
        restantes.length > 0
            ? "✦ " + trouverPriorite().texte
            : "Aucune tâche restante. Profite de ton temps.";
}

actualiserAujourdhui();
setInterval(actualiserAujourdhui, 1000);
// Commencer ma priorité

function commencerPriorite() {
    const priorite = trouverPriorite();
    if (!priorite) {
        alert("Aucune tâche restante pour aujourd'hui.");
        return;
    }
    ouvrirPage("taches");
    afficherTaches();
    const index = taches.indexOf(priorite);
    const ligne = document.querySelector(`#listeTaches > li[data-index-tache="${index}"]`);
    if (!ligne) return;
    const boutonAide = Array.from(ligne.querySelectorAll("button"))
        .find(bouton => bouton.title === "M'aider");
    if (boutonAide) {
        boutonAide.click();
        const aide = document.getElementById("aideTache");
        if (aide) aide.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}
// Progression de la journée

function actualiserProgressionJournee() {
   let tachesDuJour = taches.filter(
    tache => !tache.reporteeAu || tache.reporteeAu <= Date.now()
);

let total = tachesDuJour.length;

let terminees = tachesDuJour.filter(
    tache => tache.terminee
).length;

    let pourcentage = total > 0
        ? Math.round(terminees / total * 100)
        : 0;

    document.getElementById("barreJournee").value =
        pourcentage;

    document.getElementById("texteProgression").textContent =
        total === 0
            ? "Aucune tâche pour le moment."
            : terminees + " sur " + total +
              " tâches terminées — " + pourcentage + "%";
}

actualiserProgressionJournee();
setInterval(actualiserProgressionJournee, 1000);
// Encouragements personnalisés

function actualiserEncouragement() {
let tachesDuJour = taches.filter(t =>
    !t.reporteeAu || t.reporteeAu <= Date.now()
);

let total = tachesDuJour.length;
let terminees = tachesDuJour.filter(t => t.terminee).length;

    let message = "";

    if (total === 0) {
        message = "Prends un moment pour toi. Rien ne presse.";
    } else if (terminees === total) {
        message = "Tout est terminé. Profite de ton temps !";
    } else if (terminees === 0) {
        message = "Avance à ton rythme, sans pression.";
    } else if (terminees / total < 0.5) {
        message = "Chaque petite action compte.";
    } else if (terminees / total < 0.75) {
        message = "Tu avances. Pense aussi à prendre soin de toi.";
    } else {
        message = "Tu peux être fier de tes efforts, même sans tout terminer.";
    }
if (energieActuelle === "faible") {
    message = "Respecte ton énergie. Tu as aussi le droit de te reposer.";
} else if (energieActuelle === "eleve" && terminees < total) {
    message = "Profite de ton énergie, sans oublier tes pauses.";
}
    document.getElementById("encouragementJour").textContent =
        message + " 🤎";
}

actualiserEncouragement();
setInterval(actualiserEncouragement, 1000);
// Restaurer le niveau d'énergie du jour

if (localStorage.getItem("dateEnergie") ===
    new Date().toLocaleDateString("fr-FR")) {

    choisirEnergie(energieActuelle);
}
// Afficher le prochain rappel

function actualiserProchainRappel() {
    let rappels = rappelsClarea
        .filter(rappel => !rappel.termine)
        .sort((a, b) =>
            new Date(a.date + "T" + a.heure) -
            new Date(b.date + "T" + b.heure)
        );

    let affichage = document.getElementById("texteProchainRappel");

    if (rappels.length === 0) {
        affichage.textContent = "Aucun rappel en attente.";
        return;
    }

    let rappel = rappels[0];
    let date = new Date(rappel.date + "T" + rappel.heure);

    let dateFormatee = date.toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long"
    });

    affichage.textContent =
    rappel.nom + " — " +
    dateFormatee + " à " + rappel.heure;

if (date.getTime() <= Date.now()) {
    affichage.textContent += " — À faire";
}

affichage.insertAdjacentHTML("afterbegin", `
<svg width="20" height="20" viewBox="0 0 24 24"
fill="none" stroke="#795E4B" stroke-width="1.5"
stroke-linecap="round" stroke-linejoin="round"
style="vertical-align: middle; margin-right: 8px;">
<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>
</svg>`);
}

actualiserProchainRappel();
setInterval(actualiserProchainRappel, 1000);
let restantes = taches.filter(t =>
    !t.terminee &&
    (!t.reporteeAu || t.reporteeAu <= Date.now())
);

function trouverPriorite() {
    let restantes = taches.filter(t => !t.terminee &&
        (!t.reporteeAu || t.reporteeAu <= Date.now()));

    let urgente = restantes.find(t =>
        /urgent|aujourd['’]hui|échéance|date limite/i.test(t.texte)
    );

    return urgente || restantes[0] || null;
}
function afficherTachesDemain() {
    let liste = document.getElementById("listeTachesDemain");
    liste.innerHTML = "";

    let demain = taches.filter(tache =>
        !tache.terminee &&
        tache.reporteeAu > Date.now()
    );

    if (demain.length === 0) {
        liste.textContent = "Aucune tâche reportée.";
        return;
    }

    demain.forEach(function(tache) {
    let ligne = document.createElement("li");
    ligne.textContent = tache.texte;

    let bouton = document.createElement("button");
    bouton.type = "button";
    bouton.innerHTML = `
<svg width="20" height="20" viewBox="0 0 24 24"
fill="none" stroke="currentColor" stroke-width="1.5"
stroke-linecap="round" stroke-linejoin="round"
aria-hidden="true">
<rect x="3" y="5" width="18" height="16" rx="3"/>
<path d="M7 3V7M17 3V7M3 10H21"/>
<path d="M15 15H9M12 12L9 15L12 18"/>
</svg>`;

bouton.title = "Revenir à aujourd'hui";
bouton.setAttribute("aria-label", "Revenir à aujourd'hui");

    bouton.onclick = function() {
        delete tache.reporteeAu;
        sauvegarderTaches();
        afficherTaches();
        afficherTachesDemain();
    };

    ligne.appendChild(bouton);
    liste.appendChild(ligne);
});
}

afficherTachesDemain();
// Navigation CLARÉA
function ouvrirPage(page) {
 const focusOuvert = document.getElementById("espaceFocus");

if (focusOuvert) {
    focusOuvert.style.display = "none";
}

const aideOuverte = document.getElementById("aideTache");

if (aideOuverte) {
    aideOuverte.style.display = "none";
}
    const sections = document.querySelectorAll("body > section");
document.getElementById("reprendreFocus")?.remove();

if (focusOuvert) {
    const reprendre = document.createElement("button");
    reprendre.id = "reprendreFocus";
    reprendre.textContent = "▷ Reprendre mon Focus";
    reprendre.style.background = "#795E4B";
    reprendre.style.color = "white";

    reprendre.onclick = function() {
        sections.forEach(section => {
            section.style.display = "none";
        });

        focusOuvert.style.display = "";
        reprendre.remove();
        window.scrollTo(0, 0);
    };

    document.getElementById("menuClarea")
        .before(reprendre);
}
const pages = {
    accueil: [0],
    taches: [2, 3],
    assistant: [1, 4],
    rappels: [5],
    instant: [6]
};

    sections.forEach(function(section, index) {
        section.style.display = pages[page].includes(index)
            ? ""
            : "none";
    });

    document.querySelectorAll("#menuClarea button")
        .forEach(function(bouton) {
            bouton.classList.toggle(
                "actif",
                bouton.getAttribute("onclick") ===
                "ouvrirPage('" + page + "')"
            );
        });

    window.scrollTo(0, 0);
}

ouvrirPage("accueil");
// Ambiances personnalisées CLARÉA
const ambiancesClarea = {
    reconfort: {
        message: "Tu n'as pas besoin de tout réussir aujourd'hui.",
        conseil: "Choisis une petite chose à faire. Le reste peut attendre.",
        couleur: "#EAD7C4"
    },

    apaisement: {
        message: "Tu peux avancer sans te précipiter.",
        conseil: "Accorde-toi un moment au calme avant de reprendre.",
        couleur: "#DDE6D8"
    },

    souffler: {
        message: "Tout ne doit pas être réglé maintenant.",
        conseil: "Dépose tes pensées dans ton assistant pour libérer ton esprit.",
        couleur: "#DDE9EB"
    },

  motivation: {
    message: "Chaque petit pas compte.",
    conseil: "Choisis une priorité et commence par cinq minutes.",
    couleur: "#F1DFC0"
},

evasion: {
    message: "Tu as le droit de t'évader un peu.",
    conseil: "Respire, regarde loin devant toi et profite de l'instant.",
    couleur: "#E8DFEA"
}
};

function changerAmbiance(choix) {
    const ambiance = ambiancesClarea[choix];

    if (!ambiance) return;
document.getElementById("imageAmbiance").src =
    "images/" + choix + ".png";
    document.getElementById("messageBienveillance")
        .textContent = ambiance.message;

    document.getElementById("conseilBienveillance")
        .textContent = ambiance.conseil;

    document.getElementById("carteBienveillance")
        .style.background = ambiance.couleur;

    document.querySelectorAll("#choixAmbiance button")
        .forEach(function(bouton) {
            bouton.classList.toggle(
                "actif",
                bouton.getAttribute("onclick") ===
                "changerAmbiance('" + choix + "')"
            );
        });

    localStorage.setItem("clareaAmbiance", choix);
}

changerAmbiance(
    localStorage.getItem("clareaAmbiance") || "reconfort"
);
// Réorganisation des informations CLARÉA

const sectionTachesClarea =
    document.getElementById("listeTaches").closest("section");

const sectionRappelsClarea =
    document.getElementById("listeRappels").closest("section");

// Déplacer la priorité et la progression
const prioriteClarea =
    document.getElementById("prioriteJour");

sectionTachesClarea.prepend(
    prioriteClarea.previousElementSibling,
    prioriteClarea,
    document.getElementById("boutonPriorite"),
    document.getElementById("encouragementJour")
);

sectionTachesClarea.appendChild(
    document.getElementById("progressionJournee")
);

// Déplacer le prochain rappel
sectionRappelsClarea.prepend(
    document.getElementById("prochainRappel")
);
/* Navigation Aujourd'hui et Demain */

const blocDemain = document.getElementById("listeTachesDemain");
const sectionDemain = blocDemain.closest("section");

document.getElementById("tachesAujourdhui").after(blocDemain);

sectionDemain.style.setProperty("display", "none", "important");

function choisirJour(jour) {
    document.getElementById("tachesAujourdhui").style.display =
        jour === "aujourdhui" ? "" : "none";

    blocDemain.style.display =
        jour === "demain" ? "" : "none";

    document.querySelectorAll("#ongletsTaches button").forEach(function(bouton) {
        bouton.classList.toggle(
            "actif",
            bouton.getAttribute("onclick").includes(jour)
        );
    });
}

choisirJour("aujourdhui");
/* Position de la progression */

document.getElementById("ongletsTaches").before(
    document.getElementById("progressionJournee")
);
/* Organisation des cartes de tâches */

const cartePriorite = document.createElement("div");
cartePriorite.id = "cartePriorite";

const carteTaches = document.createElement("div");
carteTaches.id = "carteTaches";

const titrePriorite = prioriteClarea.previousElementSibling;

cartePriorite.append(
    titrePriorite,
    prioriteClarea,
    document.getElementById("boutonPriorite"),
    document.getElementById("progressionJournee")
);

carteTaches.append(
    document.getElementById("ongletsTaches"),
    document.getElementById("tachesAujourdhui"),
    document.getElementById("listeTachesDemain")
);

sectionTachesClarea.append(
    cartePriorite,
    carteTaches,
    document.getElementById("encouragementJour")
);
sectionDemain.hidden = true;
carteTaches.append(
    document.getElementById("encouragementJour")
);