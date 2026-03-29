<div align="center">
<img alt="GHBanner" src="public/visily-multicomponents.png" />

# Property Analyzer

An AI-powered web application for analyzing property details, built with React and Vite.

</div>

## Overview

Property Analyzer is an intelligent tool designed to help you evaluate and analyze properties quickly and effectively. By leveraging the power of Google's Gemini API, the application processes property-related data to provide useful insights directly from your browser.

## Features

- **AI-Powered Analysis**: Utilizes the Gemini API to analyze property information intelligently.
- **Modern Tech Stack**: Built with React and Vite for a fast, responsive, and seamless user experience.
- **Local Development Ready**: Easy to set up, configure, and run on your local machine.

## Prerequisites

Before you begin, ensure you have the following installed on your machine:
- [Node.js](https://nodejs.org/en/) (v18.x or higher recommended)
- A Gemini API Key. You can obtain one by signing up at [Google AI Studio](https://aistudio.google.com/app/apikey).

## Getting Started

Follow these step-by-step instructions to get a copy of the project up and running on your local machine for development and testing.

### 1. Download or Clone the Repository

Download the source code as a ZIP file and extract it, or clone the repository using Git:

```bash
git clone https://github.com/roys2005/property-analyzer.git
cd property-analyzer-app-repo/property-analyzer
```
*(Note: adjust your `cd` path depending on where you cloned or extracted the project)*

### 2. Install Dependencies

Navigate to the project root directory and install all required npm packages:

```bash
npm install
```

### 3. Configure Environment Variables

Create a new file named `.env.local` in the root directory of the project. Open the file and add your Gemini API key:

```env
GEMINI_API_KEY=your_actual_api_key_here
```
*Make sure not to commit this file to version control to keep your API key secure.*

### 4. Run the Development Server

Start the Vite development server to view the app locally:

```bash
npm run dev
```

The application will start, and you can view it by opening `http://localhost:5173/` (or the port specified in your terminal) in your preferred web browser.

## Built With

- [React](https://react.dev/) - A JavaScript library for building user interfaces
- [Vite](https://vitejs.dev/) - Next Generation Frontend Tooling
- [Gemini API](https://deepmind.google/technologies/gemini/) - AI models for advanced analysis
