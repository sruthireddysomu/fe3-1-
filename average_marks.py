# Full Python program to calculate average marks of all students

# List of student records with marks
students = [
    {"name": "Alice", "marks": 85},
    {"name": "Bob", "marks": 90},
    {"name": "Charlie", "marks": 95},
    {"name": "David", "marks": 88},
    {"name": "Eva", "marks": 92}
]

# Calculate total marks
total_marks = sum(student["marks"] for student in students)

# Calculate average
average_marks = total_marks / len(students)

# Display the result
print(f"Average marks of all students: {average_marks:.2f}")
