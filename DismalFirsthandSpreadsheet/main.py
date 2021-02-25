###  Basic spam-bot ###
from pynput.keyboard import Key, Controller
import time
keyboard = Controller()
time.sleep(5)
sentence = 'spam bot loading  ....'
sentence3 = 'spaming in ...'
sentence4 = '9876543210'
sentence2 = ''
for letter in sentence:
    keyboard.press(letter)
    keyboard.release(letter)
keyboard.press(Key.enter)
keyboard.release(Key.enter)

for letter in sentence3:
    keyboard.press(letter)
    keyboard.release(letter)
keyboard.press(Key.enter)
keyboard.release(Key.enter)

for letter in sentence4:
    keyboard.press(letter)
    keyboard.release(letter)
    keyboard.press(Key.enter)
    keyboard.release(Key.enter)
    time.sleep(1)

for i in range(100):
    for letter in sentence2:
        keyboard.press(letter)
        keyboard.release(letter)
    keyboard.press(Key.enter)
    keyboard.release(Key.enter)
