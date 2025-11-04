<template id="LOGIN">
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
          <p>Déconnexion</p>
        </div>
      </div>
    </div>
  </div>
  <br />
  <div class="container">
    <div class="container-left-side">
      <img src="../images/livre1.avif" alt="" />
    </div>
    <div class="container-right-side">
      <form @submit.prevent="handleLogin">
        <h3>Connectez-Vous 🫵🫵</h3>
        <br />
        <div class="form-container">
          <input type="email" id="email" placeholder="Email...." v-model="loginData.email"  required>
          <input type="password" placeholder="Password...." id="password" v-model="loginData.mot_de_passe" required>
          <button type="submit" id="submit" :disabled="isSubmitting">
            {{ isSubmitting ? 'Connexion...' : 'Connexion' }}
          </button>
          <p v-if="loginError" class="error-message" id="error">{{ loginError }}</p>

        </div>
        <div class="forgot">
          <p><a href="#"> Mot de passe oublié??</a></p>
        </div>
        <p class="no-account">
          Vous n'avez pas de compte?? <span @click="goToInscription"><a href="#"> Créer en un</a></span>
        </p>
      </form>
      <div class="footer-icon">
        <i class="fa-brands fa-facebook icon"></i>
        <i class="fa-brands fa-square-whatsapp icon"></i>
        <i class="fa-brands fa-square-instagram icon"></i>
        <i class="fa-brands fa-twitter icon"></i>
      </div>
    </div>
  </div>
  <div class="sms-home">
    <p id="sms-green">
      Et si votre prochain coup de coeur <br />
      etait ici??.
    </p>
    <br>
    <p id="sms-white">
      Découvrez.Notez. partager vos <br />
      coups de coeur.
    </p>
  </div>
  <br />
  <br />
  <br />

  <br />
</template>

<script setup>
import { useRouter } from 'vue-router';
import axios from "@/services/axios";
import { ref } from 'vue';


function goToInscription() {
  router.push('/inscription'); 
}

const router = useRouter();
  const loginData = ref({
    email: '',
    mot_de_passe: '',
  });
  const isSubmitting = ref(false)
  const loginError = ref('');
  
  async function handleLogin() {
    isSubmitting.value = true;
    loginError.value = '';
  
    try {
      const response = await axios.post('/api/utilisateurs/login', loginData.value);
  
      const token = response.data.token;
      const userRole = response.data.role;
      localStorage.setItem('authToken', token);
      localStorage.setItem('userRole', userRole);
  
      if (userRole === 'admin') {
        router.push('/User');
      } else {
        router.push('/userHome');
      }
  
    } catch (error) {
      console.error('Erreur de connexion:', error);
      if (error.response && error.response.data && error.response.data.message) {
        loginError.value = error.response.data.message;
      } else {
        loginError.value = 'Erreur de connexion au serveur.';
      }
    } finally {
      isSubmitting.value = false;
    }
  }



</script>

<style scoped>
/* ... (le style CSS reste inchangé) ... */
</style>