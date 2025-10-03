<script lang="ts" setup>
import Fuse from 'fuse.js'
import type { ModalElement } from '~/components/modal.vue'

const { data: articles } = await useAsyncData('article-home', () => queryCollection('articles').all())
const query = ref('')
const titleQuery = ref('')
const modelEl = useTemplateRef<ModalElement>('modelEl')

const { data } = await useAsyncData('search-data', () => queryCollectionSearchSections('articles'))

const fuse = new Fuse(data.value!, {
  keys: ['title', 'description']
})

const titleFuse = new Fuse(articles.value!, {
  keys: ['title']
})

const filteredArticles = computed(() => {
  if (isNullOrEmpty(titleQuery.value)) return articles.value;
  const match = titleFuse.search(toValue(titleQuery));
  return match.map((m) => m.item);
})

const result = computed(() => fuse.search(toValue(query)).slice(0, 10))

</script>

<template>
  <div class="flex justify-center w-full">
    <div class="flex flex-col gap-6 items-start w-full max-w-4xl">
      <h1 class="typ-subtitle">List of Articles</h1>
      <UFieldGroup class="w-full">
        <UInput class="w-full" type="text" placeholder="Search by title" v-model.trim="titleQuery"></UInput>
        <UButton color="neutral" variant="subtle" icon="lucide-x" @click="(): any => (titleQuery = '')"></UButton>
        <UButton color="neutral" variant="subtle" icon="material-symbols:database-search-rounded" @click="modelEl?.open"></UButton>
      </UFieldGroup>
      <section class="articles-grid">
        <ArticleCard v-for="article in filteredArticles" :key="article.id" :article="article" class="aspect-[2/1]" />
      </section>
    </div>

    <Modal
      ref="modelEl"
      title="Advanced indexed search"
      description="You can search inside all the contents of the blog to find what you are looking for."
      :ui-box-variants="{ content: 'max-w-3xl' }"
    >
      <template #body>
        <UInput v-model="query" placeholder="Search anything!" class="w-full" />
        <ul class="h-[75svh] md:h-[25svh] overflow-y-auto">
          <li v-for="link of result" :key="link.item.id" class="mt-2">
            <UButton variant="ghost" color="neutral" class="w-full" :to="link.item.id">
              <div class="flex flex-col w-full">
                {{ link.item.title }}
                <span class="typ-sublabel block w-full whitespace-nowrap overflow-hidden text-ellipsis">{{ link.item.content }}...</span>
              </div>
            </UButton>
          </li>
        </ul>
      </template>
    </Modal>
  </div>
</template>

<style lang="css" scoped>
@reference "~/assets/css/main.css";

.articles-grid {
    grid-template-columns: repeat(auto-fit, minmax(100%, 0.5fr));
    gap: 1rem;
    @apply grid w-full;
}
@variant md {
    .articles-grid {
        grid-template-columns: repeat(auto-fit, minmax(22rem, 0.5fr));
    }
}
</style>