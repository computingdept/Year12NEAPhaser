function showSection(id, button) {
  document.querySelectorAll('section').forEach(section => {
    section.classList.remove('active');
  });

  document.getElementById(id).classList.add('active');

  document.querySelectorAll('nav button').forEach(btn => {
    btn.classList.remove('active');
  });

  button.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleAnswers() {
  document.body.classList.toggle('show-answers');
}

function toggleFullScreen() {
  if (!document.fullscreenElement) {
    document.documentElement.requestFullscreen();
  } else {
    document.exitFullscreen();
  }
}
