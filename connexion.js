
function login() {
    const deconnexion = document.getElementById('deconnexion')
    const connexion = document.getElementById('connexion')
    deconnexion.addEventListener('click', (e) => {
        const local = localStorage.removeItem('userInfos')
        deconnexion.style.display = "none"
        connexion.style.display = ""
    })
}
login()