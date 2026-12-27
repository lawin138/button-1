'use strict';
const spanBtn = document.querySelector('.span');
const pic = document.querySelector('.pic');

spanBtn.addEventListener('click', () => {
  pic.classList.toggle('active');
});
