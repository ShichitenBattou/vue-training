<script setup>
import { ref, onMounted, onUnmounted, onUpdated } from 'vue'

onMounted(() => {
    console.log('Component mounted')
})

onUpdated(() => {
    console.log('Component updated')
})

const props = defineProps({
    id: Number,
    userName: String
})

const emit = defineEmits(['delete'])

function deleteMember() {
    emit('delete', props.id)
}

</script>

<template>
    <div class="rounded border border-gray-300 p-4 flex justify-between gap-4 w-90">
        <input class="indent-3 text-lg font-semibold mb-2 bg-white text-black" :value="userName"/>
        <button class="cursor-pointer px-4 py-2 bg-red-500 text-white rounded" @click="deleteMember">Delete</button>
    </div>
</template>