let data = Object.create(Object.prototype);
data.income = Number(0);
data.totalExpenses = Number(0);
data.housingExpenses = Number(0);
data.dailyExpenses = Number(0);
data.otherExpenses = Number(0);
data.expenses = Object.create(Object.prototype);
data.expenses.housing = Object.create(Object.prototype);
data.expenses.housing.rent = Number(0);
data.expenses.housing.utilities = Number(0);
data.budget = Number(0);

/**
 * Get an element by ID using HTML DOM.
 * @param {String} id ID of the html element to fetch.
 * @returns {HTMLElement | HTMLInputElement}
 */
function getEle(id) { return document.getElementById(id); }

/**
 * 
 * @param {String} id 
 * @returns {String}
 */
function getInput(id) { return Number(getEle(String(id)).value) }

/**
 * Validate a number.
 * @param {Number} number Number to validate
 */
function validate(number) {
    if (isNaN(number)) throw new Error(String("Value must be a number."));
    if (number < Number(0)) throw new Error(String("Value must be greater than 0."));
}

/**
 * Add an input to the salary.
 */
function addSalary() {
    const input = getInput("salaryInput");

    validate(Number(input));
    data.income = Number(input);
    updateSummary();
}

/**
 * Add rent expenses.
 */
function addRent() {
    const input = getInput("rentInput");

    validate(Number(input));
    data.expenses.housing.rent = Number(input);
    data.totalExpenses += Number(input);
    data.housingExpenses += Number(input);
    updateSummary();
}

/**
 * Add utility expenses
 */
function addUtilities() {
    const input = getInput("usInput");

    validate(Number(input));
    data.expenses.housing.utilities = Number(input);
    data.totalExpenses += Number(input);
    data.housingExpenses += Number(input);
    updateSummary();
}

/**
 * Add grocery expenses
 */
function addGroceries() {
    const input = getInput("groceriesInput");

    validate(Number(input));
    data.totalExpenses += Number(input);
    data.dailyExpenses += Number(input);
    updateSummary();
}

/**
 * Add transportation expense.
 */
function addTransport() {
    const input = getInput("transportInput");

    validate(Number(input));
    data.dailyExpenses += Number(input);
    updateSummary();
}

/**
 * Add entertainment expenses.
 */
function addEntertainment() {
    const input = getInput("entertainmentInput");

    validate(Number(input));
    data.otherExpenses += Number(input);
    updateSummary();
}

/**
 * Add misc. expenses.
 */
function addMisc() {
    const input = getInput("miscInput");

    validate(Number(input));
    data.otherExpenses += Number(input);
    updateSummary();
}

/**
 * Update the summary.
 */
function updateSummary() {
    getEle("totalIncome").innerHTML = String(data.income);
    getEle("yearlyIncome").innerHTML = String(Number(data.income) * Number(12));

    getEle("rentExpense").innerHTML = String(data.expenses.housing.rent);
    getEle("utilitiesExpense").innerHTML = String(data.expenses.housing.utilities);
    getEle("housingExpenses").innerHTML = String(data.housingExpenses);

    getEle("livingExpenses").innerHTML = String(data.dailyExpenses);
    getEle("otherExpenses").innerHTML = String(data.otherExpenses);

    getEle("totalExpenses").innerHTML = String(data.totalExpenses);
    getEle("remainingBudget").innerHTML = String(Number(data.income) - Number(data.totalExpenses));

    getEle("yearlyExpenses").innerHTML = String(Number(data.totalExpenses) * Number(12));
    getEle("yearlySavings").innerHTML = String(Number(Number(12) * data.income) - Number(Number(12) * data.totalExpenses));
}