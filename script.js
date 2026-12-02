(function () {
  "use strict";

  function initNavigation() {
    const navToggle = document.querySelector("#nav-toggle");
    const primaryNav = document.querySelector("#primary-nav");

    if (!navToggle || !primaryNav) {
      return;
    }

    navToggle.addEventListener("click", function () {
      const isOpen = primaryNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function initProjectFilters() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const cards = document.querySelectorAll(".card");

    if (!filterButtons.length || !cards.length) {
      return;
    }

    filterButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        const selected = btn.getAttribute("data-filter");

        filterButtons.forEach(function (b) {
          b.classList.remove("is-active");
        });
        btn.classList.add("is-active");

        cards.forEach(function (card) {
          const category = card.getAttribute("data-category");
          const show = selected === "all" || category === selected;
          card.classList.toggle("is-hidden", !show);
        });
      });
    });
  }

  function initContactForm() {
    const form = document.querySelector("#contact-form");
    const nameInput = document.querySelector("#visitor-name");
    const emailInput = document.querySelector("#visitor-email");
    const messageInput = document.querySelector("#visitor-message");
    const nameError = document.querySelector("#name-error");
    const emailError = document.querySelector("#email-error");
    const messageError = document.querySelector("#message-error");
    const formStatus = document.querySelector("#form-status");

    if (!form || !nameInput || !emailInput || !messageInput) {
      return;
    }

    function setFieldError(input, errorEl, text) {
      if (!errorEl) {
        return;
      }

      if (text) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = text;
        errorEl.classList.add("is-visible");
      } else {
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
        errorEl.classList.remove("is-visible");
      }
    }

    function validateName() {
      if (!nameInput.value.trim()) {
        setFieldError(nameInput, nameError, "Please enter your name.");
        return false;
      }
      setFieldError(nameInput, nameError, "");
      return true;
    }

    function validateEmail() {
      const val = emailInput.value.trim();
      const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!val || !emailPattern.test(val)) {
        setFieldError(emailInput, emailError, "Please enter a valid email address.");
        return false;
      }
      setFieldError(emailInput, emailError, "");
      return true;
    }

    function validateMessage() {
      if (!messageInput.value.trim()) {
        setFieldError(messageInput, messageError, "Please enter a message before sending.");
        return false;
      }
      setFieldError(messageInput, messageError, "");
      return true;
    }

    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);
    messageInput.addEventListener("input", validateMessage);

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      if (formStatus) {
        formStatus.classList.remove("is-visible");
        formStatus.textContent = "";
      }

      const nameOk = validateName();
      const emailOk = validateEmail();
      const messageOk = validateMessage();

      if (!nameOk) {
        nameInput.focus();
        return;
      }
      if (!emailOk) {
        emailInput.focus();
        return;
      }
      if (!messageOk) {
        messageInput.focus();
        return;
      }

      form.reset();
      if (formStatus) {
        formStatus.textContent = "Thank you — your message passed validation.";
        formStatus.classList.add("is-visible");
      }
    });
  }

  function initGitHubProfile() {
    const githubCard = document.querySelector("#github-profile-card");
    const githubError = document.querySelector("#github-error");

    if (!githubCard) {
      return;
    }

    fetch("https://api.github.com/users/nanguiano-byte")
      .then(function (response) {
        if (!response.ok) {
          throw new Error("GitHub API returned status " + response.status);
        }
        return response.json();
      })
      .then(function (data) {
        const displayName = data.name || data.login;
        const bioText = data.bio || "GitHub user profile (@nanguiano-byte)";
        const reposCount = typeof data.public_repos === "number" ? data.public_repos : 0;

        githubCard.innerHTML = "";

        if (data.avatar_url) {
          const avatar = document.createElement("img");
          avatar.src = data.avatar_url;
          avatar.alt = "Avatar for " + displayName;
          avatar.className = "github-avatar";
          githubCard.appendChild(avatar);
        }

        const details = document.createElement("div");

        const heading = document.createElement("h3");
        heading.textContent = displayName + " (@" + data.login + ")";
        details.appendChild(heading);

        const bio = document.createElement("p");
        bio.textContent = bioText;
        details.appendChild(bio);

        const meta = document.createElement("p");
        meta.textContent = "Public Repositories: " + reposCount + " — ";
        const profileLink = document.createElement("a");
        profileLink.href = data.html_url || "https://github.com/nanguiano-byte";
        profileLink.textContent = "View GitHub Profile";
        meta.appendChild(profileLink);
        details.appendChild(meta);

        githubCard.appendChild(details);
      })
      .catch(function () {
        githubCard.innerHTML =
          '<p>Unable to load live GitHub profile data right now. Visit <a href="https://github.com/nanguiano-byte">github.com/nanguiano-byte</a> directly.</p>';
        if (githubError) {
          githubError.textContent = "Could not fetch profile from api.github.com.";
          githubError.classList.add("is-visible");
        }
      });
  }

  initNavigation();
  initProjectFilters();
  initContactForm();
  initGitHubProfile();
})();