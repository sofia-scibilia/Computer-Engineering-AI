grades = {
    "English": 85,
    "Digital Literacy": 90,
    "French": 65,
    "History": 75,
}

def calculate_average(grades):
    total = sum(grades.values())
    count = len(grades)

    average = total / count
    return average

print(f"Average grade: {calculate_average(grades)}")