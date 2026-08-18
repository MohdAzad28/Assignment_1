# DemoQA Cypress Automation

Simple Cypress JavaScript automation framework for DemoQA.

## Prerequisites
- Node.js
- VS Code
- Git

## Installation
Open terminal in the project folder and run:

    npm install

## Run Tests Headless

    npm test

or

    npx cypress run

## Run Tests in Cypress UI

    npm run test:open

or

    npx cypress open

## Project Structure
- `cypress/e2e` - test cases
- `cypress/pages` - Page Object classes
- `cypress/fixtures` - test data
- `cypress/support` - reusable commands

## Screenshots
Failed-test screenshots are generated under `cypress/screenshots`.

## Test Approach
Representative DemoQA modules are covered with positive and negative scenarios. Reusable Page Objects are used to reduce duplicate code.
