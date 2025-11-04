<template>
  <div class="header">
    <div class="icon-book">
      <i class="fa-solid fa-book"></i>
    </div>
    <div class="title-book">
      <p>BookFlix</p>
    </div>
    <div class="disconnect">
      <div class="deconnexion">
        <div class="icon-disconnect">
          <i class="fa-solid fa-right-from-bracket"></i>
        </div>
        <div class="name-disconnect">
          <p>Deconnexion</p>
        </div>
      </div>
    </div>
  </div>

  <br />

  <div class="container">
    <div class="container-left-side">
      <img src="../images/films1.avif" alt="" />
    </div>
    <div class="container-right-side" id="Right-side">
      <form @submit.prevent="registerUser">
        <h3>Inscrivez-vous 🫵🫵</h3>
        <br />
        <div class="form-container">
          <input v-model="formData.nom" placeholder="Nom d'utilisateur..." required />
          <input v-model="formData.email" type="email" placeholder="Email..." required />
          <input
            v-model="formData.mot_de_passe"
            type="password"
            placeholder="Password..."
            required
          />
          <select v-model="formData.role" class="form-select">
            <option value="utilisateur" selected>Utilisateur</option>
            <option value="admin">Administrateur</option>
          </select>
          <input type="file" @change="handleFileUpload" />
          <button type="submit" id="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Inscription...' : "S'inscrire" }}
          </button>
        </div>
        <br />
        <p class="no-account">
          J'ai déjà un compte <span @click="goToLogin"><a href="#">Se connecter</a></span>
        </p>
      </form>
    </div>
  </div>

  <div class="sms-home">
    <p id="sms-green">
      Rejoignez notre communauté et partagez <br />vos avis sur vos livres et films préférés !<br />
    </p>
    <br />
    <p id="sms-white">
      Inscrivez-vous et découvrez ce que les autres <br />
      pensent de vos œuvres favorites.
    </p>
  </div>

  <br />

  <br />
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from "@/services/axios"

const router = useRouter()
const formData = ref({
  nom: '',
  email: '',
  mot_de_passe: '',
  role: 'utilisateur',
  photo_profil: null,
})

const isSubmitting = ref(false)
const registrationError = ref('')
const registrationSuccess = ref(false)

const handleFileUpload = (event) => {
  formData.value.photo_profil = event.target.files[0]
}

const goToLogin = () => {
  router.push('/') // Assurez-vous que '/' est votre route de connexion
}

const registerUser = async () => {
  isSubmitting.value = true
  registrationError.value = ''
  registrationSuccess.value = false

  const registerEndpoint = '/api/utilisateurs/register' // Assurez-vous que c'est correct

  const form = new FormData()
  form.append('nom', formData.value.nom)
  form.append('email', formData.value.email)
  form.append('mot_de_passe', formData.value.mot_de_passe)
  form.append('role', formData.value.role)
  if (formData.value.photo_profil) {
    form.append('photo_profil', formData.value.photo_profil)
  }

  try {
    const response = await axios.post(registerEndpoint, form, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })

    if (response.status === 201) {
      registrationSuccess.value = true
      formData.value = {
        nom: '',
        email: '',
        mot_de_passe: '',
        role: 'utilisateur',
        photo_profil: null,
      }
      alert('Inscription réussie ! Vous pouvez maintenant vous connecter.')
      router.push('/')
    } else {
      registrationError.value = `Erreur lors de l'inscription: ${response.data?.message || response.data?.error || 'Statut ' + response.status}`
      alert(
        `Erreur lors de l'inscription: ${response.data?.message || response.data?.error || 'Statut ' + response.status}`,
      )
    }
  } catch (error) {
    console.error("Erreur lors de la requête d'inscription:", error)
    registrationError.value = `Erreur de connexion au serveur: ${error.message}`
    alert(`Erreur de connexion au serveur: ${error.message}`)
  } finally {
    isSubmitting.value = false
  }
}
</script>
