export interface HeroData {
  name: string
  role: string
  summary: string
  tags: string[]
}

export interface SkillGroup {
  group: string
  items: string[]
}

export interface Project {
  name: string
  role: string
  description: string
  techStack: string[]
  highlights: string[]
}

export interface TimelineEntry {
  time: string
  stage: string
  description: string
}

export interface ContactInfo {
  email?: string
  wechat?: string
  github?: string
  gitee?: string
  resumeUrl?: string
}

export type SectionType = 'hero' | 'skills' | 'projects' | 'timeline' | 'contact'

export interface Profile {
  hero: HeroData
  skills: SkillGroup[]
  projects: Project[]
  timeline: TimelineEntry[]
  contact: ContactInfo
}
