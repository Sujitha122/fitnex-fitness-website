# FITNEX – Environment Configuration

## 1. Project Overview

FITNEX is a responsive fitness website developed using Next.js 15.1.9, React 19, and TypeScript.

This document explains the environment setup required to run and deploy the project.

## 2. Required Environment Variables

The project's `package.json` does not specify any environment variables.

However, environment variable requirements depend on the application source code.

If the application does not use external API keys, service credentials, or environment variables, no additional environment configuration is required.

## 3. Local Development Setup

Follow these steps to run the project locally:

### Step 1: Clone the Repository

```bash
git clone https://github.com/Sujitha122/fitnex-fitness-website.git
```

### Step 2: Navigate to the Project Directory

```bash
cd fitnex-fitness-website
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Website

Open the following URL in your browser:

```text
http://localhost:3000
```

## 4. Vercel Configuration

The project is deployed using Vercel.

If the application requires environment variables:

1. Open the Vercel Dashboard.
2. Select the FITNEX project.
3. Navigate to Settings.
4. Open Environment Variables.
5. Add the required variable names and values.
6. Redeploy the application if necessary.

## 5. Security Notes

- Never upload secret API keys, passwords, or private credentials to GitHub.
- Store sensitive configuration values as environment variables.
- Do not expose private credentials in frontend code.
- Use `.gitignore` to prevent sensitive local configuration files from being committed.

## 6. Additional Notes

Environment variable requirements should be confirmed by reviewing the application source code.

If no environment variables are used by the application, no additional environment setup is necessary.