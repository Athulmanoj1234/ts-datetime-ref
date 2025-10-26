// Online Typescript Editor for free
// Write, Edit and Run your Typescript code using TS Online Compiler

const currDate: Date = new Date();  //new Date is used to create date object with current date and time.
// console.log(currDate);

//new Date(string date) c creates an date object from a specified date string
const specifiedDateString = new Date("2020-04-20, 01:20:12:340"); //i whish date and time should be separated by coma or a space
// console.log(specifiedDateString);

const specifiedDateByDateOnly = new Date("2003-04-20");
// console.log(specifiedDateByDateOnly);

// new Date(year, month, ...) creates a date object with a specified date and time.
const comaSeparatedDates = new Date(2003, 4, 20, 4, 0, 0, 0); //output will be like this 2003-05-20T04:00:00.000Z  \
//and in coma separation format if the months start from 0 - 11 so if the index is 4 then the month will be may
// console.log(comaSeparatedDates);

// Specifying a month higher than 11, will not result in an error but add the overflow to the next year:
const firstSimilarMonthDate = new Date(2002, 5, 20, 4, 0, 0, 0);
// console.log("First Date:", firstSimilarMonthDate);
// .... is same as ..........
const secondSimilarMonthDate = new Date(2002, 17, 20, 4, 0, 0, 0);
// console.log("second Date:", secondSimilarMonthDate);
const isSameDate = firstSimilarMonthDate.getTime() === secondSimilarMonthDate.getTime(); //to check eqaulity and inequality between 2 dates use new Date().getTime();
// console.log(isSameDate);

//giving two digit numbers as the first argument willbe resulted in 19(digit1, digit2)
const nineteenthCenturyDate = new Date(99, 5, 20, 4, 0, 0, 0);
// console.log("NineTeenth century Date is :", nineteenthCenturyDate);



//printing only date and month 
const onlyDateAndMonth = new Date("2023-12");  //then the day will be 01
// console.log("date and month only is:", onlyDateAndMonth);

const onlyYear = new Date("2023");
// console.log("rest of the date with only year is:", onlyYear); // then the month and day will be 01-01

//if we want subtract the time with the relative time 
const relativeTime = new Date("2024-03-20T00:20:10-20:00");  //so the actual time is 12:00(00:20) when we substract is with 20:00 the result will be time as 12-20 = -8  -will ignore and time will be 08:20(railway time as 20:20)
// console.log("the substracted related time is:", relativeTime);

//.. js short dates written in the format of MM/DD/YYYY ..////
const shortDate = new Date("05/30/2002"); //output will be js short dates 2002-05-30T00:00:00.000Z
// console.log("js short dates", shortDate);

//.. js long dates format monthname/DD/YYYY
const longDate = new Date("December 4 2003"); //long date 2003-12-04T00:00:00.000Z  
//in long dates month and date can be of any order
// console.log("long date", longDate);

//Date.Parse("date string") returns number of milliseconds between jan 1 1970 and date we can also use long dates inside Date.parse("monthname/DD/YYYY")
const parsedDate = Date.parse("2022-03-12"); //1647043200000 - output 
// console.log(parsedDate);

//then we can convert this parsed date milliseconds into Date object
const parsedDateToDateObject = new Date(parsedDate);
// console.log("parsed date to milliseconds", parsedDateToDateObject);

const dateInstance = new Date("2034-04-29T18:02:20Z");  
const timeInUtc = dateInstance.getUTCHours();  //then hrs will show less than 5:5hr of local hrs if system hrs is 10:00 am the utc time format will show as 4:30 am
const localHrs = dateInstance.getHours(); //
// console.log("utc date", timeInUtc);
// console.log("local hrs", localHrs);

const toCheck = new Date();
const differenceLocalUtc = toCheck.getTimezoneOffset();
// console.log("the actual time is:"+ toCheck + "difference of local time and utc hours is:", differenceLocalUtc);

const dateYearToBeEdited = new Date("june 10, 2023"); 
const settedDate = dateYearToBeEdited.setFullYear(2024); //setFullYear Method is used so set or edit  the year to specified year

// console.log("the edited or setted year:", new Date(settedDate);

const dateYearToBeEditedAndAdd = new Date("june 10, 2023"); 
const settedDateAndEdit = dateYearToBeEditedAndAdd.setFullYear(2024, 10, 25); //we can also set month and day as optional
// console.log("the edited or setted year:", new Date(settedDateAndEdit));


// setDate()	Set the day as a number (1-31)
// setFullYear()	Set the year (yyyy)
// setHours()	Set the hour (0-23)
// setMilliseconds()	Set the milliseconds (0-999)
// setMinutes()	Set the minutes (0-59)
// setMonth()	Set the month (0-11)
// setSeconds()	Set the seconds (0-59)
// setTime()	Set the time (milliseconds since January 1, 1970)