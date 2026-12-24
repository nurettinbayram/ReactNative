///https://my.locationiq.com/dashboard

const API_KEY = "pk.26154b95d119741d100b5996b6d81452";

/**
 *
 * @param {String} lat
 * @param {String} lng
 * @returns {String}
 */
export async function getAddress(lat, lng) {
  const response = await fetch(
    `https://us1.locationiq.com/v1/reverse?key=${API_KEY}&lat=${lat}&lon=${lng}&format=json`,
  );
  if (!response.ok) {
    throw new Error("Address couldn't get!!!");
  }
  const data = await response.json();
  return data.display_name;
}
