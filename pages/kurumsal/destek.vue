<script setup lang="ts">
const search = ref('')
const selected = ref<string[]>([])
const categorySearch = ref('')
const categories = [...new Set(faqItems.map((item) => item.category))]
const shownCategories = computed(() => categories.filter((name) => name.toLocaleLowerCase('tr').includes(categorySearch.value.trim().toLocaleLowerCase('tr'))))
const toggle = (name: string): void => {
  selected.value = selected.value.includes(name) ? selected.value.filter((entry) => entry !== name) : [...selected.value, name]
}
const visible = computed(() => {
  const term = search.value.trim().toLocaleLowerCase('tr')
  return faqItems.filter((item) =>
    (!selected.value.length || selected.value.includes(item.category))
    && (!term || `${item.question} ${item.answer}`.toLocaleLowerCase('tr').includes(term)))
})
usePageSeo(() => ({ title: 'Sıkça Sorulan Sorular', description: 'Sipariş, kargo, iade ve ürünlerle ilgili soruların cevapları.' }))
</script>

<template>
  <div class="container page help">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Yardım' }]" />
    <h1>Size nasıl yardımcı olabiliriz?</h1>
    <label class="help__search">
      <span class="sr-only">Sorularda ara</span>
      <input v-model="search" type="search" placeholder="Sorunu birkaç kelimeyle yaz">
      <span class="help__search-icon"><BaseIcon name="search" /></span>
    </label>
    <div class="help__cards">
      <NuxtLink to="/kurumsal/iletisim"><BaseIcon name="mail" :size="36" /><strong>Deneyim Paylaşım Formu</strong><span>Talebini ilet.</span></NuxtLink>
      <a href="#sorular" class="is-active"><BaseIcon name="info" :size="36" /><strong>Sıkça Sorulan Sorular</strong><span>Merak ettiğini hızlıca bul.</span></a>
    </div>
    <div id="sorular" class="help__layout">
      <aside>
        <h2>Kategoriler</h2>
        <label class="help__filter"><span class="sr-only">Kategori ara</span><input v-model="categorySearch" type="search" placeholder="Kategori ara"><BaseIcon name="search" :size="18" /></label>
        <BaseCheckbox v-for="item in shownCategories" :key="item" :model-value="selected.includes(item)" @update:model-value="toggle(item)">{{ item }}</BaseCheckbox>
      </aside>
      <section>
        <h2>Güncel Yardım Konuları</h2>
        <StatusMessage v-if="!visible.length" icon="search" title="Bu aramaya uygun soru yok" text="Bize doğrudan yazabilirsin." action-label="İletişim formu" to="/kurumsal/iletisim" />
        <article v-for="item in visible" :key="item.question"><h3><BaseIcon name="chat" :size="20" />{{ item.question }}</h3><p>{{ item.answer }}</p></article>
      </section>
    </div>
  </div>
</template>

<style scoped>
.help h1 { margin-top: 72px; margin-bottom: 8px; color: #7d1010; font-size: clamp(24px, 3vw, 32px); font-weight: 600; text-align: center; }
.help__search { display: flex; width: min(550px, 100%); margin: 0 auto; border-radius: 16px; box-shadow: 0 2px 16px rgb(0 0 0 / 16%); overflow: hidden; }
.help__search input { flex: 1; min-width: 0; height: 64px; padding: 0 32px; border: 0; outline: 0; }
.help__search:focus-within { box-shadow: 0 0 0 3px var(--red-soft), 0 2px 16px rgb(0 0 0 / 16%); }
.help__search-icon { display: grid; place-items: center; width: 64px; background: #7d1010; color: #fff; }
.help__cards { display: flex; flex-wrap: wrap; justify-content: center; gap: 18px; padding-block: 48px 56px; }
.help__cards a { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 8px; width: 180px; min-height: 180px; padding: 16px; border-radius: 10px; box-shadow: 0 1px 8px rgb(0 0 0 / 12%); font-size: 12px; text-align: center; }
.help__cards strong { font-size: 15px; font-weight: 600; line-height: 1.3; }
.help__cards svg { color: var(--red); }
.help__cards .is-active { background: #b01f1a; color: #fff; }
.help__cards .is-active svg { color: #fff; }
.help__layout { display: grid; gap: 32px; }
.help h2 { padding-bottom: 10px; border-bottom: 1px solid var(--red); color: var(--red); font-size: 20px; font-weight: 600; }
.help aside { display: flex; flex-direction: column; gap: 14px; height: fit-content; padding: 20px; border-radius: 10px; box-shadow: 0 1px 8px rgb(0 0 0 / 12%); }
.help__filter { display: flex; align-items: center; padding-inline: 12px; border: 1px solid var(--line); border-radius: 8px; }
.help__filter input { flex: 1; min-width: 0; height: 40px; border: 0; outline: 0; font-size: 14px; }
.help__filter:focus-within { border-color: var(--red); }
.help article { padding-block: 20px; border-bottom: 1px solid var(--line); }
.help h3 { display: flex; gap: 10px; margin-bottom: 8px; color: #7d1010; font-size: 16px; font-weight: 700; }
.help h3 svg { margin-top: 2px; }
.help article p { padding-left: 30px; color: #364153; font-size: 15px; }
@media (min-width: 1024px) { .help__layout { grid-template-columns: 300px 1fr; gap: 40px; } }
</style>
