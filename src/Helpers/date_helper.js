export function formatDate(isoString) {
    const date = new Date(isoString);
  
    // Get day with ordinal suffix
    const day = date.getDate();
    const ordinalSuffix = (n) => {
      if (n > 3 && n < 21) return "th";
      switch (n % 10) {
        case 1: return "st";
        case 2: return "nd";
        case 3: return "rd";
        default: return "th";
      }
    };
  
    const monthNames = [
      "January", "February", "March", "April", "May", "June",
      "July", "August", "September", "October", "November", "December"
    ];
  
    const formattedDay = `${day}${ordinalSuffix(day)}`;
    const month = monthNames[date.getMonth()];
    const year = date.getFullYear();
  
    // Format hours and minutes
    let hours = date.getHours();
    const minutes = date.getMinutes().toString().padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12; // Convert 24-hour to 12-hour format
  
    return `${formattedDay} ${month} ${year} at ${hours}:${minutes} ${ampm}`;
  }
  