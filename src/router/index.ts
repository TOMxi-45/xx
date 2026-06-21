import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../app/HomeView.vue'
import path from 'path'

// 动态导入学习组件
const Day01 = () => import('../components/Day01.vue')
const Day02 = () => import('../components/Day02.vue')
const Day03 = () => import('../components/Day03.vue')
const Day04 = () => import('../components/Day04.vue')
const Day05 = () => import('../components/Day05.vue')
const Day06 = () => import('../components/Day06.vue')
const Day07 = () => import('../components/Day07.vue')
const Day08 = () => import('../components/Day08.vue')
const Day09 = () => import('../components/Day09.vue')
const Day10 = () => import('../components/Day10.vue')
const Day11 = () => import('../components/Day11.vue')
const Day12 = () => import('../components/Day12.vue')
// const Day13 = () => import('../components/Day13.vue')
const routes = [
  {
    path: '/',
    component: HomeView,
  },
  {
    path: '/learn/day01',
    component: Day01,
  },
  {
    path: '/learn/day02',
    component: Day02,
  },
  {
    path: '/learn/day03',
    component: Day03,
  },
  {
    path: '/learn/day04',
    component: Day04,
  },
  {
    path: '/learn/day05',
    component: Day05,
  },
  {
    path: '/learn/day06',
    component: Day06,
  },
  {
    path: '/learn/day07',
    component: Day07,
  },
  {
    path: '/learn/day08',
    component: Day08,
  },
  {
    path: '/learn/day09',
    component: Day09,
  },
  {
    path: '/learn/day10',
    component: Day10,
  },
  {
    path: '/learn/day11',
    component: Day11,
  },
  {
    path: '/learn/day12',
    component: Day12,
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router
