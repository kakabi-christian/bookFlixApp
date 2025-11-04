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
        
          <div class="menu" @click="goToBook">
            <div class="icon-name">
              <i class="fa-solid fa-book"></i>
              <p id="hiden-nav">Book</p>
            </div>
            <div class="menu-name">
              <p>Livre</p>
            </div>
          </div>
          <div class="menu" @click="goToMovies">
            <div class="icon-name">
              <i class="fa-solid fa-video"></i>
              <p id="hiden-nav">Movie</p>
            </div>
            <div class="menu-name">
              <p>Film</p>
            </div>
          </div>
          
          <div class="menu">
            <div class="icon-name">
              <i class="fa-solid fa-bell"></i>       
              <p id="hiden-nav">Stat</p>
            </div>
            <div class="menu-name">
              <p>Notification</p>
            </div>
          </div>
          
          <div class="menu" id="Setting" @click="SecondSetting">
            <div class="icon-name" id="">
                <i class="fa-solid fa-gear"></i>
                <p id="hiden-nav">Exit</p>
            </div>
            <div class="menu-name">
              <p>Parametre</p>
            </div>
          </div>
          <div class="menu">
            <div class="icon-name" id="">
                <i class="fa-solid fa-user"></i>
                <p id="hiden-nav">Exit</p>
            </div>
            <div class="menu-name">
              <p>Profil</p>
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
        <div class="home-interface" @click="checkPlace" id="user">
          <div class="Bienvenue">
            <p>
              Bienvenue  sur votre tableau de bord BookFlix pour voir vos serie <br> et films en toute tranquilité <br />
              
            </p>
          </div>
  
          <div class="films">
            <div class="CARDS-FILMS">
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/jacky chen.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>Film jacky Chan</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/terminator4.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>The expandables</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/jetlee1.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>Kung-Fu strike</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/hidden.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>Hidden Strike</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/stallone1.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>Sylvester stallone Movies</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/terminator2.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>Terminator IV..</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
            <br />
  
            <div class="CARDS-FILMS" id="Cards-films">
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/livreTitle1.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>La brume des bois</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/livreTitle2.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>Les elles de la liberté</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/blade.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>Romeo Must die</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/terminator.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>Romeo Must die</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/terminator4.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>Terminator III</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
              <div class="card-film">
                <div class="card-Film">
                  <div class="card-image">
                    <img src="../../images/vandame.jpeg" alt="" />
                  </div>
                </div>
                <div class="name-film">
                  <p>Jean calude Van Damme</p>
                </div>
                <div class="like-film">
                  <div class="stars">
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                    <i class="fa-solid fa-star"></i>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
              <div class="Settings">
                     <div class="profil-left-side">
                            <div class="profil-container">
                                   <div class="profil-icon">
                                          <i class="fa-solid fa-stethoscope"></i>       
                                   </div>
                                   <div class="profil-name">
                                          <p>Général</p>
       
                                   </div>

                            </div>
                            <div class="profil-container">
                                   <div class="profil-icon">
                                          <i class="fa-solid fa-key"></i>       
                                   </div>
                                   <div class="profil-name">
                                          <p>Compte</p>
       
                                   </div>

                            </div>
                            <div class="profil-container">
                                   <div class="profil-icon">
                                          <i class="fa-solid fa-comment"></i>
       
                                   </div>
                                   <div class="profil-name">
                                          <p>Discussions</p>
       
                                   </div>

                            </div>
                            <div class="profil-container">
                                   <div class="profil-icon">
                                          <i class="fa-solid fa-video"></i>       
                                   </div>
                                   <div class="profil-name">
                                          <p>Video et audio</p>
       
                                   </div>

                            </div>
                            
                            <div class="profil-container">
                                   <div class="profil-icon">
                                          <i class="fa-solid fa-pencil"></i>                                   </div>
                                   <div class="profil-name">
                                          <p>Personnalisation</p>
       
                                   </div>

                            </div>
                            <div class="profil-container">
                                   <div class="profil-icon">
                                          <i class="fa-solid fa-hard-drive"></i>       
                                   </div>
                                   <div class="profil-name">
                                          <p>Stockage</p>
       
                                   </div>

                            </div>
                            <div class="profil-container">
                                   <div class="profil-icon">
                                          <i class="fa-solid fa-thumbs-up"></i>       
                                   </div>
                                   <div class="profil-name">
                                          <p>Raccourcis</p>
       
                                   </div>

                            </div>
                            <div class="profil-container">
                                   <div class="profil-icon">
                                          <i class="fa-solid fa-handshake-angle"></i>       
                                   </div>
                                   <div class="profil-name">
                                          <p>Assistance</p>
       
                                   </div>

                            </div>
                            <div class="profil-container">
                                   <div class="profil-icon">
                                          <i class="fa-solid fa-circle-user"></i>       
                                   </div>
                                   <div class="profil-name">
                                          <p>Profil</p>    
                                   </div>

                            </div>
                           
                     </div>
                     <div class="profil-right-side">
                            <div class="photo">
                                   <h2>Général</h2> <br>
                                   <h2>Connexion</h2> <br>
                            </div>
                            <div class="start">
                                   <div class="start-sms">
                                          <p>Démarrer l'application lors de la connexion</p>
                                   </div>
                                   <div class="disable" @click="go_right">
                                          <div class="button">
                                                 
                                          </div>
                                   </div>
                                  
                            </div> <br>
                            <h1>Langue</h1>
                            <div class="world">
                                   <div class="icon-world">
                                          <i class="fa-solid fa-globe"></i>
                                   </div>
                                   <div class="world-choice">
                                          <select name="" id="">
                                                 <option value="">Valeur systeme par defaut</option>
                                                 <option value="">Africaans</option>
                                                 <option value="">Arabe</option>
                                                 <option value="">Azerbaindjanais</option>
                                                 <option value="">Bulgare</option>
                                                 <option value="">Bengali</option>
                                                 <option value="">Catalan</option>
                                                 <option value="">Tchèque</option>
                                                 <option value="">Danois</option>
                                                 <option value="">Allemand</option>
                                                 <option value="">Grec</option>
                                                 <option value=""></option>

                                          </select>

                                   </div>
                            </div>
                            <h2>Saisie</h2>
                            <p>Modifier les parametres de saisir Corriger automatiquement les fautes d'orthographe et mettre 
                                   en surbrillance les mots  mal orthographiés  dans lesParametres.
                            </p> <br>
                           
                            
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
  
    let homeinter = document.querySelector('.home-interface')
    homeinter?.classList.toggle('newhome')
  
    let card = document.querySelector('.CARDS-FILMS')
    if (card) card.classList.toggle('newCARDS-FILMS')
  
    let otherCard = document.getElementById('Cards-films')
    if (otherCard) otherCard.classList.toggle('newCARDS-FILMS')
  
    let hiddenNav = document.getElementById('hiden-nav')
    if (hiddenNav) hiddenNav.classList.toggle('newHidden')
  }
  const SecondSetting = ()=>
  {
       const setting = document.querySelector(".Settings");
       setting.style.display="block";
       setting.style.display="flex";
 }
  const go_right= ()=>
  {
       let  btn = document.querySelector(".button");
       let disable = document.querySelector(".disable");

       btn.classList.toggle("newbutton")
       disable.classList.toggle("newdisable")
  }
  const checkPlace = (e)=>
  {
       let homeInterface2 = document.querySelector(".home-interface");
       const setting = document.querySelector(".Settings");
     
        if(homeInterface2.contains(e.target))
        {
              setting.style.display="none";

        }
  }
const goToBook = ()=>
{
  router.push("/BookUser");
}

  
  </script>
  