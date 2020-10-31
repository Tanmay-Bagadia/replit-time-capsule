document.write("<br>");
document.write("THE GREATEST NUMBER IN ANY THREE NUMBER", "<br>");
document.write("<br>");
function maximum(x, y, z) {
  if (x > y) {
    document.write("The greatest number among 10 , 0 , -13 is", x, "<br>");
  } else if (x > z) {
    document.write("The greatest number among 10 , 0 , -13 is", x, "<br>");
  }
  if (y > x) {
    document.write("The greatest number among 650 , 340 ,577 is", y, "<br>");
  } else if (y > z) {
    document.write("The greatest number among 650 , 340 ,577 is", y, "<br>");
  }
  if (z > y) {
    document.write("The greatest number among 304 , 596, 273 is", z, "<br>");
  } else if (z > x) {
    document.write("The greatest number among 304 , 596, 273 is", z, "<br>");
  }
}
maximum(10, 0, -13);
maximum(650, 340, 577);
maximum(304, 596, 273);
document.write("<br>");
