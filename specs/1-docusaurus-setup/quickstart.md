# Quickstart Guide: Docusaurus Setup

This guide outlines the steps to get the Docusaurus book project running locally.

## Prerequisites

- Node.js (LTS version recommended)
- npm or Yarn package manager

## Setup Steps

1.  **Navigate to the Docusaurus project directory**:

    ```bash
    cd docusaurus-book
    ```

2.  **Install dependencies**:

    ```bash
    npm install
    # OR
    yarn install
    ```

3.  **Start the development server**:

    ```bash
    npm start
    # OR
    yarn start
    ```

    This will open a new browser window with your Docusaurus site at `http://localhost:3000`.

## Building for Production

To build the static files for deployment, run:

```bash
npm run build
# OR
yarn build
```

The generated static content will be in the `build` directory.
