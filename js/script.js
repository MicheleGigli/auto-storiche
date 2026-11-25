
// Recupera l'elemento HTML con ID current-year
const yearElement = document.getElementById("current-year");

// Inserisce automaticamente l'anno corrente
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
