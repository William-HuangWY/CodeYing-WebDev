/* https://weiyinghuang.com/static/js */
import { motionDiv } from '../components/motion-div.vue.js'
import { navigator } from '../components/navigator.vue.js'
import { menuBar } from '../components/menubar.vue.js'
import { sideBar } from '../components/sidebar.vue.js'
import { hero } from '../components/hero.vue.js'
import { tiltCard } from '../components/tilt-card.vue.js'
import { glowCard } from '../components/glow-card.vue.js'
import { stereoscopicCanvas } from '../components/stereoscopic-canvas.vue.js'
import { clap, scrollToSection, sendByEmailJS } from './app.js'

const { ref, computed  } = Vue;
const{ createRouter, createWebHistory, createWebHashHistory} = VueRouter;
const app = Vue.createApp({});
app.component('motion-div', motionDiv);
app.component('navigator', navigator);
app.component('menubar', menuBar);
app.component('sidebar', sideBar);
app.component('hero', hero);
app.component('tilt-card', tiltCard);
app.component('glow-card', glowCard);
app.component('stereoscopic-canvas', stereoscopicCanvas);

app.component('navs', {
    template: `
    <menubar></menubar>
    <sidebar></sidebar>
    `,
});

app.component('hero-section', {
    data() {
        return {
            className: 'hero-section',
            imagePath: `${srcURL}img/home/hero-bg.png`,
            modelPath: `${srcURL}models/desktop-computer/scene.gltf`,
        };
    },
    methods: { scrollToSection },
    template: `
    <section :class="className + '-container'">
      <navigator
        :sections="['hero', 'intro', 'skills', 'experience', 'project']"
        :nav-function="scrollToSection"
      ></navigator>
      <hero
        title="Welcome to"
        highlight-title="CodeYing"
        sub-title="Building Seamless Solutions<br/>Engaging User Interfaces and Software Applications"
        intro-title="Know About Me"
        :background-image="imagePath"
        :link-id="'intro'"
        :link-function="scrollToSection"
        :modelSrc="modelPath"
      ></hero>
    </section>
    `,
});

app.component('intro-section', {
    data() {
        return {
            className: 'intro-section',
            infomations: [
                {
                    title: 'Web Development',
                    icon: `${srcURL}img/home/icons/purple-blue/networking.png`,
                    content: 'Building responsive, dynamic, and user-centric web app using modern frameworks like Vue and React.',
                },
                {
                    title: 'Game Development',
                    icon: `${srcURL}img/home/icons/purple-blue/gamification.png`,
                    content: 'Designing from 2D to 3D games, utilizing powerful engines to bring creative ideas to life.',
                },
                {
                    title: 'Data Modelling and Analytics',
                    icon: `${srcURL}img/home/icons/purple-blue/big-data.png`,
                    content: 'Turning raw data into actionable insights. Expertise in solving complex problems with data-driven algorithms.',
                },
                {
                    title: 'Machine Learning',
                    icon: `${srcURL}img/home/icons/purple-blue/artificial-intelligence.png`,
                    content: 'Harnessing the power of AI to build models that learn and improve. Specializing in predictive analytics and optimize solutions.',
                },
              ],
        };
    },
    template: `
    <section :class="className + '-container'">
      <div :class="className + '-content'">
        <div :class="className + '-header'">
          <p>introduction</p>
           <h2>Overview</h2>
        </div>

        <p :class="className + '-description'">
          Hi, I'm <span style='color: #9C5FCA; font-weight: bold;'>Wei-Ying Huang (William)</span>, a passionate developer with a deep interest in technology.
          Building on a strong foundation in software development, I am currently pursueing my master's in Computer Science at Oregon State University to further deepen my expertise.
          Through this platform, I aim to share my journey, explore new concepts, and continue growing as a developer.
        </p>

        <div :class="className + '-cards-wrapper'">
          <tilt-card v-for="(info, index) in infomations" :key="index"
            :title="info.title"
            :icon="info.icon"
            :content="info.content"
          ></tilt-card>
        </div>
      </div>
    </section>
    `,
});

app.component('skill-section', {
    props: {
        textureFolder: { type: String, default: `${srcURL}img/home/icons/skill` },
    },
    data() {
      return {
        className: 'skill-section',
        technologies: [ // Levels: Beginner > Intermediate > Advanced > Expert > Master
            { // Python
                name: 'Python',
                texturePath: `${this.textureFolder}/Python-Texture.png`,
                level: 'Expert',
                tag: ['Data Science', 'Game Development', 'Machine Learning', 'Miscellaneous'],
                content: [
                    { title: 'Matplotlib', description: 'Library for data visualization.' },
                    { title: 'OpenCV', description: 'Computer vision library for image processing.' },
                    { title: 'PyTorch', description: 'Deep learning framework for dynamic computation.' },
                    { title: 'Pygame', description: 'Library for game development.' },
                ],
            },
            { // C++
                name: 'C++',
                texturePath: `${this.textureFolder}/CPP-Texture.png`,
                level: 'Advanced',
                tag: ['Game Development', 'Systems Design', 'IoT'],
                content: [
                    { title: 'Unreal Engine', description: 'Game engine using C++ for game development.' },
                    { title: 'Arduino', description: 'Platform using simplified C++ for prototyping embedded systems and IoT applications.' },
                    { title: 'SystemC', description: 'C++ library for system-level modeling and simulation in hardware design.' },
                    { title: 'STL', description: 'Core C++ library for algorithms, containers, and iterators.' },
                ],
            },
            { // JavaScript
                name: 'JavaScript',
                texturePath: `${this.textureFolder}/JavaScript-Texture.png`,
                level: 'Advanced',
                tag: ['Web Development', 'Front-End Development', 'React', 'VueJs', 'ThreeJs', 'NodeJs'],
                content: [
                    { title: 'jQuery', description: 'Library for simplifying DOM manipulation.' },
                    { title: 'React', description: 'Library for building user interfaces.' },
                    { title: 'Vue.js', description: 'Progressive framework for building user interfaces.' },
                    { title: 'Node.js', description: 'Runtime for executing JavaScript server-side.' },
                ]
            },
            { // HTML5
                name: 'HTML5',
                texturePath: `${this.textureFolder}/HTML5-Texture.png`,
                level: 'Advanced',
                tag: ['Web Development', 'Front-End Development'],
                content: [
                    { title: 'Canvas', description: 'Element for drawing graphics via JavaScript.' },
                    { title: 'Web APIs', description: 'APIs for web applications like local storage and geolocation.' },
                ],
            },
            { // CSS
                name: 'CSS',
                texturePath: `${this.textureFolder}/CSS-Texture.png`,
                level: 'Advanced',
                tag: ['Web Design', 'Styling'],
                content: [
                    { title: 'Flexbox', description: 'Layout model for responsive designs.' },
                    { title: 'Grid', description: 'CSS layout system for complex layouts.' },
                ],
            },
            { // Csharp
                name: 'Csharp',
                texturePath: `${this.textureFolder}/CS-Texture.png`,
                level: 'Advanced',
                tag: ['Game Development', 'Gameplay Programming'],
                content: [
                    { title: 'Unity', description: 'Popular game engine for creating 2D and 3D games.' },
                    { title: 'Gameplay Systems', description: 'Developing game mechanics and gameplay systems.' },
                ],
            },
            { // C
                name: 'C',
                texturePath: `${this.textureFolder}/C-Texture.png`,
                level: 'Intermediate',
                tag: ['Systems Programming', 'Embedded Systems'],
                content: [
                    { title: 'Embedded Systems', description: 'Programming for microcontrollers and hardware.' },
                ]
            },
            { // PHP
                name: 'PHP',
                texturePath: `${this.textureFolder}/PHP-Texture.png`,
                level: 'Intermediate',
                tag: ['Web Development', 'Back-End Development', 'Laravel'],
                content: [
                    { title: 'Laravel', description: 'Popular PHP framework for web applications.' },
                    { title: 'Symfony', description: 'Framework for building robust applications.' },
                ],
            },
            { // Java
                name: 'Java',
                texturePath: `${this.textureFolder}/Java-Texture.png`,
                level: 'Intermediate',
                tag: ['Object-Oriented Programming', 'Basic Syntax', 'Core Libraries'],
                content: [
                    { title: 'Java SE', description: 'Standard Edition for developing general applications.' },
                    { title: 'Basic OOP Concepts', description: 'Understanding classes, objects, inheritance, and polymorphism.' },
                    { title: 'Java Collections', description: 'Utilizing collections framework for data manipulation.' },
                ],
            },
            { // MySQL
                name: 'MySQL',
                texturePath: `${this.textureFolder}/MySQL-Texture.png`,
                level: 'Advanced',
                tag: ['Database Management', 'SQL'],
                content: [
                    { title: 'Relational Database', description: 'Structured data storage with SQL support.' },
                ]
            },
            { // Git
                name: 'Git',
                texturePath: `${this.textureFolder}/Git-Texture.png`,
                level: 'Advanced',
                tag: ['CI/CD', 'Collaboration', 'GitHub'],
                content: [
                    { title: 'GitHub', description: 'Platform for hosting Git repositories and collaboration.' },
                    { title: 'GitLab', description: 'DevOps lifecycle tool that provides a Git repository manager.' },
                ]
            },
            { // Docker
                name: 'Docker',
                texturePath: `${this.textureFolder}/Docker-Texture.png`,
                level: 'Advanced',
                tag: ['CI/CD', 'Containerization', 'DevOps'],
                content: [
                    { title: 'Docker Compose', description: 'Tool for defining and running multi-container Docker applications.' },
                    { title: 'Kubernetes', description: 'Orchestrator for managing containerized applications.' },
                ],
            },
            // { name: 'Autodesk Inventor' }, // 
        ],
      };
    },
    template: `
    <div :class="className + '-container'">
      <div :class="className + '-content'">
        <div :class="className + '-header'">
          <p>Expertise</p>
          <h2>Tech Stack</h2>
        </div>

        <div :class="className + '-display'">
          <div v-for="(tech, index) in technologies" :key="tech.name" :class="className + '-item-wrapper'">
            <stereoscopic-canvas :dimension="380" :texture-path="tech.texturePath"></stereoscopic-canvas>
            <motion-div animation="wave"><p>{{ tech.name }}</p></motion-div>

            <span :class="className + '-item-description'">
              <h3>{{ tech.name }}&nbsp;&nbsp;<span>({{ tech.level }})<span></h3>
              <div :class="className + '-item-description-tag-wrapper'">
                <span v-for="(tag, index) in tech.tag" :key="index" :class="className + '-item-description-item-tag'">{{ tag }}</span>
              </div>
              <ul v-if="tech.content.length" :class="className + '-item-description-list'">
                <li v-for="(contentItem, contentIndex) in tech.content" :key="contentIndex">
                  <span :class="className + '-item-description-list-subtitle'">{{ contentItem.title }}</span><br/>
                  <span :class="className + '-item-description-list-subcontent'">{{ contentItem.description }}</span>
                </li>
              </ul>
            </span>
          </div>
        </div>
      </div>
    </div>
    `
});

app.component('experience-section', {
    data() {
        return {
            className: 'experience-section',
            downloadIconSrc: `${srcURL}img/home/icons/white/cloud-download.png`,
            downloadFileSrc: `${srcURL}files/home/resume_2026.pdf`,
            experiences: [
              { // Co-Founder & Creative Director / Programmer
                title: 'Co-Founder & Programmer',
                icon: `${srcURL}img/home/icons/exprience/programmer.png`,
                content: 'Co-founded Isolated Star Studio and lead creative direction for Reel Friends, an indie co-op fishing game. Responsible for game design, gameplay planning, and developing systems using Unity and C-Sharp.',
                detail: {
                    period: { start: 'Sep. 2026', end: 'Present' },
                    organization: { name: 'Isolated Star Studio', url: 'https://github.com/isolated-star-studio' },
                    location: { city: 'Kaohsiung, TW.', map: 'https://maps.app.goo.gl/itQjd2up2PMDNnnT7' }
                },
              },
              // { // Computer Science Student
              //   title: 'Computer Science Student',
              //   icon: `${srcURL}img/home/icons/exprience/programmer.png`,
              //   content: 'Specialized in AI and Machine Learning. Completed a senior project on deep reinforcement learning in financial markets, increasing trading returns using LSTM for advanced analysis.',
              //   detail: {
              //       period: { start: 'Sep. 2020', end: 'Jun. 2024' },
              //       organization: { name: 'NSYSU', url: 'https://www.nsysu.edu.tw/' },
              //       location: { city: 'Kaohsiung, TW.', map: 'https://maps.app.goo.gl/bp1ku3nkEJKXud639' }
              //   },
              // },
              { // Software Application Intern
                title: 'Software Application Intern',
                icon: `${srcURL}img/home/icons/exprience/database.png`,
                content: 'Contributed to process optimization and reinforcement learning applications. Developed intelligent image recognition for wafer testing and auto online data analysis.',
                detail: {
                    period: { start: 'Jan. 2023', end: 'Dec. 2023' },
                    organization: { name: 'NXP Semiconductors', url: 'https://www.nxp.com/' },
                    location: { city: 'Kaohsiung, TW.', map: 'https://maps.app.goo.gl/wq3Zo1vTfQdAb62i9' }
                },
              },
              { // APCS Test Prep Instructor
                title: 'APCS Test Prep Instructor',
                icon: `${srcURL}img/home/icons/exprience/consulting.png`, //consulting.png
                content: 'Instructed students in C, C++, and Python for AP Computer Science, focusing on core CS concepts, data structures, and algorithms to improve problem-solving skills and exam readiness.',
                detail: {
                    period: { start: 'July. 2024', end: 'Aug. 2025' },
                    organization: { name: 'Jason Tutoring Institute', url: 'https://www.facebook.com/jsonfirst' },
                    location: { city: 'Kaohsiung, TW.', map: 'https://maps.app.goo.gl/tpfgysAySEW2EUDXA' }
                },
              },
              { // High School Math Tutor
                title: 'High School Math Tutor',
                icon: `${srcURL}img/home/icons/exprience/case-study.png`,
                content: 'Provided dadicated math tutoring, emphasizing critical thinking and problem-solving for high school students, fostering a deeper understanding of key mathematical concepts.',
                detail: {
                    period: { start: 'Sep. 2020', end: 'Dec. 2021' },
                    organization: { name: 'Jason Seniors', url: 'https://www.jason520.com.tw/' },
                    location: { city: 'Kaohsiung, TW.', map: 'https://maps.app.goo.gl/Mk8gdQUgP3Jigh32A' }
                },
              },
            ],
        };
    },
    methods: {
        openFile(src) { window.open(src, '_blank'); }
    },
    template: `
    <section :class="className + '-container'">
      <div :class="className + '-content'">
        <div :class="className + '-header'">
          <p>See My Career Journey</p>
          <h2>Relevant&nbsp;&nbsp;Experience</h2>
        </div>

        <div :class="className + '-button-wrapper'">
          <button :class="className + '-download-button'" @click="openFile(downloadFileSrc)">
            <img :src="downloadIconSrc" alt="Download Icon"/>
            <motion-div animation="typing">
                <div style="margin-right: 8px;">Download Full Resume</div>
            </motion-div>
            <span></span>
          </button>
        </div>

        <div :class="className + '-cards-wrapper'">
          <glow-card 
            v-for="(card, index) in experiences" 
            :key="index" 
            :title="card.title" 
            :icon="card.icon" 
            :alt="card.title" 
            :content="card.content"
            :detail="card.detail"
            :animation-identifier="index % 4 + 1"
          />
        </div>
      </div>
    </section>
    `,
});

app.component('project-section', {
    props: {
        iconTheme: { type: String, default: 'Dark' },
    },
    data() {
        return {
            className: 'project-section',
            linkIconSrc: `${srcURL}img/home/icons/arrow-up.png`,
            arrowLeftIconSrc: `${srcURL}img/home/icons/left-arrow.png`,
            arrowRightIconSrc: `${srcURL}img/home/icons/right-arrow.png`,
            contentCardBg: `${srcURL}img/home/purple-spotlight-bg.png`,
            selectedProjectIndex: 0,
            projects: [
                { // Interactive Developer Portfolio Website
                    title: 'Interactive Developer Portfolio Website',
                    desc: 'A responsive, interactive website built with Vue.js, showcasing through captivating 3D visualizations and smooth SPA navigation. It leverages component motion animations to create a seamless, immersive experience, allowing each section to fluidly transition in and out.',
                    subdesc: 'Powered by Three.js for responsive 3D models and animations, Vue Router for intuitive single-page navigation, and jQuery for additional interactivity and UI effects.',
                    imageSrc: `${srcURL}img/home/project/snapshot/interactive-developer-portfolio-website.png`,
                    logoSrc: `${srcURL}img/home/project/title/interactive-developer-portfolio-website.png`,
                    tags: [
                        { name: 'Vue.JS', path: `${srcURL}img/home/project/tech/VueJS-${this.iconTheme}.svg` },
                        { name: 'THREE', path: `${srcURL}img/home/project/tech/ThreeJS-${this.iconTheme}.svg` },
                        { name: 'EmailJS', path: `${srcURL}img/home/project/tech/EmailJS.svg` },
                    ],
                    href: 'https://github.com/William-HuangWY/CodeYing-WebDev'
                },
                { // Roguelike Deck Building Game Dev
                    title: 'Roguelike Deck Building Game Dev',
                    desc: 'A roguelike deck-building card game titled "Slay the Empire," inspired by "Slay the Spire." Developed with simple pixel art created in Aseprite, the game introduces unique gameplay mechanics and immersive strategies.',
                    subdesc: 'Features animated sprites, an event-driven system, and both basic and advanced Pygame concepts. Planned for a future release on the Steam platform to showcase an engaging, retro-inspired experience.',
                    imageSrc: `${srcURL}img/home/project/snapshot/roguelike-deck-building-game-dev.png`,
                    logoSrc: `${srcURL}img/home/project/title/roguelike-deck-building-game-dev.png`,
                    tags: [
                        { name: 'Pygame', path: `${srcURL}img/home/project/tech/Pygame-Optimizes.svg` },
                        { name: 'Aseprite', path: `${srcURL}img/home/project/tech/Aseprite.svg` },
                    ],
                    href: 'https://github.com/William-HuangWY/SlayTheEmpire'
                },
                { // Ecology 3D Simulation
                    title: 'Ecology 3D Simulation',
                    desc: 'A Unity-based sandbox simulation that mimics interactions between workers and hidden killers aboard a spaceship, reminiscent of "Among Us." Players engage in a battle for survival and victory.',
                    subdesc: 'This project employs artificial intelligence to create a dynamic environment where each character interacts with others and the surroundings, using intelligence and strategy to outwit opponents. Developed in C# with significant components in ShaderLab and HLSL, this simulation showcases a unique experience.',
                    imageSrc: `${srcURL}img/home/project/snapshot/ecology-3d-simulation.png`,
                    logoSrc: `${srcURL}img/home/project/title/ecology-3d-simulation.png`,
                    tags: [
                        { name: 'Unity', path: `${srcURL}img/home/project/tech/Unity-${this.iconTheme}.svg` },
                        { name: 'C#', path: `${srcURL}img/home/project/tech/CS.svg` },
                    ],
                    href: 'https://github.com/UnicSix/ecology_3d'
                },
                { // Web Game - Sliding Puzzle
                    title: 'Web Game - Sliding Puzzle',
                    desc: 'An simple web-based sliding puzzle game built with Vue.js and CSS, providing a fun and interactive way to challenge your problem-solving skills.',
                    subdesc: 'Players can enjoy a responsive design and solid control. This project showcases the capabilities of Vue.js for building interactive SPA routing and CSS grid for styling, making it an enjoyable experience for puzzle enthusiasts. The game can be directly played at the below link!',
                    imageSrc: `${srcURL}img/home/project/snapshot/web-game-sliding-puzzle.png`,
                    logoSrc: `${srcURL}img/home/project/title/web-game-sliding-puzzle.png`,
                    tags: [
                        { name: 'Vue.JS', path: `${srcURL}img/home/project/tech/VueJS-${this.iconTheme}.svg` },
                        { name: 'CSS', path: `${srcURL}img/home/project/tech/CSS-${this.iconTheme}.svg` },
                    ],
                    href: 'https://weiyinghuang.com/game/sliding-puzzle'
                },
                { // Problem Solving Journey
                    title: 'Problem Solving Journey 2026',
                    desc: 'An ongoing exploration into complex algorithms and data structures, progressively solving new challenges.',
                    subdesc: 'Shares selected well-perform solutions and insights from various problem-solving experiences, embracing growth in competitive programming.',
                    imageSrc: `${srcURL}img/home/project/snapshot/problem-solving-2026.png`,
                    logoSrc: `${srcURL}img/home/project/title/problem-solving.png`,
                    tags: [
                        { name: 'LeetCode', path: `${srcURL}img/home/project/tech/Leetcode.svg` },
                    ],
                    href: 'https://leetcode.com/u/user9645eb/'
                },
            ],
        }
    },
    methods: {
        handleNavigation(direction) {
            if (direction === 'previous')
                this.selectedProjectIndex = this.selectedProjectIndex === 0 ? this.projects.length - 1 : this.selectedProjectIndex - 1;
            else
                this.selectedProjectIndex = this.selectedProjectIndex === this.projects.length - 1 ? 0 : this.selectedProjectIndex + 1;
        },
    },
    computed: {
        currentProject() {
          return this.projects[this.selectedProjectIndex];
        },
    },
    template: `
    <section :class="className + '-container'">
      <div :class="className + '-content'">
        <div :class="className + '-header'">
          <h2>Side&nbsp;&nbsp;Project</h2>
          <p>Experiments & ideas that I'm working on</p>
        </div>
        
        <div :class="className + '-grid-wrapper'">
          <div :class="className + '-content-card'" :style="{ backgroundImage: contentCardBg ? 'url(' + contentCardBg + ')' : '' }">
            <div :class="className + '-content-card-logo'">
              <img :src="currentProject.logoSrc" alt="project-logo" />
            </div>
            <div :class="className + '-content-card-text'">
              <p :class="className + '-content-card-text-title'">{{ currentProject.title }}</p>
              <p :class="className + '-content-card-text-desc'">{{ currentProject.desc }}</p>
              <p :class="className + '-content-card-text-subdesc'">{{ currentProject.subdesc }}</p>
            </div>

            <div :class="className + '-content-card-footer'">
              <div :class="className + '-content-card-footer-tag-list'">
                <div v-for="(tag, index) in currentProject.tags" :key="index">
                  <img :src="tag.path" :title="tag.name" :alt="tag.name" />
                </div>
              </div>
              <a :class="className + '-content-card-footer-project-link'" :href="currentProject.href" target="_blank">
                <p>Check Out Project<img :src="linkIconSrc" alt="arrow"/></p>
              </a>
            </div>

            <div :class="className + '-content-card-navigation'">
              <button @click="handleNavigation('previous')">
                <img :src="arrowLeftIconSrc" alt="left arrow"/>
              </button>
              <button @click="handleNavigation('next')">
                <img :src="arrowRightIconSrc" alt="right arrow"/>
              </button>
            </div>
          </div>

          <div :class="className + '-exhibit-card'">
            <div :class="className + '-exhibit-card-img-wrapper'">
              <img :src="currentProject.imageSrc" alt="project-image"/>
            </div>
          </div>
        </div>
      </div>
    </section>
    `,
});


const homePage = {
    template: `
      <hero-section id="hero"></hero-section>
      <intro-section id="intro"></intro-section>
      <skill-section id="skills"></skill-section>
      <experience-section id="experience"></experience-section>
      <project-section id="project"></project-section>
    `,
};

const portfolioPage = {
    data() {
      return {
        className: 'portfolio-page',
        projects: [
        { // Reel Friends
          id: 'reel-friends',
          number: '01',
          category: 'UNITY · GAME DEVELOPMENT',
          title: 'Reel Friends',
          description: 'Reel Friends is an indie low-poly cooperative fishing game that turns fishing into a shared adventure. The game focuses on relaxing exploration, fishing gameplay, and multiplayer interactions, creating an enjoyable experience for players to explore and fish together. As a co-founder and creative director of Isolated Star Studio, I contribute to the game\'s creative direction, gameplay design, and development. My responsibilities include planning gameplay mechanics, developing game systems using Unity and C#, and creating 3D assets with Blender.',
          tags: ['Unity', 'C#', 'Game Design', 'Blender', 'Multiplayer'],
          image: `${srcURL}img/portfolio/banner/reel-friends.png`,
          imageAlt: 'Reel Friends game showcase',
          links: [
            {
              label: 'Isolated Star Studio',
              url: 'https://github.com/isolated-star-studio'
            }
          ],
          status: 'IN DEVELOPMENT'
        },
        { // CVAE Face Aging
          id: 'genai-face-aging',
          number: '02',
          category: 'DEEP LEARNING · GENERATIVE AI',
          title: 'GenAI Face Aging',
          description: 'An AI-powered facial aging project exploring how to generate age-progressed images while preserving a person\'s identity. Using a Conditional Variational Autoencoder (CVAE), we developed a model that takes a face image and a target age as input to generate an aged version of the face. I led the team organization, designed the CVAE architecture, and handled most of the model implementation and training. We also incorporated pretrained models for identity preservation and age estimation to evaluate the generated results.',
          tags: ['Python', 'PyTorch', 'Deep Learning', 'CVAE'],
          image: `${srcURL}img/portfolio/banner/cvae-aging.png`,
          imageAlt: 'GenAI face aging generation showcase',
          links: [
            {
              label: 'GitHub Page',
              url: 'https://github.com/William-HuangWY/Age-Conditioned-Face-Generation'
            }
          ],
          status: 'ACADEMIC PROJECT'
        },
        { // Intelligent Wafer Map Recognition
          id: 'wafer-map-recognition',
          number: '03',
          category: 'MACHINE LEARNING · COMPUTER VISION · SEMICONDUCTOR',
          title: 'Intelligent Wafer Map Recognition',
          description: 'Developed a neural network-based computer vision system for detecting abnormalities in semiconductor wafer images during my internship at NXP. The project focused on automating wafer inspection through AI-based image recognition, achieving approximately 90% accuracy in defect detection.',
          tags: ['Python', 'Computer Vision', 'Machine Learning', 'Image Recognition'],
          image: `${srcURL}img/portfolio/banner/intelligent-wafer-map-recognition.png`,
          imageAlt: 'Intelligent wafer map recognition system showcase',
          links: [],
          status: 'INTERNSHIP PROJECT'
        },
        { // Asset Statistics App
          id: 'asset-statistics-app',
          number: '04',
          category: 'FULL-STACK DEVELOPMENT · WEB APPLICATION',
          title: 'Asset Statistics App',
          description: 'A personal finance application designed to help users track and manage their assets in one place. The app aims to support different asset categories, including savings, stocks, investments, vehicles, and real estate. It also includes plans for transaction tracking and data visualization to help users understand their asset distribution and monitor their personal wealth.',
          tags: ['Vue.JS', 'Frontend', 'Backend', 'Web Development'],
          image: `${srcURL}img/portfolio/banner/asset-statistics-app.png`,
          imageAlt: 'Asset Statistics App interface',
          links: [
            {
              label: 'GitHub Page',
              url: 'https://github.com/William-HuangWY/Asset-Statistics-App'
            }
          ],
          status: 'PERSONAL PROJECT'
        }
      ],
      };
    },
    methods: {
      scrollToProject(id) {
        const element = document.getElementById(id);
        if (element)  element.scrollIntoView({behavior: 'smooth', block: 'start'});
      },
      scrollToTop() {
        window.scrollTo({top: 0, behavior: 'smooth'});
      }
    },
    template: `
    <div :class="className + '-container'">
      <div :class="className + '-header'">
        <div :class="className + '-header-content'">
          <span :class="className + '-eyebrow'">2024 — 2026 &nbsp; / &nbsp; SELECTED WORKS</span>
          <h1>Selected Projects<span></span></h1>
          <p>A curated collection of my selected projects across<br>game development, artificial intelligence, and software development.</p>
        </div>
      </div>
      <div :class="className + '-nav'">
        <div :class="className + '-nav-content'">
            <span :class="className + '-nav-label'">EXPLORE <i class="fa-solid fa-angle-right"></i></span>
            <button v-for="project in projects" :key="project.id" type="button" :class="className + '-nav-link'" @click="scrollToProject(project.id)">
              <span class="nav-number">{{ project.number }}</span>
              <span class="nav-title">{{ project.title }}</span>
              <i class="fa-solid fa-square-caret-down nav-icon"></i>
            </button>
        </div>
      </div>
      <div :class="className + '-featured'">
        <div :class="className + '-section-heading'">
          <h2>Featured Projects<span></span></h2>
          <span> 04 &nbsp PROJECTS </span>
        </div>
        <div :class="className + '-featured-content'">
            <div v-for="(project, index) in projects" :key="project.id" :id="project.id" :class="[className + '-project', { 'is-reversed': index % 2 !== 0 }]">
              <div :class="className + '-project-visual'">
                  <img v-if="project.image" :src="project.image" :alt="project.imageAlt" loading="lazy">
                  <div v-else :class="className + '-project-placeholder'">
                    <span>{{ project.number }}</span>
                    <p>{{ project.category }}</p>
                  </div>
                  <span :class="className + '-project-status'">{{ project.status }}</span>
              </div>
              <div :class="className + '-project-info'">
                <span :class="className + '-project-number'">{{ project.number }} / PROJECT</span>
                <span :class="className + '-project-category'">{{ project.category }}</span>
                <h3>{{ project.title }}</h3>
                <p :class="className + '-project-description'">{{ project.description }}</p>
                <div :class="className + '-project-tags'">
                  <span v-for="tag in project.tags" :key="tag">{{ tag }}</span>
                </div>
                <div v-if="project.links.length" :class="className + '-project-links'">
                  <a v-for="link in project.links" :key="link.label" :href="link.url" target="_blank" rel="noopener noreferrer">
                    <span>
                      {{ link.label }}
                      <i class="fa-solid fa-square-up-right" aria-hidden="true"></i>
                    </span>
                  </a>
                </div>
              </div>
          </div>
        </div>
      </div>
      <div :class="className + '-end'">
        <div :class="className + '-end-line'"></div>
        <div :class="className + '-end-label'">
          <span>END OF SELECTED WORKS</span>
          <button type="button" :class="className + '-back-top'" @click="scrollToTop">
            <span>Back to top</span>
            <i class="fa-solid fa-arrow-up"></i>
          </button>
          <span>2024 — 2026</span>
        </div>
      </div>
    </div>
    `,
};


const blogPage = {
    data() {
        return {
            className: 'blog-page',
        };
    },
    methods: {
        notifyMe() {
            if (this.email) {
                const name = "Blog Page Notify Click";
                const message = `(${this.email} need to be notified when the blog is ready)`;
                sendByEmailJS(name, this.email, message);
                alert(`You will be notified at ${this.email} when the blog is ready!`);
            } else {
                alert('Please enter a valid email address.');
            }
        },
    },
    template: `
    <div :class="className + '-container'">
      <div :class="className + '-content'">
        <h2 :class="className + '-title'">Coming Soon</h2>
        <p :class="className + '-subtitle'">Articles, projects, and tutorials are coming to CodeYing! Stay connected!</p>
        <div :class="className + '-notify-wrapper'">
          <input 
            v-model="email" 
            type="email" 
            id="email" 
            name="email" 
            :class="className + '-input'" 
            placeholder="Enter your email" 
            autocomplete="email"
          />
          <button :class="className + '-notify-btn'" @click="notifyMe">Notify Me</button>
        </div>
        <p :class="className + '-notify-note'">- Notify me when blog is ready -</p>
      </div>
    </div>
    `,
};

const contactPage = {
    data() {
        return {
            className: 'contact-page',
            avatarSrc: `${srcURL}img/global/avatar/CodeYing-Avatar.svg`,
            subject: '',
            fullName: '',
            email: '',
            message: ''
        };
    },
    methods: {
        sendMessage() {
            if (this.subject && this.fullName && this.email && this.message) {
                const name = this.fullName;
                const from = this.email;
                const msg = `
                    Subject: ${this.subject}
                    Message: ${this.message}
                `;
                sendByEmailJS(name, from, msg);
                alert(`Message send from ${this.email}!`);
            } else {
                alert('Please fill in all fields.');
            }
        }
    },
    template: `
    <div :class="className + '-container'">
      <div :class="className + '-content'">
        <div class="contact-page-header">
          <img :src="avatarSrc" alt="Avatar" class="contact-page-avatar" />
          <h2>Let's Contact!</h2>
        </div>
        <input 
          v-model="subject" 
          type="text" 
          :class="className + '-input'" 
          placeholder="Subject"
          id="subject"
          name="subject"
          autocomplete="subject"
        />
        <div style="display: flex; justify-content: space-between;">
          <input 
            v-model="fullName" 
            type="text" 
            :class="className + '-input'" 
            placeholder="Full Name"
            id="fullName"
            name="fullName"
            style="flex: 1; margin-right: 10px;"
          />
          <input 
            v-model="email" 
            type="email" 
            :class="className + '-input'" 
            placeholder="Email Address"
            id="email"
            name="email"
            autocomplete="email"
            style="flex: 1; margin-left: 10px;"
          />
        </div>
        <textarea 
          v-model="message" 
          :class="className + '-textarea'" 
          placeholder="Your Message"
          id="message"
          name="message"
        ></textarea>
        <button 
          :class="className + '-send-btn'" 
          @click="sendMessage"
        >
          Send Message
        </button>
      </div>
    </div>
    `,
};


const routes = [
    { path: '/', component: homePage },
    { path: '/portfolio', component: portfolioPage },
    { path: '/blog', component: blogPage },
    { path: '/contact', component: contactPage }
];
const router = createRouter({
    history: createWebHashHistory(),
    routes: routes,
});

app.use(router);
app.mount('#app');
