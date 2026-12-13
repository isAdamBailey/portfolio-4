<template>
  <aside class="apps" aria-labelledby="apps-heading">
    <h2 id="apps-heading" class="heading">My apps</h2>
    <ul class="list">
      <li v-for="app in apps" :key="app.link">
        <a class="app" :href="app.link">
          <img class="icon" :src="app.icon" alt="" width="36" height="36" />
          <span class="body">
            <span class="name">{{ app.name }}</span>
            <span class="details">{{ app.details }}</span>
          </span>
        </a>
      </li>
    </ul>
    <p class="stores">On the App Store and Google Play</p>
  </aside>
</template>

<script setup>
defineProps({
  apps: {
    type: Array,
    required: true,
  },
});
</script>

<style scoped>
.apps {
  width: 100%;
  max-width: 340px;
  padding: 16px;
  border-radius: 16px;
  background-color: var(--vp-c-bg-soft);
  text-align: left;
}

.heading {
  margin: 0 12px 6px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--vp-c-text-2);
}

.list {
  margin: 0;
  padding: 0;
  list-style: none;
}

.app {
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 44px;
  padding: 10px 12px;
  border-radius: 10px;
  color: var(--vp-c-text-1);
  text-decoration: none;
  transition: background-color 0.25s;
}

.app:hover {
  background-color: var(--vp-c-bg);
}

.app:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.icon {
  flex: none;
  width: 36px;
  height: 36px;
  border-radius: 8px;
}

.body {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.name {
  font-size: 15px;
  font-weight: 600;
  line-height: 22px;
}

.details {
  font-size: 13px;
  line-height: 18px;
  color: var(--vp-c-text-2);
}

.stores {
  margin: 6px 12px 0;
  font-size: 12px;
  line-height: 18px;
  color: var(--vp-c-text-2);
}

/* Below the hero on phones, it can use the full width */
@media (max-width: 959px) {
  .apps {
    max-width: 480px;
  }
}
</style>
