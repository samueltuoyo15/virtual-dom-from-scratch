# Minimal Virtual DOM Engine

## Overview
This project is a fundamental implementation of a Virtual DOM engine, built from scratch using TypeScript. It demonstrates the core principles of virtual DOM reconciliation, allowing efficient updates to the real DOM by calculating differences between virtual tree representations. The engine supports JSX syntax through Babel, making component definition intuitive and declarative.

<img src="/public/demo.png" alt="Demo">

## Features
*   **Virtual DOM Reconciliation**: Efficiently identifies and applies changes to the real DOM by comparing two virtual DOM trees (diffing algorithm).
*   **Declarative UI with JSX**: Leverages JSX syntax for defining UI components, translated to virtual DOM nodes via a custom `helper` function and Babel.
*   **Real DOM Patching**: Updates only the necessary parts of the actual browser DOM, minimizing direct DOM manipulation for improved performance.
*   **Attribute Management**: Handles adding, updating, and removing attributes on DOM elements during reconciliation.
*   **Batch Updates**: Utilizes `requestAnimationFrame` to batch multiple UI updates, ensuring smooth and optimized rendering cycles.
*   **ASCII Tree Visualization**: Renders the current virtual DOM structure as an ASCII tree for clear debugging and understanding of the internal representation.

## Getting Started

### Installation
To get this project up and running locally, follow these steps:

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/samueltuoyo15/virtual-dom-from-scratch.git
    cd virtual-dom-from-scratch
    ```

2.  **Install Dependencies**:
    This project uses `pnpm` as its package manager. Ensure you have `pnpm` installed globally.
    ```bash
    pnpm install
    ```

3.  **Build the Project**:
    Transpile the TypeScript and JSX source files into JavaScript.
    ```bash
    pnpm run build
    ```
    Alternatively, for continuous development, you can use:
    ```bash
    pnpm run dev:build
    ```

### Environment Variables
This project does not require any specific environment variables for its operation.

## Usage
After successfully installing dependencies and building the project, you can interact with the Virtual DOM engine:

1.  **Open the HTML File**:
    Navigate to the project directory and open `index.html` in your preferred web browser.
    ```bash
    # You can open it directly from your file explorer or use a simple web server
    # If you have Bun installed, you can use:
    bun run index.html
    ```
    This will load the application, and you will see the initial rendering of the Virtual DOM into the `#root` element, along with its ASCII representation.

2.  **Interact with the Engine**:
    Click the "**RELOAD & DIFF VDOM**" button.
    *   Each click will trigger a comparison between the current virtual DOM state and a new one (`fruitsC` and `fruitsD` in `main.tsx`).
    *   The engine will then calculate the minimal changes required and patch the real DOM in the `#root` element.
    *   Observe the "Current Real DOM Output" and the "Current VDOM Structure (ASCII Tree)" sections to see the live updates and the underlying virtual DOM representation. The `id` and `style` attributes on the `<ul>` element will toggle between states, demonstrating attribute patching.

## Technologies Used

| Technology    | Description                                                               |
| :------------ | :------------------------------------------------------------------------ |
| **TypeScript**  | Primary language for type-safe and robust application logic.              |
| **Node.js**     | Runtime environment for development tools and build process.              |
| **Babel**       | Transpiler for converting JSX and modern JavaScript/TypeScript into browser-compatible JavaScript. |
| **PNPM**        | Fast, disk space efficient package manager used for project dependencies. |
| **HTML5**       | Markup language for structuring the web content.                          |
| **Tailwind CSS**| Utility-first CSS framework (via CDN) for rapid styling.                  |

## Contributing
Contributions are welcome! If you have suggestions for improvements or new features, please follow these steps:

*   🍴 **Fork** the repository on GitHub.
*   🌿 **Create** a new branch for your feature or bug fix: `git checkout -b feature/your-feature-name`.
*   ✍️ **Make** your changes and ensure they adhere to the project's coding style.
*   ✅ **Test** your changes thoroughly.
*   📦 **Commit** your changes with a clear and concise message.
*   ⬆️ **Push** your branch to your forked repository.
*   🚀 **Open** a pull request to the `main` branch of this repository, describing your changes in detail.

## License
This project is licensed under the ISC License - see the `package.json` file for details.

## Author
**Samuel Tuoyo**
**Samuel Tuoyo**
*   LinkedIn: [https://www.linkedin.com/in/samuel-tuoyo-8568b62b6/](https://www.linkedin.com/in/samuel-tuoyo-8568b62b6/)
*   X(formely Twitter): [https://x.com/TuoyoS26091](https://x.com/TuoyoS26091)

---

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Babel](https://img.shields.io/badge/Babel-F9DC3E?style=for-the-badge&logo=babel&logoColor=black)](https://babeljs.io/)
[![PNPM](https://img.shields.io/badge/pnpm-F69220?style=for-the-badge&logo=pnpm&logoColor=white)](https://pnpm.io/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg?style=for-the-badge)](https://opensource.org/licenses/ISC)
[![Version](https://img.shields.io/badge/Version-1.0.0-blue.svg?style=for-the-badge)](package.json)

[![Readme was generated by Dokugen](https://img.shields.io/badge/Readme%20was%20generated%20by-Dokugen-brightgreen)](https://www.npmjs.com/package/dokugen)
