# Appointment Project

**Legal consultation appointment prototype** · React · Vite · Express · MongoDB

[Frontend source](BetterCallSaul_frontend-main/BetterCallSaul_frontend-main) · [Backend source](BetterCallSaul_backend-main/BetterCallSaul_backend-main)

## Overview

This repository contains an early full-stack prototype for discovering advocates, viewing profiles and arranging consultations. The frontend and backend are kept as separate applications.

## Implemented areas

- User registration and login views, with role-aware frontend routing.
- Advocate discovery and profile pages.
- Appointment booking and cancellation API routes.
- Customer and advocate profile management.
- Review and profile-image upload endpoints.

## Architecture

```mermaid
flowchart LR
    U[React and Vite frontend] --> A[Express API]
    A --> M[MongoDB via Mongoose]
    A --> C[Cloudinary image storage integration]
```

**Frontend:** React, React Router, Redux Toolkit, Vite, Tailwind CSS.  
**Backend:** Node.js, Express, Mongoose, bcryptjs and Cloudinary-related dependencies.

## Repository layout

```text
BetterCallSaul_frontend-main/
  BetterCallSaul_frontend-main/
    src/
    package.json
BetterCallSaul_backend-main/
  BetterCallSaul_backend-main/
    Api/
      server.js
    helper/
    package.json
```

## Local development notes

Install Node.js and npm. Install the dependencies in each application directory separately. The Vite frontend exposes the `npm run dev` command. The backend entry point is `Api/server.js`; the capitalization is important on case-sensitive file systems.

Configure your own local environment values, including the MongoDB connection and any required image-storage configuration. Do not commit credentials or production data. Review the frontend API configuration before connecting it to a local backend.

## Project status

This is a prototype repository, not a verified production deployment. Running the application end-to-end has not been verified in this documentation pass. The backend package does not define a working automated test suite. Authentication and authorization enforcement, input validation, restrictive CORS, dependency auditing and integration tests should be reviewed before public deployment.

