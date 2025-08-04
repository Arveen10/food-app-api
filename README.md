<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

### `README.md` (Setup Instructions)

# Food Ordering App API

This is the backend API for a simple food ordering application, built with NestJS and deployed using Docker.

## Features
- User Authentication (Sign-up, Sign-in) with JWT
- Protected endpoints for all features
- List and search for restaurants
- List and search for food items within a restaurant
- Place multi-item orders

## Prerequisites
- Docker
- Node.js
- Postman

## 🚀 Running with Docker (Recommended)

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Create the environment file:**
    Create a `.env` file in the root directory by copying the example file:
    ```bash
    cp .env.example .env
    ```
    Now, open the `.env` file and fill in your chosen `POSTGRES_PASSWORD` and a unique `JWT_SECRET`.

3.  **Build and run the containers:**
    ```bash
    docker-compose up --build
    ```
    The API will be running at `http://localhost:3000`.

4.  **Stop the application:**
    ```bash
    docker-compose down -v
    ````

---

## 2. Documentation Report

Here is a structure for your short report.

### **Food Ordering API: Project Report**

**1. Architecture and Components**
   - **Framework:** NestJS (TypeScript) - Chosen for its modular architecture, dependency injection system, and excellent support for building scalable and maintainable server-side applications.
   - **Database:** PostgreSQL - A open-source object-relational database system known for its reliability and data integrity.
   - **Authentication:** JSON Web Tokens (JWT) using Passport.js (`passport-jwt` strategy). This provides a stateless, secure method for authenticating users and protecting API endpoints.
   - **Containerization:** Docker and Docker Compose - Used to create a consistent, isolated, and portable environment for both the NestJS application and the PostgreSQL database, simplifying setup and deployment.
   - **Key Modules:**
     - `AuthModule`: Handles user registration, login, and JWT strategy.
     - `RestaurantsModule`: Manages CRUD and search operations for restaurants.
     - `FoodModule`: Manages food items, linked to specific restaurants.
     - `OrdersModule`: Handles the logic for creating orders, linking users, food items, and calculating totals.

**2. Results and Observations**
   - The final application successfully meets all backend requirements.
   - All API endpoints are fully functional and protected by JWT authentication.
   - The modular architecture of NestJS made it straightforward to separate concerns (e.g., auth, restaurants, orders), making the codebase clean and easy to navigate.
   - Using TypeORM simplified database interactions and allowed for clear entity definitions and relationships (e.g., Many-to-One, One-to-Many).
   - Docker Compose proved highly effective in managing the multi-service environment, ensuring the API and database could communicate seamlessly.

**3. Challenges Faced and Solutions Implemented**
   - **Challenge:** Learning NestJS as a new framework. The concepts of decorators (e.g., `@Injectable()`, `@Controller()`), the specific roles of services and modules, and the dependency injection system were initially difficult to grasp.
     - **Solution:** Overcame this by stepping back to build a simpler "To-Do List" application first. This, combined with watching several tutorial videos, helped solidify the core concepts before applying them to this more complex project.
   - **Challenge:** Implementing the "create order" logic, which required coordinating data from multiple tables (users, food, orders).
     - **Solution:** Leveraged TypeORM's repository pattern and relationships. The service method was designed to first validate all incoming `foodId`s, then construct the `OrderItem` entities, and finally create the parent `Order` entity with `cascade: true` to save the entire object graph in a single transaction.

---
````