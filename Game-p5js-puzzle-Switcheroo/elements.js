class GroundType {
  /**
   * GroundType
   * @param {string} type "#" | "-"
   * @param {number} x
   * @param {number} y
   */
  constructor(type, x, y) {
    this.type = type;
    this.x = x;
    this.y = y;
  }

  change() {
    this.type = this.type == "#" ? "-" : "#";
  }
}