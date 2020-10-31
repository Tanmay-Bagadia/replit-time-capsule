function add(number) {
  var x, z, a;
  x = number % 10;
  z = number / 100;
  a = ((number % 100) - x) / 10;
  var result = x + z + a;
  var me = parseInt(result, 10);
  return me;
}
document.write("The sum of digits of 234 is:", add(234));
document.write("<br>");
document.write("The sum of digits of 785 is:", add(785));
document.write("<br>");
document.write("The sum of digits of 909 is:", add(909));
document.write("<br>");
