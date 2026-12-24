const STORAGE_KEY = "ZeeKey_Storage_v1";

/*

- On load failure, return an empty array
- Storage Key name: "ZeeKey_Storage_v1" -> update the version only
- Expense Record fields:
    1) The amount itself (amount_fils)
    2) User-defined tag to keep track of what category the user has selected it for (does not exist yet)
    3) A date to show when the user added the expense
    4) An ID for the expense record

- Date format: local YYYY-MM-DD
- ID will be randomly generated as opposed to an incremental counter
- Amount will be an Integer of the smallest unit (fils) and the conversion lives in budget.js

*/

// corrupted data will return an empty array and the next save call will overwrite the data
export function load() {
  try {
    // read from the local storage using getItem
    const data = localStorage.getItem(STORAGE_KEY);

    // if no data exists
    if (data === null) {
      console.info("No data was found.");
      return [];
    }

    // then parse the item from string to an array
    const parsed_data = JSON.parse(data);
    if (!Array.isArray(parsed_data)) {
      console.error(
        `Expected an array under ${STORAGE_KEY}, got type: ${typeof parsed_data}`,
      );
      return [];
    }
    // return an array of the expenses
    return parsed_data;
  } catch (error) {
    console.error(error);
    return [];
  }
}

export function save(items) {
  // return success depnding on whether the save operation was successful or not
  let success = false;

  if (!Array.isArray(items)) {
    console.error(`Expected an array, got type: ${typeof items}`);
    return success;
  }

  // since storage can be full, we use a try-catch block to make sure the system doesn't silently fail
  try {
    const json_expenses = JSON.stringify(items);

    localStorage.setItem(STORAGE_KEY, json_expenses);

    success = true;
    return success;
  } catch (error) {
    console.error(error);
    return success;
  }
}
