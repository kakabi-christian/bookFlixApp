<template>
  
  <div class="Container-Dashboard">
    <div class="dashboard-container">
      <div class="container-left-side-nav">
        <div class="Hamburger">
          <i class="fa-solid fa-bars" id="hambuger" @click="hello"></i>
        </div>

        <div class="menu">
          <div class="icon-name">
            <i class="fa-solid fa-house"></i>
            <p id="hiden-nav">Home</p>
          </div>
          <div class="menu-name" id="home">
            <p>Accueil</p>
          </div>
        </div>
        <div class="menu" @click="goToUser">
          <div class="icon-name">
            <i class="fa-solid fa-circle-user"></i>
            <p id="hiden-nav">User</p>
          </div>
          <div class="menu-name">
            <p>utilisateur</p>
          </div>
        </div>
        <div class="menu" @click="goToBook">
          <div class="icon-name">
            <i class="fa-solid fa-book"></i>
            <p id="hiden-nav">Book</p>
          </div>
          <div class="menu-name">
            <p>Gestion livre</p>
          </div>
        </div>
        <div class="menu" @click="goToMovies">
          <div class="icon-name">
            <i class="fa-solid fa-video"></i>
            <p id="hiden-nav">Movie</p>
          </div>
          <div class="menu-name">
            <p>Gestion film</p>
          </div>
        </div>
        <div class="menu">
          <div class="icon-name">
            <i class="fa-solid fa-comments"></i>
            <p id="hiden-nav">Sms</p>
          </div>
          <div class="menu-name">
            <p>Avis</p>
          </div>
        </div>
        <div class="menu">
          <div class="icon-name">
            <i class="fa-solid fa-square-poll-vertical"></i>
            <p id="hiden-nav">Stat</p>
          </div>
          <div class="menu-name">
            <p>Statisque</p>
          </div>
        </div>
        <div class="menu" @click="goToLogin">
          <div class="icon-name" id="">
            <i class="fa-solid fa-right-from-bracket"></i>
            <p id="hiden-nav">Exit</p>
          </div>
          <div class="menu-name">
            <p>Deconnexion</p>
          </div>
        </div>
      </div>
      <div class="home-interfacee" id="user">
        <div class="Container-home">
          <div class="welcome">
              <p>
                Bienvenue sur votre tableau de bord BookFlix <br />
                pour assurer une la bonne gestion de votre films et livres
              </p>
            
         </div>

        </div>       
      </div>
    </div>
  </div>
</template>
<script setup>
import router from '@/router'
function goToLogin() {
  if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
    router.push('/')
  }
}
const hello = () => {
  let navbar = document.querySelector('.container-left-side-nav')
  navbar?.classList.toggle('new-nav-bar')

  let homeintere = document.querySelector('.home-interfacee')
  homeintere?.classList.toggle('newhome')
  let homeinter = document.querySelector('.home-interface')
  homeinter?.classList.toggle('newhome')

  let card = document.querySelector('.CARDS-FILMS')
  if (card) card.classList.toggle('newCARDS-FILMS')

  let otherCard = document.getElementById('Cards-films')
  if (otherCard) otherCard.classList.toggle('newCARDS-FILMS')

  let hiddenNav = document.getElementById('hiden-nav')
  if (hiddenNav) hiddenNav.classList.toggle('newHidden')
}

function goToUser() {
  router.push('/User')
}
function goToBook()
{
      router.push('/Livres')
}
function goToMovies()
{
      router.push('/Film')
}
</script>
