<script setup lang="ts">
import type { ArticlesCollectionItem, Toc } from "@nuxt/content"

const { y } = useWindowScroll()
const props = defineProps<{
  toc: Toc;
  links?: ArticlesCollectionItem[]
}>()
const route = useRoute()
const mounted = useMounted()

console.log('mounted', mounted.value)

const scrollPrecentage = computed(() => (100 * y.value) / (document.documentElement.scrollHeight - document.documentElement.clientHeight))

function scrollTop() {
  document.documentElement.scrollTo({ top: 0 })
  navigateTo(route.path, { replace: true })
}

const isOpen = ref(false)
</script>

<template>
  <div>
    <div v-if="mounted" class="fixed top-0 left-0 h-[4px] bg-primary rounded-md z-[20001]!" :style="{ width: `${scrollPrecentage}%` }"></div>
    <UContentToc
      :links="toc.links" 
      highlight 
      highlight-color="primary" 
      color="primary"
      :ui="{
        root: 'w-[18rem] hidden lg:block mx-0!',
      }"
    >
      <template #bottom>
        <UFieldGroup class="w-full">
          <UButton @click="scrollTop" label="Sroll top" class="grow" icon="i-lucide-arrow-up" variant="subtle" color="neutral"></UButton>
          <UButton to="/articles" label="All articles" icon="i-lucide-newspaper" class="grow" variant="subtle" color="neutral"></UButton>
        </UFieldGroup>
        <UCollapsible id="related-articles" v-if="links && links.length > 0" class="mb-6">
          <UButton
            label="More articles"
            trailing-icon="i-lucide-arrow-down"
            block
            color="neutral"
            variant="subtle"
            :ui="{
              trailingIcon: 'group-data-[state=open]:rotate-180 transition-transform duration-200'
            }"
          ></UButton>
  
          <template #content>
            <div class="pb-8 pt-2">
              <UCarousel v-slot="{ item }" :items="links" class="" dots :ui="{ item: '', container: 'items-stretch!' }">
                <LazyArticleCard :article="cast<ArticlesCollectionItem>(item)" class="h-full"></LazyArticleCard>
              </UCarousel>
            </div>
          </template>
        </UCollapsible>
      </template>
    </UContentToc>

    <!-- <div class="fixed flex  left-0 right-0 top-0 z-[20000]! transition-opacity duration-100" :class="{ 'opacity-0': y <= 0}">
      <u-collapsible class="w-full">
        <div class="flex items-center gap-2 justify-between w-full bg-default/50 backdrop-blur-2xl group p-4">
          <p class="font-semibold">On this page</p>
          <icon name="material-symbols:keyboard-arrow-down-rounded" class="group-data-[state=open]:rotate-180 transition-transform duration-200 size-5"></icon>
        </div>

        <template #content>
          
        </template>
      </u-collapsible>
    </div> -->
    <UContentToc
      :links="toc.links"
      highlight 
      highlight-color="primary" 
      color="primary"
      v-model:open="isOpen"
      :ui="{
        root: 'fixed mx-0! lg:hidden left-0 right-0 top-0 z-[20000]!'
      }"
    >
      <template #bottom>
        <u-separator> </u-separator>
        <u-form-field label="More articles">
            <u-carousel v-slot="{ item }" :items="links" class="w-full" dots :ui="{ item: '', container: 'items-stretch!' }">
                <LazyArticleCard :article="cast<ArticlesCollectionItem>(item)" class="h-full"> </LazyArticleCard>
            </u-carousel>
        </u-form-field>
      </template>
    </UContentToc>
  </div>
</template>
