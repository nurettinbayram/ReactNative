export class Place {
  /**
   *
   * @param {String} title
   * @param {String} imageUri
   * @param {String} arddess
   * @param {*} location
   */
  constructor(title, imageUri, address, location) {
    this.title = title;
    this.imageUri = imageUri;
    this.address = address;
    this.location = location; /// it is object include {lat:0.2322, lng:1.343}
    this.id = new Date().toString() + Math.random().toString();
  }
}
