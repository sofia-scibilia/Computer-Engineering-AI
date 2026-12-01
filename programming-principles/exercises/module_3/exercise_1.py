numbers = range(1, 21)

sqrd_numbers = [num **2 for num in numbers if num % 2 == 0]

print(f"Original list: {list(numbers)}")
print(f"Squared even numbers: {sqrd_numbers}")