// async function
function fetchDataWithCallback() {
  try {
  } catch (error) {}
}

//settimeout
setTimeout(
  //function,
  2000,
);

//function to use as callback
function forCallback() {
  console.log("Data fetched");
}

//consolidation

function forCallback() {
  console.log("Data fetched");
}

function fetchDataWithCallback(forCallback) {
  try {
    setTimeout(forCallback, 2000);
  } catch (error) {
    console.log("Fetch failed");
  }
}

fetchDataWithCallback(forCallback);
