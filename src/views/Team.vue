<script setup>
import Member from '../components/Member.vue'
import { reactive, ref } from 'vue'

const teamName = ref('Awesome Team')

const members = reactive([
    { id: 1, name: 'John Doe' },
    { id: 2, name: 'Jane Smith' },
    { id: 3, name: 'Alice Johnson' }
])

function addMember() {
    const newId = members.length ? members[members.length - 1].id + 1 : 1
    members.push({ id: newId, name: `New Member ${newId}` })
    console.log('Member added:', members[members.length - 1].name)
}

function deleteMember(id) {
    const index = members.findIndex(member => member.id === id)
    if (index !== -1) {
        console.log('Member deleted:', members[index].name)
        members.splice(index, 1)
    }
}

</script>

<template>
    <div class="flex flex-col justify-center items-start w-360px">
        <h1 class="text-2xl font-bold mb-4">{{ teamName }}</h1>
        <div class="flex justify-between w-full items-baseline">
            <h2 class="text-xl font-semibold mb-2 pt-4">Team Members:</h2>
            <button @click="addMember" class="cursor-pointer m-4 px-4 py-2 bg-blue-500 text-white rounded">Add Member</button>
        </div>
        <ul class="space-y-4">
            <li v-for="member in members" :key="member.id">
                <Member :id="member.id" :userName="member.name" @delete="deleteMember"/>
            </li>
        </ul>
    </div>
</template>
