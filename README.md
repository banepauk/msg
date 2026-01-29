Playwright tests for sauceDemo and DummyJSON

//Precondition
 Node.js (v18 or higher)

//Setup
npm install
npx playwright install

//Running tests
Run all tests:
npm test

Run specific test:
npx playwright test fullPurchase
npx playwright test lockedUser
npx playwright test sortProducts
npx playwright test problemUser

Run on different browsers:
npx playwright test --browser=chromium
npx playwright test --browser=firefox
npx playwright test --browser=webkit

Run with browser visible:
npm run test:headed

Debug mode:
npm run test:debug

//Project structure

├── data/           # test data (users, products)
├── selectors/      # page element locators
├── steps/          # reusable test actions
├── tests/          # test scenarios
└── playwright.config.js

//Test scenarios - UI (SauceDemo)

 fullPurchase - Login, add all items, go to cart, remove 3rd item, complete checkout 
 sortProducts - Sort products by name (A-Z, Z-A) and verify order 
 lockedUser - Verify locked_out_user cannot login 
 problemUser - Add item from detail page as problem_user (expected to fail - site bug) 

//Test scenarios - API (DummyJSON)

 Get all products     - GET all products, filter odd IDs, print their titles 
 Create a product     - POST a new product, verify response echoes data back with an ID 
 Get and update product - GET product #3, PUT updated title, verify other fields unchanged 
 Delay test           - Parametrized (0, 5000, 6000ms) - assert response time under 1s 

Run only API tests:
npx playwright test api

//Notes
 Tests run on Chromium by default
 Screenshots are captured on failure in 'test-results/'
 For a visual HTML report: npx playwright test --reporter=html
 API tests use Playwright's built-in request API (no browser needed)
