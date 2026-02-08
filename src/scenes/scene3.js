/**
 * Scene 3: The Blue Pill World
 * A clean grid of conventional life stories.
 */
import gsap from 'gsap';

const PEOPLE = [
  {
    name: 'David Chen',
    title: 'Corporate Lawyer, 15 Years',
    icon: '\u2696\uFE0F',
    bio: 'Started at a top firm straight out of law school. Made partner at 34. Corner office, city skyline. The work is predictable, the rewards are real. He never wonders what else there could be.',
    carousel: ['Office view', 'Team dinner', 'Award ceremony', 'Family vacation'],
  },
  {
    name: 'Sarah Mitchell',
    title: 'High School Teacher, Married with Two Kids',
    icon: '\uD83D\uDCDA',
    bio: 'Room 204, third floor, same hallway for twelve years. She knows every crack in the ceiling tiles. Her students send thank-you cards. Her husband coaches Little League. Summers off.',
    carousel: ['Classroom', 'Family photo', 'Summer BBQ', 'School play'],
  },
  {
    name: 'James Wright',
    title: 'Accountant, Steady Climb',
    icon: '\uD83D\uDCC8',
    bio: 'Numbers don\'t lie and neither does his 401(k). Promoted every three years like clockwork. He drives the same route to work, parks in the same spot. There\'s comfort in certainty.',
    carousel: ['Corner desk', 'Golf outing', 'New car', 'Retirement plan'],
  },
  {
    name: 'Maria Santos',
    title: 'Pediatrician, Private Practice',
    icon: '\uD83E\uDE7A',
    bio: 'Eight years of training, then the steady rhythm of well-child visits and flu seasons. Her patients grow up and bring their own children. The cycle continues, gentle and unbroken.',
    carousel: ['Clinic', 'Medical conference', 'Garden', 'Holiday card'],
  },
  {
    name: 'Robert Kim',
    title: 'Software Engineer, Big Tech',
    icon: '\uD83D\uDCBB',
    bio: 'L5 at a company everyone recognizes. Stock vests every quarter. The code ships, the dashboards turn green. He bought a house in the suburbs. The mortgage is a 30-year plan.',
    carousel: ['Open office', 'Product launch', 'Home office', 'Team retreat'],
  },
  {
    name: 'Emily Porter',
    title: 'Marketing Director, Fortune 500',
    icon: '\uD83C\uDFAF',
    bio: 'Campaigns launch on schedule. Quarterly reports trend upward. She has a corner of the floor and a reserved parking spot. Her LinkedIn has 5,000 connections. The ladder has more rungs.',
    carousel: ['Conference room', 'Award gala', 'Brand launch', 'Team photo'],
  },
  {
    name: 'Thomas Brown',
    title: 'Civil Engineer, 20 Years Public Sector',
    icon: '\uD83C\uDFD7\uFE0F',
    bio: 'Bridges and roads. Things that last. His pension is guaranteed, his weekends are his own. He coaches his daughter\'s soccer team and grills on Sundays. The blueprints are all filed.',
    carousel: ['Bridge project', 'Family dinner', 'Soccer game', 'Workshop'],
  },
  {
    name: 'Lisa Yamamoto',
    title: 'Pharmacist, Community Pillar',
    icon: '\uD83D\uDC8A',
    bio: 'Same corner pharmacy for fifteen years. She knows every regular by name, their allergies, their children. The shelves are always stocked, the hours are always the same.',
    carousel: ['Pharmacy counter', 'Community event', 'Holiday display', 'Staff photo'],
  },
];

let expandedIndex = -1;

export function initScene3() {
  const grid = document.querySelector('.scene3__grid');
  grid.innerHTML = '';

  PEOPLE.forEach((person, i) => {
    const tile = document.createElement('div');
    tile.className = 'scene3__tile';
    tile.setAttribute('tabindex', '0');
    tile.setAttribute('role', 'button');
    tile.setAttribute('aria-label', `View ${person.name}'s story`);
    tile.dataset.index = i;

    tile.innerHTML = `
      <div class="scene3__tile-avatar">
        <div class="scene3__tile-avatar-img">${person.icon}</div>
      </div>
      <div class="scene3__tile-name">${person.name}</div>
      <div class="scene3__tile-title">${person.title}</div>
      <div class="scene3__tile-expanded-content">
        <div class="scene3__tile-bio">${person.bio}</div>
        <div class="scene3__tile-carousel">
          ${person.carousel
            .map((label) => `<div class="scene3__tile-carousel-item">${label}</div>`)
            .join('')}
        </div>
      </div>
    `;

    tile.addEventListener('click', () => toggleTile(tile, i));
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleTile(tile, i);
      }
    });

    grid.appendChild(tile);
  });
}

function toggleTile(tile, index) {
  const wasExpanded = expandedIndex === index;

  // Collapse any currently expanded tile
  document.querySelectorAll('.scene3__tile--expanded').forEach((el) => {
    el.classList.remove('scene3__tile--expanded');
  });

  if (wasExpanded) {
    expandedIndex = -1;
  } else {
    tile.classList.add('scene3__tile--expanded');
    expandedIndex = index;

    // Smooth scroll tile into view on mobile
    setTimeout(() => {
      tile.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 100);
  }
}

/**
 * Entrance animation for Scene 3
 */
export function enterScene3() {
  const scene = document.getElementById('scene3');
  scene.classList.add('scene--active');

  const tl = gsap.timeline();

  tl.fromTo(scene, { opacity: 0 }, { opacity: 1, duration: 1, ease: 'power2.out' })
    .fromTo('.scene3__header', {
      opacity: 0,
      y: -20,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: 'power2.out',
    }, '-=0.3')
    .fromTo('.scene3__tile', {
      opacity: 0,
      y: 30,
      scale: 0.95,
    }, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.5,
      stagger: 0.08,
      ease: 'power2.out',
    }, '-=0.3')
    .fromTo('.scene3__footer', {
      opacity: 0,
      y: 20,
    }, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      ease: 'power2.out',
    }, '-=0.1');

  return tl;
}
