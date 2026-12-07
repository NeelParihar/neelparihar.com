<template>
  <div>
    <HeroSection />
    <ProjectShelf v-if="$config.projects.enabled && projects.length" :projects="projects" />
    <RecentBlog v-if="$config.blog.enabled && posts.length" :posts="posts" />
    <WorkTimeline v-if="$config.work.enabled" />
    <Toolbox v-if="$config.skills && $config.skills.enabled" />
    <Recommendations v-if="$config.recommendations.enabled" />
  </div>
</template>

<script>
export default {
  head() {
    return {
      title: `home - ${this.$config.name}`,
    }
  },
  data() {
    return {
      posts: [],
      projects: [],
    }
  },
  async created() {
    const [posts, projects] = await Promise.all([
      this.$config.blog.enabled
        ? this.$content('posts')
            .only(['title', 'description', 'slug', 'createdAt'])
            .sortBy('createdAt', 'desc')
            .limit(4)
            .fetch()
            .catch((e) => { console.error(e); return [] })
        : [],
      this.$config.projects.enabled
        ? this.$content('projects')
            .only(['title', 'description', 'slug', 'logo', 'website', 'id'])
            .sortBy('id', 'asc')
            .fetch()
            .catch((e) => { console.error(e); return [] })
        : [],
    ])
    this.posts = posts
    this.projects = projects
  },
}
</script>
