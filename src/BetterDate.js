// Get the timezone options for the user

// Function to add a zero to the start of a number if it's length is 1
function padZero(value) {
    return String(value).padStart(2, "0");
}

export default class BetterDate extends Date {
  constructor(...args) {
    super(...args);
  }
  getFullYear = undefined;
  getUTCFullYear = undefined;

  // Helpers
  #formatDay(nativeFn, asShort) {
    const day = nativeFn.call(this);
    if (asShort) return ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"][day];
    return [
      "Sunday",
      "Monday",
      "Tuesday",
      "Wednesday",
      "Thursday",
      "Friday",
      "Saturday",
    ][day];
  }

  #formatMonth(nativeFn, asNumber, asShort) {
    const month = nativeFn.call(this);
    if (asShort && asNumber) return month + 1;
    if (asShort)
      return [
        "Jan",
        "Feb",
        "Mar",
        "Apr",
        "May",
        "Jun",
        "Jul",
        "Aug",
        "Sep",
        "Oct",
        "Nov",
        "Dec",
      ][month];
    if (asNumber) return padZero(month + 1);
    return [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ][month];
  }

  #formatDate(nativeDateFn, asShort) {
    if (asShort) return nativeDateFn.call(this);
    return padZero(nativeDateFn.call(this));
  }

  #formatYear(nativeFullYearFn, nativeYearFn, asShort, old) {
    if (asShort) return nativeFullYearFn.call(this).toString().slice(-2);
    if (old)
      return nativeYearFn
        ? nativeYearFn.call(this)
        : nativeFullYearFn.call(this) - 1900;
    return nativeFullYearFn.call(this);
  }

  #formatUnit(nativeFn, asShort) {
    return asShort ? nativeFn.call(this) : padZero(nativeFn.call(this));
  }

  #buildCustomFormat(isUTC, format) {
    const callMethod = (name, ...args) => {
        const methodName = `get${isUTC ? "UTC" : ""}${name}`;
        return this[methodName](...args);
    };
    const map = {
      DD: callMethod("Date"),
      D: callMethod("Date", true),
      MMMM: callMethod("Month"),
      MMM: callMethod("Month", false, true),
      MM: callMethod("Month", true),
      M: callMethod("Month", true, true),
      YYYY: callMethod("Year"),
      YY: callMethod("Year", true),
      dddd: callMethod("Day"),
      dd: callMethod("Day", true),
      hh: callMethod("Hours"),
      h: callMethod("Hours", true),
      mm: callMethod("Minutes"),
      m: callMethod("Minutes", true),
      ss: callMethod("Seconds"),
      s: callMethod("Seconds", true),
      timeZoneOffset: this.getTimezoneOffset(),
      timeZoneOffsetMinutes: this.getTimezoneOffset(true),
    };

    const pattern = new RegExp(`\\{(${Object.keys(map).join("|")})\\}`, "g");
    let result = format.replace(pattern, (matched, key) => {
        return map[key];
    });

    const matches = result.match(/{(?!%)[^}]*(?<!%)}/g);
    if (matches) {
      console.warn("Warning: Unknown formats found:", matches.join(", "));
    }

    return result.replace(/%\{%/g, "{").replace(/%\}%/g, "}");
  }

  // Normal Versions
  getDay(asShort) {
    return this.#formatDay(super.getDay, asShort);
  }
  getMonth(asNumber, asShort) {
    return this.#formatMonth(super.getMonth, asNumber, asShort);
  }
  getDate(asShort) {
    return this.#formatDate(super.getDate, asShort);
  }
  getYear(asShort, old) {
    return this.#formatYear(super.getFullYear, super.getYear, asShort, old);
  }
  getHours(asShort) {
    return this.#formatUnit(super.getHours, asShort);
  }
  getMinutes(asShort) {
    return this.#formatUnit(super.getMinutes, asShort);
  }
  getSeconds(asShort) {
    return this.#formatUnit(super.getSeconds, asShort);
  }
  formatDate(format) {
    return this.#buildCustomFormat(false, format);
  }

  // UTC Versions
  getUTCDay(asShort) {
    return this.#formatDay(super.getUTCDay, asShort);
  }
  getUTCMonth(asNumber, asShort) {
    return this.#formatMonth(super.getUTCMonth, asNumber, asShort);
  }
  getUTCDate(asShort) {
    return this.#formatDate(super.getUTCDate, asShort);
  }
  getUTCYear(asShort, old) {
    return this.#formatYear(super.getUTCFullYear, null, asShort, old);
  }
  getUTCHours(asShort) {
    return this.#formatUnit(super.getUTCHours, asShort);
  }
  getUTCMinutes(asShort) {
    return this.#formatUnit(super.getUTCMinutes, asShort);
  }
  getUTCSeconds(asShort) {
    return this.#formatUnit(super.getUTCSeconds, asShort);
  }
  formatUTCDate(format) {
    return this.#buildCustomFormat(true, format);
  }

  // Fuckass code
  getTimezoneOffset(asMinutes, addGMT) {
    const includeGMT = (gmt, text, comparisonNumber) => {
        const sign = comparisonNumber >= 0 ? "+" : "";
        text = `${sign}${text}`;
        return gmt ? `GMT${text}` : text;
    };

    const negatedOffset = -super.getTimezoneOffset();
    if (asMinutes) return includeGMT(addGMT, negatedOffset, negatedOffset);

    let offset = Math.trunc(negatedOffset / 60);
    if (negatedOffset % 60 !== 0) {
      offset = `${Object.is(offset, -0) ? "-0" : offset}:${padZero(Math.abs(negatedOffset % 60))}`;
    }

    return includeGMT(addGMT, offset, negatedOffset);
  }
}