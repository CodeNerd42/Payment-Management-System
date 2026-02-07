<script>
// @ts-nocheck
import { defineComponent } from 'vue'
import logoUrl from './assets/Logo.png'

export default defineComponent({
  name: 'App',
  data() {
    return {
      logoUrl
    }
  }
})
</script>

<template>
  <div class="app-shell">
    <header class="top-nav" role="banner">
      <router-link to="/" class="brand">
        <img :src="logoUrl" alt="Tyche" width="48" height="48" />
        <div class="brand-text">
          <span class="brand-name">Tyche</span>
          <span class="brand-tagline">Fortune Favors the Organized</span>
        </div>
      </router-link>
      <nav class="nav-links" role="navigation" aria-label="Primary">
        <router-link to="/payments">Payments</router-link>
        <router-link to="/users">Users</router-link>
      </nav>
    </header>

    <main role="main">
      <router-view />
    </main>
  </div>
</template>

<style>
.app-shell {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #f3e8ff 0%, #faf5ff 50%, #ffffff 100%);
}

.top-nav {
  background: linear-gradient(135deg, #4c1d95 0%, #5b21b6 100%);
  color: #ffffff;
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  box-shadow: 0 4px 20px rgba(76, 29, 149, 0.2);
  position: sticky;
  top: 0;
  z-index: 100;
}

.top-nav .brand {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  font-weight: 700;
  font-size: 1.1rem;
  letter-spacing: -0.02em;
  color: #ffffff;
  text-decoration: none;
  padding: 0.5rem;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.top-nav .brand:hover {
  background: rgba(139, 92, 246, 0.2);
  transform: translateX(4px);
}

.top-nav .brand-text {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
}

.top-nav .brand-name {
  font-size: 1.2rem;
  font-weight: 700;
  position: relative;
}

.top-nav .brand-name::after {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 0;
  width: 0;
  height: 2px;
  background: linear-gradient(90deg, #8b5cf6, #c4b5fd);
  transition: width 0.3s ease;
}

.top-nav .brand:hover .brand-name::after {
  width: 100%;
}

.top-nav .brand-tagline {
  font-size: 0.7rem;
  font-weight: 400;
  color: var(--purple-200);
  font-style: italic;
  letter-spacing: 0.02em;
}

.top-nav .brand img {
  border-radius: 12px;
  box-shadow: 0 2px 12px rgba(139, 92, 246, 0.4);
  transition: all 0.3s ease;
}

.top-nav .brand:hover img {
  transform: scale(1.08) rotate(2deg);
  box-shadow: 0 4px 20px rgba(139, 92, 246, 0.6);
}

.top-nav .nav-links {
  display: flex;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.top-nav .nav-links a {
  padding: 0.5rem 1.25rem;
  border-radius: 12px;
  color: #e9d5ff;
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
  border: 1px solid transparent;
}

.top-nav .nav-links a:hover {
  color: #ffffff;
  background: rgba(139, 92, 246, 0.2);
  border-color: rgba(139, 92, 246, 0.3);
  transform: translateY(-2px);
}

.top-nav .nav-links a.router-link-active {
  background: linear-gradient(135deg, #7c3aed 0%, #8b5cf6 100%);
  color: #ffffff;
  box-shadow: 0 4px 16px rgba(124, 58, 237, 0.4);
  border-color: rgba(167, 139, 250, 0.5);
}

main {
  flex: 1;
  padding-bottom: 2rem;
}

@media (max-width: 768px) {
  .top-nav {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
    padding: 1rem;
  }

  .top-nav .brand {
    font-size: 1rem;
    padding: 0.25rem;
  }

  .top-nav .brand img {
    width: 40px;
    height: 40px;
  }

  .top-nav .brand-name {
    font-size: 1rem;
  }

  .top-nav .brand-tagline {
    font-size: 0.65rem;
  }

  .top-nav .nav-links {
    width: 100%;
  }

  .top-nav .nav-links a {
    flex: 1;
    text-align: center;
  }
}
</style>