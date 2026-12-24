// max is 1 trillion AED because logically no one will log that unless there is some crazy inflation
const MAX_FILS = 100000000000000;

/*
- Monthly report logic: 
    - On month change, the system resets the current month's Total Spending to zero.
    - When the user wishes to see the previous month's spending, the system will calculate it and display it.

*/

// the caller guarantees at most two decimals; anything finer is rounded
// the input is from the form
// the output is a positve integer in fils
// the failure value is null
export function string_to_fils(amount_txt) {
  const result = Math.round(Number(amount_txt) * 100);

  // checks for whether the number can be used for the storage
  if (!Number.isSafeInteger(result) || result >= MAX_FILS || result <= 0) {
    return null;
  }

  return result;
}

// the input is an integer count of fils
// the output is a non-negative string with two decimals
// the failure value is null
export function fils_to_string(amount_num) {
  if (!Number.isSafeInteger(amount_num)) {
    return null;
  }

  if (amount_num >= MAX_FILS || amount_num < 0) {
    return null;
  }

  const amount_txt = (amount_num / 100).toFixed(2);
  return amount_txt;
}
