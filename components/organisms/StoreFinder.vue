<script setup lang="ts">
import type { StoreListing } from '~/types'

const props = defineProps<{ listing: StoreListing; pending: boolean }>()
const q = defineModel<string>('q', { required: true })
const country = defineModel<string>('country', { required: true })
const city = defineModel<string>('city', { required: true })
const district = defineModel<string>('district', { required: true })

const view = ref<'map' | 'list'>('map')
const toOptions = (names: string[]) => names.map((name) => ({ value: name, label: name }))
const cities = computed(() => props.listing.countries.find((c) => c.name === country.value)?.cities ?? [])
const districts = computed(() => cities.value.find((c) => c.name === city.value)?.districts ?? [])
const countryCount = computed(() => new Set(props.listing.stores.map((s) => s.country)).size)
const points = computed(() => props.listing.stores.map((s) => ({ id: s.slug, name: s.name, lat: s.lat, lng: s.lng })))

// Üst seçim değişince alt seçimler anlamını yitirir.
watch(country, () => { city.value = '' })
watch(city, () => { district.value = '' })
const openStore = (slug: string): void => { void navigateTo(`/kurumsal/magazalar/${slug}`) }
</script>

<template>
  <div class="finder">
    <div class="finder__filters">
      <label class="finder__search">
        <span class="sr-only">Mağaza ara</span>
        <BaseIcon name="search" :size="18" />
        <input v-model="q" type="search" name="q" placeholder="Şehir, ilçe veya mağaza ara...">
      </label>
      <BaseSelect v-model="country" :options="toOptions(listing.countries.map((c) => c.name))" placeholder="Ülke Seçiniz" label="Ülke" />
      <BaseSelect v-model="city" :options="toOptions(cities.map((c) => c.name))" placeholder="İl Seçiniz" label="İl" :disabled="!country" />
      <BaseSelect v-model="district" :options="toOptions(districts)" placeholder="İlçe Seçiniz" label="İlçe" :disabled="!city" />
    </div>
    <div class="finder__results" :aria-busy="pending">
      <div class="finder__top">
        <p aria-live="polite">{{ countryCount }} ülkede {{ listing.stores.length }} mağaza listeleniyor</p>
        <div class="finder__views" role="group" aria-label="Görünüm">
          <button type="button" :aria-pressed="view === 'map'" @click="view = 'map'"><BaseIcon name="pin" :size="18" />Harita</button>
          <button type="button" :aria-pressed="view === 'list'" @click="view = 'list'"><BaseIcon name="menu" :size="18" />Liste</button>
        </div>
      </div>
      <StatusMessage v-if="!listing.stores.length" icon="pin" title="Bu aramayla eşleşen mağaza yok" text="Farklı bir ülke, il veya ilçe seçebilirsin." />
      <div v-else-if="view === 'map'" class="finder__map"><StoreMap :points="points" label="Mağaza haritası" @select="openStore" /></div>
      <ul v-else class="finder__list"><li v-for="store in listing.stores" :key="store.slug"><StoreCard :store="store" /></li></ul>
    </div>
  </div>
</template>

<style scoped>
.finder { display: grid; gap: 24px; }
.finder__filters { display: flex; flex-direction: column; gap: 12px; }
.finder__search { display: flex; align-items: center; gap: 10px; height: 42px; padding-inline: 14px; border: 1px solid #d1d5dc; border-radius: 10px; }
.finder__search:focus-within { border-color: var(--red); }
.finder__search svg { color: #99a1af; }
.finder__search input { flex: 1; min-width: 0; border: 0; outline: 0; background: none; font-size: 14px; }
.finder__filters :deep(select) { min-height: 38px; height: 38px; padding-block: 0; border-color: #d1d5dc; border-radius: 10px; }
.finder__filters :deep(select:disabled) { background: #f3f4f6; color: #99a1af; }
.finder__top { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 16px; font-size: 14px; }
.finder__views { display: grid; grid-template-columns: 1fr 1fr; width: 202px; height: 42px; padding: 4px; border-radius: 16px; background: #f3f4f6; }
.finder__views button { display: flex; align-items: center; justify-content: center; gap: 8px; border-radius: 12px; font-weight: 500; }
.finder__views [aria-pressed='true'] { background: #fff; color: var(--red); box-shadow: 0 1px 3px rgb(0 0 0 / 12%); }
.finder__map { height: 420px; }
.finder__list { display: flex; flex-direction: column; gap: 12px; }
@media (min-width: 1024px) {
  .finder { grid-template-columns: 477px 1fr; gap: 32px; }
  .finder__map { height: 560px; }
  .finder__list { max-height: 560px; padding-right: 8px; overflow-y: auto; }
}
</style>
