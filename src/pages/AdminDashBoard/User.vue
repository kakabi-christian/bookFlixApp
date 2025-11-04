<template>
  <link rel="stylesheet" href="../../Style/home.css" />
  <div class="Container-Dashboard">
    <div class="dashboard-container">
      <div class="container-left-side-nav">
        <div class="Hamburger">
          <i class="fa-solid fa-bars" id="hambuger" @click="toggleNavbar"></i>
        </div>

        <div class="menu" @click="goHome">
          <div class="icon-name">
            <i class="fa-solid fa-house"></i>
            <p id="hiden-nav">Home</p>
          </div>
          <div class="menu-name" id="home">
            <p>Accueil</p>
          </div>
        </div>
        <div class="menu active" @click="goToUser">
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

      <div class="home-interface" id="user">
        <h1>
          Gestion des utilisateurs <span> <i class="fa-solid fa-circle-user"></i></span>
        </h1>

        <div class="card p-3 mt-4">
          <h4>{{ form.id ? 'Modifier' : 'Ajouter' }} un utilisateur</h4>
          <input
            type="text"
            class="form-control mb-2"
            v-model="form.nom"
            placeholder="Nom"
            style="height: 70px"
          />

          <input type="email" class="form-control mb-2" v-model="form.email" placeholder="Email" />
          <input
            type="password"
            class="form-control mb-2"
            v-model="form.mot_de_passe"
            placeholder="Mot de passe"
          />

          <select class="form-control mb-2" v-model="form.role">
            <option value="admin">Admin</option>
            <option value="utilisateur">Utilisateur</option>
          </select>
          <button class="btn btn-success" @click="soumettreForm" :disabled="isSubmitting">
            {{
              isSubmitting
                ? form.id
                  ? 'Mise à jour...'
                  : 'Ajout...'
                : form.id
                  ? 'Mettre à jour'
                  : 'Ajouter'
            }}
          </button>
          <div v-if="formError" class="text-danger mt-2">{{ formError }}</div>
          <div v-if="formSuccess" class="text-success mt-2">{{ formSuccess }}</div>
        </div>

        <br />
        <input
          type="text"
          class="form-control my-2"
          placeholder="Rechercher par nom ou email"
          v-model="recherche"
          @input="chercherUtilisateur"
        />

        <table class="table table-bordered table-striped" id="user-list">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Rôle</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="utilisateur in filteredUtilisateurs" :key="utilisateur.id">
              <td>{{ utilisateur.nom }}</td>
              <td>{{ utilisateur.email }}</td>
              <td>{{ utilisateur.role }}</td>
              <td>{{ formatDate(utilisateur.date_inscription) }}</td>
              <td>
                <button class="btn btn-sm btn-primary me-2" @click="remplirForm(utilisateur)">
                  Modifier
                </button>
                <button
                  class="btn btn-sm btn-danger"
                  @click="supprimerUtilisateur(utilisateur.id)"
                  :disabled="isDeleting === utilisateur.id"
                >
                  {{ isDeleting === utilisateur.id ? 'Suppression...' : 'Supprimer' }}
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import router from '@/router'
import axios from 'axios'
import { ref, onMounted, computed } from 'vue'

// État réactif pour les utilisateurs, la recherche, le formulaire, etc.
const utilisateurs = ref([])
const recherche = ref('')
const form = ref({ id: null, nom: '', email: '', mot_de_passe: '', role: 'utilisateur' })
const isSubmitting = ref(false)
const isDeleting = ref(null)
const formError = ref('')
const formSuccess = ref('')

// Fonction pour charger la liste des utilisateurs depuis l'API
const chargerUtilisateurs = async () => {
  try {
    const token = localStorage.getItem('authToken')
    const response = await axios.get('http://localhost:3000/api/utilisateurs', {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
    utilisateurs.value = response.data
  } catch (error) {
    console.error('Erreur lors du chargement des utilisateurs:', error)
    formError.value = 'Erreur lors du chargement des utilisateurs.'
  }
}

const filteredUtilisateurs = computed(() => {
  const query = recherche.value.toLowerCase()
  return utilisateurs.value.filter(
    (utilisateur) =>
      utilisateur.nom.toLowerCase().includes(query) ||
      utilisateur.email.toLowerCase().includes(query),
  )
})

const soumettreForm = async () => {
  isSubmitting.value = true
  formError.value = ''
  formSuccess.value = ''

  const url = form.value.id
    ? `http://192.168.1.178:3000/api/utilisateurs/${form.value.id}`
    : 'http://192.168.1.178:3000/api/utilisateurs'
  const method = form.value.id ? 'put' : 'post'

  const payload = {
    nom: form.value.nom,
    email: form.value.email,
    role: form.value.role,
  }
  if (form.value.mot_de_passe) {
    payload.mot_de_passe = form.value.mot_de_passe 
  }

  try {
    const token = localStorage.getItem('authToken')
    const response = await axios[method](url, payload, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })

    if (response.status === (form.value.id ? 200 : 201)) {
      resetForm()
      await chargerUtilisateurs()
      formSuccess.value = `Utilisateur ${form.value.id ? 'mis à jour' : 'ajouté'} avec succès !`
    } else {
      formError.value = `Erreur lors de l'opération : ${response.data?.message || 'Statut ' + response.status}`
    }
  } catch (error) {
    console.error("Erreur lors de l'ajout/mise à jour de l'utilisateur:", error)
    formError.value = `Erreur : ${error.response?.data?.message || error.message}`
  } finally {
    isSubmitting.value = false
  }
}

const supprimerUtilisateur = async (id) => {
  if (confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
    isDeleting.value = id
    try {
      const token = localStorage.getItem('authToken')
      const response = await axios.delete(`http://localhost:3000/api/utilisateurs/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      if (response.status === 200) {
        await chargerUtilisateurs()
      } else {
        alert("Échec de la suppression de l'utilisateur.")
      }
    } catch (error) {
      console.error("Erreur lors de la suppression de l'utilisateur:", error)
      alert("Échec de la suppression de l'utilisateur.")
    } finally {
      isDeleting.value = null
    }
  }
}

// Fonction pour remplir le formulaire avec les données d'un utilisateur à modifier
const remplirForm = (utilisateur) => {
  form.value = { ...utilisateur, mot_de_passe: '' } // Ne pas pré-remplir le mot de passe pour des raisons de sécurité
}

// Fonction pour réinitialiser le formulaire
const resetForm = () => {
  form.value = { id: null, nom: '', email: '', mot_de_passe: '', role: 'utilisateur' }
}

// Fonction pour formater la date d'inscription
const formatDate = (dateString) => {
  if (!dateString) return ''
  const date = new Date(dateString)
  return date.toLocaleDateString() // Vous pouvez personnaliser le format ici (par ex., date.toLocaleDateString('fr-FR'))
}

// Fonctions pour la navigation et l'interaction de l'interface utilisateur
const toggleNavbar = () => {
  let navbar = document.querySelector('.container-left-side-nav')
  navbar?.classList.toggle('new-nav-bar')

  let homeinter = document.querySelector('.home-interface')
  homeinter?.classList.toggle('newhome')

  // Ces sélecteurs de classes/ID pourraient ne pas être pertinents pour cette page,
  // il est préférable de les commenter ou de les supprimer s'ils n'ont aucun effet ici.
  // let card = document.querySelector('.CARDS-FILMS');
  // card?.classList.toggle('newCARDS-FILMS');

  // let otherCard = document.getElementById('Cards-films');
  // otherCard?.classList.toggle('newCARDS-FILMS');

  let hiddenNav = document.getElementById('hiden-nav')
  hiddenNav?.classList.toggle('newHidden')
}

const goHome = () => router.push('/Accueil')
const goToBook = () => router.push('/Livres')
const goToMovies = () => router.push('/Film')
const goToUser = () => router.push('/User')
const goToLogin = () => {
  if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
    localStorage.removeItem('authToken')
    localStorage.removeItem('userRole')
    router.push('/')
  }
}

// Charger les utilisateurs au montage du composant
onMounted(() => {
  chargerUtilisateurs()
})
</script>
