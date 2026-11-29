let myProfile = {
  firstName: "Mubarak",
  lastName: "Olasunkanmi",
  dateOfBirth: new Date("2001-12-11"),
  /*creating a function to get the calculated age by subtracting the year derived from dateOfBirth key from the current year derived from Date() and assigning the output to "age" key.*/
  age: function () {
    return new Date().getFullYear() - this.dateOfBirth.getFullYear();
  },
  nationality: "Nigerian",
  currentLocation: "Nigeria",
  hobbies: ["playing table-tennis", "football game"],
};
