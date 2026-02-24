/* Descrizione

Attraverso l'apposita API di Boolean
https://flynn.boolean.careers/exercises/api/random/mail
generare 10 indirizzi email e stamparli in pagina all'interno di una lista.

Bonus

Abbellire con CSS o Bootstrap
Inserire un bottone che al click faccia il fetch altre 10 mail (sostituendo le altre) */


const link = "https://flynn.boolean.careers/exercises/api/random/mail"

let ulEl = document.getElementById('ul')

function tenEl() {
    for (let i = 0; i < 10; i++) {  //Cicla 10 volte cosi da restituire 10 elementi
        fetch(link).then(function (ress) {
            return ress.json()      //Prendo tutti i dati all'interno del link

        }).then(function (data) {   //Prendo il singolo dato
            const liEl = document.createElement('li')  //Creo elemento li
            liEl.classList.add('bg-body-secondary', 'mt-1', 'mx-3', 'rounded-2', 'border', 'border-dark-subtle')    //classi bootstrap
            liEl.append(data.response)    //Appendo il dato response dentro li 
            ulEl.appendChild(liEl)     //Appendo i li creati all'interno dell'ul
        })
    }
}
tenEl()

//bonus

const bottoneEl = document.getElementById('bottone')
bottoneEl.addEventListener('click', function () { //aggiungo un evento al click
    ulEl.innerHTML = ''
    tenEl()
})