# Full Python program to filter students whose marks are NOT equal to 85

# Define a list of student records
students = [
    {"name": "Alice", "marks": 85},
    {"name": "Bob", "marks": 90},
    {"name": "Charlie", "marks": 80},
    {"name": "David", "marks": 85},
    {"name": "Eva", "marks": 70}
]

# Filter students whose marks are NOT equal to 85
filtered_students = [student for student in students if student["marks"] != 85]

# Display the result
print("Students whose marks are NOT equal to 85:")
for student in filtered_students:
    print(f"Name: {student['name']}, Marks: {student['marks']}")
