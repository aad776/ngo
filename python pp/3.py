magi = [ 'alice', 'bob', 'charlie' ]
for i in magi:       #for loop is used to iterate over a sequence (like a list, tuple, string) and execute a block of code for each item in the sequence
    print(i.title() + "is a magician")
    print("I can't wait to see your next trick, " + i.title() + ".\n")
   
print("Thank you, everyone. That was a great magic show!")

pizzas = ['pepperoni', 'mushroom', 'veggie']
for pizza in pizzas:
    print("I like " + pizza + " pizza.")
    print("I really love pizza!\n")

for value in range(1, 5): #range() function is used to generate a sequence of numbers. It takes three arguments: start, stop, and step. The start argument is the number at which the sequence starts (inclusive), the stop argument is the number at which the sequence ends (exclusive), and the step argument is the difference between each number in the sequence.
        print(value)
        
numbers = list(range(1, 7)) #list() function is used to create a list from a sequence (like a range of numbers)
print(numbers)
even_numbers = list(range(2, 11, 3)) #ye function even numbers ko generate krta hai
print(even_numbers)

for value in range(1, 21):
    square = value ** 2
   # squares.append(square)
    print(square)

digits = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0]
print(min(digits))

no = list(range(1,20))
