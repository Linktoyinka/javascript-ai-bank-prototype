# JavaScript-AI Bank Prototype

This project is a high-fidelity front-end prototype of a mobile banking application. It's built with vanilla **JavaScript** and simulates the UI and navigation of a modern fintech app.

The key feature is the integration of a generative **AI** (Google Gemini) to provide dynamic, smart features for users.

## ✨ Features

### Core Navigation
* **Single Page Application (SPA) Simulation:** Uses vanilla JavaScript to show/hide different page `div`s, creating a seamless multi-page feel without page reloads.
* **Active Tab State:** The bottom navigation bar correctly highlights the icon and text of the currently active page.

---

### 📱 1. Dashboard (Home)
* **Dynamic Balance Visibility:** Click the "eye" icon or the balance amount to toggle the display between the full balance and `****`.
* **Service Grids:** UI for quick actions (e.g., *To OPay*, *To Bank*) and services (e.g., *Airtime*, *Data*).
* **✨ AI Spending Insights:** A card with a **"Generate Insights"** button.
    * On click, it shows a loading spinner and sends a `fetch` request to the Gemini API.
    * It uses a set of mock transaction data to generate a concise summary of spending patterns and provide an actionable savings tip.

### 🏆 2. Rewards
* **Simulated Rewards:** UI for Cashback and Voucher balances, a "Hot Vouchers" section with a progress bar, and a "Daily Bonus" list.
* **✨ AI Voucher Recommender:** A **"Suggest Voucher"** button that calls the Gemini API.
    * It generates a personalized voucher recommendation based on a prompt simulating a user's spending habits (Food, Dining, Shopping).

### 📈 3. Finance
* **Tabbed Interface:** Toggle between "Savings" and "Loan" views.
* **Balance Visibility:** A separate balance toggle for the finance page.
* **Savings Products:** UI components for various savings products like *OWealth*, *Targets*, *SafeBox*, and *Fixed* savings.

### 💳 4. Cards
* **Tabbed Interface:** Switch between "Virtual Card" and "Physical Card" views.
* **Virtual Card:** Includes a feature list and a "Get It Now" button that validates whether the "Terms & Conditions" checkbox is ticked.
* **Physical Card:** Shows a UI for managing an existing physical card with options like *Details*, *Card Settings*, and *Manage Dispute*.

### 👤 5. Me (Profile)
* **Profile Summary:** Displays user information, tier, and a total balance with its own visibility toggle.
* **Interactive Menu:** A list of all user settings (e.g., *Transaction History*, *Account Limits*, *Security Center*).
* **✨ AI Security Advice:** A **"Get Security Tips"** button that calls the Gemini API to generate 3 concise, actionable security tips for managing a mobile banking app.

---

## 🛠 Tech Stack

* **HTML5:** For the core structure of all 5 pages.
* **CSS3 (Custom):** For all custom styling, layout, and component design in `style.css`.
* **Tailwind CSS:** Used via CDN for utility classes (like `flex`, `grid`, `p-4`, etc.) directly in the HTML.
* **Vanilla JavaScript (ES6+):** For all DOM manipulation, event handling, page navigation, and API integration.
* **Font Awesome:** For all icons used throughout the application.
* **Google Gemini API:** For all generative AI features (using the `gemini-2.0-flash` model via `fetch` requests).

---

## 🚀 Getting Started

This is a static front-end project and does not require a build step or local server (unless you encounter CORS issues with the API).

### Prerequisites
* A modern web browser (e.g., Chrome, Firefox, Safari).
* A valid **Google Gemini API Key**.

### Installation & Running
1.  **Clone the repository or download the files:**
    ```sh
    git clone [https://github.com/Linktoyinka/js-ai-bank-prototype.git](https://github.com/Linktoyinka/js-ai-bank-prototype.git)
    cd js-ai-bank-prototype
    ```
    (Or, simply save `index.html`, `style.css`, and `script.js` in the same directory).

2.  **Open the project:**
    * Simply **double-click the `index.html` file** to open it directly in your web browser.

---

## 🚨 Important: API Key Configuration

The Gemini AI features will **not** work until you add your own API key.

1.  **Get your API Key:** Go to [Google AI Studio](https://aistudio.google.com/app/apikey) to create and copy your free API key.

2.  **Update `script.js`:**
    * Open the `script.js` file.
    * You will find **three** places where the API key is missing:
        * Line 126 (for Spending Insights)
        * Line 229 (for Voucher Recommender)
        * Line 427 (for Security Advice)
    * Replace the empty string `const apiKey = "";` with your actual API key in all three locations.

    **Before:**
    ```javascript
    const apiKey = "";
    ```

    **After:**
    ```javascript
    const apiKey = "YOUR_PERSONAL_API_KEY_HERE";
    ```

3.  **Reload & Test:** Save the `script.js` file and refresh `index.html` in your browser. The "Generate" buttons on the Dashboard, Rewards, and Me pages should now work.
