document.addEventListener('DOMContentLoaded', function() {
            const navItems = document.querySelectorAll('.bottom-nav .nav-item');
            const dashboardPage = document.getElementById('dashboard-page');
            const rewardsPage = document.getElementById('rewards-page');
            const financePage = document.getElementById('finance-page');
            const cardsPage = document.getElementById('cards-page');
            const mePage = document.getElementById('me-page');

            // Card specific content elements
            const virtualCardContent = document.getElementById('virtual-card-content');
            const physicalCardContent = document.getElementById('physical-card-content');
            const cardsTabItems = document.querySelectorAll('.cards-tab-item');

            // --- Consistent Balance Variable ---
            const DEFAULT_BALANCE = '₦1,000196.08'; // Define the consistent balance here

            // Initial state: show dashboard, hide others
            dashboardPage.style.display = 'block';
            rewardsPage.style.display = 'none';
            financePage.style.display = 'none';
            cardsPage.style.display = 'none';
            mePage.style.display = 'none';

            // Set initial active nav item to Home
            document.querySelector('.nav-item[data-page="dashboard-page"]').classList.add('active');
            document.querySelector('.nav-item[data-page="rewards-page"]').classList.remove('active');
            document.querySelector('.nav-item[data-page="finance-page"]').classList.remove('active');
            document.querySelector('.nav-item[data-page="cards-page"]').classList.remove('active');
            document.querySelector('.nav-item[data-page="me-page"]').classList.remove('active');


            navItems.forEach(item => {
                item.addEventListener('click', function() {
                    // Remove active class from all nav items
                    navItems.forEach(nav => nav.classList.remove('active'));
                    // Add active class to the clicked nav item
                    this.classList.add('active');

                    const targetPageId = this.dataset.page;

                    // Hide all page contents
                    document.querySelectorAll('.page-content').forEach(page => {
                        page.style.display = 'none';
                    });

                    // Show the selected page content
                    const targetPage = document.getElementById(targetPageId);
                    if (targetPage) {
                        targetPage.style.display = 'block';

                        // If navigating to Cards page, ensure virtual card is default
                        if (targetPageId === 'cards-page') {
                            showCardType('virtual');
                            document.querySelector('.cards-tab-item[data-card-type="virtual"]').classList.add('active');
                            document.querySelector('.cards-tab-item[data-card-type="physical"]').classList.remove('active');
                        }
                    }

                    console.log(`Navigated to: ${this.querySelector('span').textContent} page`);
                });
            });

            // Dashboard specific functionalities
            const dashboardBalanceValueSpan = document.querySelector('#dashboard-page .balance-value');
            const toggleDashboardBalanceVisibilityIcon = document.getElementById('toggleDashboardBalanceVisibility');

            if (dashboardBalanceValueSpan && toggleDashboardBalanceVisibilityIcon) {
                // Set initial balance
                dashboardBalanceValueSpan.dataset.fullBalance = DEFAULT_BALANCE;
                let isDashboardBalanceHidden = true; // Initial state is hidden

                function toggleDashboardBalance() {
                    if (isDashboardBalanceHidden) {
                        dashboardBalanceValueSpan.textContent = dashboardBalanceValueSpan.dataset.fullBalance;
                        toggleDashboardBalanceVisibilityIcon.classList.remove('fa-eye-slash');
                        toggleDashboardBalanceVisibilityIcon.classList.add('fa-eye');
                    } else {
                        dashboardBalanceValueSpan.textContent = '****';
                        toggleDashboardBalanceVisibilityIcon.classList.remove('fa-eye');
                        toggleDashboardBalanceVisibilityIcon.classList.add('fa-eye-slash');
                    }
                    isDashboardBalanceHidden = !isDashboardBalanceHidden;
                }

                toggleDashboardBalanceVisibilityIcon.addEventListener('click', toggleDashboardBalance);
                document.querySelector('#dashboard-page .balance-info').addEventListener('click', toggleDashboardBalance);
            }


            document.querySelector('#dashboard-page .balance-card .action-button.bg-white').addEventListener('click', function() {
                console.log('Add Money button clicked!');
            });

            document.querySelector('#dashboard-page .balance-card .action-button:not(.bg-white)').addEventListener('click', function() {
                console.log('Transaction History clicked!');
            });

            // Gemini API Integration: Spending Insights (Dashboard specific)
            const generateInsightBtn = document.getElementById('generateInsightBtn');
            const spendingInsightContent = document.getElementById('spendingInsightContent');

            const mockTransactions = [
                {"date": "2025-07-01", "description": "Groceries at SuperMart", "amount": 15000, "category": "Food"},
                {"date": "2025-07-02", "description": "Dinner at Fancy Restaurant", "amount": 25000, "category": "Dining Out"},
                {"date": "2025-07-03", "description": "Mobile Data Subscription", "amount": 5000, "category": "Utilities"},
                {"date": "2025-07-05", "description": "Fuel for Car", "amount": 10000, "category": "Transport"},
                {"date": "2025-07-06", "description": "Online Shopping - Clothes", "amount": 30000, "category": "Shopping"},
                {"date": "2025-07-08", "description": "Electricity Bill", "amount": 8000, "category": "Utilities"},
                {"date": "2027-07-09", "description": "Coffee Shop", "amount": 2500, "category": "Dining Out"},
                {"date": "2027-07-10", "description": "Uber Ride", "amount": 3500, "category": "Transport"},
                {"date": "2027-07-11", "description": "Cinema Tickets", "amount": 7000, "category": "Entertainment"}
            ];

            if (generateInsightBtn) {
                generateInsightBtn.addEventListener('click', async () => {
                    spendingInsightContent.innerHTML = '<div class="loading-spinner"></div>';
                    generateInsightBtn.disabled = true;

                    const prompt = `Analyze the following transaction data and provide a concise summary of spending patterns, highlight any areas where the user might be spending a lot, and suggest one actionable tip for saving money. Format the output as a short paragraph.
                    Transactions: ${JSON.stringify(mockTransactions)}`;

                    let chatHistory = [];
                    chatHistory.push({ role: "user", parts: [{ text: prompt }] });
                    const payload = { contents: chatHistory };
                    const apiKey = "";
                    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

                    try {
                        const response = await fetch(apiUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        });
                        const result = await response.json();

                        if (result.candidates && result.candidates.length > 0 &&
                            result.candidates[0].content && result.candidates[0].content.parts &&
                            result.candidates[0].content.parts.length > 0) {
                            const text = result.candidates[0].content.parts[0].text;
                            spendingInsightContent.textContent = text;
                        } else {
                            spendingInsightContent.textContent = 'Failed to generate insights. Please try again.';
                            console.error('Gemini API response structure unexpected:', result);
                        }
                    } catch (error) {
                        spendingInsightContent.textContent = 'Error generating insights. Please check your network connection.';
                        console.error('Error calling Gemini API:', error);
                    } finally {
                        generateInsightBtn.disabled = false;
                    }
                });
            }


            // Rewards specific functionalities
            document.querySelectorAll('#rewards-page .reward-item').forEach(item => {
                item.addEventListener('click', function() {
                    console.log('Reward item clicked:', this.querySelector('span').textContent);
                });
            });

            const rewardsGetButton = document.querySelector('#rewards-page .hot-voucher-card .get-button');
            if (rewardsGetButton) {
                rewardsGetButton.addEventListener('click', function() {
                    console.log('Get Hot Voucher button clicked on Rewards page!');
                });
            }

            document.querySelectorAll('#rewards-page .daily-bonus-item .go-button').forEach(button => {
                button.addEventListener('click', function() {
                    const bonusTitle = this.closest('.daily-bonus-item').querySelector('h4').textContent;
                    console.log(`'Go' button clicked for: ${bonusTitle} on Rewards page`);
                });
            });

            document.querySelector('#rewards-page .view-voucher-link').addEventListener('click', function(e) {
                e.preventDefault();
                console.log('View My Voucher clicked on Rewards page!');
            });

            const rewardsViewAllLink = document.querySelector('#rewards-page .container > .view-voucher-link:last-of-type');
            if (rewardsViewAllLink) {
                rewardsViewAllLink.addEventListener('click', function(e) {
                    e.preventDefault();
                    console.log('View All Daily Bonus clicked on Rewards page!');
                });
            }

            // Gemini API Integration: Voucher Recommender (Rewards specific)
            const suggestVoucherBtn = document.getElementById('suggestVoucherBtn');
            const voucherRecommendationContent = document.getElementById('voucherRecommendationContent');

            if (suggestVoucherBtn) {
                suggestVoucherBtn.addEventListener('click', async () => {
                    voucherRecommendationContent.innerHTML = '<div class="loading-spinner"></div>';
                    suggestVoucherBtn.disabled = true;

                    const prompt = `As a financial assistant, recommend a useful voucher for a user whose primary spending categories include 'Food', 'Dining Out', and 'Shopping'. The recommendation should be concise and directly suggest a type of voucher and why it's beneficial.`;

                    let chatHistory = [];
                    chatHistory.push({ role: "user", parts: [{ text: prompt }] });
                    const payload = { contents: chatHistory };
                    const apiKey = "";
                    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

                    try {
                        const response = await fetch(apiUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        });
                        const result = await response.json();

                        if (result.candidates && result.candidates.length > 0 &&
                            result.candidates[0].content && result.candidates[0].content.parts &&
                            result.candidates[0].content.parts.length > 0) {
                            const text = result.candidates[0].content.parts[0].text;
                            voucherRecommendationContent.textContent = text;
                        } else {
                            voucherRecommendationContent.textContent = 'Failed to get voucher recommendation. Please try again.';
                            console.error('Gemini API response structure unexpected:', result);
                        }
                    } catch (error) {
                        voucherRecommendationContent.textContent = 'Error getting voucher recommendation. Please check your network connection.';
                        console.error('Error calling Gemini API:', error);
                    } finally {
                        suggestVoucherBtn.disabled = false;
                    }
                });
            }

            // Finance specific functionalities
            const financeTabItems = document.querySelectorAll('.finance-tab-item');
            const financeBalanceValueSpan = document.querySelector('#finance-page .finance-balance-value');
            const toggleFinanceBalanceVisibilityIcon = document.getElementById('toggleFinanceBalanceVisibility');
            const owealthBalanceValueSpan = document.querySelector('#finance-page .owealth-balance-value');


            if (financeBalanceValueSpan && toggleFinanceBalanceVisibilityIcon && owealthBalanceValueSpan) {
                // Set initial balance
                financeBalanceValueSpan.dataset.fullBalance = DEFAULT_BALANCE;
                financeBalanceValueSpan.textContent = '****'; // Initial state hidden
                owealthBalanceValueSpan.textContent = DEFAULT_BALANCE; // OWealth always visible as per image

                let isFinanceBalanceHidden = true; // Initial state is hidden

                function toggleFinanceBalance() {
                    if (isFinanceBalanceHidden) {
                        financeBalanceValueSpan.textContent = financeBalanceValueSpan.dataset.fullBalance;
                        toggleFinanceBalanceVisibilityIcon.classList.remove('fa-eye-slash');
                        toggleFinanceBalanceVisibilityIcon.classList.add('fa-eye');
                    } else {
                        financeBalanceValueSpan.textContent = '****';
                        toggleFinanceBalanceVisibilityIcon.classList.remove('fa-eye');
                        toggleFinanceBalanceVisibilityIcon.classList.add('fa-eye-slash');
                    }
                    isFinanceBalanceHidden = !isFinanceBalanceHidden;
                }

                toggleFinanceBalanceVisibilityIcon.addEventListener('click', toggleFinanceBalance);
                document.querySelector('#finance-page .finance-balance-summary .item .label').addEventListener('click', toggleFinanceBalance);
            }


            financeTabItems.forEach(item => {
                item.addEventListener('click', function() {
                    financeTabItems.forEach(tab => tab.classList.remove('active'));
                    this.classList.add('active');
                    console.log('Finance tab clicked:', this.textContent.trim());
                    // In a real app, you would toggle content for Savings/Loan tabs here
                });
            });

            const savingsReportCard = document.querySelector('.savings-report-card');
            if (savingsReportCard) {
                savingsReportCard.addEventListener('click', function() {
                    console.log('Savings Report clicked!');
                });
            }


            document.querySelectorAll('.finance-grid-item').forEach(item => {
                item.addEventListener('click', function() {
                    console.log('Finance grid item clicked:', this.querySelector('h4').textContent);
                });
            });

            // Cards specific functionalities
            // Function to show/hide card content based on type
            function showCardType(type) {
                if (type === 'virtual') {
                    virtualCardContent.style.display = 'block';
                    physicalCardContent.style.display = 'none';
                } else if (type === 'physical') {
                    virtualCardContent.style.display = 'none';
                    physicalCardContent.style.display = 'block';
                }
            }

            cardsTabItems.forEach(item => {
                item.addEventListener('click', function() {
                    cardsTabItems.forEach(tab => tab.classList.remove('active'));
                    this.classList.add('active');
                    const cardType = this.dataset.cardType;
                    showCardType(cardType); // Call the function to switch content
                    console.log('Cards tab clicked:', this.textContent.trim());
                });
            });

            const getItNowBtn = document.getElementById('getItNowBtn');
            if (getItNowBtn) {
                getItNowBtn.addEventListener('click', function() {
                    const termsCheckbox = document.getElementById('termsCheckbox');
                    if (termsCheckbox && !termsCheckbox.checked) {
                        console.log('Please accept the Terms & Conditions.');
                        // In a real app, show a user-friendly message/modal
                        // For now, we'll use a console log
                        // alert('Please accept the Terms & Conditions to get your card.');
                    } else {
                        console.log('Get It Now button clicked!');
                        // Proceed with card application
                    }
                });
            }

            const qnaLink = document.querySelector('.cards-header-bar .qna-link');
            if (qnaLink) {
                qnaLink.addEventListener('click', function(e) {
                    e.preventDefault();
                    console.log('Q&A link clicked on Cards page!');
                });
            }

            // Me page specific functionalities
            const meBalanceValueSpan = document.querySelector('#me-page .balance-value');
            const toggleMeBalanceVisibilityIcon = document.getElementById('toggleMeBalanceVisibility');

            if (meBalanceValueSpan && toggleMeBalanceVisibilityIcon) {
                // Set initial balance
                meBalanceValueSpan.dataset.fullBalance = DEFAULT_BALANCE;
                meBalanceValueSpan.textContent = DEFAULT_BALANCE; // Initial state visible as per image
                toggleMeBalanceVisibilityIcon.classList.remove('fa-eye-slash'); // Ensure eye is open
                toggleMeBalanceVisibilityIcon.classList.add('fa-eye');

                let isMeBalanceHidden = false; // Initial state is visible

                function toggleMeBalance() {
                    if (isMeBalanceHidden) {
                        meBalanceValueSpan.textContent = meBalanceValueSpan.dataset.fullBalance;
                        toggleMeBalanceVisibilityIcon.classList.remove('fa-eye-slash');
                        toggleMeBalanceVisibilityIcon.classList.add('fa-eye');
                    } else {
                        meBalanceValueSpan.textContent = '****';
                        toggleMeBalanceVisibilityIcon.classList.remove('fa-eye');
                        toggleMeBalanceVisibilityIcon.classList.add('fa-eye-slash');
                    }
                    isMeBalanceHidden = !isMeBalanceHidden;
                }

                // Attach listener to the eye icon
                toggleMeBalanceVisibilityIcon.addEventListener('click', toggleMeBalance);
                // Also make the whole balance info area clickable
                document.querySelector('#me-page .balance-info').addEventListener('click', toggleMeBalance);
            }

            const safetyTipsButton = document.querySelector('.safety-tips-card .view-button');
            if (safetyTipsButton) {
                safetyTipsButton.addEventListener('click', function() {
                    console.log('Safety Tips View button clicked!');
                });
            }

            // Gemini API Integration: Personalized Security Advice (Me specific)
            const getSecurityTipsBtn = document.getElementById('getSecurityTipsBtn');
            const securityAdviceContent = document.getElementById('securityAdviceContent');

            if (getSecurityTipsBtn) {
                getSecurityTipsBtn.addEventListener('click', async () => {
                    securityAdviceContent.innerHTML = '<div class="loading-spinner"></div>';
                    getSecurityTipsBtn.disabled = true;

                    const prompt = `Provide 3 concise and actionable security tips for a user managing their money through a mobile banking app. Focus on digital security and account protection. Format them as a short, numbered list.`;

                    let chatHistory = [];
                    chatHistory.push({ role: "user", parts: [{ text: prompt }] });
                    const payload = { contents: chatHistory };
                    const apiKey = "";
                    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`;

                    try {
                        const response = await fetch(apiUrl, {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(payload)
                        });
                        const result = await response.json();

                        if (result.candidates && result.candidates.length > 0 &&
                            result.candidates[0].content && result.candidates[0].content.parts &&
                            result.candidates[0].content.parts.length > 0) {
                            const text = result.candidates[0].content.parts[0].text;
                            securityAdviceContent.textContent = text;
                        } else {
                            securityAdviceContent.textContent = 'Failed to get security tips. Please try again.';
                            console.error('Gemini API response structure unexpected:', result);
                        }
                    } catch (error) {
                        securityAdviceContent.textContent = 'Error getting security tips. Please check your network connection.';
                        console.error('Error calling Gemini API:', error);
                    } finally {
                        getSecurityTipsBtn.disabled = false;
                    }
                });
            }

            document.querySelectorAll('.me-menu-item').forEach(item => {
                item.addEventListener('click', function() {
                    console.log('Me menu item clicked:', this.querySelector('h4').textContent);
                });
            });
        });