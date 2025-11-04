<template>
  <div class="Container-Dashboard">
    <div class="dashboard-container">
      <div class="container-left-side-nav">
        <div class="Hamburger">
          <i class="fa-solid fa-bars" id="hambuger" @click="toggleNavbar"></i>
        </div>

        <div class="menu" @click="goHome">
          <div class="icon-name">
            <i class="fa-solid fa-house"></i>
            <p id="hiden-nav">Accueil</p>
          </div>
          <div class="menu-name" id="home">
            <p>Accueil</p>
          </div>
        </div>
        <div class="menu" @click="goToUser">
          <div class="icon-name">
            <i class="fa-solid fa-circle-user"></i>
            <p id="hiden-nav">Utilisateur</p>
          </div>
          <div class="menu-name">
            <p>Utilisateur</p>
          </div>
        </div>
        <div class="menu" @click="goToBook">
          <div class="icon-name">
            <i class="fa-solid fa-book"></i>
            <p id="hiden-nav">Livres</p>
          </div>
          <div class="menu-name">
            <p>Gestion livres</p>
          </div>
        </div>
        <div class="menu active" @click="goToMovies">
          <div class="icon-name">
            <i class="fa-solid fa-video"></i>
            <p id="hiden-nav">Films</p>
          </div>
          <div class="menu-name">
            <p>Gestion films</p>
          </div>
        </div>
        <div class="menu">
          <div class="icon-name">
            <i class="fa-solid fa-comments"></i>
            <p id="hiden-nav">Avis</p>
          </div>
          <div class="menu-name">
            <p>Avis</p>
          </div>
        </div>
        <div class="menu">
          <div class="icon-name">
            <i class="fa-solid fa-square-poll-vertical"></i>
            <p id="hiden-nav">Statistiques</p>
          </div>
          <div class="menu-name">
            <p>Statistiques</p>
          </div>
        </div>
        <div class="menu" @click="goToLogin">
          <div class="icon-name">
            <i class="fa-solid fa-right-from-bracket"></i>
            <p id="hiden-nav">Déconnexion</p>
          </div>
          <div class="menu-name">
            <p>Déconnexion</p>
          </div>
        </div>
      </div>

      <div class="home-interface" id="user">
        <h1>
          Gestion des films <span><i class="fa-solid fa-video"></i></span>
        </h1>

        <div class="card p-3 mt-4">
          <h4>{{ form.id ? 'Modifier un film' : 'Ajouter un film' }}</h4>
          <div class="mb-2">
            <label for="titre" class="form-label">Titre</label>
            <input type="text" class="form-control" id="titre" v-model="form.titre" placeholder="Titre" style="height: 50px;" />
          </div>
          <div class="mb-2">
            <label for="realisateur" class="form-label">Réalisateur</label>
            <input type="text" class="form-control" id="realisateur" v-model="form.auteur_ou_realisateur" placeholder="Réalisateur" />
          </div>
          <div class="mb-2">
            <label for="resume" class="form-label">Résumé</label>
            <textarea class="form-control" id="resume" v-model="form.resume" placeholder="Résumé"></textarea>
          </div>
          <div class="mb-2">
            <label for="genre" class="form-label">Genre</label>
            <input type="text" class="form-control" id="genre" v-model="form.genre" placeholder="Genre" />
          </div>
          <div class="mb-2">
            <label for="annee_sortie" class="form-label">Année de sortie</label>
            <input type="number" class="form-control" id="annee_sortie" v-model="form.annee_sortie" placeholder="Année de sortie" />
          </div>
          <div class="mb-2">
            <label for="duree" class="form-label">Durée (en minutes)</label>
            <input type="number" class="form-control" id="duree" v-model="form.duree" placeholder="Durée (en minutes)" />
          </div>
          <div class="mb-2">
            <label for="langue" class="form-label">Langue</label>
            <input type="text" class="form-control" id="langue" v-model="form.langue" placeholder="Langue" />
          </div>
          <div class="mb-3">
            <label for="image" class="form-label">Image</label>
            <input type="file" class="form-control" id="image" @change="handleImageUpload" />
            <div v-if="form.image_url" class="mt-1">
              <small>Image actuelle:</small>
              <img :src="`http://localhost:3000/${form.image_url}`" alt="Image actuelle" width="80" class="rounded" />
            </div>
          </div>
          <button class="btn btn-success" @click="soumettreForm" :disabled="isSubmitting">
            {{ isSubmitting ? (form.id ? 'Mise à jour...' : 'Ajout...') : (form.id ? 'Mettre à jour' : 'Ajouter') }}
          </button>
          <button v-if="form.id" type="button" class="btn btn-secondary ms-2" @click="resetForm">Annuler la modification</button>
          <div v-if="formError" class="text-danger mt-2">{{ formError }}</div>
          <div v-if="formSuccess" class="text-success mt-2">{{ formSuccess }}</div>
        </div>

        <br />
        <input type="text" class="form-control my-2" placeholder="Rechercher par titre, réalisateur ou genre" v-model="recherche"
          @input="chercherFilm" />

        <table class="table table-bordered table-striped" id="film-list">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Réalisateur</th>
              <th>Résumé</th>
              <th>Genre</th>
              <th>Année</th>
              <th>Durée (min)</th>
              <th>Langue</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="film in filteredFilms" :key="film.id">
              <td>{{ film.titre }}</td>
              <td>{{ film.auteur_ou_realisateur }}</td>
              <td>
                <span v-if="!film.showFullResume">
                  {{ film.resume.length > 20 ? film.resume.slice(0, 20) + '...' : film.resume }}
                  <button v-if="film.resume.length > 20" class="btn btn-link p-0" @click="film.showFullResume = true">Voir
                    plus</button>
                </span>
                <span v-else>{{ film.resume }} <button class="btn btn-link p-0" @click="film.showFullResume = false">Voir
                    moins</button></span>
              </td>
              <td>{{ film.genre }}</td>
              <td>{{ film.annee_sortie }}</td>
              <td>{{ film.duree }}</td>
              <td>{{ film.langue }}</td>
              <td><img :src="`http://localhost:3000/${film.image_url}`" alt="Image" width="60" class="rounded" /></td>
              <td>
                <button class="btn btn-sm btn-primary me-2" @click="remplirForm(film)">
                  Modifier
                </button>
                <button class="btn btn-sm btn-danger" @click="supprimerFilm(film.id)" :disabled="isDeleting === film.id">
                  {{ isDeleting === film.id ? 'Suppression...' : 'Supprimer' }}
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
import router from '@/router';
import axios from 'axios';
import { ref, onMounted, computed } from 'vue';

// État réactif pour le formulaire et la liste des films
const form = ref({
  id: null,
  titre: '',
  auteur_ou_realisateur: '',
  resume: '',
  genre: '',
  annee_sortie: '',
  duree: '',
  langue: '',
  image_url: null, // Pour l'affichage de l'image existante
  image: null,    // Pour la sélection et l'upload de nouvelle image
});
const films = ref([]);
const recherche = ref('');
const isSubmitting = ref(false);
const isDeleting = ref(null);
const formError = ref('');
const formSuccess = ref('');

// Fonction pour gérer la sélection de l'image
const handleImageUpload = (e) => {
  form.value.image = e.target.files[0];
};

// Fonction pour soumettre le formulaire d'ajout ou de modification d'un film
const soumettreForm = async () => {
  isSubmitting.value = true;
  formError.value = '';
  formSuccess.value = '';

  const formData = new FormData();
  formData.append('titre', form.value.titre);
  formData.append('type', 'film'); // Important pour identifier le type d'œuvre sur le backend
  formData.append('auteur_ou_realisateur', form.value.auteur_ou_realisateur);
  formData.append('resume', form.value.resume);
  formData.append('genre', form.value.genre);
  formData.append('annee_sortie', form.value.annee_sortie);
  formData.append('duree', form.value.duree);
  formData.append('langue', form.value.langue);
  if (form.value.image) {
    formData.append('image', form.value.image);
  }

  const url = form.value.id
    ? `http://localhost:3000/api/oeuvres/${form.value.id}`
    : 'http://localhost:3000/api/oeuvres';
  const method = form.value.id ? 'put' : 'post';

  try {
    const token = localStorage.getItem('authToken');
    const response = await axios[method](url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        Authorization: `Bearer ${token}`, // Assurez-vous d'inclure votre token d'authentification
      },
    });

    if (response.status === (form.value.id ? 200 : 201)) {
      resetForm();
      await getFilms();
      formSuccess.value = `Film ${form.value.id ? 'mis à jour' : 'ajouté'} avec succès !`;
    } else {
      formError.value = `Erreur lors de l'opération : ${response.data?.message || 'Statut ' + response.status}`;
    }
  } catch (error) {
    console.error('Erreur lors de l’opération sur le film :', error);
    formError.value = `Erreur : ${error.response?.data?.message || error.message}`;
  } finally {
    isSubmitting.value = false;
  }
};

// Fonction pour réinitialiser le formulaire
const resetForm = () => {
  form.value = {
    id: null,
    titre: '',
    auteur_ou_realisateur: '',
    resume: '',
    genre: '',
    annee_sortie: '',
    duree: '',
    langue: '',
    image_url: null,
    image: null
  };
};

// Fonction pour récupérer la liste des films depuis l'API
const getFilms = async () => {
  try {
    const token = localStorage.getItem('authToken');
    const response = await axios.get('http://localhost:3000/api/oeuvres', {
      headers: {
        Authorization: `Bearer ${token}`, // Assurez-vous d'inclure votre token d'authentification
      },
      params: { type: 'film' }, // Filtrer les œuvres par type 'film'
    });
    films.value = response.data;
  } catch (error) {
    console.error('Erreur de chargement des films :', error);
    formError.value = 'Erreur lors du chargement des films.';
  }
};

// Fonction pour supprimer un film
const supprimerFilm = async (id) => {
  if (confirm('Êtes-vous sûr de vouloir supprimer ce film ?')) {
    isDeleting.value = id;
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.delete(`http://localhost:3000/api/oeuvres/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`, // Assurez-vous d'inclure votre token d'authentification
        },
      });
      if (response.status === 200) {
        await getFilms();
      } else {
        alert('Échec de la suppression du film.');
      }
    } catch (error) {
      console.error('Erreur lors de la suppression du film :', error);
      alert('Échec de la suppression du film.');
    } finally {
      isDeleting.value = null;
    }
  }
};

// Fonction pour remplir le formulaire avec les données d'un film à modifier
const remplirForm = (film) => {
  form.value = { ...film };
};

// Propriété calculée pour filtrer les films en fonction de la recherche
const filteredFilms = computed(() => {
  const query = recherche.value.toLowerCase();
  return films.value.filter(film =>
    film.titre.toLowerCase().includes(query) ||
    film.auteur_ou_realisateur.toLowerCase().includes(query) ||
    film.genre.toLowerCase().includes(query) ||
    String(film.annee_sortie).includes(query) ||
    String(film.duree).includes(query) ||
    film.langue.toLowerCase().includes(query)
  );
});

// Fonctions de navigation (inchangées)
const toggleNavbar = () => {
  let navbar = document.querySelector('.container-left-side-nav');
  navbar?.classList.toggle('new-nav-bar');

  let homeinter = document.querySelector('.home-interface');
  homeinter?.classList.toggle('newhome');

  let card = document.querySelector('.CARDS-FILMS'); // Vérifiez si cette classe est toujours pertinente ici
  card?.classList.toggle('newCARDS-FILMS');

  let otherCard = document.getElementById('Cards-films'); // Vérifiez si cet ID est toujours pertinent ici
  otherCard?.classList.toggle('newCARDS-FILMS');

  let hiddenNav = document.getElementById('hiden-nav');
  hiddenNav?.classList.toggle('newHidden');
};

const goHome = () => router.push('/Accueil');
const goToUser = () => router.push('/User');
const goToBook = () => router.push('/Livres');
const goToMovies = () => router.push('/Film');
const goToLogin = () => {
  if (confirm('Voulez-vous vraiment vous déconnecter ?')) {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userRole');
    router.push('/');
  }
};

// Charger les films au montage du composant
onMounted(() => {
  getFilms();
});
</script>

<style scoped>
/* Styles spécifiques au composant (inchangés) */
</style>
