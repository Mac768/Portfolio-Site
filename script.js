document.addEventListener('DOMContentLoaded', () => {
    // --- Project Catalog (Single source of truth for rich Case Study Modal) ---
    const PROJECTS = {
        'karate-knockout': {
            title: 'Karate Tournament Knockout — 3D Combat Animation',
            tags: ['3D Character Action', 'Martial Arts', 'Dialogue', '0:15 @ 24fps'],
            description:
                'A 15-second stylized 3D martial arts arena showdown. The black-belt hero steps onto the mat, evades incoming strikes, delivers a high roundhouse kick knockout, and celebrates under falling confetti.',
            highlights: [
                '720×1280 vertical 9:16 cinema animation @ 24fps with synchronized voice acting & crowd ambience',
                'Smooth combat choreography from guard stance and dodge to knockout kick and victory reaction',
                'Playable directly inside the Case Study Modal, Interactive Studio Console, and Reels Theater'
            ],
            mediaType: 'video-mp4',
            mediaSrc: 'character-animations/karate_tournament_knockout.mp4',
            poster: 'character-animations/karate_poster.jpg',
            links: [
                { label: 'Open in Reels Theater', href: 'character-animations/?clip=karate', primary: true },
                { label: 'View All 3 Vertical Reels', href: 'character-animations/', primary: false }
            ]
        },
        'diner-facial': {
            title: 'Diner Reaction — Facial Performance & Dialogue Study',
            tags: ['Facial Animation', 'Lip-Sync', '2-Character Dialogue', '0:12 @ 24fps'],
            description:
                'A 12-second two-character candlelit booth conversation focused on believable facial expressions—transitioning from wide-eyed disbelief and natural laughter to an expressive response shot.',
            highlights: [
                '720×1280 vertical 9:16 character performance clip @ 24fps with full spoken dialogue',
                'Subtle eye darts, eyebrow raises, mouth shapes, and smooth pan across booth partners',
                'Paired with the full Character & Facial Animation Reels showcase'
            ],
            mediaType: 'video-mp4',
            mediaSrc: 'character-animations/diner_facial_performance.mp4',
            poster: 'character-animations/diner_poster.jpg',
            links: [
                { label: 'Open in Reels Theater', href: 'character-animations/?clip=diner', primary: true },
                { label: 'View All 3 Vertical Reels', href: 'character-animations/', primary: false }
            ]
        },
        'suspense-facial': {
            title: 'Suspenseful Hallway — Facial Expression Study',
            tags: ['Facial Expression', 'Suspense Acting', 'Mood Lighting', '0:08 @ 24fps'],
            description:
                'An 8-second moody horror-thriller facial animation study capturing startled head turns, wide-eyed alarm, and whispered dialogue toward a shadowy doorway.',
            highlights: [
                '720×1280 vertical 9:16 facial acting study @ 24fps with whispered audio',
                'Focuses on micro-timing in brow tension, startled blinks, and over-the-shoulder awareness',
                'Available both in the homepage Studio Console and the Character Reels page'
            ],
            mediaType: 'video-mp4',
            mediaSrc: 'character-animations/suspense_facial_expression.mp4',
            poster: 'character-animations/suspense_poster.jpg',
            links: [
                { label: 'Open in Reels Theater', href: 'character-animations/?clip=suspense', primary: true },
                { label: 'View All 3 Vertical Reels', href: 'character-animations/', primary: false }
            ]
        },
        'stolen-shadow': {
            title: 'The Stolen Shadow — Animated Short Film',
            tags: ['Short Film', 'Google Flow', 'Voice & Score', '2:03 @ 24fps'],
            description:
                'Adapted from Malachi Ceballos’s 9-page original script, The Stolen Shadow follows Phantom across a moonlit cobblestone town after his shadow vanishes—leading to a clock tower filled with bottled shadows and a showdown with the Shadow Thief.',
            highlights: [
                'Full 2m 03s (1280×720 @ 24fps) voiced 3D animated short film with custom dialogue, SFX, and orchestral score',
                '8 interactive scene chapters from The Missing Shadow to the Sunrise Waving Shadow twist',
                'Paired in the theater page with the 1080p silent anime motion-comic edition',
                'Backed by the 2720×1530 visual development mood board and handwritten notebook script pages Scene_01 through Scene_09'
            ],
            mediaType: 'video-mp4',
            mediaSrc: 'the-stolen-shadow/the_stolen_shadow_master.mp4',
            poster: 'the-stolen-shadow/poster_master.jpg',
            links: [
                { label: 'Open Short Film Theater', href: 'the-stolen-shadow/', primary: true },
                { label: 'View Mood Board', href: 'the-stolen-shadow/#mood-board', primary: false },
                { label: 'Read 9-Page Script', href: 'the-stolen-shadow/#script', primary: false },
                { label: 'Watch Silent 1080p Cut', href: 'the-stolen-shadow/?cut=silent', primary: false }
            ]
        },
        'stolen-shadow-silent': {
            title: 'The Stolen Shadow — Silent Motion-Comic (1080p)',
            tags: ['2D Anime', 'Motion-Comic', '1920×1080 @ 30fps', 'Silent'],
            description:
                'A 70-second silent anime motion-comic edition of The Stolen Shadow rendered at 1920×1080 @ 30fps. Features layered foreground/background parallax, cape and hair motion, white-flash impacts, and integrated comic-book SFX lettering.',
            highlights: [
                '1920×1080 Full HD @ 30fps (70.00s, silent visual cut)',
                '9 storyboard-driven anime shots with kinetic camera pushes, shakes, and WHOOSH! / CRASH! action panels',
                'Faststart-optimized H.264 playback with instant shot-by-shot jumping in the cinema player',
                'Compare side-by-side with the voiced 2:03 3D short film in the same theater'
            ],
            mediaType: 'video-mp4',
            mediaSrc: 'the-stolen-shadow/the_stolen_shadow_silent.mp4',
            poster: 'the-stolen-shadow/poster_silent.jpg',
            links: [
                { label: 'Watch Silent 1080p Cut', href: 'the-stolen-shadow/?cut=silent', primary: true },
                { label: 'View Mood Board', href: 'the-stolen-shadow/#mood-board', primary: false },
                { label: 'Watch Voiced Short Film', href: 'the-stolen-shadow/', primary: false }
            ]
        },
        'boxing-rivalry': {
            title: 'Boxing Rivalry — 3-Act 3D Animated Short',
            tags: ['Gemini Omni 1.2 Flash', 'Kling 3D', '30s @ 24fps', 'Storyboard'],
            description:
                'A 30-second, 3-act voiced 3D animated short born from Malachi’s 8-panel boxing gym storyboard. Features character trash talk, a 180° rope-side camera orbit, counter-cross punch impact, knockdown, and cheering gym crowd.',
            highlights: [
                '3 continuous 10-second acts chained via Gemini Omni 1.2 Flash with synchronized dialogue and foley',
                'Guided by 3 stylized 3D Kling Image 4.0 reference keyframes from the original 8-panel storyboard',
                'Includes Act 1–3 interactive chapter navigation and storyboard-to-keyframe breakdown gallery',
                'H.264 + 44.1 kHz stereo AAC sound mix with bell, crowd, and glove impact cues'
            ],
            mediaType: 'video-mp4',
            mediaSrc: 'boxing-rivalry/boxing_rivalry_30s_360p_draft.mp4',
            poster: 'boxing-rivalry/keyframe_02.jpg',
            links: [
                { label: 'Open Boxing Rivalry Theater', href: 'boxing-rivalry/', primary: true },
                { label: 'View Original Storyboard', href: 'boxing-rivalry/storyboard_original.jpg', primary: false }
            ]
        },
        'stolen-midnight': {
            title: 'Phantom: The Stolen Midnight — Interactive 3D Stage & UE 5.9 Film',
            tags: ['Three.js', 'Unreal Engine 5.9', 'Animated GLB', 'Voice & Score'],
            description:
                'A 6-stage interactive circular 3D soundstage and matching 92-second Unreal Engine 5.9 animated short film. Viewers orbit a rotating gothic ring in WebGL, switch all six stage screens live between Ink linework, Full Color paintings, and Motion clips, inspect the animated 3D cast up close, or jump straight into the 24fps UE 5.9 film with captions and custom music.',
            highlights: [
                '6-stage circular Three.js soundstage with 360-degree Orbit Inspect, 3D Cast Close-Ups, and built-in Voiceover Studio',
                'Live Ink / Full Color / Motion 3-way switcher plus preserved V1 Classic Storyboard Cut',
                '92-second Unreal Engine 5.9 animated short film (1280×720 @ 24fps, 2,208 frames, -15.58 LUFS stereo score & voice acting)',
                'All 5 animated hero and villain characters exported as web-ready GLB models (1.0–3.3 MB each)'
            ],
            mediaType: 'image',
            mediaSrc: 'assets/images/ue5-phantom-six-scenes.webp',
            links: [
                { label: 'Launch 3D Circular Stage', href: 'phantom-the-stolen-midnight/', primary: true },
                { label: 'Watch UE 5.9 Short Film', href: 'phantom-the-stolen-midnight/ue5/', primary: false },
                { label: 'View Pencil Storyboards', href: 'phantom-the-stolen-midnight/ue5/#storyboards', primary: false }
            ]
        },
        'phantom-villains': {
            title: 'Phantom Villains — Concept Art to Rigged UE 5.9 Cast',
            tags: ['Character Design', 'Blender 5.2', 'Unreal Engine 5.9', 'PBR'],
            description:
                'Turning an original 2×2 villain concept sheet (The Hollow King, Mirror Witch, Thorn Jack, and The Bellkeeper) into four fully rigged 53-bone Unreal Engine 5.9 characters and lightweight animated WebGL models — built with clean PBR materials, zero fused geometry, and verified in live Unreal Engine gameplay.',
            highlights: [
                'Full character pipeline from original 2D concept art → front/back turnarounds → Blender 5.2 PBR assembly',
                'Shared 53-bone Unreal Engine 5.9 Mannequin skeleton with 5-finger articulated hands and zero unweighted vertices',
                'Live Unreal Engine 5.9 Play-In-Editor movement, retargeting, and lighting verification',
                'Exported animated GLB rigs ready to orbit directly in the browser hero viewport'
            ],
            mediaType: 'glb',
            mediaSrc: 'assets/images/shadow_king.glb',
            poster: 'assets/images/villains-3d-roster.webp',
            links: [
                { label: 'View 3D Cast Sheet', href: 'assets/images/villains-3d-roster.webp', primary: true },
                { label: 'Original 2D Concept Art', href: 'assets/images/phantom-villains-concept.webp', primary: false }
            ]
        },
        phantom: {
            title: 'PHANTOM — 2D-to-3D Animation Studio',
            tags: ['Blender 5.2', 'Cycles', 'GSAP / Canvas', 'GLB Rig'],
            description:
                'An end-to-end stylized animation pipeline connecting a frame-locked 2D HTML5 Canvas + GSAP short film with a path-traced 3D Blender Cycles master. Features a custom Z-sweep ghost transformation shader, 3 rigged armatures, and 9 animated timeline cameras.',
            highlights: [
                '1920×1080 @ 24fps Cycles master paired with a -14.0 LUFS stereo soundtrack',
                'Custom NG_Phantom_Phase_Control shader driving the Z-sweep ghost transformation',
                '4 rounds of visual critic QA contact sheets catching bloom, normal, and prop issues',
                'Exported interactive rigged GLB viewable directly in the hero 3D viewport'
            ],
            mediaType: 'glb',
            mediaSrc: 'assets/images/phantom_animated.glb',
            poster: 'assets/images/phantom-poster.jpg',
            links: [
                { label: 'View Poster', href: 'assets/images/phantom-poster.jpg', primary: true },
                { label: 'Phase Loop', href: 'assets/images/phantom-phase-sweep.webp', primary: false }
            ]
        },
        'uncanny-valley': {
            title: 'Uncanny Valley',
            tags: ['Photoshop', '2D Compositing', 'Visual Research'],
            description:
                'An exploration of how the uncanny valley emerges inside the visual language of Pokémon cards — blending nostalgia, character design, and stylized illustration. Through digital reconstruction, the study breaks down how line weight, shading, color gradients, and framing shift a familiar image into subtle unease.',
            highlights: [
                'Close visual deconstruction of stylized creature proportions and expressions',
                'Multi-layer Photoshop compositing, typography, and card layout reconstruction',
                'Documented process study analyzing emotional response and visual tension'
            ],
            mediaType: 'image',
            mediaSrc: 'assets/images/p1finalg.png',
            links: [
                { label: 'Open Project PDF', href: 'assets/Project 1_ Uncanny Valley.pdf', primary: true },
                { label: 'Adobe Cloud', href: 'https://acrobat.adobe.com/id/urn:aaid:sc:VA6C2:3ee11ad7-57cb-4368-8385-19df9f7a56a3', primary: false }
            ]
        },
        'quasi-object': {
            title: 'Quasi-Object',
            tags: ['Blender', '3D Modeling', 'UV Collage', 'WebGL'],
            description:
                'An investigation of a quasi-object — a form that never settles into a single stable identity, becoming real only through perception, camera angle, and interaction. Built in Blender with layered collage textures so meaning shifts continuously as you orbit.',
            highlights: [
                'Interactive WebGL / GLB model with live camera orbit, zoom, and AR support',
                'Expressive UV-mapped texture collage fusing organic and digital motifs',
                'Full design documentation capturing ideation, wireframes, and render studies'
            ],
            mediaType: 'glb',
            mediaSrc: 'assets/images/toydoll4.glb',
            poster: 'assets/images/p2finalg.png',
            links: [
                { label: 'Open Project PDF', href: 'assets/ceballos_malachi project 2_ Quasi-Object.pdf', primary: true },
                { label: 'Adobe Cloud', href: 'https://acrobat.adobe.com/id/urn:aaid:sc:VA6C2:2b427066-2a0e-478a-9555-58ef088197b3', primary: false }
            ]
        },
        'time-based': {
            title: 'Time-Based Media & Interactivity',
            tags: ['Premiere Pro', '4D Motion', 'Interactive Pacing'],
            description:
                'A responsive, character-driven micro-experience exploring how animation behaves when time and viewer interaction intersect. Motion, pacing, and visual states evolve to create a concise but expressive digital environment.',
            highlights: [
                'Edited and sequenced in Adobe Premiere Pro with deliberate rhythmic pacing',
                'Blends traditional motion principles with interactive digital presentation',
                'Published video reel accompanied by full Acrobat process documentation'
            ],
            mediaType: 'video',
            mediaSrc: 'https://www.youtube.com/embed/GpIxG9xPvXA?si=oxWvYW040oyXgrFV',
            links: [
                { label: 'Adobe Cloud Docs', href: 'https://acrobat.adobe.com/id/urn:aaid:sc:VA6C2:abfb7c18-2155-4985-bc55-4617f5ca5579', primary: true },
                { label: 'Watch on YouTube', href: 'https://www.youtube.com/watch?v=GpIxG9xPvXA', primary: false }
            ]
        }
    };

    // --- 1. Footer Year ---
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // --- 2. Theme Toggle (Cyber-Studio Dark default) ---
    const themeToggle = document.getElementById('theme-toggle');
    const savedTheme = localStorage.getItem('mc-theme');
    let currentTheme = savedTheme || 'dark';
    document.documentElement.setAttribute('data-theme', currentTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', currentTheme);
            localStorage.setItem('mc-theme', currentTheme);
        });
    }

    // --- 3. Mobile Nav ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            const open = mobileToggle.getAttribute('aria-expanded') === 'true';
            mobileToggle.setAttribute('aria-expanded', String(!open));
            navMenu.classList.toggle('active');
        });

        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                mobileToggle.setAttribute('aria-expanded', 'false');
                navMenu.classList.remove('active');
            });
        });
    }

    // --- 4. Hero Typing Loop ---
    const typingEl = document.getElementById('typing-text');
    const phrases = ['move like cinema.', 'feel like art.', 'bend perception.', 'live in 3D.'];
    let phraseIdx = 0;
    let charIdx = phrases[0].length;
    let deleting = true;

    function tickTyping() {
        if (!typingEl) return;
        const phrase = phrases[phraseIdx];
        if (deleting) {
            charIdx--;
            typingEl.textContent = phrase.slice(0, charIdx);
            if (charIdx === 0) {
                deleting = false;
                phraseIdx = (phraseIdx + 1) % phrases.length;
                setTimeout(tickTyping, 350);
                return;
            }
            setTimeout(tickTyping, 42);
        } else {
            charIdx++;
            typingEl.textContent = phrase.slice(0, charIdx);
            if (charIdx === phrase.length) {
                deleting = true;
                setTimeout(tickTyping, 2100);
                return;
            }
            setTimeout(tickTyping, 95);
        }
    }
    setTimeout(tickTyping, 2200);

    // --- 5. Hero 3D Model Switcher ---
    const heroViewer = document.getElementById('hero-model-viewer');
    const heroFileLabel = document.getElementById('hero-model-file');
    const modelSwitches = document.querySelectorAll('.model-switch');

    modelSwitches.forEach((btn) => {
        btn.addEventListener('click', () => {
            modelSwitches.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            if (heroViewer) {
                heroViewer.setAttribute('src', btn.dataset.src);
                heroViewer.setAttribute('poster', btn.dataset.poster);
                heroViewer.setAttribute('alt', btn.dataset.caption);
            }
            if (heroFileLabel) {
                heroFileLabel.textContent = btn.dataset.file;
            }
        });
    });

    // --- 6. Category Filtering ---
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterButtons.forEach((btn) => {
        btn.addEventListener('click', () => {
            filterButtons.forEach((b) => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');

            const filter = btn.dataset.filter;
            projectCards.forEach((card) => {
                const cats = (card.dataset.category || '').split(' ');
                const match = filter === 'all' || cats.includes(filter);
                if (match) {
                    card.style.display = 'flex';
                    requestAnimationFrame(() => {
                        card.style.opacity = '1';
                        card.style.transform = '';
                    });
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.96)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 220);
                }
            });
        });
    });

    // --- 7. Scroll Reveal & Active Nav Tracking ---
    const revealEls = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver(
        (entries, obs) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0, rootMargin: '0px 0px -40px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    const sections = document.querySelectorAll('section[id]');
    const navObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');
                    navLinks.forEach((link) => {
                        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                    });
                }
            });
        },
        { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((s) => navObserver.observe(s));

    // --- 8. Rich Multi-Media Case Study Modal ---
    const modal = document.getElementById('project-modal');
    const modalClose = document.getElementById('modal-close');
    const modalMedia = document.getElementById('modal-media-container');
    const modalTags = document.getElementById('modal-tags');
    const modalTitle = document.getElementById('modal-title');
    const modalDesc = document.getElementById('modal-desc');
    const modalFeatures = document.getElementById('modal-features-list');
    const modalActions = document.getElementById('modal-actions');

    function openModal(projectId, mediaOverride) {
        const data = PROJECTS[projectId];
        if (!data || !modal) return;

        modalTitle.textContent = data.title;
        modalDesc.textContent = data.description;
        modalTags.innerHTML = data.tags.map((t) => `<span class="project-tag">${t}</span>`).join('');
        modalFeatures.innerHTML = data.highlights.map((h) => `<li>${h}</li>`).join('');
        modalActions.innerHTML = data.links
            .map((l) => {
                const isExternal = l.href.startsWith('http');
                const targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
                const arrow = isExternal ? ' ↗' : ' →';
                return `<a href="${l.href}"${targetAttr} class="btn ${l.primary ? 'btn-primary' : 'btn-secondary'}">${l.label}${arrow}</a>`;
            })
            .join('');

        modalMedia.innerHTML = '';
        if (mediaOverride) {
            modalMedia.innerHTML = `<img src="${mediaOverride}" alt="${data.title}">`;
        } else if (data.mediaType === 'glb') {
            modalMedia.innerHTML = `
                <model-viewer
                    src="${data.mediaSrc}"
                    poster="${data.poster || ''}"
                    alt="${data.title} 3D model"
                    camera-controls
                    auto-rotate
                    shadow-intensity="1.1"
                    exposure="1.05"
                    environment-image="neutral"
                    ar>
                </model-viewer>`;
        } else if (data.mediaType === 'video-mp4') {
            modalMedia.innerHTML = `
                <video
                    controls
                    playsinline
                    preload="metadata"
                    poster="${data.poster || ''}">
                    <source src="${data.mediaSrc}" type="video/mp4">
                </video>`;
        } else if (data.mediaType === 'video') {
            modalMedia.innerHTML = `
                <iframe
                    src="${data.mediaSrc}"
                    title="${data.title}"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerpolicy="strict-origin-when-cross-origin"
                    allowfullscreen>
                </iframe>`;
        } else {
            modalMedia.innerHTML = `<img src="${data.mediaSrc}" alt="${data.title}">`;
        }

        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!modal) return;
        const vid = modalMedia.querySelector('video');
        if (vid) vid.pause();
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        modalMedia.innerHTML = '';
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.project-card, .project-card-trigger').forEach((el) => {
        el.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            openModal(el.dataset.projectId, el.dataset.mediaOverride || null);
        });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // --- 9. Mood Board, Handwritten Script & Pencil Storyboard Lightbox ---
    const SKETCH_GROUPS = {
        moodboard: [
            {
                src: 'the-stolen-shadow/stolen_shadow_mood_board.jpg',
                title: 'The Stolen Shadow — Visual Development Mood Board (2720×1530)',
                caption: 'Pre-production pinboard mapping the grim full-moon palette swatches, character turnaround sketches, cobblestone chase, clockwork observatory, essence vials, golden ghost awakening, and magic duel climax.'
            }
        ],
        script: [
            { src: 'the-stolen-shadow/script/page_01.jpg', title: 'The Stolen Shadow Script — Page 1 of 9', caption: 'Scene 1: The Missing Shadow — Phantom walks down the cobblestone street, loses his shadow, and hears an evil laugh.' },
            { src: 'the-stolen-shadow/script/page_02.jpg', title: 'The Stolen Shadow Script — Page 2 of 9', caption: 'Rooftop confrontation with the Shadow Thief and the start of Scene 2: The Chase along glowing purple footprints.' },
            { src: 'the-stolen-shadow/script/page_03.jpg', title: 'The Stolen Shadow Script — Page 3 of 9', caption: 'Inside the abandoned clock tower filled with hundreds of shadows trapped inside magical glass bottles.' },
            { src: 'the-stolen-shadow/script/page_04.jpg', title: 'The Stolen Shadow Script — Page 4 of 9', caption: 'Scene 3: The Battle — The Shadow Thief launches dark magic as Phantom leaps aside.' },
            { src: 'the-stolen-shadow/script/page_05.jpg', title: 'The Stolen Shadow Script — Page 5 of 9', caption: 'WHOOSH! Phantom transforms into his glowing ghost form and flies straight through the dark magic.' },
            { src: 'the-stolen-shadow/script/page_06.jpg', title: 'The Stolen Shadow Script — Page 6 of 9', caption: 'CRASH! Phantom smashes the bottle on the floor and freed shadows soar back across town.' },
            { src: 'the-stolen-shadow/script/page_07.jpg', title: 'The Stolen Shadow Script — Page 7 of 9', caption: 'Scene 4: Phantom’s shadow reconnects and the freed shadows form a magical cage trapping the Shadow Thief.' },
            { src: 'the-stolen-shadow/script/page_08.jpg', title: 'The Stolen Shadow Script — Page 8 of 9', caption: 'Scene 5: A New Mystery — Peace returns at sunrise until Phantom notices his shadow stopped following him.' },
            { src: 'the-stolen-shadow/script/page_09.jpg', title: 'The Stolen Shadow Script — Page 9 of 9', caption: 'His shadow waves hello ("Wait... WHAT?!") and the film closes on "THE END ... OR IS IT?"' }
        ],
        storyboards: [
            { src: 'phantom-the-stolen-midnight/storyboards/storyboard_01.jpg', title: 'Pencil Storyboard — Phantom Panels 1–2', caption: 'Panel 1: The Bellkeeper rings the belfry bell above 12:00. Panel 2: Ghost-form Phantom strikes toward Thorn Jack.' },
            { src: 'phantom-the-stolen-midnight/storyboards/storyboard_02.jpg', title: 'Pencil Storyboard — Phantom Panels 3–4', caption: 'Panel 3: Mirror Witch’s twin reflections. Panel 4: Confronting the Hollow King holding the Midnight Hourglass.' },
            { src: 'phantom-the-stolen-midnight/storyboards/storyboard_03.jpg', title: 'Pencil Storyboard — Phantom Panels 5–6', caption: 'Panel 5: Grabbing the hourglass in ghost form. Panel 6: Sunrise flight over the restored clock tower.' },
            { src: 'boxing-rivalry/storyboard_original.jpg', title: 'Boxing Rivalry — 8-Panel Storyboard', caption: 'Original 8-panel gym storyboard mapping out the sparring warm-up, rivalry face-off, and closing smile.' }
        ]
    };

    const sbLb = document.getElementById('sketchbook-lightbox');
    const sbLbDialog = sbLb ? sbLb.querySelector('.lightbox-dialog') : null;
    const sbLbTitle = document.getElementById('sb-lb-title');
    const sbLbImg = document.getElementById('sb-lb-img');
    const sbLbCaption = document.getElementById('sb-lb-caption');
    const sbLbPrev = document.getElementById('sb-lb-prev');
    const sbLbNext = document.getElementById('sb-lb-next');
    const sbLbClose = document.getElementById('sb-lb-close');
    let activeSketchGroup = 'script';
    let activeSketchIdx = 0;

    function renderSketchLightbox(group, idx) {
        const list = SKETCH_GROUPS[group] || SKETCH_GROUPS.script;
        activeSketchGroup = group;
        activeSketchIdx = (idx + list.length) % list.length;
        const item = list[activeSketchIdx];
        const isSingle = list.length <= 1;
        if (sbLbDialog) sbLbDialog.classList.toggle('lightbox-dialog--wide', group === 'moodboard');
        if (sbLbPrev) sbLbPrev.hidden = isSingle;
        if (sbLbNext) sbLbNext.hidden = isSingle;
        sbLbTitle.textContent = item.title;
        sbLbImg.src = item.src;
        sbLbImg.alt = item.title;
        sbLbCaption.textContent = item.caption;
    }

    function openSketchLightbox(group, idx) {
        if (!sbLb) return;
        renderSketchLightbox(group, idx);
        sbLb.classList.add('active');
        sbLb.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeSketchLightbox() {
        if (!sbLb) return;
        sbLb.classList.remove('active');
        sbLb.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    document.querySelectorAll('.sketch-card[data-lb-group]').forEach((card) => {
        card.addEventListener('click', () => {
            openSketchLightbox(card.dataset.lbGroup, Number(card.dataset.lbIndex || 0));
        });
    });

    if (sbLbPrev) sbLbPrev.addEventListener('click', () => renderSketchLightbox(activeSketchGroup, activeSketchIdx - 1));
    if (sbLbNext) sbLbNext.addEventListener('click', () => renderSketchLightbox(activeSketchGroup, activeSketchIdx + 1));
    if (sbLbClose) sbLbClose.addEventListener('click', closeSketchLightbox);
    if (sbLb) {
        sbLb.addEventListener('click', (e) => {
            if (e.target === sbLb) closeSketchLightbox();
        });
    }
    document.addEventListener('keydown', (e) => {
        if (!sbLb || !sbLb.classList.contains('active')) return;
        const list = SKETCH_GROUPS[activeSketchGroup] || SKETCH_GROUPS.script;
        if (e.key === 'Escape') closeSketchLightbox();
        else if (list.length > 1 && e.key === 'ArrowLeft') renderSketchLightbox(activeSketchGroup, activeSketchIdx - 1);
        else if (list.length > 1 && e.key === 'ArrowRight') renderSketchLightbox(activeSketchGroup, activeSketchIdx + 1);
    });

    // --- 10. Pause sibling inline videos when another starts playing ---
    const inlineVideos = Array.from(document.querySelectorAll('#lab video'));
    inlineVideos.forEach((v) => {
        v.addEventListener('play', () => {
            inlineVideos.forEach((other) => {
                if (other !== v && !other.paused) other.pause();
            });
        });
    });

    // --- 10. Contact Form Feedback ---
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Message Ready — Thanks for reaching out! ✓</span>';
            setTimeout(() => {
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalHTML;
            }, 3000);
        });
    }
});
