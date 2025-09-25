# Full Python program to find students with marks >= 90

# List of student records
students = [
    {"name": "Alice", "marks": 85},
    {"name": "Bob", "marks": 90},
    {"name": "Charlie", "marks": 95},
    {"name": "David", "marks": 88},
    {"name": "Eva", "marks": 92}
]

# Filter students with marks >= 90
top_students = [student for student in students if student["marks"] >= 90]

# Display the result
print("Students with marks greater than or equal to 90:")
for student in top_students:
    print(f"Name: {student['name']}, Marks: {student['marks']}")
