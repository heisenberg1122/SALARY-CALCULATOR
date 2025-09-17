
    // Employee Names
    const employees1 = "MARK";
    const employees2 = "JUNE";
    const employees3 = "MARIA";

    // Input of rate per day
    let MARK_rate = Number(prompt(employees1 + "'s RATE PER DAY IS "));
    let JUNE_rate = Number(prompt(employees2 + "'s RATE PER DAY IS "));
    let MARIA_rate = Number(prompt(employees3 + "'s RATE PER DAY IS "));

    
    // Input of number of days worked
    let MARK_days = Number(prompt(employees1 + "'s NO OF DAYS WORKED "));
    let JUNE_days = Number(prompt(employees2 + "'s NO OF DAYS WORKED "));
    let MARIA_days = Number(prompt(employees3 + "'s NO OF DAYS WORKED "));


    // Calculation of Salary and Tax
    let MARK_salary = MARK_rate  *  MARK_days;
    let JUNE_salary = JUNE_rate   * JUNE_days;
    let MARIA_salary = MARIA_rate * MARIA_days; 

    // Tax Calculation at 10%
    let MARIA_tax = MARIA_salary * 0.10;
    let JUNE_tax = JUNE_salary * 0.10;
    let MARK_tax = MARK_salary * 0.10;

    // Output Results
    console.log("THEREFORE, " + employees1 + "'s TOTAL SALARY IS " + MARK_salary);
    console.log("THEREFORE, " + employees2 + "'s TOTAL SALARY IS " + JUNE_salary);
    console.log("AND " + employees3 + "'s TOTAL SALARY IS " + MARIA_salary);

    // Tax Output
    console.log( employees1 + "'s TAX AMOUNT: " + MARK_tax);
    console.log( employees2 + "'s TAX AMOUNT: " + JUNE_tax); 
    console.log( employees3 + "'s TAX AMOUNT: " + MARIA_tax);

    // Total Tax and Net Income Output
    console.log("THEREFORE THEIR TOTAL TAX AMOUNT IS " + (MARIA_tax + JUNE_tax + MARK_tax) );
    console.log("AND THEIR TOTAL NET INCOME IS " + ((MARK_salary - MARK_tax) + (JUNE_salary - JUNE_tax) + (MARIA_salary - MARIA_tax)) );

    // Individual Net Income Output
    console.log(employees1 +"'s NET INCOME IS: " + (MARK_salary - MARK_tax));
    console.log(employees2 +"'s NET INCOME IS: " + (JUNE_salary - JUNE_tax));
    console.log(employees3 +"'s NET INCOME IS: " + (MARIA_salary - MARIA_tax));










    