// Use Vite's build hooks to give GitHub Pages an HTML file for each route.
import { defineConfig } from 'vite'
import { projects } from './src/content/projects.js'
import { published } from './src/content/profile.js'

// Keep local development at the root and serve production under the repository name.
export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? '/Portfolio-web/' : '/',
  plugins: [
    // Static hosting cannot redirect arbitrary paths to React like the dev server does.
    {
      name: 'github-pages-routes',
      apply: 'build',
      enforce: 'post',

      // Reuse the finished HTML so every route loads the same bundled scripts and CSS.
      generateBundle(_, bundle) {
        const html = bundle['index.html'].source
        const routes = ['projects', 'resume', 'certificates', 'demos']

        // Automatically include new published projects on each build.
        for (const project of published(projects)) {
          routes.push('projects/' + project.slug)
        }

        // Each directory gets a real index file for direct visits and refreshes.
        for (const route of routes) {
          this.emitFile({ type: 'asset', fileName: route + '/index.html', source: html })
        }

        // Unknown URLs still display the portfolio's original missing-page screen.
        this.emitFile({ type: 'asset', fileName: '404.html', source: html })
      },
    },
  ],
}))
