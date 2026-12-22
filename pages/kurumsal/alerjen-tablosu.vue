<script setup lang="ts">
import type { ApiResponse, MenuItem } from '~/types'

const api = useApi()
const { data: items, error, refresh } = await usePageData('menu', async () => (await api.get<ApiResponse<MenuItem[]>>('/menu')).data)

const view = ref<'cards' | 'table'>('cards')
const group = ref('')
const search = ref('')
/** Seçilen alerjeni içeren ürünler gizlenir. */
const avoided = ref<string[]>([])

const allergens = computed(() => [...new Set((items.value ?? []).flatMap((item) => [...item.allergens, ...item.traces]))].sort((a, b) => a.localeCompare(b, 'tr')))
const countOf = (id: string): number => items.value?.filter((item) => item.group === id).length ?? 0
const matches = computed(() => {
  const term = search.value.trim().toLocaleLowerCase('tr')
  return (items.value ?? []).filter((item) =>
    (!group.value || item.group === group.value)
    && (!term || item.name.toLocaleLowerCase('tr').includes(term))
    && !avoided.value.some((name) => item.allergens.includes(name) || item.traces.includes(name)))
})
const sections = computed(() => menuGroups.map((entry) => ({ ...entry, items: matches.value.filter((item) => item.group === entry.id) })).filter((entry) => entry.items.length))
const toggle = (name: string): void => {
  avoided.value = avoided.value.includes(name) ? avoided.value.filter((entry) => entry !== name) : [...avoided.value, name]
}
usePageSeo(() => ({ title: 'Alerjen Tablosu', description: 'Menüdeki ürünlerin içerdiği alerjenler.' }))
</script>

<template>
  <div class="container page">
    <BreadcrumbNav :items="[{ label: 'Ana Sayfa', to: '/' }, { label: 'Menü', to: '/kurumsal/menu' }, { label: 'Alerjen Tablosu' }]" />
    <div class="head">
      <BaseHeading :level="1" size="sm" tone="ink">Alerjen Tablosu</BaseHeading>
      <div class="views" role="group" aria-label="Görünüm">
        <button type="button" :aria-pressed="view === 'cards'" @click="view = 'cards'">Kart</button>
        <button type="button" :aria-pressed="view === 'table'" @click="view = 'table'">Tablo</button>
      </div>
    </div>
    <StatusMessage v-if="error || !items" icon="alert" title="Tablo yüklenemedi" action-label="Yeniden dene" @action="refresh()" />
    <template v-else>
      <div class="bar">
        <div class="chips">
          <button type="button" :aria-pressed="!group" @click="group = ''">Tümü <small>{{ items.length }}</small></button>
          <button v-for="entry in menuGroups" :key="entry.id" type="button" :aria-pressed="group === entry.id" @click="group = entry.id">{{ entry.label }} <small>{{ countOf(entry.id) }}</small></button>
        </div>
        <label class="search"><span class="sr-only">Ürün ara</span><BaseIcon name="search" :size="18" /><input v-model="search" type="search" placeholder="Ürün ara"></label>
      </div>
      <div class="area">
        <aside>
          <h2>Alerjen filtresi</h2>
          <p>Seçtiğin alerjeni içeren veya eser miktarda bulundurabilen ürünler gizlenir.</p>
          <div class="allergens"><button v-for="name in allergens" :key="name" type="button" :aria-pressed="avoided.includes(name)" @click="toggle(name)">{{ name }}</button></div>
          <BaseButton v-if="avoided.length" variant="plain" @click="avoided = []">Seçimi temizle</BaseButton>
        </aside>
        <div>
          <div class="legend"><p aria-live="polite"><b>{{ matches.length }}</b> ürün</p><span class="chip">İçerir</span><span class="chip chip--trace">Eser içerebilir</span></div>
          <StatusMessage v-if="!matches.length" icon="search" title="Bu seçime uygun ürün yok" />
          <div v-else-if="view === 'cards'">
            <section v-for="section in sections" :key="section.id">
              <h2>{{ section.label }}</h2>
              <ul class="cards">
                <li v-for="item in section.items" :key="item.id">
                  <h3>{{ item.name }}</h3>
                  <p v-if="!item.allergens.length && !item.traces.length">Bildirilen alerjen yok</p>
                  <p v-else class="tags"><span v-for="name in item.allergens" :key="name" class="chip">{{ name }}</span><span v-for="name in item.traces" :key="name" class="chip chip--trace">{{ name }} (eser)</span></p>
                </li>
              </ul>
            </section>
          </div>
          <div v-else class="table">
            <table>
              <thead><tr><th scope="col">Ürün</th><th v-for="name in allergens" :key="name" scope="col">{{ name }}</th></tr></thead>
              <tbody><tr v-for="item in matches" :key="item.id"><th scope="row">{{ item.name }}</th><td v-for="name in allergens" :key="name"><b v-if="item.allergens.includes(name)">İçerir</b><span v-else-if="item.traces.includes(name)">Eser</span><span v-else aria-label="Yok">-</span></td></tr></tbody>
            </table>
          </div>
        </div>
      </div>
      <p class="note">Tablo örnek veridir; gerçek bir mağazanın alerjen bilgisi yerine kullanılamaz.</p>
    </template>
  </div>
</template>

<style scoped>
.head, .bar { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px; }
.views { display: flex; padding: 4px; border: 1px solid var(--line); border-radius: 30px; }
.views button { padding: 6px 18px; border-radius: 30px; font-size: 14px; font-weight: 500; }
.views [aria-pressed='true'], .chips [aria-pressed='true'] { background: #232321; color: #fff; }
.chips { display: flex; flex-wrap: wrap; gap: 8px; }
.chips button { padding: 8px 16px; border: 1px solid var(--line); border-radius: 30px; font-size: 14px; font-weight: 500; }
.chips small { opacity: 0.7; }
.search { display: flex; align-items: center; gap: 8px; height: 40px; padding-inline: 16px; border: 1px solid var(--line); border-radius: 30px; }
.search:focus-within { border-color: var(--red); }
.search input { width: 160px; border: 0; outline: 0; font-size: 14px; }
.area { display: grid; gap: 24px; padding: 16px; border-radius: 16px; background: #f4f2f1; }
.area aside { height: fit-content; padding: 20px; border-radius: 14px; background: #fff; }
.area h2 { font-size: 18px; font-weight: 600; }
.area aside p { margin-block: 6px 14px; color: #4a5565; font-size: 13px; }
.allergens { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; }
.allergens button { padding: 10px 8px; border: 1px solid var(--line); border-radius: 10px; font-size: 14px; }
.allergens button:hover { border-color: var(--red); }
.allergens [aria-pressed='true'] { border-color: var(--red); background: var(--red); color: #fff; }
.legend { display: flex; align-items: center; gap: 8px; margin-bottom: 16px; font-size: 14px; }
.legend p { margin-right: auto; }
.chip { display: inline-block; padding: 2px 10px; border: 1px solid transparent; border-radius: 20px; background: var(--red-soft); color: var(--red); font-size: 12px; font-weight: 600; }
.chip--trace { border: 1px dashed #b98a8a; background: none; }
section { margin-bottom: 24px; }
.cards { display: grid; gap: 12px; margin-top: 12px; }
.cards li { padding: 16px; border-radius: 14px; background: #fff; }
.cards h3 { margin-bottom: 8px; font-size: 14px; font-weight: 600; }
.cards p { color: #4a5565; font-size: 13px; }
.tags { display: flex; flex-wrap: wrap; gap: 6px; }
.table { min-width: 0; border-radius: 14px; background: #fff; overflow-x: auto; }
.area > div { min-width: 0; }
table { width: 100%; border-collapse: collapse; font-size: 13px; text-align: center; }
th, td { padding: 10px 8px; border-bottom: 1px solid var(--line); font-weight: 400; }
thead th { font-weight: 600; }
tr > th:first-child { text-align: left; white-space: nowrap; }
td b { color: var(--red); font-weight: 600; }
.note { color: var(--muted); font-size: 13px; }
@media (min-width: 768px) { .cards { grid-template-columns: 1fr 1fr; } }
@media (min-width: 1024px) { .area { grid-template-columns: 375px 1fr; padding: 24px; } }
</style>
