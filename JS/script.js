let adultcount = 0;
let childcount = 0;
let FamilyPackage = 0;

const MAX_ADULT_TICKETS = 4;
const MAX_CHILD_TICKETS = 5;
const MAX_FAMILY_PACKAGES = 5;

const ADULT_TICKET_PRICE = 10.00;
const CHILD_TICKET_PRICE = 5.00;
const FAMILY_PACKAGE_PRICE = 30.00;

function init() {
  loadMovies();
}

function TotalAdults() {
  return adultcount + (FamilyPackage * 2);
}

function TotalChildren() {
  return childcount + (FamilyPackage * 3);
}

function TotalPrice() {
  return (adultcount * ADULT_TICKET_PRICE) +
         (childcount * CHILD_TICKET_PRICE) +
         (FamilyPackage * FAMILY_PACKAGE_PRICE);
}

function increaseAdult() {
  if (TotalAdults() < MAX_ADULT_TICKETS) adultcount++;
  loadMovies();
}

function decreaseAdult() {
  if (adultcount > 0) adultcount--;
  loadMovies();
}

function increaseChild() {
  if (TotalChildren() < MAX_CHILD_TICKETS) childcount++;
  loadMovies();
}

function decreaseChild() {
  if (childcount > 0) childcount--;
  else if (FamilyPackage > 0) FamilyPackage--;
  loadMovies();
}

function addFamilyPackage() {
  if (FamilyPackage < MAX_FAMILY_PACKAGES && TotalAdults() + 2 <= MAX_ADULT_TICKETS && TotalChildren() + 3 <= MAX_CHILD_TICKETS) {
    FamilyPackage++;
  }
  loadMovies();
}

function removeFamilyPackage() {
  if (FamilyPackage > 0) FamilyPackage--;
  loadMovies();
}

function loadMovies() {
  document.getElementById("adultCount").textContent = TotalAdults();
  document.getElementById("childCount").textContent = TotalChildren();
  document.getElementById("familyCount").textContent = FamilyPackage;
  document.getElementById("totalPrice").textContent = TotalPrice().toFixed(2);

  document.getElementById("adultPlus").disabled = TotalAdults() >= MAX_ADULT_TICKETS;
  document.getElementById("adultMinus").disabled = (adultcount === 0);

  document.getElementById("childPlus").disabled = TotalChildren() >= MAX_CHILD_TICKETS;
  document.getElementById("childMinus").disabled = (childcount === 0 && FamilyPackage === 0);

  document.getElementById("familyPlus").disabled = FamilyPackage >= MAX_FAMILY_PACKAGES || TotalAdults() + 2 > MAX_ADULT_TICKETS || TotalChildren() + 3 > MAX_CHILD_TICKETS;

  document.getElementById("familyMinus").disabled = (FamilyPackage === 0);
}
