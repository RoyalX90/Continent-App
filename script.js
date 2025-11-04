function check() {
  let African_Data = [
    "Nigeria", "Ghana", "Kenya", "South Africa", "Egypt", "Ethiopia", "Morocco", "Algeria", "Uganda", "Tanzania",
    "Angola", "Cameroon", "Senegal", "Sudan", "Zimbabwe", "Zambia", "Botswana", "Namibia", "Rwanda", "Tunisia"
  ];

  let Asian_Data = [
    "China", "India", "Japan", "South Korea", "Indonesia", "Saudi Arabia", "Thailand", "Philippines", "Vietnam", "Malaysia",
    "Nepal", "Pakistan", "Bangladesh", "Singapore", "Turkey", "Israel", "Iran", "Iraq", "Sri Lanka", "Myanmar"
  ];

  let European_Data = [
    "France", "Germany", "Italy", "Spain", "United Kingdom", "Netherlands", "Sweden", "Norway", "Poland", "Greece",
    "Switzerland", "Portugal", "Belgium", "Austria", "Finland", "Denmark", "Ireland", "Czech Republic", "Hungary", "Romania"
  ];

  let NorthAmerican_Data = [
    "United States", "Canada", "Mexico", "Cuba", "Jamaica", "Honduras", "Guatemala", "Panama", "Costa Rica", "Bahamas",
    "Barbados", "Haiti", "Dominican Republic", "Belize", "Trinidad and Tobago", "Nicaragua", "El Salvador"
  ];

  let SouthAmerican_Data = [
    "Brazil", "Argentina", "Chile", "Peru", "Colombia", "Ecuador", "Uruguay", "Venezuela", "Paraguay", "Bolivia",
    "Suriname", "Guyana"
  ];

  let Australian_Data = [
    "Australia", "New Zealand", "Fiji", "Papua New Guinea", "Samoa", "Tonga", "Vanuatu", "Solomon Islands", "Micronesia"
  ];

  let Antarctic_Data = ["No permanent countries"];

  let user_input = document.getElementById("input").value.trim();

  if (user_input === "") {
    document.getElementById("text").textContent = "";
    return;
  }

  if (African_Data.some(c => c.toLowerCase() === user_input.toLowerCase())) {
    document.getElementById("text").textContent = "That country is in Africa!";
  } else if (Asian_Data.some(c => c.toLowerCase() === user_input.toLowerCase())) {
    document.getElementById("text").textContent = "That country is in Asia!";
  } else if (European_Data.some(c => c.toLowerCase() === user_input.toLowerCase())) {
    document.getElementById("text").textContent = "That country is in Europe!";
  } else if (NorthAmerican_Data.some(c => c.toLowerCase() === user_input.toLowerCase())) {
    document.getElementById("text").textContent = "That country is in North America!";
  } else if (SouthAmerican_Data.some(c => c.toLowerCase() === user_input.toLowerCase())) {
    document.getElementById("text").textContent = "That country is in South America!";
  } else if (Australian_Data.some(c => c.toLowerCase() === user_input.toLowerCase())) {
    document.getElementById("text").textContent = "That country is in Australia (Oceania)!";
  } else if (Antarctic_Data.some(c => c.toLowerCase() === user_input.toLowerCase())) {
    document.getElementById("text").textContent = "That’s Antarctica!";
  } else {
    document.getElementById("text").textContent = "Country not found!";
  }

  document.getElementById("input").value = "";
}


