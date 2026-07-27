// ============================================
// ANIMATION DES TEXTES AVEC VRAIES ICÔNES
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  var metiers = [
    '<i class="fas fa-code"></i> Codeur',
    '<i class="fas fa-paint-brush"></i> Designer',
    '<i class="fas fa-laptop-code"></i> Développeur',
    '<i class="fas fa-lightbulb"></i> Créatif',
    '<i class="fas fa-database"></i> Intégrateur'
  ];

  var index = 0;
  var charIndex = 0;
  var isDeleting = false;
  var element = document.querySelector('.metier-text');

  if (!element) return;

  function getTextContent(html) {
    var temp = document.createElement('div');
    temp.innerHTML = html;
    return temp.textContent;
  }

  function taperMetier() {
    var metierActuel = metiers[index];
    var texteBrut = getTextContent(metierActuel);

    if (isDeleting) {
      var currentText = element.innerHTML;
      var plainText = getTextContent(currentText);
      var newPlainText = plainText.substring(0, plainText.length - 1);

      var iconMatch = metierActuel.match(/<i[^>]*><\/i>/);
      if (iconMatch && newPlainText.length > 0) {
        element.innerHTML = iconMatch[0] + ' ' + newPlainText;
      } else if (newPlainText.length === 0) {
        element.innerHTML = '';
      } else {
        element.innerHTML = newPlainText;
      }
      charIndex--;
    } else {
      var currentDisplay = getTextContent(element.innerHTML);
      var newText = texteBrut.substring(0, currentDisplay.length + 1);

      var iconMatch = metierActuel.match(/<i[^>]*><\/i>/);
      if (iconMatch && newText.length > 0) {
        element.innerHTML = iconMatch[0] + ' ' + newText;
      } else if (newText.length === 0) {
        element.innerHTML = '';
      } else {
        element.innerHTML = newText;
      }
      charIndex++;
    }

    var vitesse = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === texteBrut.length) {
      vitesse = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      index = (index + 1) % metiers.length;
      var nextMetier = metiers[index];
      var nextIcon = nextMetier.match(/<i[^>]*><\/i>/);
      if (nextIcon) {
        element.innerHTML = nextIcon[0] + ' ';
      } else {
        element.innerHTML = '';
      }
      charIndex = 0;
      vitesse = 300;
    }

    setTimeout(taperMetier, vitesse);
  }

  var premierMetier = metiers[0];
  var premiereIcon = premierMetier.match(/<i[^>]*><\/i>/);
  if (premiereIcon) {
    element.innerHTML = premiereIcon[0] + ' ';
  }

  taperMetier();

});


// ============================================
// MENU HAMBURGER
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  var menuToggle = document.querySelector('.menu-toggle');
  var navLinks = document.querySelector('.nav-links');

  if (menuToggle && navLinks) {

    menuToggle.addEventListener('click', function () {
      menuToggle.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });

  }

});


// ============================================
// FILTRES DU PORTFOLIO
// ============================================

document.addEventListener('DOMContentLoaded', function () {

  var filterButtons = document.querySelectorAll('.filter-btn');
  var projectCards = document.querySelectorAll('.project-card');

  if (filterButtons.length > 0 && projectCards.length > 0) {

    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {

        filterButtons.forEach(function (btn) {
          btn.classList.remove('active');
        });

        button.classList.add('active');

        var filterValue = button.getAttribute('data-filter');

        projectCards.forEach(function (card) {
          var cardCategory = card.getAttribute('data-category');

          if (filterValue === 'all' || filterValue === cardCategory) {
            card.style.display = 'block';
            card.style.animation = 'fadeUp 0.6s ease forwards';
          } else {
            card.style.display = 'none';
          }
        });

      });
    });

  }

});