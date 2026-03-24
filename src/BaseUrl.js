export const secret_key = "access_token_secret";
let production = "NO"; //YES ==live NO ==localhost

// let production = "YES"; //YES ==live NO ==localhost


export let BASE_URL = "";

if (production === "YES") {
  // for production

  BASE_URL =
    window.location.protocol +
    "//" +
    window.location.hostname +
    `${
      window.location.port !== ""
        ? `:${window.location.port}`
        :  ""
    }`;

} else {

  BASE_URL = "http://localhost:5000";

}   