# MediGuide

MediGuide is a responsive medicine-information web application that helps users search for medicines and common symptoms. It provides educational information about common uses, active ingredients, usage directions, and warnings. The app also includes account login, saved medicines, language switching, dashboard statistics, and print/PDF support.

> **Medical disclaimer:** MediGuide is for general educational purposes only. It does not provide a diagnosis or prescription. Always read the product label and consult a qualified doctor or pharmacist for personal medical advice.

## Features

- User account creation and login
- Password-confirmation validation during signup
- Session persistence across page refreshes
- Medicine search by name, category, ingredient, use, or symptom
- Quick symptom search buttons
- Save and remove medicines for the logged-in user
- Dashboard with medicine, category, and saved-item counts
- Medicine table grouped by name, category, and symptoms
- English, Hindi, and Spanish interface options
- Print/PDF support for the full app or a selected medicine
- Responsive layout for desktop, tablet, and mobile devices
- Medical safety warnings and urgent-care guidance
- Empty-state and invalid-login messages

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6)
- Browser `localStorage`
- Browser `sessionStorage`
- Responsive CSS Grid and Flexbox
- Print CSS

No backend, framework, database, or external API is required.

## Project Structure

```text
d:\projects\
|-- main.html         # Main page, authentication UI, app views, and navigation
|-- styles.css        # Layout, component styles, responsive design, and print styles
|-- app.js            # Search, saved medicines, dashboard, print, and language logic
|-- auth.js           # Signup, login, logout, validation, and session management
|-- medicine-data.js  # Medicine records and educational information
`-- README.md         # Project documentation
```

## How to Run

### Option 1: Open Directly

1. Download or clone the project.
2. Open `main.html` in a modern browser such as Chrome, Edge, or Firefox.

### Option 2: Use VS Code Live Server

1. Open the project folder in Visual Studio Code.
2. Install the **Live Server** extension.
3. Right-click `main.html`.
4. Select **Open with Live Server**.

The app runs locally and does not require package installation or server setup.

## Usage

1. Select **Create account** to register a user.
2. Enter a username with at least 3 characters.
3. Enter a password with at least 6 characters and confirm it.
4. Search using a medicine name, ingredient, category, or symptom.
5. Use the quick-search chips for common symptoms.
6. Save useful medicines from their cards.
7. Open **Saved medicines** to view saved records.
8. Open **Dashboard** to view summary statistics.
9. Select **Print / PDF** or a medicine card's **Print** button to print information.
10. Select **Logout** to end the current session.

## Data Storage

The app stores data in the browser:

- `mediguide_users` in `localStorage` stores registered usernames and password hashes.
- `mediguide_current_user` in `sessionStorage` stores the active session.
- `mediguide_saved_<username>` in `localStorage` stores each user's saved medicines.

Clearing browser storage removes accounts, saved medicines, and active sessions.

> **Security note:** The current password protection is intended only for a local demo. It should not be used for sensitive or production data. A real application should use server-side authentication, secure password hashing such as Argon2 or bcrypt, HTTPS, and database storage.

## Medical Safety

Use the app only as a general information guide. Seek urgent medical care for severe symptoms, allergic reactions, breathing difficulty, chest pain, confusion, dehydration, or symptoms that worsen or do not improve.

## Future Improvements

- Move authentication and data storage to a secure backend
- Add stronger password hashing and account recovery
- Support a larger, professionally verified medicine database
- Add detailed allergy and drug-interaction checks
- Translate complete page content, not only navigation labels
- Add medicine dosage filters by age and medical condition
- Add search history and sorting options
- Add automated tests and accessibility checks
- Add offline support through a progressive web app
- Display data sources and last-reviewed dates
- Improve print layouts and allow selected-card PDF export

## Author

**[varalakshmi]**
