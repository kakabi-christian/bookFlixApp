<template>
    <div v-if="loading">Chargement des détails du livre...</div>
    <div v-else-if="error">Erreur : {{ error }}</div>
    <div v-else-if="bookDetails">
      <div class="book-details-container">
        <div class="book-cover">
          <img
            v-if="bookDetails.image_url"
            :src="`http://localhost:3000/${bookDetails.image_url}`"
            :alt="bookDetails.titre"
          />
          <img
            v-else
            src="https://via.placeholder.com/300x400"
            alt="Image non disponible"
          />
        </div>
        <div class="book-info">
          <h2>{{ bookDetails.titre }}</h2>
          <p class="author">Auteur: {{ bookDetails.auteur_ou_realisateur || 'Inconnu' }}</p>
          <h3>Résumé complet:</h3>
          <p class="summary" v-if="bookDetails.resume">{{ bookDetails.resume }}</p>
          <p class="summary" v-else>Pas de résumé complet disponible pour ce livre.</p>
          </div>
      </div>
    </div>
    <div v-else>
      <p>Livre non trouvé.</p>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue';
  import { useRoute } from 'vue-router';
  import axios from 'axios';
  
  const route = useRoute();
  const bookId = ref(route.params.id);
  const bookDetails = ref(null);
  const loading = ref(false);
  const error = ref(null);
  
  const fetchBookDetails = async () => {
    loading.value = true;
    error.value = null;
    try {
      const token = localStorage.getItem('authToken'); // Assure-toi d'avoir le token si nécessaire
      const response = await axios.get(`http://localhost:3000/api/oeuvres/${bookId.value}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      bookDetails.value = response.data;
    } catch (err) {
      console.error('Erreur lors de la récupération des détails du livre', err);
      error.value = 'Impossible de charger les détails du livre.';
    } finally {
      loading.value = false;
    }
  };
  
  onMounted(() => {
    fetchBookDetails();
  });
  </script>
  
  <style scoped>
  .book-details-container {
    display: flex;
    gap: 20px;
    padding: 20px;
    border: 1px solid #ddd;
    border-radius: 8px;
    margin: 20px auto;
    max-width: 800px;
    background-color: #f9f9f9;
  }
  
  .book-cover {
    flex-shrink: 0;
    width: 300px;
    border: 1px solid #eee;
    border-radius: 4px;
    overflow: hidden;
  }
  
  .book-cover img {
    display: block;
    width: 100%;
    height: auto;
  }
  
  .book-info {
    flex-grow: 1;
  }
  
  .book-info h2 {
    margin-top: 0;
    color: #333;
  }
  
  .book-info .author {
    color: #777;
    font-style: italic;
    margin-bottom: 10px;
  }
  
  .book-info h3 {
    margin-top: 20px;
    color: #555;
    border-bottom: 1px solid #eee;
    padding-bottom: 5px;
  }
  
  .book-info .summary {
    line-height: 1.6;
    color: #444;
  }
  </style>