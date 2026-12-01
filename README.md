# BetterDateJs
An improved version of the JavaScript Date class with improved formatting.

## Features
* Improved `getDay()`, `getMonth()`, `getDate()`, `getYear()`, `getHours()`, `getMinutes()`, and `getSeconds()` methods with formatting options.
* `formatDate()` and `formatUTCDate()` methods for custom date formatting with support for multiple format tokens.
* Warning system for unknown format tokens in custom date strings.
* Full UTC equivalents for all methods.
* `getTimezoneOffset()` method with options for hours/minutes and GMT prefix.

## Installation
```bash
npm install @spark4444/better-date-js
```

## Examples
```javascript
import BetterDate from "./BetterDate.js";
const date = new BetterDate();

// Get day in different formats
console.log(date.getDay()); // "Sunday"
console.log(date.getDay(true)); // "Sun"

// Get month in different formats
console.log(date.getMonth()); // "January"
console.log(date.getMonth(true)); // "01"
console.log(date.getMonth(true, true)); // "1"

// Get date and year
console.log(date.getDate()); // "12" (padded)
console.log(date.getDate(true)); // "12" (short)
console.log(date.getYear()); // "2024"
console.log(date.getYear(true)); // "24"

// Get time components
console.log(date.getHours()); // "12" (padded)
console.log(date.getHours(true)); // "12" (short)
console.log(date.getMinutes()); // "34" (padded)
console.log(date.getSeconds()); // "56" (padded)

// Get timezone offset
console.log(date.getTimezoneOffset(false, true)); // "GMT+1"
console.log(date.getTimezoneOffset()); // "+1"
console.log(date.getTimezoneOffset(true, true)); // "-60" (in minutes)

// Format date with custom format
console.log(date.formatDate("{dddd}, {MMMM} {DD}, {YYYY}"));
// "Sunday, January 12, 2024"

console.log(date.formatDate("{YYYY}-{MM}-{DD} {hh}:{mm}:{ss}"));
// "2024-01-12 12:34:56"

// UTC versions
console.log(date.getUTCDay()); // "Sunday"
console.log(date.getUTCMonth()); // "January"
console.log(date.formatUTCDate("{dddd}, {MMMM} {DD}, {YYYY}"));
// "Sunday, January 12, 2024" (in UTC time)
```

### Current state of this project
finished