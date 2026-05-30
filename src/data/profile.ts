import type { Profile } from '../types/profile'

export const profile: Profile = {
  hero: {
    name: '张三',
    role: 'AI 应用开发工程师',
    summary:
      '主学 Java，熟悉 Web 应用开发流程，正在深入学习 AI 智能应用开发。具备完整的前后端开发能力，专注于 AI + IoT 场景的应用实践。',
    tags: ['Java', 'Spring Boot', 'Vue', 'Spring AI', 'RAG', 'Web 全流程'],
  },

  skills: [
    {
      group: '后端开发',
      items: ['Java 17', 'Spring Boot', 'Spring Security', 'MyBatis-Plus', 'Maven'],
    },
    {
      group: '前端开发',
      items: ['Vue 3', 'Vue Router', 'Pinia', 'Vite', 'Element Plus', 'Axios'],
    },
    {
      group: '数据库与缓存',
      items: ['MySQL', 'Redis', 'Druid', 'PageHelper'],
    },
    {
      group: 'AI 应用',
      items: ['Spring AI', 'RAG', 'Ollama', 'Dify', 'DashScope', '向量存储'],
    },
    {
      group: '工程部署',
      items: ['Docker', 'Nginx', 'Tomcat', 'Linux 基础'],
    },
    {
      group: '工具生态',
      items: ['Knife4j', 'Swagger', 'Git', 'Markdown', '文档编写'],
    },
  ],

  projects: [
    {
      name: '星海智伴智慧养老平台',
      role: 'AI 应用开发 / Java 后端实践 / 全栈开发实践',
      description:
        '基于 Spring Boot + Vue 的智慧养老业务系统，涉及 AI、IoT、后台管理等模块。整合大模型能力为养老场景提供智能化服务。',
      techStack: [
        'Java 17', 'Spring Boot', 'Vue 3', 'MySQL', 'Redis',
        'Spring AI', 'RAG', 'Dify', 'Docker',
      ],
      highlights: [
        'AI 问答模块：接入大模型实现智能问答',
        'RAG 检索增强：构建养老知识库增强回答准确性',
        'IoT 数据接入：对接智能设备数据采集',
        '后台管理系统：完整的业务管理和数据展示',
        '前后端联调：参与完整的开发协作流程',
      ],
    },
  ],

  timeline: [
    {
      time: '2021-2024',
      stage: '专科学习阶段',
      description: '计算机基础、编程基础、Web 开发入门',
    },
    {
      time: '2024-2026',
      stage: '本科学习阶段',
      description: 'Java、Web 应用开发、项目实践',
    },
    {
      time: '当前',
      stage: 'AI 智能应用开发',
      description: 'Spring AI、RAG、Dify、大模型应用',
    },
    {
      time: '后续',
      stage: 'Python 与大模型深入',
      description: 'Python、LLM 应用、Agent、向量数据库',
    },
  ],

  contact: {
    email: 'example@email.com',
    wechat: 'your-wechat-id',
    github: 'https://github.com/yourusername',
    gitee: 'https://gitee.com/yourusername',
    resumeUrl: '/resume.pdf',
  },
}
