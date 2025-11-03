const ul = document.getElementById('ul-msg')
const dataForm = document.getElementById("dataForm");



if (dataForm) {
    dataForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const message = document.getElementById("message").value;
        const userInfos = JSON.parse(localStorage.getItem('userInfos'))
        const donnees = JSON.parse(localStorage.getItem('formData'))
        if (!donnees) {
            localStorage.setItem('formData', JSON.stringify([]))
        }
        if (userInfos) {
            const name = userInfos?.name
            console.log(name)
            // Simulation d’envoi vers une base de données
            const infosMessage = { name, message, date: new Date().toLocaleString() };
            localStorage.setItem("formData", JSON.stringify([...donnees, infosMessage]));
            //   alert("Données enregistrées !");
            dataForm.reset();
            afficherMessages()
        } else {
            alert("une erreur s'est produite !")
        }
    });
}


function supprimeMsg() {
    const deleteMessage = document.querySelectorAll(".delete-msg")
    const donnees = JSON.parse(localStorage.getItem('formData'))
    if (deleteMessage.length >= 1) {
        deleteMessage.forEach((msg) => {
            msg.addEventListener('click', (e) => {
                e.preventDefault()
                // 1. Trouver l'élément parent <li> le plus proche
                const liElement = e.target.closest('.li-msg');
                // 2. Trouver l'élément '.date-msg' à l'intérieur de ce <li>
                const dateElement = liElement.querySelector('.date-msg');
                // 3. Récupérer le contenu textuel
                const dateValue = dateElement.textContent;
                console.log(dateValue)
                console.log(donnees)

                const dataFiltred = donnees.filter((msg) => msg.date !== dateValue)
                console.log(dataFiltred)
                const ok = confirm("Tu veux vraiment supprimer ce message ?")
                if (ok) {
                    localStorage.setItem("formData", JSON.stringify(dataFiltred))
                    afficherMessages()
                }
            })
        })
    }
}


function afficherMessages() {
    const donnees = JSON.parse(localStorage.getItem('formData'))
    if (donnees) {
        let html = ''
        donnees.forEach(element => {
            console.log(donnees)
            html += `<li class="li-msg">
            <div class="header-msg">
            <span class="author-msg">${element.name}</span>
            <span class="delete-msg">❌</span>
            </div>
            <p class="content-msg">${element.message}</p>
            <div class="date-msg">${element.date}</div>
            </li>`
        });
        ul.innerHTML = html
    }
    supprimeMsg()
}
afficherMessages()