<template>
  <link rel="stylesheet" href="../../Style/home.css" />
  <div class="Container-Dashboard">
    <div class="dashboard-container">
      <div class="container-left-side-nav">
        <div class="Hamburger">
          <i class="fa-solid fa-bars" id="hambuger" @click="toggleNavbar"></i>
        </div>

        <div class="menu" @click="gohome">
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
        <div class="menu" @click="goToProfile">
          <div class="icon-name" id="">
            <i class="fa-solid fa-user"></i>
            <p id="hiden-nav">Profil</p>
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

      <div class="home-interface" id="user">
        <div>
          <h2>Presentation des livres</h2>

          <div v-if="loading">Chargement des livres...</div>
          <div v-else-if="error">Erreur lors du chargement des livres : {{ error }}</div>

          <div v-else>
            <div v-for="book in books" :key="book.id">
              <div id="bookContainer">
                <div class="card-book-left">
                  <router-link
                    :to="`/affiche/${book.id}`"
                    class="book-cover-link"
                    @click="setSelectedBook(book)"
                  >
                    <img
                      v-if="book.image_url"
                      :src="`http://localhost:3000/${book.image_url}`"
                      :alt="book.titre"
                    />
                    <img
                      v-else
                      src="https://via.placeholder.com/150x200"
                      alt="Image non disponible"
                    />
                  </router-link>
                </div>

                <div class="card-book-right">
                  <div class="first">
                    <h5>{{ book.titre }}</h5>
                    <p>Auteur: {{ book.auteur_ou_realisateur || 'Inconnu' }}</p>
                    <p>
                      {{
                        book.resume
                          ? book.resume.substring(0, 100) + '...'
                          : 'Pas de résumé disponible'
                      }}
                    </p>
                  </div>

                  <div>
                    <label :for="`avis-${book.id}`" class="form-label">Votre Avis :</label>
                    <textarea
                      :id="`avis-${book.id}`"
                      v-model="userReviews[book.id]"
                      rows="3"
                      class="form-control"
                      placeholder="Écrivez votre avis ici..."
                      style="background-color: #f8f9fa"
                    ></textarea>
                    <br />
                    <button
                      class="btn btn-primary"
                      @click="handleEnregistrerAvis(book.id)"
                      :disabled="isSubmittingReview === book.id"
                    >
                      {{ isSubmittingReview === book.id ? 'Envoyer...' : 'Envoyer' }}
                    </button>

                    <div v-if="reviewStatus[book.id]">{{ reviewStatus[book.id] }}</div>
                    <div v-if="reviewError[book.id]">{{ reviewError[book.id] }}</div>
                  </div>
                  <br />
                  <div class="d-flex gap-2">
                    <button
                      class="btn btn-success"
                      @click="handleLike(book.id)"
                      :disabled="userLikes[book.id] || userDislikes[book.id]"
                    >
                      👍 {{ book.likes_count || 0 }}
                    </button>
                    <button
                      class="btn btn-danger"
                      @click="handleDislike(book.id)"
                      :disabled="userLikes[book.id] || userDislikes[book.id]"
                    >
                      👎 {{ book.dislikes_count || 0 }}
                    </button>
                  </div>
                </div>
              </div>
              <div><br /></div>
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
          <i class="fa-solid fa-pencil"></i>
        </div>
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
        <h2>Général</h2>
        <br />
        <h2>Connexion</h2>
        <br />
      </div>
      <div class="start">
        <div class="start-sms">
          <p>Démarrer l'application lors de la connexion</p>
        </div>
        <div class="disable" @click="go_right">
          <div class="button"></div>
        </div>
      </div>
      <br />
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
      <p>
        Modifier les parametres de saisir Corriger automatiquement les fautes d'orthographe et
        mettre en surbrillance les mots mal orthographiés dans lesParametres.
      </p>
      <br />
    </div>
  </div>
</template>

<script setup>
import router from '@/router'
import axios from 'axios'
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router' // Importez useRoute

const route = useRoute() // Utilisez useRoute pour accéder à la route actuelle

const toggleNavbar = () => {
  let navbar = document.querySelector('.container-left-side-nav')
  navbar?.classList.toggle('new-nav-bar')

  let homeinter = document.querySelector('.home-interface')
  homeinter?.classList.toggle('newhome')

  let card = document.querySelector('.CARDS-FILMS')
  card?.classList.toggle('newCARDS-FILMS')

  let otherCard = document.getElementById('Cards-films')
  otherCard?.classList.toggle('newCARDS-FILMS')

  let hiddenNav = document.getElementById('hiden-nav')
  hiddenNav?.classList.toggle('newHidden')
}

const goToHome = () => router.push('/userHome')
const goToBook = () => router.push('/Livres')
const goToMovies = () => router.push('/Film')
const goToLogin = () => {
  if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userRole')
    router.push('/')
  }
}
const goToProfile = () => {
  router.push('/User')
}

const books = ref([])
const loading = ref(false)
const error = ref(null)
const userReviews = ref({})
const reviewStatus = ref({})
const reviewError = ref({})
const userLikes = ref({})
const userDislikes = ref({})
const isSubmittingReview = ref(null)
//const selectedBook = ref(null); // Pour stocker le livre sélectionné

const fetchBooks = async () => {
  loading.value = true
  error.value = null
  try {
    const token = localStorage.getItem('authToken')
    const response = await axios.get('http://localhost:3000/api/oeuvres?type=livre', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    books.value = response.data
    books.value.forEach((book) => {
      userReviews.value[book.id] = ''
      userLikes.value[book.id] = false
      userDislikes.value[book.id] = false
    })
  } catch (err) {
    console.error('Erreur lors de la récupération des livres', err)
    error.value = 'Impossible de charger la liste des livres.'
  } finally {
    loading.value = false
  }
}

const handleEnregistrerAvis = async (bookId) => {
  isSubmittingReview.value = bookId
  reviewStatus.value[bookId] = ''
  reviewError.value[bookId] = ''
  const avis = userReviews.value[bookId]
  try {
    const token = localStorage.getItem('authToken')
    const response = await axios.post(
      `http://192.168.1.178:3000/api/livres/${bookId}/avis`,
      { avis },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
    if (response.status === 201 || response.status === 200) {
      reviewStatus.value[bookId] = 'Avis enregistré !'
      setTimeout(() => (reviewStatus.value[bookId] = ''), 3000)
    } else {
      reviewError.value[bookId] = "Erreur lors de l'enregistrement de l'avis."
    }
  } catch (err) {
    console.error("Erreur lors de l'enregistrement de l'avis", err)
    reviewError.value[bookId] = "Erreur lors de l'enregistrement de l'avis."
  } finally {
    isSubmittingReview.value = null
  }
}

const handleLike = async (bookId) => {
  // Optimistic update de l'interface utilisateur
  const currentLikeState = userLikes.value[bookId]
  const currentDislikeState = userDislikes.value[bookId]

  userLikes.value[bookId] = !currentLikeState
  userDislikes.value[bookId] = false // S'assurer que le dislike est désactivé

  try {
    const token = localStorage.getItem('authToken')
    const response = await axios.post(
      `http://localhost:3000/api/livres/${bookId}/like`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
    if (response.status === 200 && response.data && response.data.likes_count !== undefined) {
      // Mise à jour du compteur de likes avec la réponse du serveur
      const book = books.value.find((b) => b.id === bookId)
      if (book) {
        book.likes_count = response.data.likes_count
        book.dislikes_count = response.data.dislikes_count // Mettre à jour aussi dislikes_count
      }
    } else {
      // En cas d'erreur, on rétablit l'état précédent
      userLikes.value[bookId] = currentLikeState
      userDislikes.value[bookId] = currentDislikeState
      console.error('Erreur lors du like')
    }
  } catch (err) {
    // En cas d'erreur réseau, on rétablit l'état précédent
    userLikes.value[bookId] = currentLikeState
    userDislikes.value[bookId] = currentDislikeState
    console.error('Erreur lors du like', err)
  }
}

const handleDislike = async (bookId) => {
  // Optimistic update
  const currentLikeState = userLikes.value[bookId]
  const currentDislikeState = userDislikes.value[bookId]

  userDislikes.value[bookId] = !currentDislikeState
  userLikes.value[bookId] = false // S'assurer que le like est désactivé

  try {
    const token = localStorage.getItem('authToken')
    const response = await axios.post(
      `http://localhost:3000/api/livres/${bookId}/dislike`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    )
    if (response.status === 200 && response.data && response.data.dislikes_count !== undefined) {
      const book = books.value.find((b) => b.id === bookId)
      if (book) {
        book.dislikes_count = response.data.dislikes_count
        book.likes_count = response.data.likes_count // Mettre à jour likes_count
      }
    } else {
      userDislikes.value[bookId] = currentDislikeState
      userLikes.value[bookId] = currentLikeState
      console.error('Erreur lors du dislike')
    }
  } catch (err) {
    userDislikes.value[bookId] = currentDislikeState
    userLikes.value[bookId] = currentLikeState
    console.error('Erreur lors du dislike', err)
  }
}

/*const setSelectedBook = (book) => {
  selectedBook.value = book;
  // Stocker temporairement les détails du livre dans le cache de la route
  router.push({
    name: 'Affiche',
    params: { id: book.id },
    state: { book }, // Passer l'objet livre complet via l'état de la route
  });
};*/
const setSelectedBook = (book) => {
  // Stocker temporairement les détails du livre dans le cache de la route
  router.push({
    name: 'Affiche',
    params: { id: book.id },
  })
}

onMounted(() => {
  fetchBooks()
})

const gohome = () => {
  router.push('/userHome')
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
</script>
