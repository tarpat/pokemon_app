# React Native Pokédex

A simple Pokédex application built with React Native and TypeScript, styled to look like a classic Game Boy. This app fetches data from the public [PokeAPI](https://pokeapi.co/) to display a list of Pokémon and their details.


<img width="324" height="757" alt="image" src="https://github.com/user-attachments/assets/0af2b0c0-b403-4d54-9cc5-6beadfc166ee" />


---

## Features

* **Load on Demand:** Features an initial loading screen with a button to fetch the Pokémon data.
* **Scrollable List:** Displays a vertical, scrollable list of Pokémon, showing their sprite and name.
* **Detail View:** Tap on any Pokémon in the list to navigate to a dedicated detail screen.
* **View Abilities:** The detail screen lists the Pokémon's name, sprite, and abilities.
* **External Linking:** Tap the Pokémon's sprite on the detail screen to open their official Pokédex page on `pokemon.com`.
* **Retro UI:** The entire interface is styled within a static Game Boy image for a nostalgic feel.

---

## Tech Stack

* **React Native**: A framework for building native mobile apps using React.
* **TypeScript**: Used for type-safe JavaScript.
* **Expo**: (Inferred from `expo-constants`) Used for the development environment and accessing device information.
* **PokeAPI (v2)**: The free, public API used for all Pokémon data, including sprites, names, and abilities.

---

## How to Run

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
    cd your-repo-name
    ```

2.  **Install dependencies:**
    ```bash
    # Using npm
    npm install
    
    # Using Yarn
    yarn install
    ```

3.  **Run the application:**
    This project uses Expo. Run the app using the Expo CLI.
    ```bash
    # Using npm
    npm start
    
    # Using Yarn
    yarn start
    ```
    This will open the Expo developer tools in your browser. You can then scan the QR code using the **Expo Go** app on your iOS or Android device to run the app.

---

## API

This project is powered by the free and open-source **[PokeAPI (v2)](https://pokeapi.co/)**. A special thanks to their team for maintaining this excellent resource for developers.
