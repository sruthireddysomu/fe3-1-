# Full Python program to calculate average age of students per city

# List of student records with age and city
students = [
    {"name": "Alice", "age": 20, "city": "Delhi"},
    {"name": "Bob", "age": 22, "city": "Mumbai"},
    {"name": "Charlie", "age": 21, "city": "Delhi"},
    {"name": "David", "age": 23, "city": "Chennai"},
    {"name": "Eva", "age": 22, "city": "Mumbai"},
    {"name": "Frank", "age": 24, "city": "Delhi"},
    {"name": "Grace", "age": 20, "city": "Chennai"}
]

# Dictionary to store total age and count per city
city_data = {}

# Aggregate age and count per city
for student in students:
    city = student["city"]
    age = student["age"]
    if city not in city_data:
        city_data[city] = {"total_age": 0, "count": 0}
    city_data[city]["total_age"] += age
    city_data[city]["count"] += 1

# Calculate and display average age per city
print("Average age of students per city:")
for city, data in city_data.items():
    average_age = data["total_age"] / data["count"]
    print(f"{city}: {average_age:.2f}")
