# Alazar Keneni — Portfolio

Personal portfolio site for Alazar Keneni, built as a single-page React application.
The site presents education, experience, selected projects, skills, and direct contact
links with responsive motion-driven UI details.

[![Email](https://img.shields.io/badge/Email-alazar03lemma%40gmail.com-1A5276?style=for-the-badge&logo=gmail&logoColor=white)](mailto:alazar03lemma@gmail.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-alazarlemma02-0A66C2?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/alazarlemma02/)
[![Telegram](https://img.shields.io/badge/Telegram-%40alazar__lemma-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/alazar_lemma)
[![GitHub](https://img.shields.io/badge/GitHub-alazarlemma02-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/alazarlemma02)
[![Upwork](https://img.shields.io/badge/Upwork-View_Profile-14A800?style=for-the-badge&logo=upwork&logoColor=white)](https://www.upwork.com/freelancers/~01f82331c91d5a0099?mp_source=share)

## Stack

- React with Vite
- Tailwind CSS
- Framer Motion
- React Icons
- ESLint and Prettier


## Project Structure

```text
src/
  components/          Shared reusable components
  data/portfolio.js    Portfolio content and link data
  lib/motion.js        Framer Motion variants
  sections/            Page sections such as Hero, Projects, Skills, Contact
  App.jsx              Application shell
  main.jsx             React entry point
  index.css            Tailwind layers and custom section styling
```

## Contact Behavior

The contact section uses direct links:

- Email opens a pre-addressed email draft.
- Telegram opens the public Telegram profile.
- LinkedIn, GitHub, and Upwork open external profile links.
