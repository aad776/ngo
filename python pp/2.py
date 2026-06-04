# list - a collection of items in a particular order
fruits = ['apple', 'banana', 'orange']
print(fruits[2].title())
#index position always starts from 0
print(fruits[-2])
message = " i hate to eat " + fruits[2].title()
print(message)
names = ['aditya', 'satyarth', 'satyam']
msg = "hi im aditya and my best is " + names[1].title() + "and i late is" + names[2]
print(msg)
names[1] = 'adi'
names.append('satyarth')
print(names)
names.insert(1, 'yuvi')
del names[3]
print(names)
last = names.pop()# ye function last element ko remove krta hai aur usko return krta hai aur ek bar print ho jaye to list se bhi hat jata h
print("hello my name is " +last.title())
names.remove('adi')
print(names)
names.sort()# ye function list ko alphabetically sort krta hai
print(names)
names.sort(reverse=True)# ye function list ko reverse order me sort krta hai
print(names)
names.reverse()# ye function list ko reverse krta hai
print(names)
len(names)# ye function list me kitne element hai usko count krta hai
print(len(names))
