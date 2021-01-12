clicks = 0
cps = 1

shop = {
  '1': { 'cps': 2, 'price': 100 },
  '2': { 'cps': 4, 'price': 1000 },
  '3': { 'cps': 8, 'price': 10000 },
  '4': { 'cps': 16, 'price': 100000000 },
  '5': { 'cps': 32, 'price': 100000000000 },
  '6': { 'cps': 64, 'price': 100000000000000 },
  '7': { 'cps': 128, 'price': 10000000000000000 },
  '8': { 'cps': 256, 'price': 10000000000000000000 },
  '9': { 'cps': 512, 'price': 10000000000000000000000 },
  '10': { 'cps': 1024, 'price': 1000000000000000000000000000 },
  '11': { 'cps': 2048, 'price': 10000000000000000000000000000000 },
  '12': { 'cps': 4096, 'price': 1000000000000000000000000000000000 },
  '13': { 'cps': 8192000 * 9000000000000000, 'price': 1000000000000000000000000000000000000 * 2 },
}

while True:
  click = input("enter (type in 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13 to buy one): ")
  clicks += cps
  if shop.get(click, False) != False:
    clicks > shop[click]['price']
    cps += shop[click]['cps']
  else:
    print('not enough!!')
  print (clicks)

