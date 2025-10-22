document.addEventListener('DOMContentLoaded', () => {
      const changeableDiv = document.getElementById('changeable');

      changeableDiv.addEventListener('click', () => {
        changeableDiv.textContent = "You clicked me! The text has changed.";
        changeableDiv.style.backgroundColor = "#aaffaa";
      });
    });