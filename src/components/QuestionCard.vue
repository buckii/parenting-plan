<template>
  <div class="w-full max-w-lg mx-auto bg-white dark:bg-slate-800 rounded-3xl shadow-xl overflow-hidden animate-fade-in-up">
    <!-- Header / Category -->
    <div class="bg-brand-50 dark:bg-slate-700/50 px-6 py-4 border-b border-brand-100 dark:border-slate-600 flex items-center gap-2">
      <span class="text-xs uppercase tracking-wider font-bold text-brand-700 dark:text-brand-300">
        {{ question.category || 'General' }}
      </span>
    </div>

    <div class="p-6 md:p-8">
      <!-- Question Text -->
      <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
        {{ question.text }}
      </h2>

      <!-- Answer Input Area -->
      <div class="space-y-4">
        
        <!-- Text / Address Input -->
        <div v-if="question.type === 'text' || question.type === 'address'" class="relative group">
          <input 
            type="text" 
            :value="modelValue"
            @input="$emit('update:modelValue', $event.target.value)"
            class="w-full px-4 py-4 bg-gray-50 dark:bg-slate-900 border-2 border-gray-300 dark:border-slate-600 rounded-xl focus:ring-4 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all text-lg text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400"
            :placeholder="question.placeholder || 'Type your answer here...'"
          />
        </div>

        <!-- Date Input -->
        <div v-if="question.type === 'date'" class="relative">
          <input 
            type="date" 
            :value="modelValue"
            @input="$emit('update:modelValue', $event.target.value)"
            class="w-full px-4 py-4 bg-gray-50 dark:bg-slate-900 border-2 border-gray-300 dark:border-slate-600 rounded-xl focus:ring-4 focus:ring-brand-500/20 focus:border-brand-500 outline-none transition-all text-lg text-gray-900 dark:text-white"
          />
        </div>

        <!-- Choices (Radio Cards) -->
        <div v-if="question.type === 'choice'" class="grid gap-3">
          <button 
            v-for="option in question.options" 
            :key="option.value"
            @click="$emit('update:modelValue', option.value)"
            class="relative text-left px-5 py-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group"
            :class="[
              modelValue === option.value 
                ? 'border-brand-600 bg-brand-50 dark:bg-brand-900/20 ring-1 ring-brand-600' 
                : 'border-gray-200 dark:border-slate-600 hover:border-brand-400 dark:hover:border-brand-700 bg-white dark:bg-slate-800'
            ]"
          >
            <span class="font-medium text-gray-900 dark:text-white"
                  :class="{'text-brand-800 dark:text-brand-200': modelValue === option.value}">
              {{ option.label }}
            </span>
            
            <div 
              class="w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors"
              :class="modelValue === option.value ? 'border-brand-600 bg-brand-600' : 'border-gray-300 dark:border-slate-500'"
            >
              <svg v-if="modelValue === option.value" class="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          </button>
        </div>
      </div>

      <!-- Disclaimer / Info -->
      <div v-if="question.disclaimer" class="mt-6 p-4 bg-amber-50 dark:bg-amber-900/20 text-amber-900 dark:text-amber-100 text-sm rounded-lg border border-amber-200 dark:border-amber-700/50 flex gap-3">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 flex-shrink-0 text-amber-600 dark:text-amber-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
        </svg>
        <span>{{ question.disclaimer }}</span>
      </div>

      <!-- External Links -->
      <div v-if="question.links && question.links.length" class="mt-4 flex flex-wrap gap-2">
        <a 
          v-for="(link, i) in question.links" 
          :key="i"
          :href="link.url"
          target="_blank"
          class="text-sm font-medium text-brand-600 dark:text-brand-400 hover:underline flex items-center gap-1"
        >
          {{ link.text }}
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
             <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
        </a>
      </div>

    </div>

    <!-- Child Focus Footer -->
    <div v-if="question.childFocus" class="bg-indigo-50 dark:bg-indigo-900/20 px-6 py-4 border-t border-indigo-100 dark:border-indigo-800/50 flex gap-4 items-start">
      <div class="bg-indigo-100 dark:bg-indigo-800 p-2 rounded-full flex-shrink-0">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5 text-indigo-600 dark:text-indigo-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      </div>
      <div>
        <h4 class="text-xs font-bold uppercase tracking-wider text-indigo-800 dark:text-indigo-300 mb-1">Child Focus</h4>
        <p class="text-sm text-indigo-900 dark:text-indigo-100 font-medium leading-relaxed">
          {{ question.childFocus }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  question: {
    type: Object,
    required: true
  },
  modelValue: {
    type: [String, Number, Array],
    default: ''
  }
});

defineEmits(['update:modelValue']);
</script>

<style scoped>
.animate-fade-in-up {
  animation: fadeInUp 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
