# Full Python program to find students with Python or AI skills

# List of student records with skills
students = [
    {"name": "Alice", "skills": ["Python", "MongoDB", "SQL"]},
    {"name": "Bob", "skills": ["Java", "AI"]},
    {"name": "Charlie", "skills": ["MongoDB", "Node.js"]},
    {"name": "David", "skills": ["C++", "Python"]},
    {"name": "Eva", "skills": ["AI", "React"]}
]

# Filter students who have either "Python" or "AI" in their skills
target_students = [
    student for student in students
    if "Python" in student["skills"] or "AI" in student["skills"]
]

# Display the result
print("Students with Python or AI skills:")
for student in target_students:
    print(f"Name: {student['name']}, Skills: {', '.join(student['skills'])}")
