<template>
  <div class="min-h-screen bg-gray-50 dark:bg-slate-900 flex flex-col">
    <!-- Navbar / Progress -->
    <div class="fixed top-0 w-full z-10 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800">
      <div class="max-w-3xl mx-auto px-4 h-16 flex items-center justify-between">
        <button @click="saveAndExit" class="text-sm font-bold text-gray-700 hover:text-black dark:text-gray-300 dark:hover:text-white transition-colors flex items-center gap-1">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Save & Exit
        </button>
        
        <span class="text-xs font-bold text-gray-900 dark:text-gray-200 uppercase tracking-widest">
          Question {{ store.currentQuestionIndex + 1 }} of {{ store.totalQuestions }}
        </span>
      </div>
      
      <!-- Progress Bar -->
      <div class="h-1 w-full bg-gray-100 dark:bg-slate-800">
        <div 
          class="h-full bg-brand-500 transition-all duration-500 ease-out"
          :style="{ width: `${store.progress}%` }"
        ></div>
      </div>
    </div>

    <!-- Main Content -->
    <main class="flex-grow flex flex-col items-center justify-center p-4 pt-24 pb-24 relative overflow-hidden">
      <!-- Loading State -->
      <div v-if="store.loading" class="flex flex-col items-center gap-4 text-gray-500">
        <div class="animate-spin rounded-full h-10 w-10 border-b-2 border-brand-500"></div>
        <p>Loading your plan...</p>
      </div>

      <!-- Question Card -->
      <div v-else-if="store.currentQuestion" class="w-full max-w-lg relative z-0">
        <Transition name="slide-fade" mode="out-in">
          <QuestionCard 
            :key="store.currentQuestion.id"
            :question="store.currentQuestion"
            :model-value="store.answers[store.currentQuestion.id]"
            @update:modelValue="val => store.setAnswer(store.currentQuestion.id, val)"
          />
        </Transition>
      </div>
      
      <!-- Done State (Temporary) -->
      <div v-else class="text-center p-8 bg-white dark:bg-slate-800 rounded-2xl shadow-xl max-w-md mx-auto">
        <div class="w-16 h-16 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-2">Section Complete!</h2>
        <p class="text-gray-600 dark:text-gray-400 mb-6">You've finished the initial questions. In the production app, this would show the next section or summary.</p>
        <button @click="store.jumpToStep(0)" class="btn-secondary">Review Answers</button>
      </div>
    </main>

    <!-- Footer Actions -->
    <div v-if="store.currentQuestion" class="fixed bottom-0 w-full bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800 p-4 z-10 safe-area-bottom">
      <div class="max-w-xl mx-auto flex items-center justify-between gap-4">
        <!-- Back Button -->
        <button 
          @click="store.prevStep"
          :disabled="store.isFirstQuestion"
          class="px-6 py-3 rounded-xl font-medium text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
        >
          Back
        </button>

        <!-- Next / Finish Button -->
        <button 
          @click="store.nextStep"
          :disabled="!canProceed"
          class="flex-grow px-6 py-3 bg-brand-600 disabled:bg-gray-300 dark:disabled:bg-slate-700 text-white disabled:text-gray-500 rounded-xl font-bold shadow-lg shadow-brand-500/30 disabled:shadow-none hover:bg-brand-700 active:scale-95 transition-all flex justify-center items-center gap-2"
        >
          <span>{{ store.isLastQuestion ? 'Finish' : 'Next' }}</span>
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import QuestionCard from '../components/QuestionCard.vue';
import { useWizardStore } from '../stores/wizard';

const store = useWizardStore();
const router = useRouter();

// Check if current question is answered
const canProceed = computed(() => {
  if (!store.currentQuestion) return false;
  if (!store.currentQuestion.required) return true;
  const answer = store.answers[store.currentQuestion.id];
  return answer !== undefined && answer !== null && answer !== '';
});

const saveAndExit = () => {
  // Simulate save
  router.push('/');
};

onMounted(() => {
  store.loadQuestions();
});
</script>

<style scoped>
.safe-area-bottom {
  padding-bottom: env(safe-area-inset-bottom, 1rem);
}

/* Transitions */
.slide-fade-enter-active,
.slide-fade-leave-active {
  transition: all 0.3s cubic-bezier(1, 0.5, 0.8, 1);
}

.slide-fade-enter-from {
  transform: translateX(20px);
  opacity: 0;
}

.slide-fade-leave-to {
  transform: translateX(-20px);
  opacity: 0;
}
</style>
