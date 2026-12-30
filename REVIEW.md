# Amazon project review

30 December 2026

Your cart logic works and the totals are right, but nobody else can run the project yet. The HTML pages never reached GitHub, and one wrong file name stops the checkout page. Fix those two first, then work on Git, debugging and planning for bad data.

## What you did well

With stand-in HTML pages and the file name corrected, the shop worked: all 41 products loaded, and adding, updating, deleting and changing delivery all gave correct totals.

- **Money is stored in cents.** `priceCents` avoids decimal rounding errors, and you only format it for display.
- **The page is drawn from data.** After each change, `checkout.js` updates the cart and redraws, so the items and totals stay in step.
- **You check user input.** The quantity prompt rejected `0`, `abc`, a blank, `2.5` and `11`.
- **Your cart improved with each version.** `cart-class.js` has a private storage key, `find` and `filter`, and a guard for missing items. The earlier versions had none of these.
- **Inheritance has a purpose.** `Clothing` extends `Product` because clothes need a size chart link.

## Fix these first

1. **Upload the whole project with Git.** The repo has no HTML files, no star ratings and six missing product photos, so [the live site](https://zorel1-code.github.io/amazon-project-/) shows a 404. Your upload contains exactly 100 files, and [GitHub's browser upload stops at 100](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository). That is almost certainly why the rest is missing.
2. **Keep the `images` folder.** The code asks for `images/products/...`, but the repo has `products/` and `icons/` at the top level. Every image path is broken until they sit inside `images/` again.
3. **Correct the import in `scripts/checkout.js`, line 4.** It asks for `delivery-options.js`, but the file in the repo is `deliveryoption.js`. One failed import stops the whole script, so the checkout page stays blank.
4. **Delete the four old files.** `cart.js`, `cart-oop.js`, `ordersummary.js` and `paymentsummary.js` each open a comment with `/*` and never close it, which is a syntax error. Nothing uses them, and Git will remember old versions for you.

To upload with Git, clone the repo, copy your full project into the new folder, then run:

```bash
git add .
git commit -m "Add HTML pages and missing images"
git push
```

Name the home page `index.html` so GitHub Pages opens it by default.

## Bugs to fix next

Try to explain why each one happens before you change any code.

| What happens | Where to look | Hint |
| --- | --- | --- |
| The "Added" message never appears | `amazon.js` line 111, `amazon.css` | The script adds a class. Search the CSS for that class name. |
| The cart can hold 35 of one item, but checkout only allows 10 | `addToCart` in `cart-class.js` | The limit lives in one screen. Which file should own the rule? |
| Damaged saved data leaves the home page with no products | `loadFromStorage` in `cart-class.js` | What does `JSON.parse` do with bad text? Look up `try...catch`. |
| A new visitor starts with 3 items in the cart | `loadFromStorage` in `cart-class.js` | Practice data is still the default. |
| "Place your order" does nothing, and still shows when the cart is empty | `renderPaymentSummary` in `checkout.js` | The button has no click listener. |
| Update and Delete cannot be reached with the keyboard | `checkout.js` lines 106–118 | They are `<span>` elements. Which element is made for clicking? |

## Knowledge gaps

These are in order of how much they will help you now.

| Gap | Where it shows | What to learn |
| --- | --- | --- |
| Git | The project is one "Add files via upload" commit, and old code is kept in comments | `add`, `commit`, `push`, `diff`, branches, `.gitignore` |
| Debugging with browser tools | The blank checkout page and missing images both show as red 404 errors | Console and Network tabs, breakpoints, reading an error from the top |
| Reading code before keeping it | `paymentsummary.js` has `createImageBitmap.foreach` where `cart.forEach` was meant, probably from autocomplete | Read each suggested line and say what it does |
| Async JavaScript | `backend-practice.js` reads `xhr.response` straight after `send()`, before any reply has arrived | Callbacks, then promises, `fetch`, `async`/`await` and handling failures |
| Splitting code up | `checkout.js` is 267 lines and works out delivery dates in two places | Small functions with one job; separate files for items, payment and dates |
| Planning for bad data | Damaged storage breaks the page | `try...catch`, default values, listing what could go wrong |
| Testing | There are no tests, though `formatCurrency` and `Cart` are easy to test | One test tool, such as Vitest or Jasmine |
| Accessible HTML | Product images have no `alt` text, and delivery choices have no `<label>` | Semantic HTML, `alt`, `label`, using a page by keyboard only |
| Naming and folders | `marchingItem`, `deliveryoption.js`, and JavaScript files inside `styles/` | One naming style, such as `delivery-options.js`, and folders that match their contents |

## Practice plan

Work down the list and make at least one commit per task, with a message that says what changed.

- [ ] **Get it live.** Done when a friend can open the link on their phone and reach checkout.
- [ ] **Write a README.** Done when it says what the project is, how to run it, what works and what is unfinished. Credit any course or starter code you used.
- [ ] **Fix the six bugs above.** Done when each has its own commit and you can explain the cause aloud.
- [ ] **Split up `checkout.js`.** Done when delivery dates are worked out in one function and the page behaves as before.
- [ ] **Write five tests.** Cover `formatCurrency` with `0`, `1090` and `2000.5`, then adding a new item and adding the same item twice. Work out by hand what 2000.5 cents should show, then see whether the code agrees.
- [ ] **Load products with `fetch`.** Move the product list to a JSON file. Done when the page shows a message if loading fails.
- [ ] **Build the orders page.** "Place your order" should save the order, empty the cart and show the order. You already have `orders.css`.
- [ ] **Add one feature with no tutorial.** Search is a good choice, because every product already has `keywords`.

Wait until these are done before starting React. It builds on modules, async code and splitting a page into parts.
