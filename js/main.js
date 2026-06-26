// =========================================================
// LYX AIKO — Portfolio interactions
// =========================================================

document.addEventListener('DOMContentLoaded', () => {

  /* ---------- AOS init ---------- */
  if (window.AOS) {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 80
    });
  }

  /* ---------- curtain reveal ---------- */
  const curtain = document.getElementById('curtain');
  if (curtain) {
    window.setTimeout(() => {
      curtain.classList.add('is-done');
    }, 900);
  }

  /* ---------- header scroll state ---------- */
  const header = document.getElementById('siteHeader');
  if (header) {
    const onScroll = () => {
      if (window.scrollY > 40) header.classList.add('is-scrolled');
      else header.classList.remove('is-scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ---------- mobile nav ---------- */
  const burger = document.getElementById('burger');
  const mobileNav = document.getElementById('mobileNav');
  if (burger && mobileNav) {
    burger.addEventListener('click', () => {
      mobileNav.classList.toggle('is-open');
      burger.classList.toggle('is-open');
    });
    mobileNav.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => mobileNav.classList.remove('is-open'));
    });
  }

  /* ---------- hero showreel: try real video, else show illustrated fallback (homepage only) ---------- */
  const video = document.getElementById('reelVideo');
  const fallback = document.getElementById('reelFallback');
  const playBtn = document.getElementById('playReel');
  const playLabel = document.getElementById('playLabel');

  if (video && fallback && playBtn && playLabel) {
    let videoReady = false;

    video.addEventListener('loadeddata', () => {
      videoReady = true;
      fallback.style.display = 'none';
      video.play().catch(() => {});
    });

    video.addEventListener('error', () => {
      videoReady = false;
      fallback.style.display = 'flex';
    });

    // if no source resolves within a moment, keep the illustrated fallback visible
    window.setTimeout(() => {
      if (!videoReady) fallback.style.display = 'flex';
    }, 600);

    playBtn.addEventListener('click', () => {
      if (videoReady) {
        if (video.paused) {
          video.play();
          playLabel.textContent = 'Portfolio Playing...';
        } else {
          video.pause();
          playLabel.textContent = 'Portfolio Paused';
        }
      } else {
        // scroll to work section as a graceful fallback action
        const workSection = document.getElementById('work');
        if (workSection) workSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }

  /* ---------- parallax drift shapes follow scroll subtly ---------- */
  const drifts = document.querySelectorAll('.drift');
  let lastY = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const delta = (y - lastY) * 0.04;
    drifts.forEach((el, i) => {
      const factor = (i + 1) * 0.6;
      el.style.transform = `translateY(${delta * factor}px)`;
    });
  }, { passive: true });

  /* ---------- cursor-reactive eyes on Pink Elephant hover ---------- */
  const peMedia = document.querySelector('.media-pinkelephant');
  if (peMedia) {
    peMedia.addEventListener('mousemove', (e) => {
      const rect = peMedia.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width - 0.5;
      const eyes = peMedia.querySelectorAll('.pe-eye');
      eyes.forEach(eye => {
        eye.style.transform = `translateX(${relX * 8}px)`;
      });
    });
    peMedia.addEventListener('mouseleave', () => {
      peMedia.querySelectorAll('.pe-eye').forEach(eye => {
        eye.style.transform = 'translateX(0)';
      });
    });
  }

});
