#Project 2 — Books to Scrape

Deuxième projet de mon portfolio QA Automation.

L'objectif est de naviguer sur [books.toscrape.com](https://books.toscrape.com), d'aller dans la catégorie Mystery, de récupérer tous les livres avec leurs prix, de trouver le moins cher, d'extraire ses détails et de tout sauvegarder dans un fichier Excel.

---

## Stack

- Playwright
- Cucumber BDD (Gherkin)
- Node.js
- librairie xlsx pour l'export Excel

---

## Lancer les tests

```bash
npm install
npm test
```

Résultat attendu : `1 scenario (1 passed) — 11 steps (11 passed)`

---

## Structure

```
features/       → scénario Gherkin
steps/          → définitions Given/When/Then + hooks
pages/          → Page Object Model (BasePage + BooksPage)
utils/          → export Excel
data/           → fichier bookDetails.xlsx généré à l'exécution
```

---

## Ce que j'ai appris

- Page Object Model avec héritage (`extends`, `super`)
- Récupérer une liste d'éléments avec `locator.all()` et `for...of`
- Trouver le minimum dans un tableau avec `reduce()`
- Convertir un prix texte en nombre avec `parseFloat()` et `replace()`
- Lire un attribut HTML avec `getAttribute('class')`
- Hooks Cucumber `Before` / `After` pour gérer le cycle de vie du navigateur
- Export Excel avec `xlsx`
