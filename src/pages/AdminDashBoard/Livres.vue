<template>
  <link rel="stylesheet" href="">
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
        <div class="menu" @click="goToUser">
          <div class="icon-name">
            <i class="fa-solid fa-circle-user"></i>
            <p id="hiden-nav">User</p>
          </div>
          <div class="menu-name">
            <p>utilisateur</p>
          </div>
        </div>
        <div class="menu active" @click="goToBook">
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
          Gestion des livres <span> <i class="fa-solid fa-book"></i></span>
        </h1>

        <div class="card p-3 mt-4">
          <h4>{{ form.id ? 'Modifier' : 'Ajouter' }} un livre</h4>
          <input type="text" class="form-control mb-2" v-model="form.titre" placeholder="Titre" style="height:70px" />
          <input type="text" class="form-control mb-2" v-model="form.auteur_ou_realisateur" placeholder="Auteur" />
          <textarea class="form-control mb-2" v-model="form.resume" placeholder="Résumé"></textarea>
          <input type="text" class="form-control mb-2" v-model="form.genre" placeholder="Genre" />
          <input type="number" class="form-control mb-2" v-model="form.nb_pages" placeholder="Nombre de pages" />
          <input type="text" class="form-control mb-2" v-model="form.isbn" placeholder="ISBN" />
          <input type="text" class="form-control mb-2" v-model="form.langue" placeholder="Langue" />
          <input type="file" class="form-control mb-2" @change="handleImageUpload" />
          <button class="btn btn-success" @click="soumettreForm" :disabled="isSubmitting">
            {{ isSubmitting ? (form.id ? 'Mise à jour...' : 'Ajout...') : (form.id ? 'Mettre à jour' : 'Ajouter') }}
          </button>
          <div v-if="formError" class="text-danger mt-2">{{ formError }}</div>
          <div v-if="formSuccess" class="text-success mt-2">{{ formSuccess }}</div>
        </div>

        <br />
        <input type="text" class="form-control my-2" placeholder="Rechercher par titre, auteur ou genre" v-model="recherche" @input="chercherLivre" />

        <table class="table table-bordered table-striped" id="livre-list">
          <thead>
            <tr>
              <th>Titre</th>
              <th>Auteur</th>
              <th>Résumé</th>
              <th>Genre</th>
              <th>Nbre de pages</th>
              <th>ISBN</th>
              <th>Langue</th>
              <th>Image</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="livre in filteredLivres" :key="livre.id">
              <td>{{ livre.titre }}</td>
              <td>{{ livre.auteur_ou_realisateur }}</td>
              <td>
                <span>
                  {{ livre.resume.length > 100 ? livre.resume.slice(0, 20) + '...' : livre.resume }}
                </span>
                <button v-if="livre.resume.length < 1" class="btn btn-link p-0" @click="livre.showFullResume = !livre.showFullResume">
                  {{ livre.showFullResume ? 'Voir moins' : 'Voir plus' }}
                </button>
                <div v-if="livre.showFullResume" class="mt-1">
                  {{ livre.resume }}
                </div>
              </td>
              <td>{{ livre.genre }}</td>
              <td>{{ livre.nb_pages }}</td>
              <td>{{ livre.isbn }}</td>
              <td>{{ livre.langue }}</td>
              <td><img :src="`http://localhost:3000/uploads/${livre.image_url}`" alt="Image" width="60" /></td>
              <td>
                <button class="btn btn-sm btn-primary me-2" @click="remplirForm(livre)">
                  Modifier
                </button>
                <button class="btn btn-sm btn-danger" @click="supprimerLivre(livre.id)" :disabled="isDeleting">
                  {{ isDeleting === livre.id ? 'Suppression...' : 'Supprimer' }}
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

const form = ref({
  id: null,
  titre: '',
  auteur_ou_realisateur: '',
  resume: '',
  genre: '',
  nb_pages: '',
  isbn: '',
  langue: '',
  image_url: null, // Pour l'affichage, le backend gère le nom du fichier
  image: null,     // Pour l'upload du fichier
});
const livres = ref([]);
const recherche = ref('');
const isSubmitting = ref(false);
const isDeleting = ref(null);
const formError = ref('');
const formSuccess = ref('');

const handleImageUpload = (e) => {
  form.value.image = e.target.files[0];
};

const soumettreForm = async () => {
  isSubmitting.value = true;
  formError.value = '';
  formSuccess.value = '';

  const formData = new FormData();
  formData.append('titre', form.value.titre);
  formData.append('type', 'livre'); // Définir le type comme 'livre'
  formData.append('auteur_ou_realisateur', form.value.auteur_ou_realisateur);
  formData.append('resume', form.value.resume);
  formData.append('genre', form.value.genre);
  formData.append('nb_pages', form.value.nb_pages);
  formData.append('isbn', form.value.isbn);
  formData.append('langue', form.value.langue);
  if (form.value.image) {
    formData.append('image_url', form.value.image);
  }

  const url = form.value.id
    ? `http://192.168.1.178:3000/api/oeuvres/${form.value.id}`
    : 'http://192.168.1.178:3000/oeuvres';
  const method = form.value.id ? 'put' : 'post';

  try {
    const token = localStorage.getItem('authToken');
    const response = await axios[method](url, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
        'Authorization': `Bearer ${token}`, // Inclure le token pour l'authentification
      },
    });

    if (response.status === (form.value.id ? 200 : 201)) {
      resetForm();
      await getLivres();
      formSuccess.value = `Livre ${form.value.id ? 'mis à jour' : 'ajouté'} avec succès !`;
    } else {
      formError.value = `Erreur lors de l'opération : ${response.data?.message || 'Statut ' + response.status}`;
    }
  } catch (error) {
    console.error('Erreur lors de l’opération sur le livre :', error);
    formError.value = `Erreur : ${error.response?.data?.message || error.message}`;
  } finally {
    isSubmitting.value = false;
  }
};

const resetForm = () => {
  form.value = { id: null, titre: '', auteur_ou_realisateur: '', resume: '', genre: '', nb_pages: '', isbn: '', langue: '', image_url: null, image: null };
};

const getLivres = async () => {
  try {
    const token = localStorage.getItem('authToken');
    const response = await axios.get('http://localhost:3000/api/oeuvres', {
      headers: {
        'Authorization': `Bearer ${token}`, // Inclure le token pour l'authentification
      },
      params: { type: 'livre' }, // Filtrer pour obtenir uniquement les livres
    });
    livres.value = response.data;
  } catch (error) {
    console.error('Erreur de chargement des livres :', error);
    formError.value = 'Erreur lors du chargement des livres.';
  }
};

const supprimerLivre = async (id) => {
  if (confirm('Voulez-vous vraiment supprimer ce livre ?')) {
    isDeleting.value = id;
    try {
      const token = localStorage.getItem('authToken');
      const response = await axios.delete(`http://localhost:3000/api/oeuvres/${id}`, {
        headers: {
          'Authorization': `Bearer ${token}`, // Inclure le token pour l'authentification
        },
      });
      if (response.status === 200) {
        await getLivres();
      } else {
        alert('Échec de la suppression.');
      }
    } catch (error) {
      console.error('Erreur lors de la suppression :', error);
      alert('Échec de la suppression.');
    } finally {
      isDeleting.value = null;
    }
  }
};

const remplirForm = (livre) => {
  form.value = { ...livre };
};

const filteredLivres = computed(() => {
  const query = recherche.value.toLowerCase();
  return livres.value.filter(livre =>
    livre.titre.toLowerCase().includes(query) ||
    livre.auteur_ou_realisateur.toLowerCase().includes(query) ||
    livre.genre.toLowerCase().includes(query) ||
    String(livre.nb_pages).toLowerCase().includes(query) ||
    String(livre.isbn).toLowerCase().includes(query) ||
    livre.langue.toLowerCase().includes(query)
  );
});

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
    localStorage.removeItem('authToken'); // Supprimer le token
    localStorage.removeItem('userRole');   // Supprimer le rôle
    router.push('/');
  }
};

onMounted(() => {
  getLivres();
});
</script>