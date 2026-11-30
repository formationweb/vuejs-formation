<template>
    <article>
        <h2>{{ user.name }}</h2>
        <p>{{ user.email }}</p>
    </article>
</template>

<script lang="ts">
export default {
    props: {
        user: {
            type: Object,
            required: true
        }
    }
}
</script>