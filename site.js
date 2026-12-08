const links = [...document.querySelectorAll('.toc a[href^="#"]')];
const sections = links.map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) })).filter((entry) => entry.section);
if (sections.length && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      links.forEach((link) => link.classList.remove('is-active'));
      sections.find((item) => item.section === entry.target)?.link.classList.add('is-active');
    }
  }, { rootMargin: '-105px 0px -70% 0px', threshold: 0 });
  sections.forEach((entry) => observer.observe(entry.section));
}
document.querySelectorAll('.mobile-nav a').forEach((link) => link.addEventListener('click', () => {
  const details = link.closest('details');
  if (details) details.open = false;
}));
