import aiReferee from './ai-referee-football-player-tracking.json'
import automatedBlogToVideo from './automated-blog-to-video-pipeline.json'
import chooseWebDevelopment from './choose-web-development-company-kathmandu.json'
import fullstack from './fullstack-developer-skills-2026.json'
import gitStats from './git-stats-npm-package.json'
import howIBuiltMinio from './how-i-built-s3-compatible-object-storage-minio-nginx.json'
import laravelVsDjango from './laravel-vs-django-vs-nodejs.json'
import paymentGateway from './payment-gateway-integration-nepal.json'
import realworld from './realworld-impact-projects.json'
import serverMonitoring from './server-monitoring-tool-uptime-monitoring.json'
import sshAuth from './ssh-key-authentication-case-study.json'
import webApp from './web-app-development-kathmandu.json'
import websiteCost from './website-cost-nepal.json'
import type { BlogPostContent } from '@/lib/types'

const posts = [
  aiReferee,
  automatedBlogToVideo,
  chooseWebDevelopment,
  fullstack,
  gitStats,
  howIBuiltMinio,
  laravelVsDjango,
  paymentGateway,
  realworld,
  serverMonitoring,
  sshAuth,
  webApp,
  websiteCost,
] as BlogPostContent[]

export const blogPosts: Record<string, BlogPostContent> = Object.fromEntries(
  posts.map((post) => [post.slug, post]),
)
