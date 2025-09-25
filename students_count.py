# Full Python program to count students per city

# List of student records with city info
students = [
    {"name": "Alice", "city": "Delhi"},
    {"name": "Bob", "city": "Mumbai"},
    {"name": "Charlie", "city": "Delhi"},
    {"name": "David", "city": "Chennai"},
    {"name": "Eva", "city": "Mumbai"},
    {"name": "Frank", "city": "Delhi"},
    {"name": "Grace", "city": "Chennai"}
]

# Dictionary to store city counts
city_counts = {}

# Count students in each city
for student in students:
    city = student["city"]
    city_counts[city] = city_counts.get(city, 0) + 1

# Display the result
print("Student count by city:")
for city, count in city_counts.items():
    print(f"{city}: {count}")
