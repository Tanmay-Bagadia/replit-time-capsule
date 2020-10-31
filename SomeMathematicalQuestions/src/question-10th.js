document.write("<br>");
document.write("THE REVERSE OF DIGITS OF A TWO DIGIT NUMBER", "<br>");
document.write("<br>");
function reverse(number) {
  var x, z, a;
  x = number % 10;
  z = number / 100;
  a = ((number % 100) - x) / 10;
  var result = 100 * x + 10 * a + z;
  var u = parseInt(result, 10);
  return u;
}
document.write("<br>");
document.write("The reverse of digits of 179 :", reverse(179));
document.write("<br>");
document.write("The reverse of digits of 345 :", reverse(345));
document.write("<br>");
document.write("The reverse of digits of 693 :", reverse(693));
document.write("<br>");
