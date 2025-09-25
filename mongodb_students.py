# Full Python program to find students with MongoDB skills

# List of student records with skills
students = [
    {"name": "Alice", "skills": ["Python", "MongoDB", "SQL"]},
    {"name": "Bob", "skills": ["Java", "MySQL"]},
    {"name": "Charlie", "skills": ["MongoDB", "Node.js"]},
    {"name": "David", "skills": ["C++", "Python"]},
    {"name": "Eva", "skills": ["MongoDB", "React"]}
]

# Filter students who have "MongoDB" in their skills
mongodb_students = [student for student in students if "MongoDB" in student["skills"]]

# Display the result
print("Students with MongoDB skills:")
for student in mongodb_students:
    print(f"Name: {student['name']}, Skills: {', '.join(student['skills'])}")
