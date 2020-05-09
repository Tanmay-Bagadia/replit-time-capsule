import sys
import os
import time
from time import sleep

def move(text):
  for each in text:
    sys.stdout.write(each)
    sys.stdout.flush()
    sleep(0.05)

Grey= "\033[1;30m"

Green= "\033[1;32m"

Orange= "\033[1;33m"

Blue= "\033[1;34m"

Turqoise= "\033[1;36m"

Purple= "\033[1;35m"

Red= "\033[1;31m"

White= "\033[1;37m"

move(Purple+ "Happy mother's day mom! Thank you for being such an amazing mother that I love! ")

print("")
print("")

print(Red+ " ||||    ||||")
print(Red+ "|||||    |||||")
print(Red+ " |||||  |||||")
print(Red+ "  ||||||||||")
print(Red+ "   ||||||||")
print(Red+ "    ||||||")
print(Red+ "     ||||")
print(Red+ "      ||")

print("")

move(Purple+ "As a gift, I made you a Mother's Day Cake Generator so you could make your dream cake!")

print("")
print("")

enter= input("Press enter to continue: ")

print("")
print("")

os.system("clear")

move("First of all, what flavor cake do you want?")

print("")
print("")

move("1. Strawberry\n2. Vanilla\n3. Coffee")

print("")
print("")

a= input("What flavor cake would you like? Enter number flavor here: ")

print("")
print("")

if a == "1":
  move("Here is your strawberry cake: ")
  print("")
  print("")
  print(Red+ "  |||||||||")
  print(Red+ "  |||||||||")
  print(Red+ "  |||||||||")
  print(Red+ "|||||||||||||")
  print(Red+ "|||||||||||||")
  print(Red+ "|||||||||||||")
elif a == "2":
  move("Here is your vanilla cake: ")
  print("")
  print("")
  print(White+ "  |||||||||")
  print(White+ "  |||||||||")
  print(White+ "  |||||||||")
  print(White+ "|||||||||||||")
  print(White+ "|||||||||||||")
  print(White+ "|||||||||||||")
elif a == "3":
  move("Here is your coffee cake: ")
  print("")
  print("")
  print(Grey+ "  |||||||||")
  print(Grey+ "  |||||||||")
  print(Grey+ "  |||||||||")
  print(Grey+ "|||||||||||||")
  print(Grey+ "|||||||||||||")
  print(Grey+ "|||||||||||||")

print("")
print("")

input(Purple+ "Press enter to continue: ")

os.system("clear")

move(Purple+ "The cake smells great! Now time to decide the toppings! ")

print("")
print("")

move("Next, it's time to decide what flavor cream you would like! ")

print("")
print("")

move("1. Whipped cream\n2. Mint cream\n3. Orange cream")

print("")
print("")

b= input("What flavor cream would you like? Enter number flavor here: ")

if b== "1":
  print("")
  print("")
  move("Your cake looks delicious! ")
  print("")
  print("")
  print(White+ "  |||||||||")
  print(White+ "  |||||||||")
  print(White+ "  |||||||||")
  print(White+ "|||||||||||||")
  print(White+ "|||||||||||||")
  if a == "1":
    print(Red+ "|||||||||||||")
  elif a == "2":
    print(White+ "|||||||||||||")
  elif a == "3":
    print(Grey+ "|||||||||||||")
elif b== "2":
  print("")
  print("")
  move("Your cake looks delicious! ")
  print("")
  print("")
  print(Green+ "  |||||||||")
  print(Green+ "  |||||||||")
  print(Green+ "  |||||||||")
  print(Green+ "|||||||||||||")
  print(Green+ "|||||||||||||")
  if a == "1":
    print(Red+ "|||||||||||||")
  elif a == "2":
    print(White+ "|||||||||||||")
  elif a == "3":
    print(Grey+ "|||||||||||||")
elif b== "3":
  print("")
  print("")
  move("Your cake looks delicious! ")
  print("")
  print("")
  print(Orange+ "  |||||||||")
  print(Orange+ "  |||||||||")
  print(Orange+ "  |||||||||")
  print(Orange+ "|||||||||||||")
  print(Orange+ "|||||||||||||")
  if a == "1":
    print(Red+ "|||||||||||||")
  elif a == "2":
    print(White+ "|||||||||||||")
  elif a == "3":
    print(Grey+ "|||||||||||||")

print("")
print("")

input(Purple+ "Press enter to continue: ")

os.system("clear")

move(Purple+ "Last, but not least, it's time to decide what you want to top the cake with! ")

print("")
print("")

move("1. No topping\n2. Rainbow sprinkles\n3. Strawberries\n4. Blueberries\n5. Coffee powder")

print("")
print("")

c= input("What topping would you like? Enter number topping here: ")

if c== "1":
  print("")
  print("")
  move("Even with no toppings your cake looks delicious! Enjoy! ")
  if b== "1":
    print("")
    print("")
    print(White+ "  |||||||||")
    print(White+ "  |||||||||")
    print(White+ "  |||||||||")
    print(White+ "|||||||||||||")
    print(White+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
  elif b== "2":
    print("")
    print("")
    print(Green+ "  |||||||||")
    print(Green+ "  |||||||||")
    print(Green+ "  |||||||||")
    print(Green+ "|||||||||||||")
    print(Green+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
  elif b== "3":
    print("")
    print("")
    print(Orange+ "  |||||||||")
    print(Orange+ "  |||||||||")
    print(Orange+ "  |||||||||")
    print(Orange+ "|||||||||||||")
    print(Orange+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
elif c== "2":
  print("")
  print("")
  move("Wow, it's so colorful! Enjoy! ")
  print("")
  print("")
  move(Red+ "  |")
  move(Orange+ "|")
  move(Green+ "|")
  move(Turqoise+ "|")
  move(Blue+ "|")
  move(Purple+ "|")
  move(Red+ "|")
  move(Orange+ "|")
  move(Green+ "|")
  print("")
  if b== "1":
    print(White+ "  |||||||||")
    print(White+ "  |||||||||")
    print(White+ "|||||||||||||")
    print(White+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
  elif b== "2":
    print(Green+ "  |||||||||")
    print(Green+ "  |||||||||")
    print(Green+ "|||||||||||||")
    print(Green+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
  elif b== "3":
    print(Orange+ "  |||||||||")
    print(Orange+ "  |||||||||")
    print(Orange+ "|||||||||||||")
    print(Orange+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
elif c== "3":
  print("")
  print("")
  move("Mmmm, strawberries! Enjoy! ")
  print("")
  print("")
  print(Red+ "  |||||||||")
  if b== "1":
    print(White+ "  |||||||||")
    print(White+ "  |||||||||")
    print(White+ "|||||||||||||")
    print(White+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
  elif b== "2":
    print(Green+ "  |||||||||")
    print(Green+ "  |||||||||")
    print(Green+ "|||||||||||||")
    print(Green+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
  elif b== "3":
    print(Orange+ "  |||||||||")
    print(Orange+ "  |||||||||")
    print(Orange+ "|||||||||||||")
    print(Orange+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
elif c== "4":
  print("")
  print("")
  move("Mmmm, blueberries! Enjoy! ")
  print("")
  print("")
  print(Blue+ "  |||||||||")
  if b== "1":
    print(White+ "  |||||||||")
    print(White+ "  |||||||||")
    print(White+ "|||||||||||||")
    print(White+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
  elif b== "2":
    print(Green+ "  |||||||||")
    print(Green+ "  |||||||||")
    print(Green+ "|||||||||||||")
    print(Green+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
  elif b== "3":
    print(Orange+ "  |||||||||")
    print(Orange+ "  |||||||||")
    print(Orange+ "|||||||||||||")
    print(Orange+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
elif c== "5":
  print("")
  print("")
  move("Wait, you get to have coffee in cake?! Enjoy! ")
  print("")
  print("")
  print(Grey+ "  |||||||||")
  if b== "1":
    print(White+ "  |||||||||")
    print(White+ "  |||||||||")
    print(White+ "|||||||||||||")
    print(White+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
  elif b== "2":
    print(Green+ "  |||||||||")
    print(Green+ "  |||||||||")
    print(Green+ "|||||||||||||")
    print(Green+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")
  elif b== "3":
    print(Orange+ "  |||||||||")
    print(Orange+ "  |||||||||")
    print(Orange+ "|||||||||||||")
    print(Orange+ "|||||||||||||")
    if a == "1":
      print(Red+ "|||||||||||||")
    elif a == "2":
      print(White+ "|||||||||||||")
    elif a == "3":
      print(Grey+ "|||||||||||||")

print("")
print("")

move(Purple+ "Mmm, yum...................................")

print("")
print("")

print(Purple+ "WAIT!")

print("")

input("Press enter to continue: ")

os.system("clear")

move(Purple+ "I almost forgot....................................")

move("I have to give you a card too!")

print("")
print("")

move("Please wait, the card for you is coming right up!")

print("")
print("")

print(Blue+ "||||"+Red+"||||"+Blue+ "||||"+Red+"||||"+Blue+ "||||")
print(Blue+ "|||"+Red+"|||||"+Blue+ "||||"+Red+"|||||"+Blue+ "|||")
print(Blue+ "||||"+Red+"|||||"+Blue+ "||"+Red+"|||||"+Blue+ "||||")
print(Blue+ "|||||"+Red+"||||||||||"+Blue+ "|||||")
print(Blue+ "||||||"+Red+"||||||||"+Blue+ "||||||")
print(Blue+ "|||||||"+Red+"||||||"+Blue+ "|||||||")
print(Blue+ "||||||||"+Red+"||||"+Blue+ "||TO:MOM")
print(Blue+ "|||||||||"+Red+"||"+Blue+"||FROM:ME")

print("")
print("")

input(Purple+ "Press enter to open the card and read it: ")

print("")
print("")

move("It says............................................")

print("")
print("")

move("Dear Mom,")

print("")

move("Happy Mother's day! I wanted to say that I love you and thank you so much for being such an amazing mother! ")

print("")
print("")

move("Reasons that I think you are an amazing mother: ")

print("")
print("")

move("1. I love you!\n2. You're the reason I was born!\n3. You always take good care of me and everyone else!\n4. You make me happy when I'm around you!\n5. Your food tastes amazing!\n6. You remind me when I have important things to do!\n7. You give me advice when I need it!\n8. And so much more!")

print("")
print("")

move("Love,")
print("")
move("Me")

print("")
print("")

move("Thank you mom for playing the game: Mother's Day Cake Generator! Happy mother's day!")

























































