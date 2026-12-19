# Coding Exercise - Prime Tables

A Node.js console application that takes numeric input (N) from a user and outputs a multiplication table of (N) prime numbers.

## Installation & Setup

### Prerequisites

* Node.js (minimum version 17.0.0, built and tested on v22.17.1)

### Steps

1. Clone this repository:

```
git clone https://github.com/Oliver1334/prime-tables-findmypast.git
```

2. Navigate to the project directory:

```
cd prime-tables-findmypast
```

3. Install dependencies:

```
npm install
```

4. Run the application:

```
node app.js
```

5. Run the tests:

```
npm test
```

## What I'm pleased with

* The structure of my application breaks the different steps up clearly into functions: generating the array of N prime numbers, generating the multiplication table data, then formatting the data into a string to display, as well as input validation for when users enter inputs other than whole numbers.
* The structure and amount of unit testing throughout. I built the application through thorough incremental unit testing, which is evident from my commit history and the organisation of my testing files.
* I was able to create the `generatePrimes` function, then stop and think about the efficiency of the for loop checks to determine if a number is prime, before implementing updates that reduce the number of these checks.
* When my application was finished and running, generating tables for 10 primes, I was able to go back and add new formatting tests to fix the output table format and keep it to a clean grid.

## What I would do with more time

* Look for further ways to improve the efficiency of my prime algorithm by reducing the number of checks it makes.
* Research other ways of mathematical ways of identifying prime numbers, that could lead to using a different algorithm altogether.
* Look into making the `generatePrimes` function skip even numbers, as every even number after 2 is a multiple of 2 and therefore not prime.
* Look into more accurate tests on performance and efficiency.
* Set an upper limit on N, as it is a console application and larger number inputs cannot be displayed correctly on a standard screen.
* Test `app.js` end to end, properly mocking console inputs.
* Add a "generate another table? (Y/N)" option so the app does not need restarting.